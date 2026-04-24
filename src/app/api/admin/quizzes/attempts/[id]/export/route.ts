import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

type Params = { params: Promise<{ id: string }> };

export const runtime = "nodejs";

function toText(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}

function formatDate(d?: Date | null): string {
  if (!d) return "-";
  return d.toISOString().replace("T", " ").slice(0, 19);
}

// GET /api/admin/quizzes/attempts/:id/export — download attempt as PDF (admin only)
export async function GET(request: Request, { params }: Params) {
  try {
    requireAdmin(request);
    const { id } = await params;

    const attempt = await prisma.quizAttempt.findUnique({
      where: { id },
      include: {
        quiz: {
          include: {
            sections: {
              orderBy: { order: "asc" },
              include: {
                questions: {
                  orderBy: { order: "asc" },
                  include: { choices: { orderBy: { order: "asc" } } },
                },
              },
            },
          },
        },
        user: { select: { id: true, email: true, name: true, role: true } },
        answers: true,
      },
    });

    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
    }

    const answerByQuestionId = new Map(
      attempt.answers.map((a) => [a.questionId, a.choiceId] as const)
    );

    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);

    const pageSize: [number, number] = [595.28, 841.89]; // A4
    const margin = 50;

    let page = pdf.addPage(pageSize);
    let y = page.getHeight() - margin;

    const drawLine = (text: string, opts?: { bold?: boolean; size?: number; color?: "muted" }) => {
      const size = opts?.size ?? 11;
      const color =
        opts?.color === "muted" ? rgb(0.27, 0.27, 0.27) : rgb(0, 0, 0);
      const f = opts?.bold ? fontBold : font;
      const maxWidth = page.getWidth() - margin * 2;

      const words = text.split(" ");
      let line = "";
      const lines: string[] = [];

      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        const width = f.widthOfTextAtSize(test, size);
        if (width > maxWidth) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);

      for (const l of lines) {
        if (y < margin + 40) {
          page = pdf.addPage(pageSize);
          y = page.getHeight() - margin;
        }
        page.drawText(l, { x: margin, y, size, font: f, color });
        y -= size + 4;
      }
    };

    drawLine("VIC-360 — Quiz Attempt Report", { bold: true, size: 18 });
    drawLine(`Generated: ${formatDate(new Date())}`, { color: "muted" });
    y -= 10;

    drawLine("Attempt Summary", { bold: true, size: 14 });
    const summaryLines = [
      `Attempt ID: ${attempt.id}`,
      `Status: ${attempt.status}`,
      `Started At: ${formatDate(attempt.startedAt)}`,
      `Completed At: ${formatDate(attempt.completedAt)}`,
      `Quiz: ${attempt.quiz.title} (${attempt.quiz.type})`,
      `User: ${attempt.user.name ?? ""} <${attempt.user.email}> (${attempt.user.role})`,
      `Total Score: ${toText(attempt.totalScore)}`,
    ];
    for (const l of summaryLines) drawLine(l);
    y -= 10;

    drawLine("Section Scores", { bold: true, size: 14 });
    const sectionScores = attempt.sectionScores as any;
    if (sectionScores && typeof sectionScores === "object") {
      for (const sectionId of Object.keys(sectionScores)) {
        const s = sectionScores[sectionId];
        const line = `${s.title ?? sectionId}: raw ${toText(s.rawScore)}/${toText(
          s.maxScore
        )}${typeof s.average === "number" ? ` • avg ${s.average}` : ""}${
          typeof s.weight === "number" ? ` • weight ${Math.round(s.weight * 100)}%` : ""
        }`;
        drawLine(line, { color: "muted" });
      }
    } else {
      drawLine("No section scores.", { color: "muted" });
    }
    y -= 10;

    drawLine("Answers", { bold: true, size: 14 });
    y -= 4;

    for (const section of attempt.quiz.sections) {
      drawLine(`${section.order}. ${section.title}`, { bold: true, size: 12 });
      for (const question of section.questions) {
        const selectedChoiceId = answerByQuestionId.get(question.id);
        const selectedChoice = selectedChoiceId
          ? question.choices.find((c) => c.id === selectedChoiceId)
          : undefined;

        drawLine(`${section.order}.${question.order} ${question.prompt}`, { size: 10 });
        drawLine(
          `Selected: ${selectedChoice?.label ?? "-"} (${toText(selectedChoice?.value)})`,
          { size: 10, color: "muted" }
        );
        y -= 4;
      }
      y -= 8;
    }

    const pdfBytes = await pdf.save();

    const filename = `quiz-attempt-${attempt.id}.pdf`;
    const blob = new Blob([pdfBytes as unknown as BlobPart], {
      type: "application/pdf",
    });
    return new Response(blob, {
      headers: {
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    const status = message.includes("Admin") || message.includes("token") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

