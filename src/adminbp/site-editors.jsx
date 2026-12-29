import { useEffect, useState } from "react";
import { flushCms, patchCms, useCms } from "../lib/cms.js";
import { CardList, Field, ImageField, ItemActions, SaveBar, SwitchField, moveItem } from "./ui.jsx";

export function NavEditor() {
  const cms = useCms();
  const [nav, setNav] = useState(cms.nav);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setNav(cms.nav);
  }, [cms.nav]);

  return (
    <>
      <div className="adminbp-page-head">
        <h1>Menu website</h1>
        <p>Các mục trên header và footer. Bật “Menu dịch vụ” để hiện danh sách dịch vụ khi rê chuột.</p>
      </div>
      <div className="adminbp-form">
        <CardList title="Mục menu" onAdd={() => setNav([...nav, { to: "/", label: "Mục mới", menu: false }])}>
          {nav.map((item, i) => (
            <article key={`${item.to}-${i}`} className="adminbp-item">
              <div className="adminbp-grid">
                <Field label="Tên" value={item.label} onChange={(v) => setNav(nav.map((x, n) => (n === i ? { ...x, label: v } : x)))} />
                <Field label="Đường dẫn" value={item.to} onChange={(v) => setNav(nav.map((x, n) => (n === i ? { ...x, to: v } : x)))} />
              </div>
              <SwitchField
                label="Menu dịch vụ"
                checked={!!item.menu}
                onChange={(v) => setNav(nav.map((x, n) => (n === i ? { ...x, menu: v } : x)))}
              />
              <ItemActions onUp={() => setNav(moveItem(nav, i, -1))} onDown={() => setNav(moveItem(nav, i, 1))} onRemove={() => setNav(nav.filter((_, n) => n !== i))} />
            </article>
          ))}
        </CardList>
        <SaveBar
          message={message}
          onSave={async () => {
            patchCms({ nav });
            await flushCms();
            setMessage("Đã lưu menu");
          }}
        />
      </div>
    </>
  );
}

export function FaqEditor() {
  const cms = useCms();
  const [faqs, setFaqs] = useState(cms.faqs);
  const [page, setPage] = useState(cms.pages.faq);
  const [block, setBlock] = useState(cms.faqBlock);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setFaqs(cms.faqs);
    setPage(cms.pages.faq);
    setBlock(cms.faqBlock);
  }, [cms.faqs, cms.pages.faq, cms.faqBlock]);

  return (
    <>
      <div className="adminbp-page-head">
        <h1>Hỏi đáp</h1>
        <p>Câu hỏi trên trang chủ, trang Hỏi đáp và khung chat.</p>
      </div>
      <div className="adminbp-form">
        <div className="adminbp-grid">
          <Field label="Kicker trang" value={page.kicker} onChange={(v) => setPage({ ...page, kicker: v })} />
          <Field label="Tiêu đề trang" value={page.title} onChange={(v) => setPage({ ...page, title: v })} />
          <Field label="Mô tả trang" value={page.lead} onChange={(v) => setPage({ ...page, lead: v })} multiline span2 />
          <Field label="Kicker khối" value={block.kicker} onChange={(v) => setBlock({ ...block, kicker: v })} />
          <Field label="Tiêu đề khối" value={block.title} onChange={(v) => setBlock({ ...block, title: v })} />
          <Field label="Mô tả khối" value={block.lead} onChange={(v) => setBlock({ ...block, lead: v })} multiline span2 />
        </div>
        <CardList title="Câu hỏi" onAdd={() => setFaqs([...faqs, { q: "Câu hỏi mới", a: "", keys: [] }])}>
          {faqs.map((item, i) => (
            <article key={i} className="adminbp-item">
              <div className="adminbp-grid">
                <Field label="Câu hỏi" value={item.q} onChange={(v) => setFaqs(faqs.map((x, n) => (n === i ? { ...x, q: v } : x)))} span2 />
                <Field label="Trả lời" value={item.a} onChange={(v) => setFaqs(faqs.map((x, n) => (n === i ? { ...x, a: v } : x)))} multiline span2 />
                <Field
                  label="Từ khóa nhận diện (cách nhau bởi dấu phẩy)"
                  value={(item.keys || []).join(", ")}
                  onChange={(v) =>
                    setFaqs(faqs.map((x, n) => (n === i ? { ...x, keys: v.split(",").map((s) => s.trim()).filter(Boolean) } : x)))
                  }
                  span2
                />
              </div>
              <ItemActions onUp={() => setFaqs(moveItem(faqs, i, -1))} onDown={() => setFaqs(moveItem(faqs, i, 1))} onRemove={() => setFaqs(faqs.filter((_, n) => n !== i))} />
            </article>
          ))}
        </CardList>
        <SaveBar
          message={message}
          onSave={async () => {
            patchCms({ faqs, faqBlock: block, pages: { ...cms.pages, faq: page } });
            await flushCms();
            setMessage("Đã lưu hỏi đáp");
          }}
        />
      </div>
    </>
  );
}

