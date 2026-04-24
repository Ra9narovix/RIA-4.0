import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { ensureQuizzesSeeded } from "@/lib/quiz-seed";

type Params = { params: Promise<{ slug: string }> };

// GET /api/quizzes/:slug — quiz definition (sections/questions/choices)
export async function GET(request: Request, { params }: Params) {
  try {
    const auth = requireAuth(request);
    await ensureQuizzesSeeded();
    const { slug } = await params;

    const quiz = await prisma.quiz.findUnique({
      where: { slug },
      include: {
        sections: {
          orderBy: { order: "asc" },
          include: {
            questions: {
              orderBy: { order: "asc" },
              include: { choices: { orderBy: { order: "asc" } } },
            },
          },
        },
      },
    });

    if (!quiz) {
      return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
    }

    const [completedAttempts, approvedExtraAttempts, hasPendingRequest] =
      await Promise.all([
        prisma.quizAttempt.count({
          where: { quizId: quiz.id, userId: auth.userId, status: "COMPLETED" },
        }),
        prisma.quizRetakeRequest.count({
          where: { quizId: quiz.id, userId: auth.userId, status: "APPROVED" },
        }),
        prisma.quizRetakeRequest.count({
          where: { quizId: quiz.id, userId: auth.userId, status: "PENDING" },
        }),
      ]);

    const allowedAttempts = 1 + approvedExtraAttempts;
    const remainingAttempts = Math.max(allowedAttempts - completedAttempts, 0);

    return NextResponse.json(
      {
        success: true,
        data: quiz,
        eligibility: {
          completedAttempts,
          allowedAttempts,
          remainingAttempts,
          hasPendingRequest: hasPendingRequest > 0,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

