import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { resend, EMAIL_FROM, EMAIL_TO } from "@/lib/resend";
import {
  contactNotificationEmail,
  contactConfirmationEmail,
} from "@/lib/email-templates";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // ── Store lead in database ───────────────────────────────────────────────
    const lead = await prisma.contactLead.create({
      data: { name, email, company, phone, subject, message },
    });

    console.log("Contact lead stored:", lead.id);

    // ── Update visitor profile for progressive profiling ─────────────────────
    const cookieStore = await cookies();
    const visitorId = cookieStore.get("vid")?.value;
    if (visitorId) {
      await prisma.visitorProfile.upsert({
        where: { visitorId },
        update: {
          email,
          name,
          company: company || undefined,
          phone: phone || undefined,
          formSubmits: { increment: 1 },
          lastSeenAt: new Date(),
        },
        create: {
          visitorId,
          email,
          name,
          company,
          phone,
          formSubmits: 1,
        },
      });
    }

    // ── Send emails ──────────────────────────────────────────────────────────
    const notification = contactNotificationEmail({
      name,
      email,
      company,
      phone,
      subject,
      message,
    });
    const confirmation = contactConfirmationEmail({ name, subject });

    const [notifResult, confirmResult] = await Promise.allSettled([
      resend.emails.send({
        from: EMAIL_FROM,
        to: EMAIL_TO,
        replyTo: email,
        subject: notification.subject,
        html: notification.html,
      }),
      resend.emails.send({
        from: EMAIL_FROM,
        to: email,
        subject: confirmation.subject,
        html: confirmation.html,
      }),
    ]);

    console.log("Contact — notification:", notifResult);
    console.log("Contact — confirmation:", confirmResult);

    if (notifResult.status === "rejected") {
      console.error("Notification email failed:", notifResult.reason);
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully", leadId: lead.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
