import { useState } from "react";

const GUIDE_SECTIONS = [
  {
    icon: "🌅",
    title: "Thời điểm lý tưởng",
    desc: "Đến sớm nhất có thể",
    items: [
      { q: "Giờ nào tốt nhất?", a: "Từ 5–7 giờ sáng là khung giờ vàng — chợ họp sớm từ 4 giờ, nhộn nhịp nhất lúc 5–6 giờ khi ánh bình minh còn hồng trên mặt sông." },
      { q: "Mùa nào nên đi?", a: "Tháng 11 đến tháng 4 (mùa khô) là thời điểm lý tưởng nhất. Tránh tháng 9–10 khi lũ dâng cao khiến chợ họp không đều." },
      { q: "Thứ mấy trong tuần?", a: "Thứ 7 và Chủ nhật chợ họp đông hơn, nhưng cũng đông khách hơn. Ngày thường (Thứ 3–5) nếu muốn cảnh chân thực hơn." },
    ],
  },
  {
    icon: "🚤",
    title: "Lịch trình di chuyển",
    desc: "Từ trung tâm Cần Thơ",
    items: [
      { q: "Đi từ bến Ninh Kiều", a: "Thuê ghe tại bến Ninh Kiều, đi khoảng 20–30 phút theo sông Cần Thơ. Giá thuê ghe riêng khoảng 200.000–300.000₫/giờ. Đây là cách đi được khuyến nghị nhất." },
      { q: "Đi bằng xe máy/ô tô", a: "Theo đường Cách Mạng Tháng 8 về hướng Nam, đến cầu Cái Răng rẽ xuống bến thuyền. Có bãi giữ xe miễn phí gần bến. Thời gian 15–20 phút." },
      { q: "Đặt tour trọn gói", a: "Nhiều khách sạn và công ty du lịch tại Cần Thơ cung cấp tour sáng sớm, bao gồm đón tại khách sạn, hướng dẫn viên và bữa sáng trên sông." },
    ],
  },
  {
    icon: "⭐",
    title: "Trải nghiệm không thể bỏ lỡ",
    desc: "Những điều phải làm",
    items: [
      { q: "Mua trái cây trực tiếp trên ghe", a: "Đây là điều thú vị nhất tại chợ nổi — gọi ghe lại và mua trực tiếp các loại trái cây tươi ngon từ vườn với giá gốc của thương lái." },
      { q: "Thử bữa sáng trên ghe hủ tiếu", a: "Ngồi ăn một tô hủ tiếu hoặc bún riêu nóng hổi trên chiếc ghe lắc lư nhẹ theo sóng — trải nghiệm này sẽ khó quên suốt đời." },
      { q: "Chụp ảnh bình minh sông nước", a: "Mang máy ảnh và đặt ghe ra giữa sông vào lúc bình minh. Ánh nắng sớm chiếu qua sương mù tạo ra những bức ảnh tuyệt đẹp." },
    ],
  },
  {
    icon: "⚠️",
    title: "Những lưu ý quan trọng",
    desc: "Đảm bảo an toàn và tôn trọng",
    items: [
      { q: "An toàn trên sông", a: "Luôn mặc áo phao khi đi ghe. Không đứng hoặc ngồi trên mạn thuyền. Trẻ em cần có người lớn giám sát liên tục. Tránh xa khu vực ghe máy chạy nhanh." },
      { q: "Tôn trọng văn hoá địa phương", a: "Xin phép trước khi chụp ảnh người bán hàng. Không mặc cả quá đà với mức giá đã thấp. Bỏ rác đúng nơi quy định, không vứt xuống sông." },
      { q: "Chuẩn bị trước khi đi", a: "Mặc quần áo thoáng mát, mang kem chống nắng và mũ nón. Mang đủ tiền mặt vì nhiều ghe không nhận thanh toán điện tử. Chuẩn bị thuốc say sóng nếu cần." },
    ],
  },
  {
    icon: "🍱",
    title: "Đặc sản nên thử",
    desc: "Không thể bỏ qua",
    items: [
      { q: "Trái cây mua về", a: "Sầu riêng Ri6, xoài cát Hòa Lộc, nhãn xuồng cơm vàng — những loại trái cây đặc trưng miền Tây. Mua trực tiếp từ ghe hàng để đảm bảo độ tươi và giá tốt nhất." },
      { q: "Mắm và đặc sản mang về", a: "Mắm cá linh, mắm sặc, mắm thái — những đặc sản độc đáo của miền Tây. Mua ở chợ nổi hoặc các cửa hàng gần bến thuyền, được đóng gói kỹ để mang đi xa." },
      { q: "Kẹo dừa và bánh dân gian", a: "Kẹo dừa Bến Tre, bánh phồng sữa, bánh tét lá cẩm — những món quà ngọt ngào để mang về tặng gia đình và bạn bè sau chuyến đi." },
    ],
  },
];

