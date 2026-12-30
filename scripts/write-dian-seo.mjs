import { readFileSync, writeFileSync } from "node:fs";
import { KEYWORDS, keywordNewsSlug } from "../src/data/keywords.js";

const articlesPath = new URL("../src/data/keyword-articles.json", import.meta.url);
const newsPath = new URL("../src/data/keyword-news.json", import.meta.url);
const articles = JSON.parse(readFileSync(articlesPath, "utf8"));
const news = JSON.parse(readFileSync(newsPath, "utf8"));

const PHOTOS = {
  tho: ["/cong-trinh/tn-11.jpg", "/cong-trinh/tn-19.jpg", "/cong-trinh/tn-137.jpg", "/cong-trinh/tn-03.jpg"],
  sua: ["/cong-trinh/tn-04.jpg", "/cong-trinh/tn-175.jpg", "/cong-trinh/tn-164.jpg", "/cong-trinh/tn-158.jpg"],
  mai: ["/cong-trinh/tn-159.jpg", "/cong-trinh/tn-160.jpg", "/cong-trinh/tn-168.jpg", "/cong-trinh/tn-137.jpg"],
  ht: ["/cong-trinh/tn-39.jpg", "/cong-trinh/tn-73.jpg", "/cong-trinh/tn-144.jpg", "/cong-trinh/tn-162.jpg"],
};

const NAP =
  "Công ty TNHH Xây Dựng và Điện Lạnh Trung Nguyễn, văn phòng 27/5 An Bình, phường Dĩ An, TP.HCM. Hotline 0767 135 189 – 0767 418 144.";

const MORE = {
  "xây nhà trọn gói dĩ an": [
    "Gia chủ thường so ba báo giá trong một tuần. Hãy đưa cùng mặt bằng và cùng danh mục hoàn thiện cho từng bên. Bên nào không ghi mái, cửa hay chống thấm thì giá thấp hơn chưa nói lên điều gì.",
    "Trước ngày khởi công, thống nhất chỗ tập kết cát đá, giờ xe vào hẻm và người nhận nhật ký. Nhà sát nhau cần biên bản tường chung.",
    "Khi nhà đã lên tầng, đổi cầu thang hoặc nhà vệ sinh sẽ đục sàn. Công năng từng tầng phải chốt trên bản vẽ.",
  ],
  "sửa nhà dĩ an": [
    "Nên gửi trước ảnh chỗ dột, vết nứt và tủ điện. Kỹ thuật sẽ biết cần mang theo dụng cụ đo độ ẩm hay chỉ xem sơn tường.",
    "Nếu nhà đang cho thuê, thống nhất với người thuê về giờ cắt nước. Sửa xong một phòng rồi mới chuyển sang phòng kế sẽ ít xáo trộn hơn.",
    "Sau sửa chữa, chạy thử điện nước và xả nước nhà vệ sinh trước khi sơn hoàn thiện. Lỗi ống lộ ra lúc này vẫn còn dễ sửa.",
  ],
  "cải tạo nhà dĩ an": [
    "Cải tạo hay đụng hộp kỹ thuật cũ. Mở một đoạn tường kiểm tra ống và dây trước khi đập cả mảng sẽ tránh cắt nhầm điện nước.",
    "Nếu đổi vị trí bếp, phải tính lại đường thoát khói, cấp nước và ổ cắm. Bếp mới đẹp mà thiếu ổ cho bếp từ sẽ phải đục lại.",
    "Giữ lại cửa và gạch còn tốt nếu gia chủ muốn giảm chi phí. Dự toán nên tách phần tái sử dụng để hai bên cùng thấy.",
  ],
  "xây nhà phần thô dĩ an": [
    "Phần thô xong mà nền vệ sinh chưa đúng dốc thì đội hoàn thiện sẽ lát theo nền sai. Nghiệm thu dốc và cổ ống ngay khi còn thấy ống.",
    "Nên thống nhất cao độ nền trệt so với sân đường trước khi đổ nền. Nhà Dĩ An hay bị nước hắt vào nếu cốt thấp hơn hẻm.",
    "Khi giao phần thô cho đội khác hoàn thiện, bàn giao bản vẽ điện nước và ảnh ống. Thiếu hồ sơ này, thợ sau dễ khoan trúng ống.",
  ],
  "công ty xây dựng dĩ an": [
    "Hãy hỏi công ty đang có bao nhiêu công trình nhà ở, và xin địa chỉ một công trình để xem giờ đổ bê tông. Câu trả lời rõ thường đi với đội tự làm.",
    "Hợp đồng một trang không đủ cho nhà ở. Cần phụ lục vật tư, cách đo m², tiến độ và bảo hành.",
    "Người ký hợp đồng và người ra công trình nên được giới thiệu ngay từ đầu. Gia chủ cần biết gọi ai khi trời mưa ngập hố móng.",
  ],
  "xây nhà an bình dĩ an": [
    "An Bình có hẻm thông và hẻm cụt. Hẻm cụt khó quay xe ba gác, nên lịch giao thép phải chia nhỏ hơn.",
    "Nhà ống cũ thường dùng tường chung mỏng. Đào móng sát tường này cần chống đỡ và theo dõi vết nứt trong tuần đầu.",
    "Vì văn phòng ở gần, gia chủ có thể hẹn xem đất buổi sáng và nhận hướng xử lý hẻm ngay trong buổi khảo sát.",
  ],
  "sửa nhà tân đông hiệp dĩ an": [
    "Dãy trọ nên đánh số phòng trên dự toán. Quyết toán theo phòng sẽ rõ hơn một cục tổng cho cả dãy.",
    "Nhà gần khu sản xuất hay bụi. Sơn ngoài nên chọn thời điểm ít gió bụi, nếu không bề mặt dễ bám bẩn khi còn ướt.",
    "Điện nhà trọ cũ hay đi nổi và quá tải. Khi sửa, nên đưa về tủ riêng từng phòng để cắt điện bảo trì.",
  ],
  "xây nhà đông hòa dĩ an": [
    "Sau mưa, nên xem nước rút hướng nào trên thửa đất. Hướng rút nước quyết định cao độ nền và vị trí hố ga.",
    "Nhà cho thuê cần ổ cắm và đồng hồ nước tính từ bản vẽ. Gắn thêm sau khi tô tường sẽ phải cắt lại.",
    "Nếu đất chưa có tường rào, thống nhất mốc ranh với hàng xóm trước khi đào. Sai vài chục phân cũng thành tranh chấp.",
  ],
  "cải tạo nhà bình an dĩ an": [
    "Trước khi đập sàn gác cũ, kiểm tra dầm đỡ. Gác gỗ mục không được tận dụng làm sàn ở nếu đã võng.",
    "Cải tạo mặt bằng nên giữ một lối thoát hiểm tạm trong lúc thi công, nhất là nhà có người già.",
    "Sơn mới chỉ bền khi tường đã khô. Tường Bình An sát nhà bên hay ẩm chân, cần xử lý ẩm trước khi bả.",
  ],
  "xây nhà bình thắng dĩ an": [
    "Bình Thắng giáp trục đi Thủ Đức nên giờ cao điểm khó đưa xe vật tư. Lịch đổ bê tông nên tránh khung giờ kẹt xe nếu đường vào hẹp.",
    "Nhà mặt tiền kinh doanh cần tính biển hiệu, cửa cuốn và tải điện từ đầu. Thêm sau khi hoàn thiện sẽ đục mặt tiền.",
    "Gia chủ nên đối chiếu số tầng với quy hoạch thửa, không lấy nhà bên cạnh làm chuẩn.",
  ],
  "chống thấm sân thượng dĩ an": [
    "Chân đế bồn nước và cục nóng máy lạnh thường xuyên thủng lớp chống thấm. Khi làm lại mái, kê lại các chân đế trên gối đỡ, không đặt trực tiếp lên lớp mới.",
    "Phễu thoát phải thấp hơn mặt sàn hoàn thiện. Phễu cao hơn sàn thì nước đọng quanh miệng thu, lâu ngày vẫn thấm.",
    "Không phơi đồ hay đi lại nhiều trên lớp chống thấm khi chưa đủ thời gian bảo dưỡng theo vật liệu.",
  ],
  "chống thấm nhà vệ sinh dĩ an": [
    "Cửa nhà vệ sinh nên có gờ hoặc độ dốc để nước lau nhà không tràn ra phòng ngoài. Đây là lỗi hay bị bỏ khi chỉ thay gạch.",
    "Hộp gen đứng chung nhiều tầng cần kiểm tra ống trước khi đóng lại. Thấm hộp gen thường bị nhầm với thấm sàn.",
    "Sau khi dùng lại, theo dõi trần phòng dưới trong tuần đầu. Phát hiện sớm thì sửa ít tốn hơn khi đã ở vài tháng.",
  ],
  "nâng tầng nhà phố dĩ an": [
    "Trong lúc đục sàn mái, tầng dưới cần mái che tạm. Một trận mưa giữa ca đục có thể làm hỏng trần và đồ đạc.",
    "Cầu thang cũ phải kiểm tra bề rộng và độ dốc trước khi nối lên tầng mới. Thang quá dốc sẽ khó dùng cho người già.",
    "Không chất vật tư tầng mới lên sàn cũ quá tải. Thép và bao xi măng phải chia điểm kê theo hướng dẫn kỹ thuật.",
  ],
  "sửa nhà cấp 4 dĩ an": [
    "Nhà cấp 4 hay có nền đất hoặc nền gạch cũ không phẳng. Cán lại nền trước khi lát giúp cửa và tủ đứng vững.",
    "Mái tôn thấp làm phòng nóng. Khi sửa mái, cân nhắc thêm lớp chống nóng nếu gia đình ở cả ngày.",
    "Nếu tính nâng lầu sau này, nói rõ ngay lúc sửa cấp 4 để không làm móng và cột theo kiểu nhà một tầng.",
  ],
  "cải tạo nhà trọ dĩ an": [
    "Nên làm phòng mẫu trước, chốt vật tư rồi mới nhân ra các phòng còn lại. Cách này tránh mỗi phòng một kiểu cửa và ổ cắm.",
    "Lối để xe của người thuê phải giữ được trong lúc thi công. Mất chỗ để xe dễ làm người thuê trả phòng giữa chừng.",
    "Đồng hồ điện nước tách phòng giúp chủ nhà quản lý sau cải tạo. Đi chung một đồng hồ sẽ khó thu chi phí về sau.",
  ],
  "sửa mái tôn dĩ an": [
    "Vít mái nên dùng loại có đệm, siết vừa đủ. Siết quá làm rách tôn, siết lỏng thì gió tốc và dột quanh lỗ.",
    "Máng tôn đọng lá cây sau mưa. Khi sửa mái, thông máng và kiểm tra ống đứng luôn.",
    "Không đi trên mái tôn cũ đã rỉ. Tấm mục có thể thủng dưới chân người.",
  ],
  "nâng nền nhà dĩ an": [
    "Cửa đi và cửa sổ phải đo lại sau khi chốt cao độ nền mới. Nâng nền mà giữ nguyên bậc cửa cũ sẽ bị hụt hoặc kẹt.",
    "Ổ cắm thấp sát nền cũ có thể bị âm sau khi nâng. Điện phải nâng theo, không để ổ nằm sát mặt gạch mới.",
    "Sân trước nhà cũng cần dốc ra ngoài. Chỉ nâng nền trong nhà mà sân vẫn trũng thì nước vẫn đọng trước cửa.",
  ],
  "sửa nhà không phát sinh dĩ an": [
    "Chụp ảnh hiện trạng cùng gia chủ trước khi thợ vào. Ảnh có ngày giúp đối chiếu khi phát hiện thêm chỗ hỏng.",
    "Vật tư gia chủ tự mua phải ghi rõ trong dự toán phần nhân công. Tránh hiểu nhầm rằng giá đã gồm vật tư đó.",
    "Mỗi lần đổi ý về gạch hoặc sơn, cập nhật lại bảng. Đổi miệng rồi quyết toán theo bảng cũ sẽ cãi nhau.",
  ],
  "cải tạo mặt tiền nhà dĩ an": [
    "Giàn giáo mặt tiền phải có lưới hoặc biện pháp chống vật rơi. Nhà trong hẻm đông người qua lại càng cần che chắn.",
    "Dây điện mặt tiền và ống nước máy lạnh nên đi lại gọn khi làm mặt đứng. Để nguyên dây rối sẽ hỏng thẩm mỹ sau sơn.",
    "Màu sơn ngoài nên xem dưới nắng thật, không chỉ xem quạt màu trong nhà. Nắng Dĩ An làm màu nhìn khác lúc chiều.",
  ],
  "làm gác lửng nhà cấp 4 dĩ an": [
    "Lan can gác phải đủ cao và chắc. Gác thấp sát mái vẫn cần lan can ở mép thang và mép sàn.",
    "Tải gác không nên dùng làm kho chứa vật nặng nếu kết cấu chỉ tính cho người ở và đồ nhẹ.",
    "Cửa sổ hoặc lỗ thông gió trên gác giúp giảm nóng. Gác kín mít dưới mái tôn sẽ khó ngủ buổi trưa.",
  ],
  "giá xây nhà phần thô dĩ an 2026": [
    "Khi so giá, hỏi bên thi công gửi danh mục phần thô thành từng dòng. Bảng chỉ có một đơn giá m² thì chưa đủ để so.",
    "Nhà 3 tầng có tổng sàn lớn hơn nhiều so với diện tích đất. Nhân nhầm hai con số này là lỗi hay gặp khi tự dự trù.",
    "Giữ báo giá có ngày và thời hạn hiệu lực. Giá vật tư đổi thì hai bên cần chốt lại trước khi ký, không chốt miệng.",
  ],
  "báo giá sửa nhà trọn gói dĩ an": [
    "Yêu cầu bảng có cột khối lượng, không chỉ cột thành tiền. Không có khối lượng thì không nghiệm thu được.",
    "Hỏi bảo hành từng hạng mục: chống thấm khác với sơn, khác với thiết bị. Một dòng bảo hành chung dễ gây hiểu nhầm.",
    "Nếu nhà có nhiều phòng giống nhau, báo giá theo phòng mẫu cộng phần dùng chung sẽ dễ kiểm hơn.",
  ],
  "chi phí nâng tầng nhà dĩ an": [
    "Hỏi rõ giá đã gồm hoàn thiện tầng mới hay chỉ kết cấu. Hai phạm vi này lệch nhau rất xa.",
    "Chi phí ở tạm và gửi đồ nên được gia đình tự dự trù, dù không nằm trong hợp đồng xây.",
    "Nếu phải gia cố, yêu cầu mô tả biện pháp bằng lời dễ hiểu và vị trí gia cố trên bản vẽ.",
  ],
  "xây nhà hẻm hẹp dĩ an": [
    "Đo hẻm vào buổi có xe máy đậu hai bên, vì đó mới là bề ngang dùng được lúc thi công.",
    "Bao xi măng và gạch nên giao theo ca, không đổ một lần chắn hẻm cả ngày.",
    "Hàng xóm cần được báo trước ngày đổ bê tông. Xe bơm chiếm chỗ lâu hơn xe ba gác.",
  ],
  "sửa nhà đang ở dĩ an": [
    "Bọc nệm và tủ quần áo trước khi đục. Bụi xây bám vải rất khó giặt sạch.",
    "Trẻ nhỏ không nên chơi gần khu cắt gạch. Thống nhất giờ cắt ồn để gia đình sắp xếp.",
    "Giữ số điện thoại thợ trực trong ngày cắt điện nước, phòng khi cần cấp lại sớm hơn dự kiến.",
  ],
  "xin phép xây dựng dĩ an": [
    "Bản vẽ xin phép và bản vẽ thi công không hoàn toàn giống nhau. Gia chủ nên giữ cả hai bộ, đừng thi công theo bản phối cảnh.",
    "Sai tên chủ đất hoặc số thửa trên đơn là lỗi làm hồ sơ bị trả. Đối chiếu giấy tờ trước khi nộp.",
    "Trong lúc chờ kết quả, chưa nên đặt cọc vật tư số lượng lớn nếu hồ sơ còn phải chỉnh.",
  ],
  "khảo sát xây nhà miễn phí dĩ an": [
    "Nên hẹn khảo sát lúc có mặt người quyết định ngân sách. Khảo sát với người không nắm nhu cầu sẽ phải hẹn lại.",
    "Nếu đất trống, dọn lối vào trước giờ hẹn để kỹ thuật đo được hết chiều sâu thửa.",
    "Ghi sẵn câu hỏi về số tầng, chỗ để xe và ngân sách. Buổi khảo sát sẽ tập trung hơn.",
  ],
  "xây nhà thuận an": [
    "Thuận An có tuyến đường lớn và hẻm nhỏ xen nhau. Biện pháp vận chuyển phải theo đúng thửa, không theo tên khu vực.",
    "Nhà cho thuê công nhân cần điện nước bền và dễ sửa. Chọn vật tư quá mỏng sẽ tốn chi phí bảo trì.",
    "Xác nhận lịch khảo sát trước vì quãng đường từ An Bình sang một số điểm Thuận An phụ thuộc giờ kẹt xe.",
  ],
  "sửa nhà linh xuân thủ đức": [
    "Linh Xuân có nhà trong hẻm và nhà mặt tiền đường lớn. Cách đưa vật tư khác nhau, dự toán cũng khác.",
    "Nhà phố cũ hay thấm tường hồi. Khi sửa, xem tường hồi trước khi sơn lại mặt tiền.",
    "Hẹn khảo sát vào giờ gia chủ mở được sân thượng và nhà vệ sinh, không chỉ xem phòng khách.",
  ],
  "xây dựng trung nguyên dĩ an": [
    "Gia chủ lần đầu làm nhà nên xem trang báo giá và công trình trước khi gọi. Buổi khảo sát sẽ đi thẳng vào hiện trạng, không mất thời gian hỏi lại thông tin đã công khai.",
    "Khi đến văn phòng hoặc hẹn tại nhà, mang giấy tờ đất và ảnh hiện trạng. Thông tin đủ thì tư vấn sát hơn.",
    "Mọi thay đổi phạm vi sau khi ký nên ghi phụ lục. Làm thêm miệng dễ lệch với bảng đã thống nhất.",
  ],
};

