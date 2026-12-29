import { SITE_FAQS, answerQuestion } from "../../src/lib/faq.js";
import { getOverlay } from "./supabase.js";

const DEFAULT_CHAT = {
  greeting:
    "Xin chào, mình là trợ lý Xây Dựng Trung Nguyễn. Bạn hỏi về giá xây nhà, khảo sát hoặc khu vực thi công nhé.",
  fallback:
    "Mình chưa khớp được câu hỏi này với thông tin trên website. Bạn gọi 0767 135 189 – 0977 359 439 hoặc nhắn Zalo để được tư vấn trực tiếp.",
  notifyEmail: "butphamarketing@gmail.com",
};

export async function loadChatContext() {
  try {
    const overlay = await getOverlay();
    const faqs = Array.isArray(overlay?.faqs) && overlay.faqs.length ? overlay.faqs : SITE_FAQS;
    const chat = { ...DEFAULT_CHAT, ...(overlay?.chat && typeof overlay.chat === "object" ? overlay.chat : {}) };
    return { faqs, chat };
  } catch {
    return { faqs: SITE_FAQS, chat: { ...DEFAULT_CHAT } };
  }
}

export function buildAutoReplies({ text, faqs, chat, first }) {
  const hit = answerQuestion(text, faqs);
  const ack = first
    ? "Cảm ơn bạn đã nhắn tin cho Xây Dựng Trung Nguyễn. Mình đã ghi nhận nội dung."
    : "Đã nhận thêm tin nhắn của bạn.";
  const answer = hit?.a || chat.fallback || DEFAULT_CHAT.fallback;
  const follow =
    "Nhân viên sẽ phản hồi ngay trên khung chat này. Nếu cần gấp, gọi 0767 135 189 – 0977 359 439 hoặc nhắn Zalo.";
  return first ? [ack, answer, follow] : [ack, answer];
}

export function notifyEmailFrom(chat) {
  const fromChat = String(chat?.notifyEmail || "").trim();
  const fromEnv = String(process.env.CHAT_NOTIFY_EMAIL || "").trim();
  return fromChat || fromEnv || DEFAULT_CHAT.notifyEmail;
}
