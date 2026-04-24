import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { decryptText, encryptText } from "@/lib/crypto";

const updateLeadSchema = z.object({
  fullName: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().nullable().optional(),
  company: z.string().nullable().optional(),
  jobTitle: z.string().nullable().optional(),
  source: z.string().optional(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "LOST", "WON"]).optional(),
  notes: z.string().nullable().optional(),
  ownerId: z.string().nullable().optional(),
  toolId: z.string().nullable().optional(),
});

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  try {
    requireAuth(request);
    const { id } = await params;

    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, email: true, name: true, role: true } },
        tool: true,
      },
    });

    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          ...lead,
          phone: decryptText(lead.phoneEncrypted),
          notes: decryptText(lead.notesEncrypted),
          phoneEncrypted: undefined,
          notesEncrypted: undefined,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    requireAuth(request);
    const { id } = await params;
    const body = await request.json();
    const parsed = updateLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const lead = await prisma.lead.update({
      where: { id },
      data: {
        fullName: data.fullName,
        email: data.email,
        phoneEncrypted:
          data.phone === undefined ? undefined : encryptText(data.phone),
        company: data.company,
        jobTitle: data.jobTitle,
        source: data.source,
        status: data.status,
        notesEncrypted:
          data.notes === undefined ? undefined : encryptText(data.notes),
        ownerId: data.ownerId,
        toolId: data.toolId,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          ...lead,
          phone: data.phone === undefined ? decryptText(lead.phoneEncrypted) : data.phone,
          notes: data.notes === undefined ? decryptText(lead.notesEncrypted) : data.notes,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Leads PATCH error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    requireAuth(request);
    const { id } = await params;

    await prisma.lead.delete({ where: { id } });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Leads DELETE error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
