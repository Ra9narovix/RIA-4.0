import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { ensureQuizzesSeeded } from "@/lib/quiz-seed";

// GET /api/quizzes — list active quizzes
export async function GET(request: Request) {
  try {
    requireAuth(request);
    await ensureQuizzesSeeded();

    const quizzes = await prisma.quiz.findMany({
      where: { isActive: true },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        type: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ success: true, data: quizzes }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

