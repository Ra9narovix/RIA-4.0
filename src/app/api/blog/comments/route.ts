import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { BlogCategory } from "@/generated/prisma/enums";
import { requireAuth } from "@/lib/auth";
import { postSlugExists } from "@/lib/blog";

const categorySchema = z.enum([
  BlogCategory.IOT,
  BlogCategory.DIGITAL,
  BlogCategory.AI,
  BlogCategory.BLOCKCHAIN,
  BlogCategory.INDUSTRY,
  BlogCategory.BIG_DATA,
]);

const createSchema = z.object({
  postSlug: z.string().min(1).max(200),
  body: z.string().min(1).max(5000),
  category: categorySchema,
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const postSlug = searchParams.get("postSlug");
  const category = searchParams.get("category");
  const q = searchParams.get("q");

  if (!postSlug) {
    return NextResponse.json(
      { error: "postSlug query parameter is required" },
      { status: 400 }
    );
  }

  const exists = await postSlugExists(postSlug);
  if (!exists) {
    return NextResponse.json({ error: "Unknown article" }, { status: 404 });
  }

  const where: {
    postSlug: string;
    category?: (typeof BlogCategory)[keyof typeof BlogCategory];
    OR?: Array<{
      body?: { contains: string; mode: "insensitive" };
      authorName?: { contains: string; mode: "insensitive" };
    }>;
  } = { postSlug };

  if (category && category !== "all") {
    const parsed = categorySchema.safeParse(category);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 });
    }
    where.category = parsed.data;
  }

  const needle = q?.trim();
  if (needle) {
    where.OR = [
      { body: { contains: needle, mode: "insensitive" } },
      { authorName: { contains: needle, mode: "insensitive" } },
    ];
  }

  const comments = await prisma.blogComment.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ comments });
}

export async function POST(req: Request) {
  try {
    let userId: string;
    try {
      const payload = requireAuth(req);
      userId = payload.userId;
    } catch {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let json: unknown;
    try {
      json = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = createSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { postSlug, body, category } = parsed.data;

    const exists = await postSlugExists(postSlug);
    if (!exists) {
      return NextResponse.json({ error: "Unknown article" }, { status: 404 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    });
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const authorName =
      user.name?.trim() || user.email.split("@")[0] || "Member";

    const comment = await prisma.blogComment.create({
      data: {
        postSlug,
        authorName,
        body: body.trim(),
        category,
        userId: user.id,
      },
    });

    return NextResponse.json({ comment }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/blog/comments]", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not save comment",
      },
      { status: 500 }
    );
  }
}
