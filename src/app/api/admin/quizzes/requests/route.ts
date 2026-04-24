import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// GET /api/admin/quizzes/requests — list retake requests
export async function GET(request: Request) {
  try {
    requireAdmin(request);

    const requests = await prisma.quizRetakeRequest.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        quiz: { select: { id: true, slug: true, title: true, type: true } },
        user: { select: { id: true, email: true, name: true, role: true } },
      },
    });

    return NextResponse.json({ success: true, data: requests }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