function cap(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function dateOf(i) {
  const d = new Date(Date.UTC(2026, 11, 30));
  d.setUTCDate(d.getUTCDate() - i);
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
}

/** 30 bài Dĩ An — mỗi bài một ý định tìm kiếm, không đảo từ khóa trên cùng một khung. */
const POSTS = [
  {
    phrase: "xây nhà trọn gói dĩ an",
    kind: "tho",
    title: "Xây nhà trọn gói Dĩ An 2026: báo giá minh bạch, yên tâm",
    seoDesc:
      "Xây nhà trọn gói Dĩ An 2026: khảo sát, thi công, hoàn thiện chìa khóa trao tay. Trung Nguyễn báo giá minh bạch sau đo đất tại An Bình.",
    lead: "Xây nhà trọn gói Dĩ An phù hợp gia chủ muốn một đầu mối từ móng đến sơn, cửa, điện nước hoàn thiện. Văn phòng Trung Nguyễn nằm tại An Bình nên khảo sát trong ngày thường xếp được lịch nhanh hơn đội ở xa.",
    h2: [
      "Xây nhà trọn gói Dĩ An gồm những việc gì?",
      "Hiện trường Dĩ An khác gì so với nhà phố nội thành?",
      "Quy trình xây nhà trọn gói Dĩ An tại Trung Nguyễn",
      "Chi phí xây nhà trọn gói Dĩ An năm 2026",
    ],
    body: [
      "Gói trọn gói tại Dĩ An thường ôm phần thô, hoàn thiện cơ bản và bàn giao nhà ở được. Tủ bếp đóng xưởng, đá hoa cao cấp, thang máy nếu có sẽ ghi phụ lục. Nhiều báo giá “trọn gói” chỉ gồm thô cộng sơn nước, nên gia chủ cần đọc danh mục trước khi so giá.",
      "Nhà phố Dĩ An hay gặp hẻm nhỏ, tường chung nhà cũ, nền không đều giữa các thửa. Xe ben không vào thì bê tông phải bơm, vật tư đi ba gác. Những khoản này phải thành dòng riêng trên dự toán, không giấu vào đơn giá m².",
      "Quy trình: đo đất và miệng hẻm, chốt công năng từng tầng, hồ sơ xin phép nếu chưa có, thi công móng–thân–mái, hoàn thiện, nghiệm thu. Mỗi mốc có biên bản. Gia chủ nhận ảnh thép trước khi đổ sàn.",
      "Mốc tham khảo 2026 trên website: phần thô 3.950.000đ/m², trọn gói 5.950.000đ/m². Diện tích tính theo tim tường hay thông thủy phải ghi hợp đồng. Móng cọc, tầng hầm, nhà hẻm hẹp tính thêm sau khảo sát.",
    ],
    extra:
      "Khi tìm xây nhà trọn gói Dĩ An, hãy hỏi rõ thép và mác bê tông, số lớp chống thấm sân thượng, và người giám sát hiện trường. Giá thấp hơn thị trường nhiều mà danh mục vẫn “đủ hết” thường là cắt hạng mục ẩn.",
    faqs: [
      ["Xây nhà trọn gói Dĩ An mất bao lâu?", "Nhà phố 2–3 tầng thường vài tháng đến gần một năm tùy phép, hẻm và hoàn thiện. Tiến độ chốt sau khảo sát, không hứa ngày bàn giao khi chưa đo đất."],
      ["Có nhận xây nhà trọn gói Dĩ An ngoài phường An Bình không?", "Có. Trung Nguyễn nhận Dĩ An và khu giáp ranh như Thuận An, Linh Xuân khi xác nhận được đường vào và lịch thi công."],
    ],
    related: ["xay-nha-phan-tho-di-an", "gia-xay-nha-phan-tho-di-an-2026", "xay-nha-hem-hep-di-an"],
    more: [
      "Gia chủ Dĩ An thường so ba báo giá trong một tuần. Hãy đưa cùng một mặt bằng và cùng danh mục hoàn thiện cho từng bên. Nếu một bên không ghi mái, cửa hay chống thấm, giá thấp hơn chưa nói lên điều gì.",
      "Trước ngày khởi công, nên thống nhất chỗ tập kết cát đá, giờ xe vào hẻm, và người nhận nhật ký. Nhà sát nhau cần biên bản tường chung. Những việc này mất ít thời gian nhưng giảm tranh chấp về sau.",
      "Khi nhà đã lên tầng, thay đổi vị trí cầu thang hoặc nhà vệ sinh sẽ đục sàn. Vì vậy công năng từng tầng phải chốt trên bản vẽ, không chốt miệng lúc thợ đang xây.",
    ],
  },
  {
    phrase: "sửa nhà dĩ an",
    kind: "sua",
    title: "Sửa nhà Dĩ An 2026: khảo sát tận nơi, báo giá minh bạch",
    seoDesc:
      "Sửa nhà Dĩ An: chống thấm, điện nước, sơn sửa, nâng cấp nhà cũ. Trung Nguyễn khảo sát tại nhà, báo giá minh bạch theo hạng mục thực tế.",
    lead: "Sửa nhà Dĩ An thường bắt đầu từ hiện trạng: mái dột, tường thấm, điện nước cũ, nền thấp hơn đường. Làm đúng thứ tự thì hết một lần; sơn đè lên tường ẩm thì mùa mưa sau lại loang.",
    h2: [
      "Sửa nhà Dĩ An nên xử lý hạng mục nào trước?",
      "Nhà ở Dĩ An hay hỏng ở những chỗ nào?",
      "Quy trình sửa nhà Dĩ An",
      "Báo giá sửa nhà Dĩ An tính thế nào?",
    ],
    body: [
      "Thứ tự hợp lý: tìm nguồn thấm và nứt, sửa điện nước, rồi mới sơn ốp. Đảo thứ tự sẽ phải đục lại. Nhà đang ở thì chia khu, chừa bếp và nhà vệ sinh tạm.",
      "Dĩ An có nhiều nhà cấp 4, nhà trọ công nhân và nhà phố trong hẻm. Mái tôn nóng, sân thượng đọng nước, chân tường giáp hàng xóm là ba chỗ hay gọi thợ. Nền nhà cũ thấp hơn đường mới làm cũng là lý do phải nâng nền trước khi lát lại.",
      "Khảo sát, lập dự toán từng hạng mục, ký phạm vi, thi công, nghiệm thu. Phát sinh chỉ làm khi gia chủ đồng ý bằng văn bản. Ảnh hiện trạng nhà liền kề nên chụp trước khi đục tường chung.",
      "Sửa nhà không dùng một đơn giá m² cho mọi căn. Sơn, chống thấm, thay mái, điện nước tính theo khối lượng. Trung Nguyễn gửi bảng sau khi xem nhà. Xem thêm mốc xây mới tại trang báo giá nếu gia chủ đang cân nhắc sửa hay xây lại.",
    ],
    extra:
      "Khi cần sửa nhà Dĩ An, mang ảnh chỗ hỏng, sổ nhà nếu có, và nói rõ nhà còn người ở hay đang cho thuê. Thông tin này quyết định cách chia ca thi công và giờ ồn trong hẻm.",
    faqs: [
      ["Sửa nhà Dĩ An có cần xin phép không?", "Sơn, thay gạch, sửa điện nước bên trong thường không đổi kết cấu. Nâng tầng, cơi nới, đổi mặt tiền thì cần đối chiếu thủ tục tại UBND phường và Cổng Dịch vụ công."],
      ["Khảo sát sửa nhà Dĩ An có mất phí không?", "Khảo sát theo lịch hẹn được hỗ trợ. Gọi 0767 135 189 để đặt giờ."],
    ],
    related: ["cai-tao-nha-di-an", "bao-gia-sua-nha-tron-goi-di-an", "sua-nha-dang-o-di-an"],
  },
  {
    phrase: "cải tạo nhà dĩ an",
    kind: "sua",
    title: "Cải tạo nhà Dĩ An 2026: nâng cấp nhà cũ an toàn, rõ việc",
    seoDesc:
      "Cải tạo nhà Dĩ An: cơi nới, đổi công năng, làm mới mặt tiền và nội thất. Trung Nguyễn khảo sát kết cấu trước khi đập phá.",
    lead: "Cải tạo nhà Dĩ An khác sửa lặt vặt: thường đổi mặt bằng, thêm phòng, làm lại mặt tiền hoặc nâng cấp nhà cấp 4 thành nhà ở lâu dài. Việc đầu tiên là xem móng, cột, tường chịu lực còn dùng được không.",
    h2: [
      "Cải tạo nhà Dĩ An khác sửa chữa ở điểm nào?",
      "Khi nào nên cải tạo nhà Dĩ An thay vì xây mới?",
      "Các bước cải tạo nhà Dĩ An",
      "Chi phí cải tạo nhà Dĩ An",
    ],
    body: [
      "Sửa chữa giữ nguyên công năng, vá chỗ hỏng. Cải tạo thay bố cục, thêm diện tích hoặc làm mới gần như cả căn. Nếu đập tường chịu lực mà không gia cố, nhà dễ nứt sau vài tháng.",
      "Nên cải tạo khi móng cột còn tốt, gia đình cần thêm phòng hoặc muốn ở tiếp trên đất cũ. Nên xây mới khi kết cấu đã yếu, lún lệch, hoặc mặt bằng cũ không cứu được công năng. Khảo sát mới kết luận được, không nhìn ảnh mặt tiền.",
      "Đo hiện trạng, đề xuất phương án giữ–đập, dự toán, xin phép nếu đổi kết cấu hoặc mặt ngoài, thi công cuốn chiếu, hoàn thiện. Nhà đang ở cần lối đi tạm và che bụi.",
      "Cải tạo tính theo hạng mục và hiện trạng ẩn. Đơn giá xây mới trên website chỉ để đối chiếu khi phương án nghiêng về xây lại. Trung Nguyễn báo sau khảo sát, không chốt giá qua một tấm ảnh.",
    ],
    extra:
      "Cải tạo nhà Dĩ An trong hẻm cần tính giờ vận chuyển xà bần và chỗ tập kết vật tư. Nói trước với hàng xóm về tường chung giúp tránh tranh chấp vết nứt cũ.",
    faqs: [
      ["Cải tạo nhà Dĩ An có ở lại trong nhà được không?", "Được nếu chia giai đoạn và còn bếp, vệ sinh tạm. Đập toàn bộ sàn hoặc mái thì nên bố trí chỗ ở khác trong thời gian ngắn."],
      ["Cải tạo có gồm thiết kế lại mặt bằng không?", "Có. Trung Nguyễn đo hiện trạng rồi đề xuất công năng trước khi báo giá thi công."],
    ],
    related: ["sua-nha-di-an", "cai-tao-mat-tien-nha-di-an", "nang-tang-nha-pho-di-an"],
  },
  {
    phrase: "xây nhà phần thô dĩ an",
    kind: "tho",
    title: "Xây nhà phần thô Dĩ An 2026: phạm vi rõ, đơn giá minh bạch",
    seoDesc:
      "Xây nhà phần thô Dĩ An gồm móng, khung, mái, điện nước âm. Đơn giá tham khảo 3.950.000đ/m². Trung Nguyễn nghiệm thu phần ẩn trước khi tô.",
    lead: "Xây nhà phần thô Dĩ An là dựng móng, cột, đà, sàn, tường, mái và điện nước âm tường. Chưa ốp gạch, sơn, trần, thiết bị vệ sinh. Gia chủ chọn gói này khi muốn tự hoàn thiện theo ngân sách từng đợt.",
    h2: [
      "Xây nhà phần thô Dĩ An gồm những gì?",
      "Nghiệm thu phần thô nhà Dĩ An cần xem gì?",
      "Quy trình xây nhà phần thô Dĩ An",
      "Giá xây nhà phần thô Dĩ An",
    ],
    body: [
      "Phạm vi cần ghi rõ: móng loại gì, mái bê tông hay mái tôn, chống thấm sàn vệ sinh và sân thượng mấy lớp, ống điện nước âm. Cửa, đá mặt tiền, phào chỉ không nằm trong phần thô trừ khi phụ lục ghi thêm.",
      "Nghiệm thu phần thô nên đo độ phẳng sàn, độ thẳng tường, vị trí ống thoát, cao độ nền so với đường. Sửa sau khi ốp gạch tốn hơn nhiều. Ảnh thép sàn phải có trước lúc đổ.",
      "Khảo sát đất và hẻm, chốt kết cấu, thi công móng, thân nhà, mái, điện nước âm, nghiệm thu. Hẻm Dĩ An hẹp thì lịch đổ bê tông phải khớp xe bơm.",
      "Đơn giá tham khảo 3.950.000đ/m² năm 2026. Móng cọc, tầng hầm, vận chuyển hẻm tính riêng. Cách đo m² ghi trong hợp đồng để hai bên không lệch khối lượng.",
    ],
    extra:
      "Xây nhà phần thô Dĩ An xong nên chống thấm và thử nước trước khi giao cho đội hoàn thiện khác. Mối nối giữa hai đội là chỗ hay đổ lỗi khi trần vệ sinh thấm.",
    faqs: [
      ["Phần thô Dĩ An có gồm cầu thang không?", "Thang bê tông cốt thép thường nằm trong phần thô. Lan can kính, đá ốp bậc tính hoàn thiện."],
      ["Xây phần thô rồi tự hoàn thiện có được không?", "Được. Nên thống nhất cao độ, vị trí điện nước và chống thấm trước khi đội hoàn thiện vào."],
    ],
    related: ["gia-xay-nha-phan-tho-di-an-2026", "xay-nha-tron-goi-di-an", "xay-nha-hem-hep-di-an"],
  },
  {
    phrase: "công ty xây dựng dĩ an",
    kind: "tho",
    title: "Công ty xây dựng Dĩ An 2026: chọn nhà thầu yên tâm, uy tín",
    seoDesc:
      "Công ty xây dựng Dĩ An Trung Nguyễn: pháp nhân rõ, văn phòng An Bình, khảo sát nhà ở, báo giá theo hạng mục. Hotline 0767 135 189.",
    lead: "Chọn công ty xây dựng Dĩ An nên dựa vào pháp nhân, công trình đang làm, và việc công ty có tự thi công hay khoán lại. Fanpage đẹp không thay được người giám sát có mặt lúc đổ bê tông.",
    h2: [
      "Công ty xây dựng Dĩ An cần có những gì?",
      "Dấu hiệu nhà thầu Dĩ An đang khoán trắng",
      "Trung Nguyễn làm việc với gia chủ Dĩ An thế nào?",
      "Báo giá của công ty xây dựng Dĩ An",
    ],
    body: [
      "Cần tên công ty trùng hợp đồng, địa chỉ văn phòng, người phụ trách hiện trường, và mẫu nhà đã làm. Hóa đơn vật tư chính giúp đối chiếu thép, xi măng khi có tranh cãi.",
      "Giá thấp bất thường, không cho xem công trường, hợp đồng một trang, không ghi cách tính m² — đó là các điểm nên hỏi lại. Đội phụ như khoan cọc có thể thuê chuyên ngành, nhưng công ty phải giữ quyền điều phối.",
      "Trung Nguyễn đặt văn phòng tại 27/5 An Bình, phường Dĩ An. Gia chủ gọi lịch khảo sát, nhận dự toán, ký phạm vi, theo dõi nhật ký. Không bán thầu khoán trắng cả căn nhà.",
      "Xây mới bám mốc phần thô 3.950.000đ/m² và trọn gói 5.950.000đ/m². Sửa chữa báo theo hạng mục. Số liệu cuối cùng chốt sau khi đo hiện trạng.",
    ],
    extra:
      "Khi làm việc với công ty xây dựng Dĩ An, nên đến xem một công trình đang xây, hỏi bảo hành chống thấm, và giữ lại biên bản nghiệm thu từng giai đoạn.",
    faqs: [
      ["Công ty xây dựng Dĩ An có nhận sửa nhà không?", "Có. Trung Nguyễn nhận xây mới, sửa chữa và cải tạo nhà ở dân dụng."],
      ["Văn phòng Trung Nguyễn ở đâu?", "27/5 An Bình, phường Dĩ An, TP.HCM. Hotline 0767 135 189 – 0767 418 144."],
    ],
    related: ["xay-dung-trung-nguyen-di-an", "xay-nha-tron-goi-di-an", "khao-sat-xay-nha-mien-phi-di-an"],
  },
  {
    phrase: "xây nhà an bình dĩ an",
    kind: "tho",
    title: "Xây nhà An Bình Dĩ An 2026: hẻm hẹp và nhà ống",
    seoDesc:
      "Xây nhà An Bình Dĩ An: đo miệng hẻm, tường chung, móng nhà ống. Văn phòng Trung Nguyễn tại 27/5 An Bình, khảo sát tại chỗ.",
    lead: "Xây nhà An Bình Dĩ An sát văn phòng Trung Nguyễn. Khu này còn nhiều nhà ống cũ, hẻm hẹp, tường chung. Dự toán chỉ sát khi đã đo mặt tiền, chiều sâu và bề ngang miệng hẻm.",
    h2: [
      "Xây nhà An Bình Dĩ An cần đo những gì trước?",
      "Hẻm An Bình ảnh hưởng thi công ra sao?",
      "Quy trình xây nhà An Bình Dĩ An",
      "Chi phí xây nhà An Bình Dĩ An",
    ],
    body: [
      "Cần kích thước thửa, hướng thoát nước, cốt nền so với đường, và hiện trạng tường nhà bên cạnh. Nhà ống sâu thì giếng trời quyết định phòng giữa có ở được hay không.",
      "Một số hẻm An Bình xe ben không vào. Vật tư đi ba gác, bê tông dùng bơm. Hai khoản này phải hiện trên bảng giá. Đổ móng sát nhà cũ cần biên bản hiện trạng trước ngày đào.",
      "Khảo sát tại thửa, chốt mặt bằng, hồ sơ phép, thi công, hoàn thiện. Vì văn phòng ở An Bình, lịch xem đất thường xếp trong buổi gần nhất còn trống.",
      "Áp mốc phần thô hoặc trọn gói trên trang báo giá, cộng phụ lục hẻm và móng. Không lấy đơn giá nhà mặt tiền đường lớn áp cho nhà trong hẻm sâu.",
    ],
    extra:
      "Xây nhà An Bình Dĩ An nên chụp tường chung trước khi đục. Vết nứt cũ nếu không lập biên bản dễ thành tranh chấp khi nhà mới lên tầng.",
    faqs: [
      ["Văn phòng Trung Nguyễn có gần An Bình không?", "Văn phòng tại 27/5 An Bình, phường Dĩ An, TP.HCM."],
      ["Nhà ống An Bình có làm giếng trời được không?", "Được và thường nên làm. Kích thước giếng chốt theo chiều sâu nhà và quy định xin phép."],
    ],
    related: ["xay-nha-hem-hep-di-an", "xay-nha-tron-goi-di-an", "cong-ty-xay-dung-di-an"],
  },
  {
    phrase: "sửa nhà tân đông hiệp dĩ an",
    kind: "sua",
    title: "Sửa nhà Tân Đông Hiệp Dĩ An 2026: nhà ở và nhà trọ",
    seoDesc:
      "Sửa nhà Tân Đông Hiệp Dĩ An: nhà cấp 4, nhà trọ, chống thấm mái và điện nước. Trung Nguyễn khảo sát tận nơi, chia ca khi còn người ở.",
    lead: "Sửa nhà Tân Đông Hiệp Dĩ An hay gặp nhà trọ công nhân, nhà cấp 4 và nhà phố trong khu dân cư. Hạng mục lặp lại là mái dột, tường ẩm, điện nước quá tải và nhà vệ sinh xuống cấp.",
    h2: [
      "Sửa nhà Tân Đông Hiệp Dĩ An thường gồm việc gì?",
      "Sửa nhà trọ Tân Đông Hiệp khi còn người thuê",
      "Quy trình sửa nhà Tân Đông Hiệp Dĩ An",
      "Báo giá sửa nhà Tân Đông Hiệp Dĩ An",
    ],
    body: [
      "Gói sửa thường gồm xử lý mái, chống thấm, thay điện nước từng phòng, làm lại vệ sinh, sơn và lát chỗ hỏng. Nhà cấp 4 có thể thêm gác lửng nếu tường và móng cho phép.",
      "Nếu dãy trọ còn người thuê, thi công theo từng cụm phòng, báo giờ cắt điện nước trước. Không đục cả dãy cùng lúc nếu chủ nhà vẫn cần giữ người ở.",
      "Khảo sát hiện trạng, dự toán theo phòng hoặc theo hạng mục, ký phạm vi, thi công, nghiệm thu. Ảnh trước–sau từng phòng giúp quyết toán rõ.",
      "Báo giá theo khối lượng thực tế, không lấy một đơn giá m² cho cả dãy trọ lẫn nhà phố. Trung Nguyễn xem nhà rồi mới gửi bảng.",
    ],
    extra:
      "Sửa nhà Tân Đông Hiệp Dĩ An gần khu công nghiệp nên hỏi giờ xe vật tư và chỗ để máy. Hẻm nhỏ thì chia chuyến, tránh đổ vật tư chắn lối cả ngày.",
    faqs: [
      ["Sửa nhà Tân Đông Hiệp có làm cả dãy trọ không?", "Có. Dự toán tách theo phòng hoặc theo hạng mục để chủ nhà chọn phạm vi."],
      ["Có sửa điện nước từng phòng trọ không?", "Có. Nên đi lại theo cụm để dễ khóa van và aptomat khi bảo trì sau này."],
    ],
    related: ["cai-tao-nha-tro-di-an", "sua-nha-di-an", "sua-mai-ton-di-an"],
  },
  {
    phrase: "xây nhà đông hòa dĩ an",
    kind: "tho",
    title: "Xây nhà Đông Hòa Dĩ An 2026: khảo sát nền và hẻm",
    seoDesc:
      "Xây nhà Đông Hòa Dĩ An: đo nền, hẻm, công năng nhà phố. Trung Nguyễn khảo sát tại chỗ rồi mới báo giá phần thô hoặc trọn gói.",
    lead: "Xây nhà Đông Hòa Dĩ An cần xem nền từng thửa, không copy kết cấu nhà cách vài căn. Khu dân cư xen nhà cho thuê, mặt tiền thường hẹp, chiều sâu dài.",
    h2: [
      "Xây nhà Đông Hòa Dĩ An cần lưu ý gì về nền?",
      "Công năng nhà phố Đông Hòa",
      "Quy trình xây nhà Đông Hòa Dĩ An",
      "Chi phí xây nhà Đông Hòa Dĩ An",
    ],
    body: [
      "Nền các lô trong cùng một hẻm có thể khác nhau. Nhà trên nền yếu cần phương án móng riêng. Khảo sát gồm cao độ, thoát nước sau mưa, và tường nhà liền kề.",
      "Nhà vừa ở vừa cho thuê thì tầng trệt để xe hoặc ngăn phòng phải chốt trước khi đổ cột. Đổi công năng sau khi có dầm sẽ đục phá tốn kém.",
      "Đo đất, chốt mặt bằng, phép xây, thi công móng đến mái, hoàn thiện. Lịch đổ bê tông khớp điều kiện hẻm Đông Hòa.",
      "Đơn giá m² theo trang báo giá, cộng móng và vận chuyển nếu hẻm khó. Trung Nguyễn không chốt giá khi chưa đo thửa.",
    ],
    extra:
      "Xây nhà Đông Hòa Dĩ An nên hỏi lộ giới và chỉ giới trước khi vẽ tum, ban công. Phối cảnh đẹp không thay được hồ sơ phép.",
    faqs: [
      ["Xây nhà Đông Hòa có nhận phần thô không?", "Có. Gia chủ có thể làm phần thô rồi hoàn thiện sau, hoặc chọn trọn gói."],
      ["Cần chuẩn bị gì khi khảo sát Đông Hòa?", "Sổ hoặc giấy đất, ảnh hiện trạng, kích thước mặt tiền và miệng hẻm nếu biết."],
    ],
    related: ["xay-nha-tron-goi-di-an", "xay-nha-phan-tho-di-an", "xin-phep-xay-dung-di-an"],
  },
  {
    phrase: "cải tạo nhà bình an dĩ an",
    kind: "sua",
    title: "Cải tạo nhà Bình An Dĩ An 2026: giữ kết cấu, làm mới nhà",
    seoDesc:
      "Cải tạo nhà Bình An Dĩ An: kiểm tra móng cột, đổi công năng, làm mới mặt tiền. Trung Nguyễn khảo sát trước khi đập phá.",
    lead: "Cải tạo nhà Bình An Dĩ An nên bắt đầu bằng kết cấu, không bắt đầu bằng màu sơn. Nhà còn chắc thì giữ khung, làm lại công năng và hoàn thiện. Nhà lún nứt lớn thì phải gia cố hoặc tính phương án khác.",
    h2: [
      "Cải tạo nhà Bình An Dĩ An kiểm tra những gì?",
      "Phương án cải tạo nhà Bình An thường gặp",
      "Quy trình cải tạo nhà Bình An Dĩ An",
      "Chi phí cải tạo nhà Bình An Dĩ An",
    ],
    body: [
      "Xem nứt tường, nghiêng sàn, thấm chân tường, điện đi nổi, mái cũ. Nếu định nâng tầng hoặc làm gác, phải xem móng trước khi hứa thêm tải.",
      "Phương án hay gặp: mở bếp, thêm phòng ngủ, làm lại mặt tiền, chống thấm sân thượng, thay mái. Mỗi phương án có phạm vi đập khác nhau.",
      "Khảo sát, bản vẽ hiện trạng–cải tạo, dự toán, phép nếu cần, thi công, hoàn thiện. Nhà đang ở thì cuốn chiếu từng tầng.",
      "Chi phí theo hạng mục. Trung Nguyễn gửi bảng sau khảo sát. Nếu kết cấu không cứu được, sẽ nói rõ phương án xây lại để gia chủ so sánh.",
    ],
    extra:
      "Cải tạo nhà Bình An Dĩ An mà đụng tường chung phải báo hàng xóm và chụp hiện trạng. Việc này rẻ hơn tranh chấp sau khi nhà đã sơn xong.",
    faqs: [
      ["Cải tạo nhà Bình An có cần bản vẽ không?", "Nên có, nhất là khi đổi phòng hoặc mặt tiền. Bản vẽ giúp thợ làm đúng và gia chủ nghiệm thu."],
      ["Có cải tạo nhà Bình An theo từng giai đoạn không?", "Có. Ưu tiên chống thấm và kết cấu trước, hoàn thiện sau."],
    ],
    related: ["cai-tao-nha-di-an", "sua-nha-cap-4-di-an", "cai-tao-mat-tien-nha-di-an"],
  },
  {
    phrase: "xây nhà bình thắng dĩ an",
    kind: "tho",
    title: "Xây nhà Bình Thắng Dĩ An 2026: nhà phố giáp Thủ Đức",
    seoDesc:
      "Xây nhà Bình Thắng Dĩ An: khảo sát đất, hẻm, phép xây nhà phố. Trung Nguyễn thi công phần thô hoặc trọn gói, báo giá sau đo.",
    lead: "Xây nhà Bình Thắng Dĩ An giáp khu Thủ Đức nên gia chủ hay so nhà thầu hai bên ranh. Việc cần làm trước vẫn là đo thửa, xem đường vào và chốt số tầng theo phép, không theo nhà bên cạnh.",
    h2: [
      "Xây nhà Bình Thắng Dĩ An khác gì khu nội ô?",
      "Hồ sơ cần chuẩn bị khi xây nhà Bình Thắng",
      "Quy trình xây nhà Bình Thắng Dĩ An",
      "Chi phí xây nhà Bình Thắng Dĩ An",
    ],
    body: [
      "Bình Thắng có nhà phố hẻm và nhà mặt tiền đường lớn. Đường lớn dễ tập kết vật tư hơn, nhưng vẫn phải xem giờ thi công và lối đi bộ. Hẻm thì tính bơm bê tông như các phường khác của Dĩ An.",
      "Mang giấy đất, bản vẽ nếu đã có, ảnh hiện trạng. Nếu chưa có phép, Trung Nguyễn tư vấn hồ sơ và đối chiếu nơi nộp theo quy định đang áp dụng.",
      "Khảo sát, thiết kế công năng, dự toán, thi công, hoàn thiện. Gia chủ xem mẫu nhà và bảng giá trước khi ký.",
      "Mốc phần thô và trọn gói công khai trên website. Nhà Bình Thắng vẫn phải cộng móng, hẻm, hoàn thiện ngoài danh mục nếu gia chủ chọn vật tư cao hơn gói chuẩn.",
    ],
    extra:
      "Xây nhà Bình Thắng Dĩ An nên xác nhận địa chỉ thửa thuộc phường nào trên giấy tờ hiện tại, vì nơi nộp hồ sơ đi theo thủ tục hành chính, không theo thói quen gọi tên cũ.",
    faqs: [
      ["Trung Nguyễn có xây nhà Bình Thắng không?", "Có. Bình Thắng thuộc khu Dĩ An, nằm trong phạm vi khảo sát của công ty."],
      ["Có làm nhà 1 trệt 2 lầu tại Bình Thắng không?", "Có, nếu phép và kết cấu cho phép. Số tầng chốt theo hồ sơ, không theo mong muốn miệng."],
    ],
    related: ["sua-nha-linh-xuan-thu-duc", "xay-nha-tron-goi-di-an", "xin-phep-xay-dung-di-an"],
  },
  {
    phrase: "chống thấm sân thượng dĩ an",
    kind: "mai",
    title: "Chống thấm sân thượng Dĩ An 2026: làm trước mùa mưa",
    seoDesc:
      "Chống thấm sân thượng Dĩ An: xử lý nứt, cổ ống, tạo dốc, ngâm nước nghiệm thu. Trung Nguyễn khảo sát mái trước khi báo giá.",
    lead: "Chống thấm sân thượng Dĩ An phải làm trước mùa mưa dồn, không chờ trần tầng dưới loang rồi mới gọi thợ. Sân thượng nhà phố phơi đồ, đặt bồn nước, nên lớp chống thấm bị xuyên bởi chân đế và ống thoát.",
    h2: [
      "Chống thấm sân thượng Dĩ An gồm những bước nào?",
      "Vì sao sân thượng Dĩ An hay thấm lại?",
      "Nghiệm thu chống thấm sân thượng Dĩ An",
      "Báo giá chống thấm sân thượng Dĩ An",
    ],
    body: [
      "Vệ sinh mặt sàn, xử lý vết nứt, bo góc chân tường, làm cổ ống, tạo dốc về phễu, thi công lớp chống thấm theo hệ đã chọn, ngâm nước, rồi mới lát nếu gia chủ muốn giữ gạch.",
      "Thấm lại thường do bỏ cổ ống, không tạo dốc, hoặc lát đè khi mặt sàn còn ướt. Sơn chống thấm ngoài tường không thay được lớp chống thấm sàn.",
      "Ngâm nước ít nhất một ngày đêm, soi trần phòng dưới. Khô mới lát. Nếu rịn, xử lý lại rồi ngâm lần nữa. Biên bản nghiệm thu ghi tên vật liệu và số lớp.",
      "Giá phụ thuộc diện tích, hiện trạng gạch cũ, và việc có phải đục lớp cũ hay không. Trung Nguyễn báo sau khi lên sân thượng xem, không báo một giá cho mọi mái.",
    ],
    extra:
      "Khi làm chống thấm sân thượng Dĩ An, nên kiểm tra luôn chân tường bao và máng nước. Nước đọng mép sân thường thấm ngang vào phòng sát mái.",
    faqs: [
      ["Chống thấm sân thượng có phải đục gạch không?", "Nếu lớp cũ đã hỏng hoặc dốc sai thì thường phải đục. Nếu chỉ nứt cục bộ, khảo sát mới kết luận."],
      ["Làm chống thấm mùa mưa được không?", "Làm được khi có mái che tạm và mặt sàn khô đúng yêu cầu vật liệu. Lịch thi công chốt theo thời tiết."],
    ],
    related: ["chong-tham-nha-ve-sinh-di-an", "sua-mai-ton-di-an", "sua-nha-di-an"],
  },
  {
    phrase: "chống thấm nhà vệ sinh dĩ an",
    kind: "sua",
    title: "Chống thấm nhà vệ sinh Dĩ An 2026: làm trước khi lát",
    seoDesc:
      "Chống thấm nhà vệ sinh Dĩ An: cổ ống, chân tường, ngâm nước rồi mới lát gạch. Trung Nguyễn xử lý trần thấm từ gốc sàn.",
    lead: "Chống thấm nhà vệ sinh Dĩ An là việc làm trước khi lát, không phải việc sơn lại trần phòng dưới. Nước đi theo cổ ống và chân tường, rồi mới hiện thành vết ố ở tầng dưới hoặc phòng bên.",
    h2: [
      "Chống thấm nhà vệ sinh Dĩ An làm lúc nào?",
      "Các vị trí dễ thấm trong nhà vệ sinh",
      "Nghiệm thu chống thấm nhà vệ sinh Dĩ An",
      "Chi phí chống thấm nhà vệ sinh Dĩ An",
    ],
    body: [
      "Làm khi xây mới, khi cải tạo nhà vệ sinh, hoặc khi trần dưới đã thấm. Nếu chỉ thay thiết bị mà giữ sàn cũ đang nứt, thấm sẽ còn.",
      "Cổ ống xuyên sàn, chân tường, khe cửa, hộp kỹ thuật. Ống gắn sau khi đã chống thấm mà không xử lý lại cổ ống là lỗi hay gặp.",
      "Ngâm nước, kiểm tra trần và tường phòng kế. Khô mới lát. Ghi ảnh mặt nước trong hồ sơ bàn giao.",
      "Tính theo diện tích sàn, chân tường và hiện trạng phải đục hay không. Trung Nguyễn khảo sát rồi báo, vì nhà vệ sinh mỗi căn một kiểu ống.",
    ],
    extra:
      "Chống thấm nhà vệ sinh Dĩ An nên làm cùng lúc với việc thử áp lực đường nước. Thấm đôi khi đến từ ống cấp bị rò, không chỉ từ sàn.",
    faqs: [
      ["Nhà vệ sinh đang dùng có chống thấm lại được không?", "Được, nhưng phải ngưng dùng, đục lớp hoàn thiện nếu cần, rồi làm lại. Thời gian chốt sau khảo sát."],
      ["Chống thấm xong bao lâu thì lát gạch?", "Sau khi ngâm nước đạt và mặt sàn đủ điều kiện theo vật liệu. Không lát khi còn đọng nước."],
    ],
    related: ["chong-tham-san-thuong-di-an", "sua-nha-di-an", "cai-tao-nha-di-an"],
  },
  {
    phrase: "nâng tầng nhà phố dĩ an",
    kind: "tho",
    title: "Nâng tầng nhà phố Dĩ An 2026: xem móng và giấy phép",
    seoDesc:
      "Nâng tầng nhà phố Dĩ An chỉ làm khi móng cột chịu tải và hồ sơ cho phép. Trung Nguyễn khảo sát kết cấu trước khi đúc thêm tầng.",
    lead: "Nâng tầng nhà phố Dĩ An là thêm tải lên móng và cột đang có. Cần đủ hai điều: kết cấu chịu được và thủ tục cho phép thêm tầng. Có một trong hai thì chưa đổ sàn.",
    h2: [
      "Nâng tầng nhà phố Dĩ An cần kiểm tra gì?",
      "Giấy phép khi nâng tầng nhà phố Dĩ An",
      "Quy trình nâng tầng nhà phố Dĩ An",
      "Chi phí nâng tầng nhà phố Dĩ An",
    ],
    body: [
      "Xem móng, cột, đà, vết nứt, độ nghiêng. Nhà không còn hồ sơ cũ thì khảo sát hiện trạng kỹ hơn. Không nhận nâng tầng chỉ vì gia chủ muốn thêm phòng.",
      "Nâng tầng làm thay đổi quy mô và kết cấu nên phải đối chiếu thủ tục tại cơ quan có thẩm quyền. Nơi nộp và thành phần hồ sơ theo quy định đang áp dụng; gia chủ nên kiểm tra trên Cổng Dịch vụ công.",
      "Khảo sát kết cấu, phương án gia cố nếu cần, hồ sơ, thi công tầng mới, chống thấm mái, hoàn thiện. Nhà đang ở phải che chắn tầng dưới.",
      "Không có một đơn giá m² dùng chung cho mọi nhà nâng tầng. Gia cố móng, đục sàn mái và hoàn thiện báo sau khảo sát. Xem thêm bài chi phí nâng tầng để chuẩn bị câu hỏi khi gặp kỹ thuật.",
    ],
    extra:
      "Nâng tầng nhà phố Dĩ An trong hẻm phải tính đường đưa thép và bê tông lên cao. Miệng hẻm hẹp thì tiến độ khác nhà mặt tiền.",
    faqs: [
      ["Nhà cấp 4 Dĩ An có nâng lên 1 lầu được không?", "Có thể, nếu móng tường chịu được và thủ tục cho phép. Khảo sát mới kết luận."],
      ["Nâng tầng có phải gia cố móng không?", "Không phải nhà nào cũng gia cố, nhưng nhà móng yếu hoặc thêm nhiều tải thì phải tính. Không bỏ qua bước này."],
    ],
    related: ["chi-phi-nang-tang-nha-di-an", "lam-gac-lung-nha-cap-4-di-an", "xin-phep-xay-dung-di-an"],
  },
  {
    phrase: "sửa nhà cấp 4 dĩ an",
    kind: "sua",
    title: "Sửa nhà cấp 4 Dĩ An 2026: mái, nền và công năng",
    seoDesc:
      "Sửa nhà cấp 4 Dĩ An: thay mái, nâng nền, chống thấm, làm lại điện nước. Trung Nguyễn khảo sát nhà cấp 4 trước khi báo giá.",
    lead: "Sửa nhà cấp 4 Dĩ An thường xoay quanh mái tôn nóng dột, nền thấp, tường ẩm và mặt bằng thiếu phòng. Giữ nhà cấp 4 hay nâng lên lầu là hai hướng khác nhau về kết cấu và thủ tục.",
    h2: [
      "Sửa nhà cấp 4 Dĩ An nên làm những gì?",
      "Giữ nhà cấp 4 hay nâng tầng?",
      "Quy trình sửa nhà cấp 4 Dĩ An",
      "Báo giá sửa nhà cấp 4 Dĩ An",
    ],
    body: [
      "Việc hay làm: sửa mái, chống thấm, nâng nền nếu thấp hơn đường, làm lại điện nước, thêm phòng hoặc gác lửng, sơn và lát. Ưu tiên hết dột trước khi làm đẹp.",
      "Giữ cấp 4 khi kết cấu vừa đủ và gia đình không cần thêm tầng. Nâng lầu khi móng tường cho phép và thủ tục thông. Làm gác lửng là phương án giữa, vẫn phải xem chiều cao và phép.",
      "Khảo sát, chốt giữ hay nâng, dự toán, thi công, bàn giao. Nhà cấp 4 đang ở thì giữ mái che từng phần nếu thay tôn.",
      "Báo theo hạng mục. Thay mái, nâng nền, điện nước không gộp thành một đơn giá m² xây mới. Trung Nguyễn gửi bảng sau khi xem nhà.",
    ],
    extra:
      "Sửa nhà cấp 4 Dĩ An sau các đợt nâng đường cần đo lại cốt nền. Lát gạch khi nền vẫn thấp hơn sân đường thì mưa đầu mùa nước sẽ vào nhà.",
    faqs: [
      ["Nhà cấp 4 Dĩ An có làm gác lửng được không?", "Được nếu chiều cao và kết cấu cho phép. Xem bài làm gác lửng để biết các bước khảo sát."],
      ["Sửa nhà cấp 4 có cần dọn ra ngoài không?", "Tùy phạm vi. Sửa mái và nền lớn thì nên bố trí chỗ ở tạm vài ngày."],
    ],
    related: ["lam-gac-lung-nha-cap-4-di-an", "nang-nen-nha-di-an", "sua-mai-ton-di-an"],
  },
  {
    phrase: "cải tạo nhà trọ dĩ an",
    kind: "sua",
    title: "Cải tạo nhà trọ Dĩ An 2026: sửa theo cụm phòng",
    seoDesc:
      "Cải tạo nhà trọ Dĩ An: chống thấm, điện nước, vệ sinh, sơn sửa từng dãy. Trung Nguyễn chia giai đoạn khi còn người thuê.",
    lead: "Cải tạo nhà trọ Dĩ An giúp dãy phòng cho thuê sạch hơn, giảm sự cố điện nước, và dễ giữ người thuê. Việc khó không nằm ở sơn tường, mà ở cách thi công khi dãy trọ vẫn đang có người ở.",
    h2: [
      "Cải tạo nhà trọ Dĩ An gồm những hạng mục nào?",
      "Thi công nhà trọ Dĩ An khi còn người thuê",
      "Quy trình cải tạo nhà trọ Dĩ An",
      "Báo giá cải tạo nhà trọ Dĩ An",
    ],
    body: [
      "Hạng mục hay gặp: mái tôn, chống thấm, nhà vệ sinh, điện nước từng phòng, nền, cửa, sơn. Dãy cũ nên tách aptomat và van nước theo cụm để sau này sửa không cắt cả nhà.",
      "Chia theo dãy hoặc theo nhóm phòng. Báo lịch cắt điện nước. Lối đi công nhân tách với lối người thuê. Xà bần dọn trong ngày.",
      "Khảo sát cả dãy, dự toán theo phòng mẫu rồi nhân theo hiện trạng, thi công cuốn chiếu, nghiệm thu từng cụm.",
      "Báo giá theo phòng và theo hạng mục dùng chung như mái, sân. Không lấy đơn giá nhà phố ở áp cho nhà trọ. Trung Nguyễn xem dãy rồi mới gửi bảng.",
    ],
    extra:
      "Cải tạo nhà trọ Dĩ An nên ưu tiên an toàn điện trước khi làm đẹp. Dây cũ quá tải là rủi ro lớn hơn tường ố màu.",
    faqs: [
      ["Cải tạo nhà trọ có cần để trống hết phòng không?", "Không bắt buộc. Có thể làm từng cụm nếu chủ nhà thống nhất lịch với người thuê."],
      ["Có làm lại nhà vệ sinh từng phòng trọ không?", "Có. Nên chống thấm lại khi đã đục sàn, không chỉ thay thiết bị."],
    ],
    related: ["sua-nha-tan-dong-hiep-di-an", "sua-nha-di-an", "chong-tham-nha-ve-sinh-di-an"],
  },
  {
    phrase: "sửa mái tôn dĩ an",
    kind: "mai",
    title: "Sửa mái tôn Dĩ An 2026: hết dột, giảm nóng",
    seoDesc:
      "Sửa mái tôn Dĩ An: thay tôn, xà gồ, máng nước, chống dột cổ ống. Trung Nguyễn khảo sát mái nhà cấp 4 và nhà trọ rồi mới báo giá.",
    lead: "Sửa mái tôn Dĩ An cần tìm đúng chỗ dột: lỗ vít, mí tôn, máng tràn, hoặc tôn đã thủng vì rỉ. Vá tạm một điểm trong khi cả mái đã mỏng thì mùa mưa sau dột chỗ khác.",
    h2: [
      "Sửa mái tôn Dĩ An gồm những việc gì?",
      "Khi nào nên thay cả mái tôn?",
      "Quy trình sửa mái tôn Dĩ An",
      "Báo giá sửa mái tôn Dĩ An",
    ],
    body: [
      "Kiểm tra xà gồ, độ dốc, máng nước, tôn và lớp chống nóng nếu có. Thay vít, xử lý mí, thông máng là sửa nhẹ. Tôn rỉ thủng nhiều thì thay tấm hoặc thay cả mái.",
      "Nên thay cả mái khi tôn đã mỏng, xà gồ cong, hoặc nhà hay dột dù đã vá nhiều lần. Nhà cấp 4 và nhà trọ Dĩ An hay rơi vào nhóm này sau nhiều mùa nắng mưa.",
      "Khảo sát mái, chốt sửa hay thay, che chắn đồ đạc, thi công, thử nước nếu cần, dọn phế liệu. Không tháo hết mái khi trời sắp mưa nếu chưa có bạt che.",
      "Giá theo diện tích mái, loại tôn, xà gồ và việc có phải thay máng hay không. Trung Nguyễn lên mái xem rồi báo.",
    ],
    extra:
      "Sửa mái tôn Dĩ An nên làm luôn máng và ống thoát. Máng tràn làm nước đổ vào tường, gia chủ tưởng tường thấm trong khi gốc nằm trên mái.",
    faqs: [
      ["Sửa mái tôn có ở trong nhà được không?", "Được nếu chỉ thay từng phần và có che tạm. Thay cả mái thì nên dọn đồ dễ ướt."],
      ["Có làm mái tôn chống nóng không?", "Có thể chọn tôn hoặc lớp cách nhiệt phù hợp. Loại vật tư chốt khi báo giá."],
    ],
    related: ["sua-nha-cap-4-di-an", "chong-tham-san-thuong-di-an", "sua-nha-di-an"],
  },
  {
    phrase: "nâng nền nhà dĩ an",
    kind: "sua",
    title: "Nâng nền nhà Dĩ An 2026: chống nước vào nhà",
    seoDesc:
      "Nâng nền nhà Dĩ An khi nền thấp hơn đường hoặc sân. Trung Nguyễn đo cốt nền, cửa và thoát nước trước khi đổ bù và báo giá.",
    lead: "Nâng nền nhà Dĩ An thường phát sinh sau khi đường hoặc hẻm được nâng cốt. Nhà cũ thấp hơn mặt đường thì mưa chảy vào nhà, cửa không mở hết, bậc cửa thành chỗ đọng nước.",
    h2: [
      "Khi nào cần nâng nền nhà Dĩ An?",
      "Nâng nền nhà Dĩ An cần đo những gì?",
      "Quy trình nâng nền nhà Dĩ An",
      "Chi phí nâng nền nhà Dĩ An",
    ],
    body: [
      "Cần nâng khi nền thấp hơn sân đường, khi muốn lát lại mà vẫn bị ngập, hoặc khi cải tạo nhà cấp 4 đồng bộ với cửa mới. Không nâng nền nếu chỉ cần sửa một chỗ lún cục bộ.",
      "Đo cốt nền trong nhà, cốt sân, cốt đường, chiều cao cửa và vị trí thoát nước. Nâng nền mà quên thoát nước sân thì nước vẫn quanh chân tường.",
      "Khảo sát, chốt cao độ, tháo lớp lát cũ nếu cần, đổ bù hoặc cán nền, xử lý bậc cửa, lát lại. Đồ đạc phải kê hoặc chuyển tạm.",
      "Giá theo diện tích, chiều cao nâng, và việc có phải đục nền cũ. Trung Nguyễn đo tại nhà rồi báo, vì mỗi căn lệch cốt một khác.",
    ],
    extra:
      "Nâng nền nhà Dĩ An nên làm cùng lúc với sửa bậc cửa và chống thấm chân tường. Nâng xong mà chân tường vẫn hút ẩm thì tường vẫn loang.",
    faqs: [
      ["Nâng nền bao nhiêu là đủ?", "Đủ khi nền trong nhà cao hơn chỗ nước hay đọng và cửa mở bình thường. Con số chốt sau khi đo, không lấy theo nhà bên cạnh."],
      ["Nâng nền có phải đục hết gạch không?", "Thường phải tháo lớp lát cũ để cán lại cho phẳng. Một số chỗ chỉ cán bù được nếu kết cấu cho phép."],
    ],
    related: ["sua-nha-cap-4-di-an", "sua-nha-di-an", "cai-tao-nha-di-an"],
  },
  {
    phrase: "sửa nhà không phát sinh dĩ an",
    kind: "sua",
    title: "Sửa nhà không phát sinh Dĩ An 2026: chốt phạm vi trước",
    seoDesc:
      "Sửa nhà không phát sinh Dĩ An khi dự toán ghi đủ hạng mục, vật tư và hiện trạng ẩn. Trung Nguyễn chỉ làm thêm khi gia chủ ký xác nhận.",
    lead: "Sửa nhà không phát sinh Dĩ An là mục tiêu kiểm soát chi phí, không phải khẩu hiệu. Phát sinh thật đến từ hiện trạng ẩn; phát sinh ảo đến từ báo giá thiếu hạng mục ngay từ đầu.",
    h2: [
      "Sửa nhà không phát sinh Dĩ An cần chốt những gì?",
      "Phát sinh thật và phát sinh do báo giá thiếu",
      "Cách Trung Nguyễn kiểm soát phát sinh khi sửa nhà Dĩ An",
      "Hợp đồng sửa nhà Dĩ An nên ghi gì?",
    ],
    body: [
      "Chốt phạm vi từng phòng, loại vật tư hoặc cấp tương đương, việc nào giữ lại, việc nào đập. Ảnh hiện trạng đính kèm dự toán. Hạng mục chưa mở ra xem được thì ghi rõ là tạm tính.",
      "Tường ẩm sau lớp sơn, ống mục trong hộp kỹ thuật, xà gồ mục là hiện trạng ẩn. Nếu dự toán đã ghi khảo sát kỹ và điều khoản mở hộp, gia chủ không bị bất ngờ. Nếu báo giá cố tình bỏ chống thấm, đó là thiếu hạng mục.",
      "Khảo sát kỹ, dự toán tách dòng, phát sinh phải có xác nhận mới làm, nghiệm thu theo biên bản. Gia chủ giữ bản dự toán đã ký.",
      "Hợp đồng ghi phạm vi, vật tư, tiến độ, cách thanh toán, bảo hành chống thấm, và quy trình phát sinh. Thanh toán theo mốc, không tạm ứng lớn khi chưa có bảng khối lượng.",
    ],
    extra:
      "Muốn sửa nhà không phát sinh Dĩ An, đừng chọn báo giá thấp nhất khi danh mục ngắn hơn hẳn các bên khác. Hãy so cùng một danh sách việc.",
    faqs: [
      ["Có cam kết sửa nhà Dĩ An không phát sinh đồng nào không?", "Chỉ sát được khi phạm vi và hiện trạng đã rõ. Vẫn nên có quỹ dự phòng nhỏ cho việc ẩn, ghi trong dự toán."],
      ["Phát sinh thì thanh toán thế nào?", "Làm thêm khi có xác nhận khối lượng và đơn giá. Không làm rồi mới báo."],
    ],
    related: ["bao-gia-sua-nha-tron-goi-di-an", "sua-nha-di-an", "khao-sat-xay-nha-mien-phi-di-an"],
  },
  {
    phrase: "cải tạo mặt tiền nhà dĩ an",
    kind: "ht",
    title: "Cải tạo mặt tiền nhà Dĩ An 2026: đẹp và đúng phép",
    seoDesc:
      "Cải tạo mặt tiền nhà Dĩ An: sửa tường, cửa, ban công, sơn ngoài. Trung Nguyễn khảo sát kết cấu mặt đứng trước khi ốp.",
    lead: "Cải tạo mặt tiền nhà Dĩ An làm nhà sáng hơn từ ngoài đường, nhưng mặt tiền gắn với kết cấu ban công, ô văng và chỉ giới. Ốp đá lên tường nứt mà không xử lý gốc thì vài mùa mưa đá sẽ bong.",
    h2: [
      "Cải tạo mặt tiền nhà Dĩ An gồm những việc gì?",
      "Mặt tiền nhà Dĩ An và thủ tục",
      "Quy trình cải tạo mặt tiền nhà Dĩ An",
      "Chi phí cải tạo mặt tiền nhà Dĩ An",
    ],
    body: [
      "Thường gồm sửa nứt, chống thấm tường ngoài, thay cửa, làm lại lan can, sơn hoặc ốp, đèn mặt tiền. Nhà phố hẹp nên giữ tỷ lệ cửa, không dán quá nhiều chi tiết.",
      "Đổi mặt ngoài, ban công, ô văng có thể thuộc diện phải đối chiếu thủ tục. Gia chủ nên hỏi UBND phường và xem Cổng Dịch vụ công trước khi thi công phần nhô ra.",
      "Khảo sát mặt đứng, chốt vật tư, giàn giáo và che chắn vỉa hè hoặc hẻm, thi công, vệ sinh. Nhà mặt tiền đường lớn cần giờ vận chuyển phù hợp.",
      "Giá theo diện tích mặt đứng, loại sơn hoặc đá, cửa và lan can. Trung Nguyễn báo sau khi đo mặt tiền, không báo theo chiều ngang đất.",
    ],
    extra:
      "Cải tạo mặt tiền nhà Dĩ An trong hẻm vẫn cần giàn giáo gọn và lối đi cho hàng xóm. Che chắn bụi sơn giúp giảm phản ánh trong lúc thi công.",
    faqs: [
      ["Chỉ sơn lại mặt tiền có cần xin phép không?", "Sơn lại thường khác với việc đổi kết cấu mặt ngoài. Nếu đục cửa, thêm ô văng thì nên hỏi cơ quan phường trước."],
      ["Có cải tạo mặt tiền nhà đang ở không?", "Có. Thi công từ ngoài, gia chủ vẫn dùng lối cửa trong thời gian đã thống nhất."],
    ],
    related: ["cai-tao-nha-di-an", "sua-nha-di-an", "xin-phep-xay-dung-di-an"],
  },
  {
    phrase: "làm gác lửng nhà cấp 4 dĩ an",
    kind: "tho",
    title: "Làm gác lửng nhà cấp 4 Dĩ An 2026: thêm chỗ ở",
    seoDesc:
      "Làm gác lửng nhà cấp 4 Dĩ An khi chiều cao và kết cấu cho phép. Trung Nguyễn khảo sát tường, móng và lối lên gác trước khi thi công.",
    lead: "Làm gác lửng nhà cấp 4 Dĩ An giúp thêm chỗ ngủ hoặc kho mà chưa phải nâng cả tầng. Gác chỉ an toàn khi tường chịu lực, chiều cao nhà và lối lên xuống được tính từ đầu.",
    h2: [
      "Làm gác lửng nhà cấp 4 Dĩ An cần điều kiện gì?",
      "Gác lửng khác nâng tầng thế nào?",
      "Quy trình làm gác lửng nhà cấp 4 Dĩ An",
      "Chi phí làm gác lửng nhà cấp 4 Dĩ An",
    ],
    body: [
      "Cần chiều cao đủ để ở dưới và trên gác không bị đụng đầu, tường hoặc cột chịu được tải, và chỗ đặt thang. Nhà mái thấp quá thì gác sẽ nóng và khó ở.",
      "Gác lửng thêm một mặt sàn trong khối nhà hiện hữu. Nâng tầng thêm chiều cao và thường đụng thủ tục nhiều hơn. Hai việc không thay cho nhau trên giấy tờ.",
      "Khảo sát, chốt vị trí gác và thang, dự toán, thi công kết cấu gác, lan can, điện, hoàn thiện. Nhà đang ở phải chống bụi khu dưới.",
      "Giá theo diện tích gác, loại sàn, thang và hoàn thiện. Trung Nguyễn báo sau khảo sát. Không lấy đơn giá xây nhà mới nhân cho diện tích gác.",
    ],
    extra:
      "Làm gác lửng nhà cấp 4 Dĩ An nên tính thông gió và nóng mái tôn. Gác sát mái tôn không có lớp chống nóng sẽ khó ở buổi trưa.",
    faqs: [
      ["Gác lửng có cần xin phép không?", "Tùy việc có làm thay đổi kết cấu và quy mô hay không. Nên hỏi phường trước khi thi công."],
      ["Nhà cấp 4 mái tôn có làm gác được không?", "Được nếu chiều cao và kết cấu đủ. Khảo sát tại nhà mới kết luận."],
    ],
    related: ["sua-nha-cap-4-di-an", "nang-tang-nha-pho-di-an", "sua-mai-ton-di-an"],
  },
  {
    phrase: "giá xây nhà phần thô dĩ an 2026",
    kind: "tho",
    title: "Giá xây nhà phần thô Dĩ An 2026: mốc 3.950.000đ/m²",
    seoDesc:
      "Giá xây nhà phần thô Dĩ An 2026 tham khảo 3.950.000đ/m². Trung Nguyễn giải thích cách tính m², móng cọc và phụ phí hẻm.",
    lead: "Giá xây nhà phần thô Dĩ An 2026 chỉ so được khi cùng danh mục và cùng cách đo sàn. Mốc Trung Nguyễn đang niêm yết là 3.950.000đ/m², chưa gồm móng cọc đặc biệt, tầng hầm và một số phụ phí hẻm.",
    h2: [
      "Giá xây nhà phần thô Dĩ An 2026 gồm những gì?",
      "Cách tính m² khi xem giá phần thô Dĩ An",
      "Khoản nào làm giá phần thô Dĩ An lệch mốc?",
      "Cách nhận báo giá phần thô Dĩ An sát thực tế",
    ],
    body: [
      "Phần thô gồm kết cấu móng khung mái và điện nước âm theo danh mục đã công bố. Hoàn thiện, cửa, thiết bị vệ sinh thuộc gói khác. Hỏi rõ mái bê tông hay mái tôn vì hai loại không cùng chi phí.",
      "Nhà hai tầng không lấy diện tích đất nhân đơn giá. Lấy tổng diện tích sàn theo quy ước tim tường hoặc thông thủy đã ghi hợp đồng. Móng và mái có hệ số riêng nếu hợp đồng áp dụng cách tính đó.",
      "Móng cọc, nền yếu, hẻm phải bơm bê tông, nhà sát tường chung khó đào — các khoản này làm tổng tiền lệch mốc. Đó là lý do phải khảo sát.",
      "Xem bảng giá trên website, đặt lịch đo đất, nhận dự toán tách dòng. Đối chiếu cùng năm 2026 và cùng phạm vi phần thô trước khi so với nhà thầu khác.",
    ],
    extra:
      "Khi hỏi giá xây nhà phần thô Dĩ An 2026, yêu cầu bên thi công ghi rõ đơn giá đã gồm nhân công hoàn thiện thô hay chưa. Hai cách chào giá này lệch nhau rõ.",
    faqs: [
      ["Giá 3.950.000đ/m² đã gồm hoàn thiện chưa?", "Chưa. Đó là mốc phần thô. Trọn gói tham khảo 5.950.000đ/m²."],
      ["Giá phần thô Dĩ An có cố định cả năm không?", "Mốc niêm yết để tham khảo. Thép, xi măng và hiện trạng thửa có thể làm dự toán thay đổi; thời điểm chốt ghi trong hợp đồng."],
    ],
    related: ["xay-nha-phan-tho-di-an", "xay-nha-tron-goi-di-an", "xay-nha-hem-hep-di-an"],
  },
  {
    phrase: "báo giá sửa nhà trọn gói dĩ an",
    kind: "sua",
    title: "Báo giá sửa nhà trọn gói Dĩ An 2026: tách hạng mục",
    seoDesc:
      "Báo giá sửa nhà trọn gói Dĩ An theo hiện trạng: chống thấm, điện nước, sơn sửa, hoàn thiện. Trung Nguyễn gửi bảng sau khảo sát.",
    lead: "Báo giá sửa nhà trọn gói Dĩ An phải tách hạng mục, vì mỗi căn hỏng một kiểu. Một con số m² cho mọi nhà sửa thường thiếu chống thấm hoặc thiếu điện nước, rồi phát sinh sau.",
    h2: [
      "Báo giá sửa nhà trọn gói Dĩ An gồm những dòng nào?",
      "Vì sao sửa nhà Dĩ An không lấy đơn giá xây mới?",
      "Cách đọc báo giá sửa nhà trọn gói Dĩ An",
      "Nhận báo giá sửa nhà Dĩ An tại Trung Nguyễn",
    ],
    body: [
      "Bảng nên có tháo dỡ, xây tô, chống thấm, điện nước, trần, sơn, lát ốp, cửa, mái. Mỗi dòng có khối lượng và đơn giá. Hạng mục chưa mở được thì ghi tạm tính.",
      "Xây mới tính theo m² sàn vì khối lượng lặp lại. Sửa nhà phụ thuộc hiện trạng. Nhà chỉ sơn khác hẳn nhà phải thay mái và làm lại vệ sinh.",
      "Đọc phạm vi, vật tư, việc không gồm, tiến độ, bảo hành. So hai báo giá khi cùng danh sách việc. Giá thấp vì bỏ dòng chống thấm thì không phải rẻ hơn.",
      "Gọi 0767 135 189 hoặc đặt lịch trên website. Kỹ thuật xem nhà, gửi bảng. Khảo sát theo lịch hẹn được hỗ trợ.",
    ],
    extra:
      "Khi nhận báo giá sửa nhà trọn gói Dĩ An, hỏi rõ nhà còn ở được trong lúc thi công không, và chi phí che chắn, dọn xà bần đã nằm trong bảng chưa.",
    faqs: [
      ["Báo giá sửa nhà Dĩ An có miễn phí không?", "Khảo sát theo lịch hẹn được hỗ trợ. Bảng giá gửi sau khi xem hiện trạng."],
      ["Sửa nhà trọn gói có gồm nội thất không?", "Trọn gói sửa chữa thường gồm phần xây sửa đã thống nhất. Nội thất rời tính riêng nếu gia chủ đặt thêm."],
    ],
    related: ["sua-nha-khong-phat-sinh-di-an", "sua-nha-di-an", "khao-sat-xay-nha-mien-phi-di-an"],
  },
  {
    phrase: "chi phí nâng tầng nhà dĩ an",
    kind: "tho",
    title: "Chi phí nâng tầng nhà Dĩ An 2026: những khoản phải tính",
    seoDesc:
      "Chi phí nâng tầng nhà Dĩ An gồm gia cố nếu cần, kết cấu tầng mới, hoàn thiện và thủ tục. Trung Nguyễn báo sau khảo sát móng cột.",
    lead: "Chi phí nâng tầng nhà Dĩ An không có một đơn giá dùng chung. Nhà chỉ cần đúc thêm một sàn khác hẳn nhà phải gia cố móng, đục mái và làm lại cầu thang.",
    h2: [
      "Chi phí nâng tầng nhà Dĩ An gồm những khoản nào?",
      "Vì sao hai nhà Dĩ An nâng tầng lệch giá?",
      "Cách dự trù chi phí nâng tầng nhà Dĩ An",
      "Nhận dự toán nâng tầng tại Trung Nguyễn",
    ],
    body: [
      "Các khoản thường có: khảo sát kết cấu, gia cố nếu cần, đục sàn mái, cột đà sàn tầng mới, cầu thang, chống thấm mái mới, hoàn thiện, và chi phí hồ sơ theo quy định. Che chắn nhà đang ở cũng là một dòng.",
      "Lệch giá vì móng, số tầng thêm, hẻm vận chuyển, và mức hoàn thiện. Nhà mặt tiền đường lớn dễ tập kết hơn nhà trong hẻm sâu.",
      "Đừng lấy đơn giá xây mới nhân diện tích tầng thêm rồi coi đó là đủ. Hãy yêu cầu bảng tách gia cố và hoàn thiện. Dự phòng cho hiện trạng ẩn sau khi đục mái.",
      "Trung Nguyễn khảo sát móng cột rồi mới gửi dự toán. Gọi hotline để đặt lịch. Không báo chi phí nâng tầng qua một tấm ảnh mặt tiền.",
    ],
    extra:
      "Khi tính chi phí nâng tầng nhà Dĩ An, hỏi luôn thời gian phải chuyển đồ và việc gia đình có ở lại tầng dưới được không. Chi phí ở tạm đôi khi bị quên.",
    faqs: [
      ["Nâng tầng có đắt hơn xây nhà mới không?", "Tùy hiện trạng. Nếu phải gia cố nhiều, tổng chi phí có thể cao. So sánh sau khảo sát mới đúng."],
      ["Có báo giá nâng tầng trước khi xem móng không?", "Chỉ nêu được các khoản cần tính. Con số chính thức cần khảo sát kết cấu."],
    ],
    related: ["nang-tang-nha-pho-di-an", "xin-phep-xay-dung-di-an", "lam-gac-lung-nha-cap-4-di-an"],
  },
  {
    phrase: "xây nhà hẻm hẹp dĩ an",
    kind: "tho",
    title: "Xây nhà hẻm hẹp Dĩ An 2026: bơm bê tông và ba gác",
    seoDesc:
      "Xây nhà hẻm hẹp Dĩ An cần đo miệng hẻm, tính bơm bê tông và vận chuyển ba gác. Trung Nguyễn khảo sát lối vào trước khi báo giá.",
    lead: "Xây nhà hẻm hẹp Dĩ An khác nhà mặt tiền ở khâu vận chuyển. Xe ben dừng ngoài miệng hẻm, vật tư vào bằng ba gác, bê tông dùng bơm. Nếu dự toán bỏ hai khoản này, giá đầu sẽ thấp rồi đội lên sau.",
    h2: [
      "Xây nhà hẻm hẹp Dĩ An cần đo gì ở miệng hẻm?",
      "Thi công nhà hẻm hẹp Dĩ An ra sao?",
      "An toàn và hàng xóm khi xây nhà hẻm hẹp",
      "Chi phí xây nhà hẻm hẹp Dĩ An",
    ],
    body: [
      "Đo bề ngang chỗ hẹp nhất, chỗ cua, chiều dài từ đường xe tải vào thửa, và chỗ quay đầu nếu có. Ảnh miệng hẻm không thay được thước.",
      "Tập kết vật tư theo chuyến nhỏ, đổ bê tông theo lịch bơm, che chắn lối đi. Cốp pha và thép phải đưa vào trước ngày đổ, không để thiếu giữa ca.",
      "Báo giờ ồn, không để vật tư chắn hẻm qua đêm, chụp hiện trạng nhà hai bên. Hẻm hẹp dễ va quẹt tường hàng xóm khi đưa tấm cốp pha.",
      "Đơn giá m² vẫn theo bảng giá, cộng vận chuyển và bơm. Trung Nguyễn đo hẻm rồi mới đưa các dòng phụ phí vào dự toán.",
    ],
    extra:
      "Xây nhà hẻm hẹp Dĩ An nên thống nhất chỗ để xe máy của hàng xóm trong ngày đổ bê tông. Việc nhỏ này giúp ca đổ không bị dừng giữa chừng.",
    faqs: [
      ["Hẻm dưới 3 m có xây nhà được không?", "Nhiều nhà vẫn xây được, nhưng phải tính bơm và ba gác. Khảo sát miệng hẻm mới chốt biện pháp."],
      ["Phụ phí hẻm có ghi trong hợp đồng không?", "Nên ghi thành dòng riêng, kèm điều kiện nếu thực tế hẻm khác lúc khảo sát."],
    ],
    related: ["xay-nha-an-binh-di-an", "xay-nha-phan-tho-di-an", "gia-xay-nha-phan-tho-di-an-2026"],
  },
  {
    phrase: "sửa nhà đang ở dĩ an",
    kind: "sua",
    title: "Sửa nhà đang ở Dĩ An 2026: chia khu, vẫn sinh hoạt",
    seoDesc:
      "Sửa nhà đang ở Dĩ An: chia giai đoạn, chừa bếp và vệ sinh tạm, che bụi. Trung Nguyễn thống nhất lịch thi công với gia chủ.",
    lead: "Sửa nhà đang ở Dĩ An khả thi khi phạm vi được chia khu. Gia đình cần còn chỗ ngủ, chỗ nấu và nhà vệ sinh dùng được. Đập cùng lúc cả căn thì phải dọn ra ngoài.",
    h2: [
      "Sửa nhà đang ở Dĩ An cần chuẩn bị gì?",
      "Thứ tự thi công khi nhà vẫn có người ở",
      "Bụi, ồn và an toàn khi sửa nhà đang ở",
      "Báo giá sửa nhà đang ở Dĩ An",
    ],
    body: [
      "Kê đồ vào phòng ít đụng trước, chụp hiện trạng, thống nhất giờ ồn với hàng xóm nếu nhà trong hẻm. Người già và trẻ nhỏ nên tránh khu đang đục.",
      "Làm khu ướt và mái trước, rồi mới sơn. Giữ một nhà vệ sinh hoạt động đến khi cái mới dùng được. Điện nước cắt theo giờ đã báo.",
      "Che bạt, dọn xà bần trong ngày, không để đinh và dây điện hở lối đi. Công nhân ra vào theo lối đã thống nhất.",
      "Giá có thể nhỉnh hơn nhà trống vì thi công chia ca và che chắn. Trung Nguyễn ghi rõ điều này trong dự toán để gia chủ khỏi bất ngờ.",
    ],
    extra:
      "Sửa nhà đang ở Dĩ An nên có một người trong nhà nắm lịch cắt điện nước. Thông tin lệch giữa các thành viên dễ làm hỏng thực phẩm hoặc gián đoạn việc học của trẻ.",
    faqs: [
      ["Sửa nhà đang ở mất bao lâu hơn nhà trống?", "Thường lâu hơn vì phải chia khu. Số ngày cụ thể chốt sau khảo sát."],
      ["Có sửa nhà đang ở vào cuối tuần không?", "Lịch thi công thống nhất với gia chủ và điều kiện hẻm. Giờ ồn cần báo trước."],
    ],
    related: ["sua-nha-di-an", "sua-nha-khong-phat-sinh-di-an", "cai-tao-nha-di-an"],
  },
  {
    phrase: "xin phép xây dựng dĩ an",
    kind: "ht",
    title: "Xin phép xây dựng Dĩ An 2026: hồ sơ và lưu ý",
    seoDesc:
      "Xin phép xây dựng Dĩ An: chuẩn bị giấy đất, bản vẽ, đối chiếu nơi nộp theo quy định hiện hành. Trung Nguyễn hỗ trợ hồ sơ khi thi công.",
    lead: "Xin phép xây dựng Dĩ An là bước làm trước khi khởi công nhà mới, nâng tầng hoặc cải tạo làm đổi kết cấu, mặt ngoài. Thủ tục và nơi nộp đi theo quy định đang áp dụng, nên gia chủ cần đối chiếu thông tin mới nhất.",
    h2: [
      "Khi nào cần xin phép xây dựng Dĩ An?",
      "Hồ sơ xin phép xây dựng Dĩ An thường gồm gì?",
      "Trung Nguyễn hỗ trợ xin phép xây dựng Dĩ An thế nào?",
      "Lưu ý khi chờ phép xây dựng Dĩ An",
    ],
    body: [
      "Xây mới, nâng tầng, cơi nới, đổi mặt tiền hoặc kết cấu thường phải đối chiếu thủ tục. Sửa bên trong không đổi kết cấu có thể thuộc diện khác. Hỏi UBND phường khi chưa chắc.",
      "Thường cần giấy tờ đất, đơn theo mẫu, bản vẽ, giấy tờ nhân thân. Thành phần cụ thể theo từng loại việc. Tra cứu trên Cổng Dịch vụ công Quốc gia và hướng dẫn của địa phương.",
      "Trung Nguyễn hỗ trợ bản vẽ và danh mục hồ sơ khi gia chủ ký thi công. Công ty không thay cơ quan nhà nước cấp phép. Thời gian chờ phụ thuộc hồ sơ và cơ quan tiếp nhận.",
      "Không đổ móng khi chưa rõ tình trạng hồ sơ. Sai chỉ giới, tum vượt phép là lý do hồ sơ bị trả và công trình bị dừng.",
    ],
    extra:
      "Khi xin phép xây dựng Dĩ An, dùng đúng địa chỉ và tên phường trên giấy tờ hiện tại. Gọi tên địa danh cũ trên đơn dễ làm hồ sơ phải sửa.",
    faqs: [
      ["Xin phép xây dựng Dĩ An nộp ở đâu?", "Nơi nộp theo quy định hiện hành, thường gắn với UBND cấp có thẩm quyền tại địa phương. Đối chiếu Cổng Dịch vụ công trước khi nộp."],
      ["Trung Nguyễn có hỗ trợ bản vẽ xin phép không?", "Có, khi gia chủ làm việc với công ty về thiết kế hoặc thi công."],
    ],
    related: ["nang-tang-nha-pho-di-an", "xay-nha-tron-goi-di-an", "cai-tao-mat-tien-nha-di-an"],
  },
  {
    phrase: "khảo sát xây nhà miễn phí dĩ an",
    kind: "tho",
    title: "Khảo sát xây nhà miễn phí Dĩ An 2026: đặt lịch tại nhà",
    seoDesc:
      "Khảo sát xây nhà miễn phí Dĩ An theo lịch hẹn. Trung Nguyễn đo hiện trạng, tư vấn phương án rồi mới gửi báo giá. Hotline 0767 135 189.",
    lead: "Khảo sát xây nhà miễn phí Dĩ An giúp gia chủ có số đo thật trước khi so báo giá. Trung Nguyễn hỗ trợ khảo sát theo lịch hẹn tại Dĩ An: xem đất, hẻm, nhà cũ, rồi mới nói phương án xây hay sửa.",
    h2: [
      "Khảo sát xây nhà miễn phí Dĩ An gồm những việc gì?",
      "Cần chuẩn bị gì trước buổi khảo sát?",
      "Sau khảo sát gia chủ nhận được gì?",
      "Đặt lịch khảo sát xây nhà Dĩ An",
    ],
    body: [
      "Kỹ thuật xem vị trí, đường vào, hiện trạng nhà hoặc đất, nhu cầu số tầng hoặc hạng mục sửa. Với nhà cũ, xem thêm nứt, thấm, mái, điện nước. Buổi khảo sát không thay cho khoan địa chất nếu công trình cần số liệu đó.",
      "Mang giấy đất hoặc ảnh sổ nếu có, ảnh chỗ hỏng, ý muốn số phòng, và người quyết định có mặt. Nhà đang cho thuê thì báo trước để vào được các phòng.",
      "Gia chủ nhận tư vấn hướng làm, các khoản cần tính, và lịch gửi báo giá. Chưa khảo sát thì mọi đơn giá chỉ là mốc tham khảo trên website.",
      "Gọi 0767 135 189 – 0767 418 144 hoặc để lại thông tin tại trang liên hệ. Văn phòng 27/5 An Bình, phường Dĩ An, TP.HCM.",
    ],
    extra:
      "Khảo sát xây nhà miễn phí Dĩ An nên làm vào lúc xem được mái và sân thượng, không chỉ đứng ngoài cổng. Chỗ thấm thường nằm ở nơi gia chủ ít để ý.",
    faqs: [
      ["Khảo sát xây nhà Dĩ An có mất phí không?", "Khảo sát theo lịch hẹn được hỗ trợ. Gọi hotline để đặt giờ."],
      ["Khảo sát xong có bắt buộc ký hợp đồng không?", "Không. Gia chủ nhận tư vấn và báo giá rồi mới quyết định."],
    ],
    related: ["cong-ty-xay-dung-di-an", "bao-gia-sua-nha-tron-goi-di-an", "gia-xay-nha-phan-tho-di-an-2026"],
  },
  {
    phrase: "xây nhà thuận an",
    kind: "tho",
    title: "Xây nhà Thuận An 2026: khảo sát nhà phố và nhà trọ",
    seoDesc:
      "Xây nhà Thuận An: khảo sát đất, hẻm, nhà phố và nhà ở kết hợp cho thuê. Trung Nguyễn nhận việc khu giáp Dĩ An, báo giá sau đo.",
    lead: "Xây nhà Thuận An nằm trong vùng Trung Nguyễn nhận việc cùng Dĩ An. Khu này nhiều nhà phố, nhà trọ và nhà ở kết hợp cho thuê, nên mặt bằng phải chốt công năng trước khi đổ cột.",
    h2: [
      "Xây nhà Thuận An cần lưu ý gì?",
      "Nhà ở kết hợp cho thuê tại Thuận An",
      "Quy trình xây nhà Thuận An",
      "Chi phí xây nhà Thuận An",
    ],
    body: [
      "Xem đường vào, nền, thoát nước và nhà liền kề như khi xây tại Dĩ An. Một số tuyến đông xe tải, giờ tập kết vật tư cần tính trước.",
      "Nếu tầng trệt cho thuê, lối đi và điện nước nên tách với phần gia đình ở. Đổi ý sau khi có dầm sẽ đục phá.",
      "Khảo sát, chốt mặt bằng, hồ sơ phép theo địa phương, thi công, hoàn thiện. Xác nhận logistics trước khi nhận lịch.",
      "Áp mốc phần thô và trọn gói trên website, cộng móng và vận chuyển. Báo giá sau khảo sát, không lấy giá nhà mẫu áp cho mọi thửa Thuận An.",
    ],
    extra:
      "Xây nhà Thuận An nên xác nhận địa chỉ thửa và nơi nộp hồ sơ theo giấy tờ hiện tại. Thủ tục đi theo cơ quan có thẩm quyền, không theo thói quen gọi tên cũ.",
    faqs: [
      ["Trung Nguyễn có xây nhà Thuận An không?", "Có, khi khảo sát xác nhận được đường vào và lịch thi công."],
      ["Xây nhà Thuận An có làm phần thô không?", "Có. Gia chủ chọn phần thô hoặc trọn gói tùy ngân sách hoàn thiện."],
    ],
    related: ["xay-nha-tron-goi-di-an", "cai-tao-nha-tro-di-an", "cong-ty-xay-dung-di-an"],
  },
  {
    phrase: "sửa nhà linh xuân thủ đức",
    kind: "sua",
    title: "Sửa nhà Linh Xuân Thủ Đức 2026: khu giáp Dĩ An",
    seoDesc:
      "Sửa nhà Linh Xuân Thủ Đức: chống thấm, điện nước, cải tạo nhà phố giáp Dĩ An. Trung Nguyễn khảo sát tận nơi, báo giá theo hạng mục.",
    lead: "Sửa nhà Linh Xuân Thủ Đức thuận đường từ văn phòng Trung Nguyễn tại Dĩ An. Nhà khu này hay cần chống thấm, làm lại điện nước và cải tạo nhà phố trong hẻm, tương tự các việc đang làm bên Dĩ An.",
    h2: [
      "Sửa nhà Linh Xuân Thủ Đức thường gồm việc gì?",
      "Khảo sát nhà Linh Xuân trước khi sửa",
      "Quy trình sửa nhà Linh Xuân Thủ Đức",
      "Báo giá sửa nhà Linh Xuân Thủ Đức",
    ],
    body: [
      "Hạng mục hay gặp: mái và sân thượng thấm, nhà vệ sinh, tường ẩm, mặt tiền cũ, điện nước. Nhà đang ở thì chia khu như các ca sửa tại Dĩ An.",
      "Xem đường hẻm, chỗ để vật tư, hiện trạng nhà liền kề. Linh Xuân giáp Dĩ An nên lịch khảo sát thường xếp cùng tuyến trong ngày.",
      "Đặt lịch, khảo sát, dự toán, thi công, nghiệm thu. Phát sinh chỉ làm khi gia chủ xác nhận.",
      "Báo theo hạng mục sau khi xem nhà. Không lấy đơn giá xây mới áp cho việc sửa. Hotline 0767 135 189.",
    ],
    extra:
      "Sửa nhà Linh Xuân Thủ Đức nên nói rõ nhà thuộc hẻm xe hơi hay chỉ xe máy. Điều này đổi cách vận chuyển xà bần và vật tư.",
    faqs: [
      ["Trung Nguyễn có sửa nhà Linh Xuân không?", "Có, khi lịch khảo sát và đường vào phù hợp. Gọi hotline để xác nhận."],
      ["Sửa nhà Linh Xuân có nhận chống thấm riêng không?", "Có. Có thể làm riêng sân thượng hoặc nhà vệ sinh nếu gia chủ chưa sửa cả căn."],
    ],
    related: ["sua-nha-di-an", "xay-nha-binh-thang-di-an", "chong-tham-san-thuong-di-an"],
  },
  {
    phrase: "xây dựng trung nguyên dĩ an",
    kind: "ht",
    title: "Xây dựng Trung Nguyên Dĩ An 2026: văn phòng và dịch vụ",
    seoDesc:
      "Xây dựng Trung Nguyên Dĩ An: xây nhà, sửa chữa, cải tạo nhà ở. Văn phòng 27/5 An Bình. Hotline 0767 135 189 – 0767 418 144.",
    lead: "Xây dựng Trung Nguyên Dĩ An là cách gia chủ tìm đúng đơn vị đang đặt văn phòng tại An Bình. Công ty nhận xây nhà, sửa chữa và cải tạo nhà ở dân dụng, khảo sát tại chỗ rồi mới báo giá.",
    h2: [
      "Xây dựng Trung Nguyên Dĩ An làm những việc gì?",
      "Vì sao gia chủ Dĩ An tìm Trung Nguyên?",
      "Cách làm việc với Xây dựng Trung Nguyên Dĩ An",
      "Liên hệ Xây dựng Trung Nguyên Dĩ An",
    ],
    body: [
      "Năm nhóm việc chính: xây nhà trọn gói, sửa chữa nhà, cải tạo nâng cấp, thi công nhà phố biệt thự, hoàn thiện dân dụng. Đơn giá xây mới công khai trên trang báo giá.",
      "Văn phòng tại địa phương giúp đặt lịch khảo sát nhanh. Gia chủ xem công trình thật, hỏi phạm vi, rồi mới ký. Công ty không nhận cầu đường hay nhà xưởng công nghiệp.",
      "Gọi hoặc để lại thông tin, hẹn khảo sát, nhận dự toán, ký phạm vi, thi công có giám sát, bàn giao. Bảo hành theo hạng mục đã thống nhất.",
      "Địa chỉ 27/5 An Bình, phường Dĩ An, TP.HCM. Hotline 0767 135 189 – 0767 418 144. Zalo cùng số 0767 135 189.",
    ],
    extra:
      "Khi tìm xây dựng Trung Nguyên Dĩ An, đối chiếu tên công ty trên hợp đồng: Công ty TNHH Xây Dựng và Điện Lạnh Trung Nguyễn. Số điện thoại trên website là đầu mối đặt lịch.",
    faqs: [
      ["Xây dựng Trung Nguyên Dĩ An ở địa chỉ nào?", "27/5 An Bình, phường Dĩ An, TP.HCM."],
      ["Trung Nguyên có nhận sửa nhà ngoài Dĩ An không?", "Có nhận TP.HCM và khu lân cận như Thuận An, Thủ Đức, Đồng Nai khi xác nhận được lịch khảo sát."],
    ],
    related: ["cong-ty-xay-dung-di-an", "xay-nha-tron-goi-di-an", "khao-sat-xay-nha-mien-phi-di-an"],
  },
];

function relatedHtml(slugs) {
  return slugs
    .map((slug) => {
      const item = KEYWORDS.find((k) => k.slug === slug);
      const href = item ? `/${keywordNewsSlug(item)}` : `/${slug}`;
      const label = item?.phrase || slug;
      return `<a href="${href}">${esc(label)}</a>`;
    })
    .join(", ");
}

function softenHeading(heading, phrase, keep) {
  if (keep) return heading;
  const re = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
  const cleaned = heading.replace(re, "").replace(/\s+/g, " ").replace(/^[:\-–,]\s*/, "").replace(/\s+([:?])/g, "$1").trim();
  if (cleaned.length >= 18) return cleaned;
  if (/quy trình/i.test(heading)) return "Quy trình làm việc với Trung Nguyễn";
  if (/chi phí|báo giá/i.test(heading)) return "Chi phí và cách nhận báo giá";
  if (/hồ sơ/i.test(heading)) return "Hồ sơ cần chuẩn bị";
  return cleaned || heading;
}

function articleHtml(post, index) {
  const kw = post.phrase;
  const photos = PHOTOS[post.kind] || PHOTOS.tho;
  const img = (n) => photos[(index + n) % photos.length];
  const headings = post.h2.map((heading, i) => softenHeading(heading, kw, i === 0));
  const sections = headings
    .map(
      (heading, i) => `<h2 id="muc-${i + 1}">${esc(heading)}</h2>
<p>${esc(post.body[i])}</p>`,
    )
    .join("\n");
  const faqs = post.faqs.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n");
  const more = (MORE[post.phrase] || post.more || [])
    .map((p) => `<p>${esc(p)}</p>`)
    .join("\n");

  return `<p><strong>${esc(kw)}</strong> — ${esc(post.lead)}</p>
<p>${esc(NAP)} Bài viết về <strong>${esc(kw)}</strong> giúp gia chủ nắm việc cần làm trước khi gọi thầu, từ khảo sát đến nghiệm thu.</p>
<nav class="toc"><strong>Mục lục</strong>
<ol>
<li><a href="#muc-1">${esc(headings[0])}</a></li>
<li><a href="#muc-2">${esc(headings[1])}</a></li>
<li><a href="#muc-3">${esc(headings[2])}</a></li>
<li><a href="#muc-4">${esc(headings[3])}</a></li>
<li><a href="#thuc-te">Kinh nghiệm hiện trường</a></li>
<li><a href="#luu-y">Lưu ý khi chọn nhà thầu</a></li>
<li><a href="#faq">Câu hỏi thường gặp</a></li>
</ol>
</nav>
${sections}
<p><img src="${img(0)}" alt="${esc(kw)}" /></p>
<p><img src="${img(1)}" alt="${esc(kw)} — hiện trường Xây Dựng Trung Nguyễn" /></p>
<h2 id="thuc-te">Kinh nghiệm hiện trường</h2>
${more}
<p>Nhà trong hẻm cần tính giờ vận chuyển, chỗ để xe hàng xóm và lối thoát khi có sự cố. Nhà mặt tiền đường lớn dễ tập kết hơn nhưng vẫn phải che chắn bụi và giữ lối đi bộ. Trung Nguyễn ghi các điều kiện này vào nhật ký thi công để gia chủ theo dõi được từng tuần.</p>
<p>Vật tư chính như thép, xi măng, ống nước nên đối chiếu lúc giao hàng. Ảnh trước khi đổ bê tông, ảnh chống thấm trước khi lát, ảnh điện nước trước khi tô là ba mốc nên lưu. Khi cần bảo hành, những ảnh này giúp xác định đúng nguyên nhân.</p>
<p>Gia chủ bận việc vẫn có thể theo dõi qua ảnh và biên bản. Nên cử một người trong nhà nắm lịch cắt điện nước, lịch đổ bê tông và các khoản phát sinh. Thông tin lệch giữa các thành viên thường làm chậm việc hơn là thiếu thợ.</p>
<p>Khi đã rõ nhu cầu <strong>${esc(kw)}</strong>, gia chủ nên đối chiếu công trình thật và bảng giá trước khi chọn đội thi công.</p>
<h2 id="luu-y">Lưu ý khi chọn nhà thầu</h2>
<p>${esc(post.extra)}</p>
<p>Nếu phạm vi <strong>${esc(kw)}</strong> thay đổi sau khảo sát, hai bên cập nhật phụ lục rồi mới làm tiếp.</p>
<p>Gia chủ nên chốt phạm vi, vật tư và cách tính khối lượng trước khi tạm ứng. Thủ tục nhà đất đối chiếu tại <a href="https://dichvucong.gov.vn">Cổng Dịch vụ công Quốc gia</a>. Xem <a href="/bao-gia">bảng báo giá</a>, <a href="/mau-nha">công trình thực tế</a> và <a href="/lien-he">trang liên hệ</a>.</p>
<p>Hợp đồng nên ghi tên người giám sát, tiến độ theo giai đoạn, bảo hành chống thấm và cách xử lý khi trời mưa kéo dài. Thanh toán theo mốc nghiệm thu, không tạm ứng lớn khi chưa có bảng khối lượng. Giữ lại một phần giá trị đến khi hết các lỗi nhỏ sau bàn giao.</p>
<p><img src="${img(2)}" alt="Thi công ${esc(kw)}" /></p>
<p><img src="${img(3)}" alt="${esc(kw)} tại Dĩ An" /></p>
<h2 id="faq">Câu hỏi thường gặp về ${esc(kw)}</h2>
${faqs}
<h3>Liên hệ khảo sát thế nào?</h3>
<p>Gọi 0767 135 189 – 0767 418 144 hoặc <a href="/lien-he#dat-lich">đặt lịch khảo sát</a>. Văn phòng 27/5 An Bình, phường Dĩ An, TP.HCM.</p>
<p>Bài cùng cụm: ${relatedHtml(post.related)}.</p>
<p>Tóm lại, <strong>${esc(kw)}</strong> nên bắt đầu bằng khảo sát hiện trạng. Trung Nguyễn đo tại chỗ, gửi phạm vi rõ, rồi mới thi công.</p>
<p>Đặt lịch nếu bạn cần tư vấn <strong>${esc(kw)}</strong> tại nhà.</p>`;
}

function densify(html, phrase) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text.split(" ").filter(Boolean).length;
  const re = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  const hits = text.match(re)?.length || 0;
  const density = words ? (hits / words) * 100 : 0;
  return { words, hits, density };
}

