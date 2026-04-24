import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

const createToolSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
});

export async function GET(request: Request) {
  try {
    requireAuth(request);

    const tools = await prisma.tool.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, data: tools }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    requireAuth(request);
    const body = await request.json();
    const parsed = createToolSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const tool = await prisma.tool.create({
      data: parsed.data,
    });

    return NextResponse.json({ success: true, data: tool }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("token")) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    console.error("Tools POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