export function GuidePage() {
  const [openSection, setOpenSection] = useState(0);
  const [openItem, setOpenItem] = useState(null);

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif" }}>Danh Mục · Cẩm Nang</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--foreground)" }}>
              Hướng Dẫn Du Lịch<br />
              <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Chợ Nổi Cái Răng</span>
            </h1>
          </div>
          <p className="text-muted-foreground max-w-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Mọi thứ bạn cần biết để có một chuyến đi hoàn hảo đến chợ nổi Cái Răng.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-8">
        {/* Left nav */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-1">
            {GUIDE_SECTIONS.map((sec, i) => (
              <button
                key={i}
                onClick={() => setOpenSection(openSection === i ? null : i)}
                className="w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
                style={{
                  backgroundColor: openSection === i ? "var(--primary)" : "transparent",
                  color: openSection === i ? "#fff" : "var(--muted-foreground)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span className="text-lg">{sec.icon}</span>
                <span className="text-sm font-medium">{sec.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-4">
          {GUIDE_SECTIONS.map((sec, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl overflow-hidden"
              style={{ display: openSection === null || openSection === i ? "block" : undefined }}
            >
              <button
                onClick={() => setOpenSection(openSection === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{sec.icon}</span>
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "var(--foreground)" }}>{sec.title}</h2>
                    <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>{sec.desc}</p>
                  </div>
                </div>
                <svg
                  width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className="transition-transform flex-shrink-0"
                  style={{ transform: openSection === i ? "rotate(180deg)" : "rotate(0)", color: "var(--muted-foreground)" }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {openSection === i && (
                <div className="border-t border-border divide-y divide-border">
                  {sec.items.map((item, j) => {
                    const key = `${i}-${j}`;
                    return (
                      <div key={j}>
                        <button
                          onClick={() => setOpenItem(openItem === key ? null : key)}
                          className="w-full text-left flex items-center justify-between px-6 py-4 hover:bg-secondary/50 transition-colors"
                        >
                          <p className="text-sm font-medium text-foreground pr-4" style={{ fontFamily: "'Inter', sans-serif" }}>{item.q}</p>
                          <svg
                            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            className="transition-transform flex-shrink-0"
                            style={{ transform: openItem === key ? "rotate(180deg)" : "rotate(0)", color: "var(--muted-foreground)" }}
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                        {openItem === key && (
                          <div className="px-6 pb-5">
                            <div className="pl-4 border-l-2 border-accent">
                              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.a}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick tips */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div
          className="rounded-2xl p-8 grid sm:grid-cols-3 gap-6"
          style={{ background: "linear-gradient(135deg, #2d5016 0%, #1c2b22 100%)" }}
        >
          <div className="text-center">
            <p className="text-3xl mb-2">🌤</p>
            <p style={{ fontFamily: "'Playfair Display', serif", color: "#e8963a", fontSize: "1.1rem" }}>Thời tiết</p>
            <p className="text-white/70 text-sm mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>28–33°C · Mang kem chống nắng</p>
          </div>
          <div className="text-center">
            <p className="text-3xl mb-2">💰</p>
            <p style={{ fontFamily: "'Playfair Display', serif", color: "#e8963a", fontSize: "1.1rem" }}>Chi phí</p>
            <p className="text-white/70 text-sm mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>150k–500k₫/người · Tùy tour</p>
          </div>
          <div className="text-center">
            <p className="text-3xl mb-2">📞</p>
            <p style={{ fontFamily: "'Playfair Display', serif", color: "#e8963a", fontSize: "1.1rem" }}>Hotline</p>
            <p className="text-white/70 text-sm mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>1800 1234 · 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
}