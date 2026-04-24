// ─── Shared styles ───────────────────────────────────────────────────────────

const baseStyles = `
  body { margin: 0; padding: 0; background-color: #f8fafc; font-family: 'Helvetica Neue', Arial, sans-serif; }
  .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; }
  .header { background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #2563eb 100%); padding: 32px 40px; text-align: center; }
  .header h1 { color: #ffffff; font-size: 22px; margin: 0; font-weight: 700; }
  .header .badge { display: inline-block; background: rgba(255,255,255,0.15); color: #f97316; font-size: 12px; padding: 4px 12px; border-radius: 20px; margin-bottom: 12px; }
  .body { padding: 32px 40px; }
  .body h2 { color: #0f172a; font-size: 18px; margin: 0 0 20px 0; }
  .field { margin-bottom: 16px; }
  .field .label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
  .field .value { font-size: 15px; color: #0f172a; }
  .message-box { background: #f8fafc; border-left: 3px solid #2563eb; padding: 16px; border-radius: 0 8px 8px 0; margin: 20px 0; }
  .message-box p { margin: 0; color: #334155; font-size: 14px; line-height: 1.6; }
  .divider { height: 1px; background: #e2e8f0; margin: 24px 0; }
  .footer { padding: 24px 40px; background: #f8fafc; text-align: center; }
  .footer p { color: #94a3b8; font-size: 12px; margin: 0; }
  .tag { display: inline-block; background: #eff6ff; color: #2563eb; font-size: 13px; padding: 4px 10px; border-radius: 6px; margin: 2px; }
  .cta { display: inline-block; background: #2563eb; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; margin-top: 16px; }
`;

