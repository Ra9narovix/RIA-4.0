import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { seedQuizzes } from "@/lib/quiz-seed";

// POST /api/admin/quizzes/seed — seed VIC-360 quizzes (admin only)
export async function POST(request: Request) {
  try {
    requireAdmin(request);

    const results = await seedQuizzes();

    return NextResponse.json({ success: true, results }, { status: 200 });
  } catch (error) {
    console.error("Quiz seed error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    const status = message.includes("Admin") || message.includes("token") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

