import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

type Params = { params: Promise<{ slug: string }> };

const requestSchema = z.object({
  reason: z.string().max(1000).optional(),
});

// POST /api/quizzes/:slug/request-attempt — request another attempt
export async function POST(request: Request, { params }: Params) {
  try {
    const auth = requireAuth(request);
    const { slug } = await params;
    const body = await request.json().catch(() => ({}));
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const quiz = await prisma.quiz.findUnique({ where: { slug } });
    if (!quiz) {
      return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
    }

    const [completedAttempts, approvedExtraAttempts, pendingRequest] =
      await Promise.all([
        prisma.quizAttempt.count({
          where: { quizId: quiz.id, userId: auth.userId, status: "COMPLETED" },
        }),
        prisma.quizRetakeRequest.count({
          where: { quizId: quiz.id, userId: auth.userId, status: "APPROVED" },
        }),
        prisma.quizRetakeRequest.findFirst({
          where: { quizId: quiz.id, userId: auth.userId, status: "PENDING" },
        }),
      ]);

    const allowedAttempts = 1 + approvedExtraAttempts;
    if (completedAttempts < allowedAttempts) {
      return NextResponse.json(
        { error: "You still have remaining attempts." },
        { status: 400 }
      );
    }
    if (pendingRequest) {
      return NextResponse.json(
        { error: "You already have a pending request." },
        { status: 409 }
      );
    }

    const retakeRequest = await prisma.quizRetakeRequest.create({
      data: {
        quizId: quiz.id,
        userId: auth.userId,
        reason: parsed.data.reason,
      },
    });

    return NextResponse.json({ success: true, data: retakeRequest }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    const status = message.includes("token") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