function ensureLength(html, phrase) {
  let out = html;
  let stats = densify(out, phrase);
  const fillers = [
    "Trước khi ký, gia chủ nên đọc lại danh mục việc làm và việc không làm. Hai danh sách này quan trọng hơn một câu cam kết chung trên báo giá.",
    "Nếu nhà còn người ở, hãy thống nhất phòng nào giữ lại đến cuối. Việc chia khu giúp sinh hoạt không bị cắt cùng lúc với lúc đục phá.",
    "Sau bàn giao, nên giữ biên bản, ảnh nghiệm thu và số điện thoại người phụ trách. Khi cần bảo hành, thông tin này rút ngắn thời gian xử lý.",
    "Mùa mưa ở khu vực này đến nhanh. Hạng mục mái, sân thượng và chân tường nên được ưu tiên nếu nhà đang thấm, trước khi làm phần thẩm mỹ.",
  ];
  let i = 0;
  while (stats.words < 920 && i < fillers.length) {
    out += `\n<p>${esc(fillers[i])}</p>`;
    stats = densify(out, phrase);
    i += 1;
  }
  return { html: out, ...densify(out, phrase) };
}

if (POSTS.length !== 30) throw new Error(`Expected 30 posts, got ${POSTS.length}`);

const byPhrase = new Map(KEYWORDS.map((k) => [k.phrase, k]));
const report = [];

