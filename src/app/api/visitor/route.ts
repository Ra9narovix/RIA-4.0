import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { randomUUID } from "crypto";

// GET /api/visitor — get or create visitor, return known profile data
export async function GET() {
  try {
    const cookieStore = await cookies();
    let visitorId = cookieStore.get("vid")?.value;
    let profile = null;

    if (visitorId) {
      profile = await prisma.visitorProfile.findUnique({
        where: { visitorId },
      });

      // Track page view
      if (profile) {
        await prisma.visitorProfile.update({
          where: { visitorId },
          data: {
            pageViews: { increment: 1 },
            lastSeenAt: new Date(),
          },
        });
      }
    }

    // Create a new visitor ID if none exists
    if (!visitorId) {
      visitorId = randomUUID();
    }

    const response = NextResponse.json({
      visitorId,
      profile: profile
        ? {
            email: profile.email,
            name: profile.name,
            company: profile.company,
            phone: profile.phone,
            jobTitle: profile.jobTitle,
            companySize: profile.companySize,
            formSubmits: profile.formSubmits,
          }
        : null,
    });

    // Set cookie for 1 year
    response.cookies.set("vid", visitorId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Visitor API error:", error);
    return NextResponse.json({ visitorId: null, profile: null });
  }
}
