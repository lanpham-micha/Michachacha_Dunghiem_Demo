export function HomePage({ onNavigate }) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero.png.png" // Sửa chuẩn đuôi .png.png của bạn
            alt="Chợ nổi Cái Răng"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(28,43,34,0.82) 40%, rgba(28,43,34,0.3) 100%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="max-w-xl">
            <p
              className="mb-4 tracking-widest uppercase text-sm"
              style={{ fontFamily: "'Inter', sans-serif", color: "#e8963a", letterSpacing: "0.15em" }}
            >
              Cần Thơ · Đồng Bằng Sông Cửu Long
            </p>
            <h1
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 700, lineHeight: 1.1, color: "#fff" }}
            >
              Trái Tim<br />
              <span style={{ fontStyle: "italic", color: "#e8963a" }}>Giao Thương</span><br />
              Miền Sông Nước
            </h1>
            <p
              className="mt-6 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.82)", fontSize: "1.05rem", maxWidth: "420px" }}
            >
              Chợ nổi Cái Răng — nơi hàng trăm chiếc ghe cùng viết nên nhịp sống sôi động của miền Tây sông nước từ hơn 5 thế kỷ qua.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate("tours")}
                className="px-6 py-3.5 rounded-full text-base font-medium transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
              >
                Khám Phá Ngay
              </button>
              <button
                onClick={() => onNavigate("history")}
                className="px-6 py-3.5 rounded-full text-base font-medium transition-all border border-white/40 hover:bg-white/10"
                style={{ color: "#fff", fontFamily: "'Inter', sans-serif" }}
              >
                Tìm Hiểu Lịch Sử
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section style={{ backgroundColor: "var(--primary)" }} className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "5+", label: "Thế kỷ hình thành" },
            { value: "300+", label: "Ghe thuyền mỗi sáng" },
            { value: "4:00", label: "Giờ chợ họp sớm nhất" },
            { value: "10km", label: "Từ trung tâm Cần Thơ" }
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700, color: "#e8963a" }}>{s.value}</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm tracking-widest uppercase mb-3" style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif", letterSpacing: "0.12em" }}>
              Giới thiệu
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "var(--foreground)", lineHeight: 1.25 }}>
              Hơn 5 thế kỷ,<br />
              <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Ngôi chợ sống trên sóng</span>
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
              Chợ nổi Cái Răng nằm trên sông Cần Thơ, cách trung tâm thành phố Cần Thơ khoảng 6km về phía Nam. Đây là một trong những chợ nổi lớn và đặc sắc nhất vùng đồng bằng sông Cửu Long.
            </p>
            <button
              onClick={() => onNavigate("history")}
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
              style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif" }}
            >
              Đọc thêm lịch sử
            </button>
          </div>
          
          {/* Sửa kích thước khung chống nhòe hình */}
          <div className="grid grid-cols-2 gap-4 items-start">
            <div className="h-72 rounded-2xl overflow-hidden border border-border/40 shadow-sm">
              <img
                src="/images/2.png.png" // Khớp chuẩn file thực tế của bạn
                alt="Giới thiệu vị trí"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-72 rounded-2xl overflow-hidden mt-8 border border-border/40 shadow-sm">
              <img
                src="/images/3.png.png" // Khớp chuẩn file thực tế của bạn
                alt="Khung cảnh buôn bán"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}