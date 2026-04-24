import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { encryptText, decryptText } from "@/lib/crypto";

const createLeadSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  jobTitle: z.string().optional(),
  source: z.string().optional(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "LOST", "WON"]).optional(),
  notes: z.string().optional(),
  ownerId: z.string().optional(),
  toolId: z.string().optional(),
});

export async function GET(request: Request) {
  try {
    requireAuth(request);

    const leads = await prisma.lead.findMany({
      include: {
        owner: { select: { id: true, email: true, name: true, role: true } },
        tool: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const data = leads.map((lead) => ({
      ...lead,
      phone: decryptText(lead.phoneEncrypted),
      notes: decryptText(lead.notesEncrypted),
      phoneEncrypted: undefined,
      notesEncrypted: undefined,
    }));

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const auth = requireAuth(request);
    const body = await request.json();
    const parsed = createLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phoneEncrypted: encryptText(parsed.data.phone),
        company: parsed.data.company,
        jobTitle: parsed.data.jobTitle,
        source: parsed.data.source ?? "api_manual",
        status: parsed.data.status ?? "NEW",
        notesEncrypted: encryptText(parsed.data.notes),
        ownerId: parsed.data.ownerId ?? auth.userId,
        toolId: parsed.data.toolId,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          ...lead,
          phone: parsed.data.phone ?? null,
          notes: parsed.data.notes ?? null,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Leads POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
