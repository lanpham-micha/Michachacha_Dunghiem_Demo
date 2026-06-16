import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const HIGHLIGHTS = [
  {
    img: "/images/6.png.png", // Sửa chuẩn đuôi .png.png của bạn
    tag: "Biểu tượng",
    title: "\"Biển hiệu\" treo trên sóng nước",
    desc: "Khám phá nét văn hoá \"treo gì bán nấy\" độc đáo của chợ nổi giữa dòng sông miền Tây.",
    detail: "Mỗi ghe hàng treo lên một cây sào dài (gọi là \"bẹo\") những sản phẩm mình bán — từ trái cây, rau củ đến đồ ăn. Đây là cách quảng cáo độc đáo và đặc trưng chỉ có ở chợ nổi miền Tây.",
  },
  {
    img: "/images/4.png.png", // Sửa chuẩn đuôi .png.png của bạn
    tag: "Cảnh quan",
    title: "Bình minh trên sông — Khung cảnh thơ mộng",
    desc: "Hơn 5 năm. Một thời vàng son khi nhập sống thường ngày không chỉ là mưu sinh mà còn là nghệ thuật sống.",
    detail: "Ánh bình minh đầu ngày chiếu xuống dòng sông, phản chiếu trên hàng trăm mái ghe tạo nên bức tranh sống động không thể quên. Du khách thường đặt tour sớm từ 4-5 giờ sáng để tận hưởng khoảnh khắc kỳ diệu này.",
  },
  {
    img: "/images/3.png.png", // Sửa chuẩn đuôi .png.png của bạn
    tag: "Sản vật",
    title: "Trái cây nhiệt đới phong phú",
    desc: "Chợ nổi Cái Răng là nơi quy tụ đặc sản nông sản tươi từ khắp vùng đồng bằng sông Cửu Long.",
    detail: "Từ sầu riêng, xoài, chôm chôm đến thanh long, mít, nhãn — tất cả đều được các thương lái ghe vận chuyển từ vườn thẳng đến chợ, đảm bảo tươi ngon và giá hợp lý.",
  },
  {
    img: "/images/8.png.png", // Sửa chuẩn đuôi .png.png của bạn
    tag: "Cuộc sống",
    title: "\"Ghe là nhà\" — Đời sống sông nước",
    desc: "Lấy mui ghe làm mái, lấy lòng sông làm nền nhà — cuộc sống của người dân chợ nổi giản dị nhưng đầy nghĩa tình.",
    detail: "Nhiều gia đình sống hoàn toàn trên thuyền suốt nhiều đời. Con cái lớn lên trên sông nước, học bơi trước khi học đi, và gắn bó với nhịp sống buôn bán tự nhiên đặc trưng của vùng đất này.",
  },
];

export function HighlightsPage() {
  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-14 text-center">
        <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif" }}>Danh Mục · Nét Nổi Bật</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--foreground)" }}>
          Những Điều Không Thể<br /><span style={{ fontStyle: "italic", color: "var(--accent)" }}>Bỏ Lỡ</span>
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          Từ những chiếc ghe chở đầy trái cây đến ánh bình minh lung linh trên sóng — chợ nổi Cái Răng ẩn chứa vô vàn điều kỳ diệu.
        </p>
      </div>

      {/* Highlights grid */}
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        {HIGHLIGHTS.map((h, i) => (
          <div
            key={i}
            className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}
          >
            <div className={`w-full h-80 rounded-2xl overflow-hidden border border-border/40 shadow-sm ${i % 2 === 1 ? "[direction:ltr]" : ""}`}>
              <ImageWithFallback
                src={h.img}
                alt={h.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className={i % 2 === 1 ? "[direction:ltr]" : ""}>
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
              >
                {h.tag}
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "var(--foreground)", lineHeight: 1.3 }}>
                {h.title}
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{h.desc}</p>
              <div className="mt-4 p-4 rounded-xl border-l-4" style={{ backgroundColor: "var(--secondary)", borderLeftColor: "var(--accent)" }}>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{h.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}