import { SITE_FAQS } from "./faq.js";
import { FEATURED_PHOTOS, SITE_PHOTOS } from "./sitePhotos.js";

export const defaultNav = [
  { to: "/", label: "Trang chủ" },
  { to: "/gioi-thieu", label: "Giới thiệu" },
  { to: "/dich-vu", label: "Dịch vụ", menu: true },
  { to: "/mau-nha", label: "Công trình" },
  { to: "/bao-gia", label: "Báo giá" },
  { to: "/tin-tuc", label: "Tin tức" },
  { to: "/thuoc-lo-ban", label: "Thước lỗ ban" },
  { to: "/hoi-dap", label: "Hỏi đáp" },
  { to: "/lien-he", label: "Liên hệ" },
];

export const defaultFaqs = SITE_FAQS.map((item) => ({
  q: item.q,
  a: item.a,
  keys: [...(item.keys || [])],
}));

export const defaultShowcase = FEATURED_PHOTOS.map((item) => ({
  src: item.src,
  title: item.title,
  cat: item.cat,
  place: "TP.HCM",
}));

export const defaultAlbum = SITE_PHOTOS.map((item) => ({
  src: item.src,
  title: item.title,
  cat: item.cat,
  place: "TP.HCM",
}));

export const defaultPriceBoard = {
  kicker: "Báo giá xây dựng",
  title: "Bảng báo giá – Xây dựng Trung Nguyễn",
  lead: "Chi phí minh bạch – Giải pháp phù hợp cho mọi công trình",
  note: "Đơn giá mang tính tham khảo. Chi phí thực tế phụ thuộc diện tích, hiện trạng và vật tư.",
  cta: "Đăng ký tư vấn ngay",
};

export const defaultConsult = {
  image: "/cong-trinh/tn-39.jpg",
  imageAlt: "Không gian bếp và phòng khách sau hoàn thiện",
  kicker: "Giải pháp trọn gói",
  title: "Từ ý tưởng đến ngôi nhà",
  titleAccent: "hoàn thiện",
  lead: "Đồng hành cùng bạn trên hành trình kiến tạo không gian sống đúng nhu cầu, đúng ngân sách và bền vững theo thời gian.",
  formTitle: "Để lại thông tin tư vấn",
  formLead: "Nhận giải pháp phù hợp và báo giá chi tiết cho công trình của bạn.",
  needs: ["Thiết kế", "Xây dựng", "Cải tạo", "Báo giá", "Khác"],
  slots: ["08:00", "09:00", "10:00", "11:00", "13:30", "14:30", "15:30", "16:30"],
};

export const defaultCalc = {
  kicker: "Tính giá xây dựng",
  title: "Công cụ tính diện tích và chi phí xây dựng",
  note: "Quý khách vui lòng nhập đầy đủ thông tin bên dưới; hạng mục không có thì để trống. Nhập kích thước mặt sàn (không phải diện tích đất). Đơn giá phụ thuộc diện tích, quy mô, điều kiện thi công và chủng loại vật liệu. Kết quả chỉ mang tính tham khảo — để tư vấn chính xác vui lòng gọi",
  units: {
    tho: { tb: 3650000, kha: 3950000, plus: 4350000 },
    tron: { tb: 5550000, kha: 5950000, plus: 6950000 },
  },
};

export const defaultChat = {
  title: "Hỏi Trung Nguyễn",
  subtitle: "Trả lời tự động, nhân viên sẽ nhắn lại",
  greeting:
    "Xin chào, mình là trợ lý Xây Dựng Trung Nguyễn. Bạn hỏi về giá xây nhà, khảo sát hoặc khu vực thi công nhé.",
  fallback:
    "Mình chưa khớp được câu hỏi này với thông tin trên website. Bạn gọi 0767 135 189 – 0767 418 144 hoặc nhắn Zalo để được tư vấn trực tiếp.",
  notifyEmail: "butphamarketing@gmail.com",
};

export const defaultFaqBlock = {
  kicker: "Hỏi đáp",
  title: "Câu hỏi thường gặp",
  lead: "Gõ câu hỏi về giá, khảo sát, khu vực thi công. Trung Nguyễn trả lời theo thông tin đang công bố trên website.",
};

export const defaultLobanGuide = {
  kicker: "Hướng dẫn xem",
  title: "Cách dùng thước Lỗ Ban",
  lead: "Thước Lỗ Ban là cây thước do Lỗ Ban — tổ nghề mộc — đặt ra, dùng để chọn kích thước rơi vào cung cát khi làm cửa, bệ, bậc và nội thất. Trên thị trường Việt Nam, ba bản thông dụng nhất là 52.2cm, 42.9cm và 38.8cm.",
  items: [
    "52.2cm — thông thủy: đo khoảng rỗng như cửa đi, cửa sổ, cổng, giếng trời.",
    "42.9cm — dương trạch: đo khối đặc như bếp, bệ, bậc thềm, tường, móng.",
    "38.8cm — âm phần: đo đồ nội thất thờ cúng như bàn thờ, tủ thờ, khuôn khổ bài vị.",
  ],
  note: "Mỗi chu kỳ chia thành các cung tốt (cát) và xấu (hung), lặp lại liên tục theo chiều dài thước. Nên ưu tiên cửa chính, bệ bếp và bàn thờ; sai lệch thực tế khoảng vài milimet vẫn thường được chấp nhận.",
};

export const defaultKeywordPage = {
  kicker: "128 từ khóa",
  title: "Xây nhà, thiết kế, cải tạo — đúng việc Xây Dựng Trung Nguyễn làm",
  lead: "128 bài tin tức theo cụm gia chủ thường tìm: nhà tân cổ điển, xây phần thô, nhà trọn gói, cải tạo, báo giá và các nhu cầu tại Dĩ An — Thủ Đức, Bình Dương, Đồng Nai.",
};