export function ShowcaseEditor() {
  const cms = useCms();
  const [showcase, setShowcase] = useState(cms.showcase);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setShowcase(cms.showcase);
  }, [cms.showcase]);

  return (
    <>
      <div className="adminbp-page-head">
        <h1>Ảnh công trình</h1>
        <p>Album ảnh thật trên trang chủ và trang Công trình.</p>
      </div>
      <div className="adminbp-form">
        <CardList title="Công trình" onAdd={() => setShowcase([...showcase, { src: "/cong-trinh/tn-01.jpg", title: "Công trình mới", cat: "dansu", place: "TP.HCM" }])}>
          {showcase.map((item, i) => (
            <article key={`${item.src}-${i}`} className="adminbp-item">
              <div className="adminbp-grid">
                <ImageField label="Ảnh" value={item.src} onChange={(v) => setShowcase(showcase.map((x, n) => (n === i ? { ...x, src: v } : x)))} />
                <Field label="Tiêu đề" value={item.title} onChange={(v) => setShowcase(showcase.map((x, n) => (n === i ? { ...x, title: v } : x)))} />
                <Field label="Nhóm (caitao / dansu)" value={item.cat} onChange={(v) => setShowcase(showcase.map((x, n) => (n === i ? { ...x, cat: v } : x)))} />
                <Field label="Địa điểm" value={item.place} onChange={(v) => setShowcase(showcase.map((x, n) => (n === i ? { ...x, place: v } : x)))} />
              </div>
              <ItemActions
                onUp={() => setShowcase(moveItem(showcase, i, -1))}
                onDown={() => setShowcase(moveItem(showcase, i, 1))}
                onRemove={() => setShowcase(showcase.filter((_, n) => n !== i))}
              />
            </article>
          ))}
        </CardList>
        <SaveBar
          message={message}
          onSave={async () => {
            patchCms({ showcase });
            await flushCms();
            setMessage("Đã lưu ảnh công trình");
          }}
        />
      </div>
    </>
  );
}