function wrapEmail(content: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>${baseStyles}</style>
</head>
<body>
  <div style="padding: 24px 16px;">
    <div class="container">
      ${content}
    </div>
  </div>
</body>
</html>`;
}

// ─── Subject line helpers ────────────────────────────────────────────────────

const subjectLabels: Record<string, string> = {
  general: "General Inquiry",
  demo: "Demo Request",
  support: "Technical Support",
  partnership: "Partnership Opportunity",
};

// ─── Contact Form: Notification to team ──────────────────────────────────────

export function contactNotificationEmail(data: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  const subjectLabel = subjectLabels[data.subject] || data.subject;

  return {
    subject: `New Contact: ${subjectLabel} from ${data.name}`,
    html: wrapEmail(`
      <div class="header">
        <div class="badge">New Contact Submission</div>
        <h1>${subjectLabel}</h1>
      </div>
      <div class="body">
        <h2>Contact Details</h2>
        <div class="field">
          <div class="label">Name</div>
          <div class="value">${data.name}</div>
        </div>
        <div class="field">
          <div class="label">Email</div>
          <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
        </div>
        ${data.company ? `
        <div class="field">
          <div class="label">Company</div>
          <div class="value">${data.company}</div>
        </div>` : ""}
        ${data.phone ? `
        <div class="field">
          <div class="label">Phone</div>
          <div class="value"><a href="tel:${data.phone}">${data.phone}</a></div>
        </div>` : ""}
        <div class="divider"></div>
        <h2>Message</h2>
        <div class="message-box">
          <p>${data.message.replace(/\n/g, "<br>")}</p>
        </div>
        <a href="mailto:${data.email}?subject=Re: ${subjectLabel}" class="cta">Reply to ${data.name}</a>
      </div>
      <div class="footer">
        <p>RIA 4.0 Lead Capture System &middot; ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}</p>
      </div>
    `),
  };
}

// ─── Contact Form: Confirmation to sender ────────────────────────────────────

export function contactConfirmationEmail(data: {
  name: string;
  subject: string;
}) {
  const subjectLabel = subjectLabels[data.subject] || data.subject;

  return {
    subject: `We received your message — RIA 4.0`,
    html: wrapEmail(`
      <div class="header">
        <div class="badge">Message Received</div>
        <h1>Thank you, ${data.name}!</h1>
      </div>
      <div class="body">
        <p style="color: #334155; font-size: 15px; line-height: 1.7;">
          We've received your <strong>${subjectLabel.toLowerCase()}</strong> message and our team will get back to you within <strong>24 hours</strong>.
        </p>
        <p style="color: #334155; font-size: 15px; line-height: 1.7;">
          In the meantime, feel free to explore our solutions:
        </p>
        <div style="text-align: center; margin: 24px 0;">
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || "https://ria40.com"}/solutions" class="cta">Explore Our Solutions</a>
        </div>
        <div class="divider"></div>
        <p style="color: #64748b; font-size: 13px;">
          If you need immediate assistance, contact us at <a href="mailto:contact@ria40.com">contact@ria40.com</a>.
        </p>
      </div>
      <div class="footer">
        <p>&copy; ${new Date().getFullYear()} RIA 4.0 by VIC Advanced Tech. All rights reserved.</p>
      </div>
    `),
  };
}

// ─── Demo Request: Notification to team ──────────────────────────────────────

export function demoNotificationEmail(data: {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobTitle: string;
  phone?: string;
  companySize: string;
  products: string[];
  message?: string;
}) {
  const productLabels: Record<string, string> = {
    "ria-repository": "RIA 4.0 Framework",
    "ria-tim": "RIA 4.0 TIM",
    "ria-scan": "RIA 4.0 Scan",
  };

  return {
    subject: `Demo Request: ${data.firstName} ${data.lastName} at ${data.company}`,
    html: wrapEmail(`
      <div class="header">
        <div class="badge">New Demo Request</div>
        <h1>${data.firstName} ${data.lastName}</h1>
      </div>
      <div class="body">
        <h2>Contact Information</h2>
        <div class="field">
          <div class="label">Full Name</div>
          <div class="value">${data.firstName} ${data.lastName}</div>
        </div>
        <div class="field">
          <div class="label">Email</div>
          <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
        </div>
        <div class="field">
          <div class="label">Company</div>
          <div class="value">${data.company}</div>
        </div>
        <div class="field">
          <div class="label">Job Title</div>
          <div class="value">${data.jobTitle}</div>
        </div>
        ${data.phone ? `
        <div class="field">
          <div class="label">Phone</div>
          <div class="value"><a href="tel:${data.phone}">${data.phone}</a></div>
        </div>` : ""}
        <div class="field">
          <div class="label">Company Size</div>
          <div class="value">${data.companySize} employees</div>
        </div>

        <div class="divider"></div>

        <h2>Products of Interest</h2>
        <div style="margin-bottom: 16px;">
          ${data.products.map((p) => `<span class="tag">${productLabels[p] || p}</span>`).join(" ")}
        </div>

        ${data.message ? `
        <div class="divider"></div>
        <h2>Additional Information</h2>
        <div class="message-box">
          <p>${data.message.replace(/\n/g, "<br>")}</p>
        </div>` : ""}

        <a href="mailto:${data.email}?subject=Your RIA 4.0 Demo" class="cta">Schedule Demo with ${data.firstName}</a>
      </div>
      <div class="footer">
        <p>RIA 4.0 Lead Capture System &middot; ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}</p>
      </div>
    `),
  };
}

// ─── Demo Request: Confirmation to sender ────────────────────────────────────

export function demoConfirmationEmail(data: {
  firstName: string;
}) {
  return {
    subject: `Your demo request has been received — RIA 4.0`,
    html: wrapEmail(`
      <div class="header">
        <div class="badge">Demo Request Confirmed</div>
        <h1>Thank you, ${data.firstName}!</h1>
      </div>
      <div class="body">
        <p style="color: #334155; font-size: 15px; line-height: 1.7;">
          We've received your demo request and a member of our team will reach out within <strong>24 hours</strong> to schedule a personalized walkthrough of the RIA 4.0 platform.
        </p>
        <p style="color: #334155; font-size: 15px; line-height: 1.7;">
          Your demo will include:
        </p>
        <ul style="color: #334155; font-size: 14px; line-height: 2;">
          <li>Live platform walkthrough with real data</li>
          <li>Q&A session with our product team</li>
          <li>Custom recommendations for your industry</li>
        </ul>
        <div style="text-align: center; margin: 24px 0;">
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || "https://ria40.com"}/solutions" class="cta">Explore Our Solutions</a>
        </div>
        <div class="divider"></div>
        <p style="color: #64748b; font-size: 13px;">
          If you need to reschedule or have questions, reply to this email or contact us at <a href="mailto:contact@ria40.com">contact@ria40.com</a>.
        </p>
      </div>
      <div class="footer">
        <p>&copy; ${new Date().getFullYear()} RIA 4.0 by VIC Advanced Tech. All rights reserved.</p>
      </div>
    `),
  };
}
