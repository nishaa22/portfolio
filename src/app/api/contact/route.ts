import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  inquiryType?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name =
    typeof body.name === "string" ? sanitizeSingleLine(body.name) : "";
  const email =
    typeof body.email === "string" ? sanitizeSingleLine(body.email) : "";
  const phone =
    typeof body.phone === "string" ? sanitizeSingleLine(body.phone) : "";
  const inquiryType =
    typeof body.inquiryType === "string" && body.inquiryType.trim()
      ? sanitizeSingleLine(body.inquiryType)
      : "Portfolio Inquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return Response.json(
      { error: "Please enter a name between 2 and 100 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return Response.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    return Response.json(
      { error: "Please enter a valid phone number (7–20 digits)." },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 3000) {
    return Response.json(
      { error: "Please enter a message between 5 and 3000 characters." },
      { status: 400 }
    );
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!smtpUser || !smtpPass) {
    return Response.json(
      {
        error:
          "SMTP credentials are not configured. Set SMTP_USER and SMTP_PASS in .env.local.",
      },
      { status: 503 }
    );
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const parsedPort = Number(process.env.SMTP_PORT || 465);
  const smtpPort = Number.isFinite(parsedPort) ? parsedPort : 465;
  const smtpSecure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === "true"
    : smtpPort === 465;
  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeTopic = escapeHtml(inquiryType);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  try {
    await transporter.sendMail({
      from: `"${name.replace(/"/g, "")} via Portfolio" <${smtpUser}>`,
      to: recipient,
      replyTo: `${name} <${email}>`,
      subject: `[Portfolio · ${inquiryType}] New message from ${name}`,
      text: [
        `Topic: ${inquiryType}`,
        `From: ${name} <${email}>`,
        phone ? `Phone: ${phone}` : null,
        "",
        "Message:",
        message,
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; background: #F4F1EA; padding: 24px; color: #141B2D;">
          <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid rgba(20,27,45,0.12); border-radius: 16px; overflow: hidden;">
            <div style="background: #141B2D; color: #F4F1EA; padding: 20px 24px; border-bottom: 3px solid #FF5A4E;">
              <div style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #FF5A4E; font-weight: 700;">
                Portfolio Contact Form
              </div>
              <h2 style="margin: 6px 0 0; font-size: 20px; color: #F4F1EA;">
                ${safeTopic}
              </h2>
            </div>
            <div style="padding: 24px;">
              <p style="margin: 0 0 8px; font-size: 14px;">
                <strong>Sender:</strong> ${safeName}
              </p>
              <p style="margin: 0 0 ${phone ? "8px" : "18px"}; font-size: 14px;">
                <strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #FF5A4E;">${safeEmail}</a>
              </p>
              ${
                phone
                  ? `<p style="margin: 0 0 18px; font-size: 14px;"><strong>Phone:</strong> ${safePhone}</p>`
                  : ""
              }
              <div style="background: #F4F1EA; border-left: 3px solid #FF5A4E; border-radius: 8px; padding: 14px 16px; font-size: 14px; line-height: 1.6;">
                ${safeMessage}
              </div>
            </div>
          </div>
        </div>
      `,
    });

    return Response.json(
      { ok: true, message: "Your message has been sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send contact email via SMTP:", error);
    return Response.json(
      {
        error:
          "Could not send email via SMTP. Please verify SMTP credentials or try again later.",
      },
      { status: 500 }
    );
  }
}
