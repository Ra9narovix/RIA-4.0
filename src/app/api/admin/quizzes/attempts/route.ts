import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// GET /api/admin/quizzes/attempts — list quiz attempts (admin only)
export async function GET(request: Request) {
  try {
    requireAdmin(request);

    const attempts = await prisma.quizAttempt.findMany({
      orderBy: { completedAt: "desc" },
      include: {
        quiz: { select: { slug: true, title: true, type: true } },
        user: { select: { id: true, email: true, name: true, role: true } },
        answers: { select: { id: true }, take: 0 },
      },
    });

    return NextResponse.json({ success: true, data: attempts }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