POSTS.forEach((post, index) => {
  const item = byPhrase.get(post.phrase);
  if (!item) throw new Error(`Keyword missing in keywords.js: ${post.phrase}`);
  const built = ensureLength(articleHtml(post, index), post.phrase);
  articles[item.slug] = built.html;
  const slug = keywordNewsSlug(item);
  const faqs = [
    ...post.faqs.map(([q, a]) => ({ q, a })),
    {
      q: `${cap(post.phrase)} liên hệ thế nào?`,
      a: "Gọi 0767 135 189 – 0767 418 144 hoặc đặt lịch trên trang Liên hệ. Văn phòng 27/5 An Bình, phường Dĩ An, TP.HCM.",
    },
  ];
  const title = /yên tâm|minh bạch|trọn gói|uy tín|an toàn|tốt|đẹp/i.test(post.title)
    ? post.title
    : `${post.title}, yên tâm`;
  const row = {
    slug,
    keywordSlug: item.slug,
    source: "keyword",
    group: item.group,
    title,
    image: item.image,
    imageAlt: post.phrase,
    date: dateOf(index),
    html: built.html,
    gallery: [],
    seoKeyword: post.phrase,
    seoTitle: `${title} | Xây Dựng Trung Nguyễn`,
    seoDesc: post.seoDesc.slice(0, 158),
    desc: post.seoDesc.slice(0, 158),
    faqs,
  };
  const existing = news.findIndex((p) => p.slug === slug || p.keywordSlug === item.slug);
  if (existing >= 0) news[existing] = { ...news[existing], ...row };
  else news.unshift(row);
  report.push({ slug, words: built.words, hits: built.hits, density: Number(built.density.toFixed(2)), title: post.title });
});

writeFileSync(articlesPath, JSON.stringify(articles));
writeFileSync(newsPath, JSON.stringify(news));
console.log(JSON.stringify({ posts: report.length, minWords: Math.min(...report.map((r) => r.words)), maxWords: Math.max(...report.map((r) => r.words)), minDens: Math.min(...report.map((r) => r.density)), maxDens: Math.max(...report.map((r) => r.density)), report }, null, 2));
