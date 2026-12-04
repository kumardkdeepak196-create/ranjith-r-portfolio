import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            "Too many requests received. Please wait a few minutes or email directly.",
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as ContactPayload;

    // Honeypot check: quietly reject bots without disclosing validation internals
    const honeypot = sanitizeText(body.website, 120);
    if (honeypot.length > 0) {
      return NextResponse.json(
        {
          delivered: false,
          message: "Submission rejected by spam filter.",
        },
        { status: 400 }
      );
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const company = sanitizeText(body.company, 120);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 4000);

    if (fullName.length < 2) {
      return NextResponse.json(
        { delivered: false, message: "Full name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { delivered: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3) {
      return NextResponse.json(
        { delivered: false, message: "Subject must be at least 3 characters." },
        { status: 400 }
      );
    }

    if (message.length < 15) {
      return NextResponse.json(
        { delivered: false, message: "Message must be at least 15 characters." },
        { status: 400 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL || portfolioData.contact.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "portfolio@ranjithr.com";

    const textBody = [
      `New portfolio inquiry from ${fullName}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    // Option 1: Resend API
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            delivered: false,
            message:
              "Email provider returned an error while sending your message. Please email directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          delivered: true,
          message: "Thank you — your message has been delivered to Ranjith R.",
        },
        { status: 200 }
      );
    }

    // Option 2: SMTP via Nodemailer
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${fullName}" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
      });

      return NextResponse.json(
        {
          delivered: true,
          message: "Thank you — your message has been delivered to Ranjith R.",
        },
        { status: 200 }
      );
    }

    // No email delivery credentials configured — never simulate success
    return NextResponse.json(
      {
        delivered: false,
        configured: false,
        fallbackEmail: portfolioData.contact.email,
        message: `Email delivery credentials are not yet configured on this server. Please email ${portfolioData.contact.email} directly using the button below.`,
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }
}
