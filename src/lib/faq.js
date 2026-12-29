export const SITE_FAQS = [
  {
    q: "Xây nhà trọn gói giá bao nhiêu?",
    a: "Giá tham khảo xây nhà trọn gói là 5.950.000đ/m². Đơn giá thực tế phụ thuộc diện tích, số tầng, hiện trạng và vật tư. Gọi 0767 135 189 để được khảo sát và báo giá chi tiết.",
    keys: ["trọn gói", "tron goi", "giá xây", "gia xay", "5.950", "5950", "bao nhiêu tiền", "chi phí xây"],
  },
  {
    q: "Xây phần thô giá bao nhiêu?",
    a: "Giá tham khảo xây phần thô là 3.950.000đ/m², gồm kết cấu móng, khung, mái và điện nước âm tường. Hạng mục như móng cọc hoặc tầng hầm được tính riêng sau khảo sát.",
    keys: ["phần thô", "phan tho", "3.950", "3950"],
  },
  {
    q: "Thi công hoàn thiện giá bao nhiêu?",
    a: "Giá tham khảo thi công hoàn thiện từ 1.300.000đ/m², phù hợp nhà đã có phần thô. Gồm điện nước hoàn thiện, sơn, lát, ốp. Vật tư cụ thể sẽ chốt sau khi xem hiện trạng.",
    keys: ["hoàn thiện", "hoan thien", "1.300", "1300"],
  },
  {
    q: "Có nhận sửa chữa, cải tạo nhà không?",
    a: "Có. Trung Nguyễn nhận sửa chữa nhà, cải tạo nâng cấp, cơi nới, nâng tầng và làm mới nhà hiện hữu tại TP.HCM và khu vực lân cận.",
    keys: ["sửa chữa", "sua chua", "cải tạo", "cai tao", "nâng tầng", "nang tang", "cơi nới"],
  },
  {
    q: "Khảo sát nhà có mất phí không?",
    a: "Khảo sát nhà được hỗ trợ theo lịch hẹn. Bạn để lại số điện thoại hoặc gọi 0767 135 189 – 0767 418 144 để đặt lịch.",
    keys: ["khảo sát", "khao sat", "miễn phí", "mien phi", "đặt lịch", "dat lich"],
  },
  {
    q: "Thi công ở những khu vực nào?",
    a: "Nhận việc tại TP.HCM và khu vực lân cận như Dĩ An, Bình Dương, Đồng Nai. Gọi hotline để xác nhận địa điểm công trình.",
    keys: ["khu vực", "khu vuc", "ở đâu", "o dau", "dĩ an", "di an", "bình dương", "đồng nai", "tphcm", "hồ chí minh"],
  },
  {
    q: "Văn phòng ở đâu?",
    a: "Văn phòng tại 27/5 An Bình, phường Dĩ An, TP.HCM.",
    keys: ["địa chỉ", "dia chi", "văn phòng", "van phong", "ở đâu", "o dau"],
  },
  {
    q: "Liên hệ bằng cách nào?",
    a: "Hotline 0767 135 189 – 0767 418 144. Zalo: https://zalo.me/0767135189. Bạn cũng có thể để lại thông tin ở trang Liên hệ để được gọi lại.",
    keys: ["liên hệ", "lien he", "hotline", "số điện thoại", "zalo", "gọi"],
  },
  {
    q: "Có thiết kế nhà không?",
    a: "Có. Trung Nguyễn tư vấn thiết kế kiến trúc và công năng theo nhu cầu, ngân sách, rồi thi công theo hồ sơ đã chốt.",
    keys: ["thiết kế", "thiet ke", "bản vẽ", "ban ve", "kiến trúc"],
  },
  {
    q: "Làm việc vào giờ nào?",
    a: "Có thể gọi hotline hoặc nhắn Zalo để đặt lịch khảo sát. Đội ngũ sẽ xác nhận khung giờ phù hợp với bạn.",
    keys: ["giờ", "gio", "làm việc", "lam viec", "mấy giờ"],
  },
];

function fold(text = "") {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

export function answerQuestion(input = "", faqs = SITE_FAQS) {
  const raw = String(input || "").trim();
  if (!raw) return null;
  const hay = fold(raw);
  let best = null;
  let score = 0;
  for (const item of faqs || SITE_FAQS) {
    let hit = 0;
    if (fold(item.q).includes(hay) || hay.includes(fold(item.q))) hit += 4;
    for (const key of item.keys) {
      if (hay.includes(fold(key))) hit += 2;
    }
    if (hit > score) {
      score = hit;
      best = item;
    }
  }
  if (best && score >= 2) return best;
  return null;
}
