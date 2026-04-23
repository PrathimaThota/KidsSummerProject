import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const GMAIL_APP_PASSWORD_HELP =
  "Gmail rejected the login. Use your full Gmail address as SMTP_USER and an App Password as SMTP_PASS " +
  "(Google Account → Security → 2-Step Verification ON → App passwords). " +
  "Paste the 16-character password with or without spaces; spaces are stripped automatically. " +
  "Do not use your normal Gmail password. " +
  "https://support.google.com/mail/?p=BadCredentials";

function normalizeSmtpPass(pass: string): string {
  return pass.replace(/\s+/g, "");
}

function createMailTransporter(): nodemailer.Transporter {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER?.trim();
  const pass = normalizeSmtpPass(process.env.SMTP_PASS ?? "");

  const useGmail =
    process.env.SMTP_SERVICE?.toLowerCase() === "gmail" ||
    host?.toLowerCase() === "smtp.gmail.com";

  if (useGmail && user && pass) {
    return nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
  }

  if (!host || !user || !pass) {
    throw new Error("SMTP_HOST, SMTP_USER, and SMTP_PASS are required.");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });
}

function formatSmtpError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  if (/535|BadCredentials|Invalid login/i.test(raw)) {
    if (/gmail|gsmtp/i.test(raw)) {
      return `${raw}\n\n${GMAIL_APP_PASSWORD_HELP}`;
    }
    return `${raw}\n\nCheck SMTP_USER and SMTP_PASS (use an app password if your provider requires it).`;
  }
  return raw;
}

type SendAssignmentBody = {
  toEmail?: string;
  studentName?: string;
  rollNumber?: string;
  grade?: string;
  subject?: string;
  batchTitle?: string;
  attachments?: Array<{
    filename?: string;
    pdfBase64?: string;
  }>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SendAssignmentBody;
    const { toEmail, studentName, rollNumber, grade, subject, batchTitle, attachments } =
      body;

    if (!toEmail || !grade || !subject || !batchTitle || !attachments?.length) {
      return NextResponse.json(
        { error: "Missing required fields for email delivery." },
        { status: 400 },
      );
    }

    const from =
      process.env.SMTP_FROM?.trim() ?? process.env.SMTP_USER?.trim() ?? "";

    if (!from || !process.env.SMTP_USER?.trim() || !normalizeSmtpPass(process.env.SMTP_PASS ?? "")) {
      return NextResponse.json(
        {
          error:
            "Email not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and SMTP_FROM in .env.local.",
        },
        { status: 500 },
      );
    }

    const transporter = createMailTransporter();

    const validAttachments = attachments.filter(
      (item) => item.filename && item.pdfBase64,
    ) as Array<{ filename: string; pdfBase64: string }>;
    if (validAttachments.length === 0) {
      return NextResponse.json(
        { error: "No valid PDF attachments were provided." },
        { status: 400 },
      );
    }

    await transporter.sendMail({
      from,
      to: toEmail,
      subject: `Summer Assignment - ${grade} ${subject} (${batchTitle})`,
      text: `Please find attached ${batchTitle} for Grade ${grade} - ${subject}.

Student: ${studentName || "N/A"}
Roll Number: ${rollNumber || "N/A"}
`,
      attachments: validAttachments.map((attachment) => ({
        filename: attachment.filename,
        content: Buffer.from(attachment.pdfBase64, "base64"),
        contentType: "application/pdf",
      })),
    });

    return NextResponse.json({ message: "Assignment email sent successfully." });
  } catch (error) {
    return NextResponse.json(
      { error: formatSmtpError(error) },
      { status: 500 },
    );
  }
}
