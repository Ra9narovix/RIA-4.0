import { Resend } from "resend";

// Initialize Resend client
// In production, set RESEND_API_KEY in your .env.local file
// Get your API key at https://resend.com/api-keys
export const resend = new Resend(process.env.RESEND_API_KEY);

// Default sender — use your verified domain in production
// During development, Resend provides: onboarding@resend.dev
export const EMAIL_FROM =
  process.env.EMAIL_FROM || "RIA 4.0 <onboarding@resend.dev>";

// Where notification emails are sent (your sales/support team)
export const EMAIL_TO = process.env.EMAIL_TO || "delivered@resend.dev";
