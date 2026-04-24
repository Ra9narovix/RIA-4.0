import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { resend, EMAIL_FROM, EMAIL_TO } from "@/lib/resend";
import {
  demoNotificationEmail,
  demoConfirmationEmail,
} from "@/lib/email-templates";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      company,
      jobTitle,
      phone,
      companySize,
      products,
      message,
    } = body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !company ||
      !jobTitle ||
      !companySize
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one product" },
        { status: 400 }
      );
    }

    // ── Store lead in database ───────────────────────────────────────────────
    const lead = await prisma.demoLead.create({
      data: {
        firstName,
        lastName,
        email,
        company,
        jobTitle,
        phone,
        companySize,
        products,
        message,
      },
    });

    console.log("Demo lead stored:", lead.id);

    // ── Update visitor profile for progressive profiling ─────────────────────
    const cookieStore = await cookies();
    const visitorId = cookieStore.get("vid")?.value;
    if (visitorId) {
      await prisma.visitorProfile.upsert({
        where: { visitorId },
        update: {
          email,
          name: `${firstName} ${lastName}`,
          company,
          phone: phone || undefined,
          jobTitle,
          companySize,
          formSubmits: { increment: 1 },
          lastSeenAt: new Date(),
        },
        create: {
          visitorId,
          email,
          name: `${firstName} ${lastName}`,
          company,
          phone,
          jobTitle,
          companySize,
          formSubmits: 1,
        },
      });
    }

    // ── Send emails ──────────────────────────────────────────────────────────
    const notification = demoNotificationEmail({
      firstName,
      lastName,
      email,
      company,
      jobTitle,
      phone,
      companySize,
      products,
      message,
    });
    const confirmation = demoConfirmationEmail({ firstName });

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

    console.log("Demo — notification:", notifResult);
    console.log("Demo — confirmation:", confirmResult);

    if (notifResult.status === "rejected") {
      console.error("Notification email failed:", notifResult.reason);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Demo request submitted successfully",
        leadId: lead.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Demo API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