export function BlocksEditor() {
  const cms = useCms();
  const [priceBoard, setPriceBoard] = useState(cms.priceBoard);
  const [consult, setConsult] = useState(cms.consult);
  const [calc, setCalc] = useState(cms.calc);
  const [chat, setChat] = useState(cms.chat);
  const [guide, setGuide] = useState(cms.lobanGuide);
  const [keywords, setKeywords] = useState(cms.pages.keywords);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setPriceBoard(cms.priceBoard);
    setConsult(cms.consult);
    setCalc(cms.calc);
    setChat(cms.chat);
    setGuide(cms.lobanGuide);
    setKeywords(cms.pages.keywords);
  }, [cms.priceBoard, cms.consult, cms.calc, cms.chat, cms.lobanGuide, cms.pages.keywords]);

  const units = calc.units || { tho: {}, tron: {} };

  return (
    <>
      <div className="adminbp-page-head">
        <h1>Khối trang chủ & công cụ</h1>
        <p>Bảng giá, form tư vấn, máy tính giá, chat, thước lỗ ban và trang từ khóa.</p>
      </div>
      <div className="adminbp-form">
        <article className="adminbp-item">
          <h2>Bảng báo giá</h2>
          <div className="adminbp-grid">
            <Field label="Kicker" value={priceBoard.kicker} onChange={(v) => setPriceBoard({ ...priceBoard, kicker: v })} />
            <Field label="Tiêu đề" value={priceBoard.title} onChange={(v) => setPriceBoard({ ...priceBoard, title: v })} />
            <Field label="Mô tả" value={priceBoard.lead} onChange={(v) => setPriceBoard({ ...priceBoard, lead: v })} multiline span2 />
            <Field label="Lưu ý" value={priceBoard.note} onChange={(v) => setPriceBoard({ ...priceBoard, note: v })} multiline span2 />
            <Field label="Nút CTA" value={priceBoard.cta} onChange={(v) => setPriceBoard({ ...priceBoard, cta: v })} />
          </div>
        </article>
        <article className="adminbp-item">
          <h2>Khối tư vấn</h2>
          <div className="adminbp-grid">
            <ImageField label="Ảnh" value={consult.image} onChange={(v) => setConsult({ ...consult, image: v })} />
            <Field label="Alt ảnh" value={consult.imageAlt} onChange={(v) => setConsult({ ...consult, imageAlt: v })} />
            <Field label="Kicker" value={consult.kicker} onChange={(v) => setConsult({ ...consult, kicker: v })} />
            <Field label="Tiêu đề" value={consult.title} onChange={(v) => setConsult({ ...consult, title: v })} />
            <Field label="Chữ nhấn" value={consult.titleAccent} onChange={(v) => setConsult({ ...consult, titleAccent: v })} />
            <Field label="Mô tả" value={consult.lead} onChange={(v) => setConsult({ ...consult, lead: v })} multiline span2 />
            <Field label="Tiêu đề form" value={consult.formTitle} onChange={(v) => setConsult({ ...consult, formTitle: v })} />
            <Field label="Mô tả form" value={consult.formLead} onChange={(v) => setConsult({ ...consult, formLead: v })} />
            <Field
              label="Nhu cầu (mỗi dòng 1 ý)"
              value={(consult.needs || []).join("\n")}
              onChange={(v) => setConsult({ ...consult, needs: v.split("\n").map((s) => s.trim()).filter(Boolean) })}
              multiline
            />
            <Field
              label="Khung giờ (mỗi dòng 1 giờ)"
              value={(consult.slots || []).join("\n")}
              onChange={(v) => setConsult({ ...consult, slots: v.split("\n").map((s) => s.trim()).filter(Boolean) })}
              multiline
            />
          </div>
        </article>
        <article className="adminbp-item">
          <h2>Máy tính giá</h2>
          <div className="adminbp-grid">
            <Field label="Kicker" value={calc.kicker} onChange={(v) => setCalc({ ...calc, kicker: v })} />
            <Field label="Tiêu đề" value={calc.title} onChange={(v) => setCalc({ ...calc, title: v })} />
            <Field label="Ghi chú" value={calc.note} onChange={(v) => setCalc({ ...calc, note: v })} multiline span2 />
            <Field label="Phần thô TB" value={String(units.tho?.tb ?? "")} onChange={(v) => setCalc({ ...calc, units: { ...units, tho: { ...units.tho, tb: Number(v) || 0 } } })} />
            <Field label="Phần thô TB-Khá" value={String(units.tho?.kha ?? "")} onChange={(v) => setCalc({ ...calc, units: { ...units, tho: { ...units.tho, kha: Number(v) || 0 } } })} />
            <Field label="Phần thô Khá+" value={String(units.tho?.plus ?? "")} onChange={(v) => setCalc({ ...calc, units: { ...units, tho: { ...units.tho, plus: Number(v) || 0 } } })} />
            <Field label="Trọn gói TB" value={String(units.tron?.tb ?? "")} onChange={(v) => setCalc({ ...calc, units: { ...units, tron: { ...units.tron, tb: Number(v) || 0 } } })} />
            <Field label="Trọn gói TB-Khá" value={String(units.tron?.kha ?? "")} onChange={(v) => setCalc({ ...calc, units: { ...units, tron: { ...units.tron, kha: Number(v) || 0 } } })} />
            <Field label="Trọn gói Khá+" value={String(units.tron?.plus ?? "")} onChange={(v) => setCalc({ ...calc, units: { ...units, tron: { ...units.tron, plus: Number(v) || 0 } } })} />
          </div>
        </article>
        <article className="adminbp-item">
          <h2>Khung chat</h2>
          <div className="adminbp-grid">
            <Field label="Tiêu đề" value={chat.title} onChange={(v) => setChat({ ...chat, title: v })} />
            <Field label="Phụ đề" value={chat.subtitle} onChange={(v) => setChat({ ...chat, subtitle: v })} />
            <Field label="Lời chào" value={chat.greeting} onChange={(v) => setChat({ ...chat, greeting: v })} multiline span2 />
            <Field label="Khi chưa khớp câu hỏi" value={chat.fallback} onChange={(v) => setChat({ ...chat, fallback: v })} multiline span2 />
            <Field
              label="Gmail nhận thông báo chat"
              value={chat.notifyEmail || "butphamarketing@gmail.com"}
              onChange={(v) => setChat({ ...chat, notifyEmail: v })}
              span2
            />
          </div>
        </article>
        <article className="adminbp-item">
          <h2>Hướng dẫn thước lỗ ban</h2>
          <div className="adminbp-grid">
            <Field label="Kicker" value={guide.kicker} onChange={(v) => setGuide({ ...guide, kicker: v })} />
            <Field label="Tiêu đề" value={guide.title} onChange={(v) => setGuide({ ...guide, title: v })} />
            <Field label="Mô tả" value={guide.lead} onChange={(v) => setGuide({ ...guide, lead: v })} multiline span2 />
            <Field
              label="3 loại thước (mỗi dòng 1 ý)"
              value={(guide.items || []).join("\n")}
              onChange={(v) => setGuide({ ...guide, items: v.split("\n").map((s) => s.trim()).filter(Boolean) })}
              multiline
              span2
            />
            <Field label="Ghi chú" value={guide.note} onChange={(v) => setGuide({ ...guide, note: v })} multiline span2 />
          </div>
        </article>
        <article className="adminbp-item">
          <h2>Trang từ khóa</h2>
          <div className="adminbp-grid">
            <Field label="Kicker" value={keywords.kicker} onChange={(v) => setKeywords({ ...keywords, kicker: v })} />
            <Field label="Tiêu đề" value={keywords.title} onChange={(v) => setKeywords({ ...keywords, title: v })} />
            <Field label="Mô tả" value={keywords.lead} onChange={(v) => setKeywords({ ...keywords, lead: v })} multiline span2 />
          </div>
        </article>
        <SaveBar
          message={message}
          onSave={async () => {
            patchCms({
              priceBoard,
              consult,
              calc,
              chat,
              lobanGuide: guide,
              pages: { ...cms.pages, keywords },
            });
            await flushCms();
            setMessage("Đã lưu các khối website");
          }}
        />
      </div>
    </>
  );
}
