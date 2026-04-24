import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

const reviewSchema = z.object({
  action: z.enum(["approve", "reject"]),
});

// PATCH /api/admin/quizzes/requests/:id — approve/reject retake request
export async function PATCH(request: Request, { params }: Params) {
  try {
    const admin = requireAdmin(request);
    const { id } = await params;
    const body = await request.json();
    const parsed = reviewSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const req = await prisma.quizRetakeRequest.findUnique({ where: { id } });
    if (!req) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 });
    }
    if (req.status !== "PENDING") {
      return NextResponse.json(
        { error: "Request already reviewed" },
        { status: 409 }
      );
    }

    const updated = await prisma.quizRetakeRequest.update({
      where: { id },
      data: {
        status: parsed.data.action === "approve" ? "APPROVED" : "REJECTED",
        reviewedAt: new Date(),
        reviewedBy: admin.userId,
      },
    });

    return NextResponse.json({ success: true, data: updated }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    const status = message.includes("Admin") || message.includes("token") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

