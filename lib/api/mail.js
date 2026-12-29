import { env } from "./env.js";

const DEFAULT_TO = "butphamarketing@gmail.com";

function notifyTo(explicit) {
  return String(explicit || env("CHAT_NOTIFY_EMAIL") || DEFAULT_TO).trim() || DEFAULT_TO;
}

function smtpConfig() {
  const user = env("GMAIL_USER") || env("SMTP_USER");
  const pass = env("GMAIL_APP_PASSWORD") || env("SMTP_PASS");
  if (!user || !pass) return null;
  return {
    host: env("SMTP_HOST", "smtp.gmail.com"),
    port: Number(env("SMTP_PORT", "465")) || 465,
    secure: env("SMTP_SECURE", "true") !== "false",
    user,
    pass,
    from: env("SMTP_FROM") || user,
  };
}

async function sendSmtp({ to, subject, text, html }) {
  const cfg = smtpConfig();
  if (!cfg) return null;
  const nodemailer = await import("nodemailer");
  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
  });
  await transporter.sendMail({
    from: `"Xây Dựng Trung Nguyễn" <${cfg.from}>`,
    to,
    subject,
    text,
    html,
  });
  return { ok: true, via: "smtp" };
}

async function sendResend({ to, subject, text, html }) {
  const key = env("RESEND_API_KEY");
  if (!key) return null;
  const from = env("RESEND_FROM", "Xay Dung Trung Nguyen <beth.t@example.com>");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text, html }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Resend ${res.status}`);
  return { ok: true, via: "resend" };
}

async function sendFlowForm({ to, subject, text, fields }) {
  const res = await fetch(`https://flowform.to/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: subject,
      _gotcha: "",
      message: text,
      ...fields,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data?.message || `FlowForm ${res.status}`);
  }
  return { ok: true, via: "flowform", detail: data?.message || "" };
}

async function sendFormSubmit({ to, subject, text, fields }) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    },
    body: JSON.stringify({
      _subject: subject,
      _template: "table",
      _captcha: "false",
      message: text,
      ...fields,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === "false" || data.success === false) {
    throw new Error(data?.message || `FormSubmit ${res.status}`);
  }
  return { ok: true, via: "formsubmit", detail: data?.message || "" };
}

export async function sendChatNotify({ to, thread, message }) {
  const target = notifyTo(to);
  const name = thread.name || "Khách website";
  const phone = thread.phone || "Chưa để lại SĐT";
  const subject = `Chat mới từ ${name} — Xây Dựng Trung Nguyễn`;
  const text = [
    "Có tin nhắn mới trên khung chat website Xây Dựng Trung Nguyễn.",
    `Khách: ${name}`,
    `SĐT: ${phone}`,
    `Nội dung: ${message}`,
    `Mã hội thoại: ${thread.id}`,
    "Vào /adminbp/chat để phản hồi.",
  ].join("\n");
  const html = `
    <p>Có tin nhắn mới trên khung chat website <strong>Xây Dựng Trung Nguyễn</strong>.</p>
    <p><strong>Khách:</strong> ${escapeHtml(name)}<br/>
    <strong>SĐT:</strong> ${escapeHtml(phone)}<br/>
    <strong>Nội dung:</strong> ${escapeHtml(message)}</p>
    <p>Mã hội thoại: ${escapeHtml(thread.id)}</p>
    <p>Vào trang quản trị mục Chat để phản hồi.</p>
  `;
  const fields = {
    name,
    phone,
    threadId: thread.id,
    customerMessage: message,
  };

  const errors = [];
  const attempts = [
    () => sendSmtp({ to: target, subject, text, html }),
    () => sendResend({ to: target, subject, text, html }),
    () => sendFlowForm({ to: target, subject, text, fields }),
    () => sendFormSubmit({ to: target, subject, text, fields }),
  ];
  for (const attempt of attempts) {
    try {
      const result = await Promise.race([
        attempt(),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Hết thời gian gửi email")), 8000)),
      ]);
      if (result) return { ...result, to: target, at: new Date().toISOString() };
    } catch (error) {
      errors.push(error.message || String(error));
    }
  }
  return {
    ok: false,
    via: "none",
    to: target,
    at: new Date().toISOString(),
    error: errors.join(" | ") || "Chưa gửi được email",
  };
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function mailConfigured() {
  return Boolean(smtpConfig() || env("RESEND_API_KEY"));
}
