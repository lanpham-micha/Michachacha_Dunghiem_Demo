const swatches = [
  { name: "Background", value: "#f7f4ef", textColor: "#1a1714", description: "Trang nền chính" },
  { name: "Foreground", value: "#1a1714", textColor: "#f7f4ef", description: "Văn bản mặc định" },
  { name: "Card", value: "#faf8f4", textColor: "#1a1714", description: "Bề mặt thẻ" },
  { name: "Primary", value: "#1a1714", textColor: "#f7f4ef", description: "Tương tác chính" },
  { name: "Secondary", value: "#ede9e1", textColor: "#1a1714", description: "Bề mặt phụ" },
  { name: "Accent", value: "#c8a96e", textColor: "#1a1714", description: "Nhấn mạnh vàng đất" },
  { name: "Muted", value: "#e8e3d8", textColor: "#1a1714", description: "Nền mờ nhạt" },
  { name: "Muted FG", value: "#7a7060", textColor: "#f7f4ef", description: "Nhãn, chú thích" },
  { name: "Destructive", value: "#c0392b", textColor: "#ffffff", description: "Lỗi, xóa" },
  { name: "Border", value: "#d4cfc6", textColor: "#1a1714", description: "Đường phân cách" },
];

export function ColorSection() {
  return (
    <section className="py-16">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted-foreground tracking-widest">01</span>
        <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
          Color Tokens
        </h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {swatches.map((swatch) => (
          <div key={swatch.name} className="group">
            <div
              className="h-24 rounded-lg border border-border flex items-end p-3 transition-transform group-hover:-translate-y-1"
              style={{ backgroundColor: swatch.value }}
            >
              <span
                className="font-mono text-xs tracking-wide"
                style={{ color: swatch.textColor, opacity: 0.8 }}
              >
                {swatch.value}
              </span>
            </div>
            <div className="mt-2 px-1">
              <p className="text-sm text-foreground" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                {swatch.name}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{swatch.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}