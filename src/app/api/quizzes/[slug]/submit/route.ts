import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

type Params = { params: Promise<{ slug: string }> };

const submitSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.string().min(1),
      choiceId: z.string().min(1),
    })
  ),
});

function scoreQuiz(args: {
  quizType: "PRE_DIAGNOSTIC" | "AUTO_EVALUATION" | "COMPLETE_DIAGNOSTIC";
  sections: Array<{
    id: string;
    title: string;
    weight: number | null;
    questions: Array<{ id: string }>;
  }>;
  answersByQuestionId: Map<string, number>;
}) {
  const sectionScores: Record<
    string,
    { title: string; rawScore: number; maxScore: number; average?: number; weight?: number; weighted?: number }
  > = {};

  if (args.quizType === "COMPLETE_DIAGNOSTIC") {
    let global = 0;
    for (const section of args.sections) {
      const count = section.questions.length || 1;
      const raw = section.questions.reduce(
        (sum, q) => sum + (args.answersByQuestionId.get(q.id) ?? 0),
        0
      );
      const avg = raw / count; // 1..5
      const weight = section.weight ?? 0;
      const weighted = avg * weight;
      global += weighted;

      sectionScores[section.id] = {
        title: section.title,
        rawScore: raw,
        maxScore: count * 5,
        average: Number(avg.toFixed(2)),
        weight,
        weighted: Number(weighted.toFixed(3)),
      };
    }
    return { totalScore: Number(global.toFixed(2)), sectionScores };
  }

  // PRE_DIAGNOSTIC or AUTO_EVALUATION
  let total = 0;
  let totalMax = 0;
  for (const section of args.sections) {
    const maxPerQ = args.quizType === "PRE_DIAGNOSTIC" ? 4 : 5;
    const raw = section.questions.reduce(
      (sum, q) => sum + (args.answersByQuestionId.get(q.id) ?? 0),
      0
    );
    const max = section.questions.length * maxPerQ;
    total += raw;
    totalMax += max;
    sectionScores[section.id] = { title: section.title, rawScore: raw, maxScore: max };
  }

  return { totalScore: total, sectionScores, totalMax };
}

// POST /api/quizzes/:slug/submit — create attempt, save answers, compute score
export async function POST(request: Request, { params }: Params) {
  try {
    const auth = requireAuth(request);
    const { slug } = await params;
    const body = await request.json();
    const parsed = submitSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const quiz = await prisma.quiz.findUnique({
      where: { slug },
      include: {
        sections: {
          orderBy: { order: "asc" },
          include: {
            questions: {
              orderBy: { order: "asc" },
              include: { choices: true },
            },
          },
        },
      },
    });

    if (!quiz) {
      return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
    }

    const [completedAttempts, approvedExtraAttempts] = await Promise.all([
      prisma.quizAttempt.count({
        where: { quizId: quiz.id, userId: auth.userId, status: "COMPLETED" },
      }),
      prisma.quizRetakeRequest.count({
        where: { quizId: quiz.id, userId: auth.userId, status: "APPROVED" },
      }),
    ]);

    const allowedAttempts = 1 + approvedExtraAttempts;
    if (completedAttempts >= allowedAttempts) {
      return NextResponse.json(
        {
          error:
            "Attempt limit reached. Please request another attempt for admin approval.",
        },
        { status: 403 }
      );
    }

    // Validate provided answers against quiz structure
    const questionMap = new Map<string, { choiceIds: Set<string>; values: Map<string, number> }>();
    for (const section of quiz.sections) {
      for (const q of section.questions) {
        const set = new Set(q.choices.map((c) => c.id));
        const values = new Map(q.choices.map((c) => [c.id, c.value] as const));
        questionMap.set(q.id, { choiceIds: set, values });
      }
    }

    for (const ans of parsed.data.answers) {
      const q = questionMap.get(ans.questionId);
      if (!q || !q.choiceIds.has(ans.choiceId)) {
        return NextResponse.json(
          { error: "Invalid answers (question/choice mismatch)" },
          { status: 400 }
        );
      }
    }

    const answersByQuestionId = new Map<string, number>();
    for (const ans of parsed.data.answers) {
      const q = questionMap.get(ans.questionId)!;
      answersByQuestionId.set(ans.questionId, q.values.get(ans.choiceId) ?? 0);
    }

    const scoring = scoreQuiz({
      quizType: quiz.type,
      sections: quiz.sections.map((s) => ({
        id: s.id,
        title: s.title,
        weight: s.weight ?? null,
        questions: s.questions.map((q) => ({ id: q.id })),
      })),
      answersByQuestionId,
    });

    const attempt = await prisma.quizAttempt.create({
      data: {
        quizId: quiz.id,
        userId: auth.userId,
        status: "COMPLETED",
        completedAt: new Date(),
        totalScore: scoring.totalScore,
        sectionScores: scoring.sectionScores,
        answers: {
          create: parsed.data.answers.map((a) => ({
            questionId: a.questionId,
            choiceId: a.choiceId,
            value: answersByQuestionId.get(a.questionId) ?? 0,
          })),
        },
      },
      include: {
        quiz: { select: { slug: true, title: true, type: true } },
      },
    });

    return NextResponse.json({ success: true, data: attempt }, { status: 201 });
  } catch (error) {
    console.error("Quiz submit error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    const status = message.includes("token") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

