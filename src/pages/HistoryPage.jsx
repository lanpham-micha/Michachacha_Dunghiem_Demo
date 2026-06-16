const TIMELINE = [
  {
    year: "Thế kỷ XVI–XVII",
    title: "Hình thành",
    desc: "Chợ nổi Cái Răng bắt đầu hình thành cùng với quá trình khai phá vùng đất Nam Bộ của những lưu dân người Việt. Giao thương bằng đường sông là huyết mạch của vùng đồng bằng sông Cửu Long.",
  },
  {
    year: "Thế kỷ XIX",
    title: "Phát triển hưng thịnh",
    desc: "Dưới thời nhà Nguyễn, chợ nổi ngày càng phát triển, trở thành trung tâm giao thương lớn của vùng miền Tây. Hàng trăm ghe thuyền chở nông sản, trái cây từ các tỉnh đổ về.",
  },
  {
    year: "Thế kỷ XX",
    title: "Biểu tượng văn hoá",
    desc: "Chợ nổi Cái Răng trở thành biểu tượng văn hoá của đồng bằng sông Cửu Long, được nhiều học giả và nghệ sĩ ghi chép, vẽ tranh và sáng tác thơ ca về vẻ đẹp đặc sắc này.",
  },
  {
    year: "2016",
    title: "Di sản văn hóa phi vật thể",
    desc: "Bộ Văn hóa, Thể thao và Du lịch Việt Nam công nhận Chợ nổi Cái Răng là Di sản văn hóa phi vật thể Quốc gia, khẳng định giá trị lịch sử và văn hoá độc đáo của chợ nổi.",
  },
  {
    year: "Hiện nay",
    title: "Điểm đến du lịch quốc tế",
    desc: "Chợ nổi Cái Răng đón hàng triệu lượt khách trong nước và quốc tế mỗi năm. Hình ảnh những chiếc ghe trĩu nặng trái cây dưới ánh bình minh đã trở thành biểu tượng của du lịch Cần Thơ.",
  },
];

export function HistoryPage() {
  return (
    <div className="pt-20 pb-24">
      {/* Hero banner */}
      <div className="relative h-72 overflow-hidden">
        <img
          src="/images/14.png.png" // Sửa chuẩn đuôi .png.png của bạn
          alt="Chợ nổi Cái Răng lịch sử"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center" style={{ background: "linear-gradient(to right, rgba(28,43,34,0.85) 50%, transparent)" }}>
          <div className="max-w-7xl mx-auto px-6 w-full">
            <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "#e8963a", fontFamily: "'Inter', sans-serif" }}>Danh Mục · Lịch sử</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff" }}>
              Hơn 5 thế kỷ<br /><span style={{ fontStyle: "italic" }}>Ngôi chợ trên sóng</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-card border border-border rounded-2xl p-8 mb-16">
          <p className="leading-relaxed text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontStyle: "italic" }}>
            "Chợ nổi Cái Răng là nơi hội tụ của những con người cần mẫn, lưu giữ nghề xưa qua bao thế hệ — một nhịp sống văn hoá không thể tìm thấy ở bất kỳ đâu."
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px" style={{ backgroundColor: "var(--border)" }} />
          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <div key={i} className="relative pl-12">
                <div
                  className="absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 border-background"
                  style={{ backgroundColor: i === TIMELINE.length - 1 ? "var(--accent)" : "var(--primary)", color: "#fff" }}
                >
                  {i + 1}
                </div>
                <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: "var(--accent)" }}>{item.year}</p>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "var(--foreground)" }}>{item.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image section co giãn tỷ lệ vàng chống méo hình */}
        <div className="mt-20 flex flex-col sm:flex-row gap-6 justify-center items-center">
          <div className="w-full sm:w-1/2 h-80 rounded-2xl overflow-hidden border border-border/50 shadow-sm">
            <img
              src="/images/2.png.png" // Khớp chuẩn file thực tế của bạn
              alt="Thuyền truyền thống"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full sm:w-1/2 h-80 rounded-2xl overflow-hidden border border-border/50 shadow-sm">
            <img
              src="/images/3.png.png" // Khớp chuẩn file thực tế của bạn
              alt="Sinh hoạt trên sông"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
} 