export function CardSection() {
  return (
    <section className="py-16 border-t border-border">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted-foreground tracking-widest">04</span>
        <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
          Cards
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Basic card */}
        <div className="bg-card border border-border rounded-xl p-6 hover:shadow-sm transition-shadow">
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-3">Basic</p>
          <h3 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Thẻ cơ bản
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Thẻ đơn giản hiển thị nội dung với viền nhẹ và nền kem.
          </p>
        </div>

        {/* Featured card */}
        <div className="bg-primary text-primary-foreground rounded-xl p-6 hover:shadow-md transition-shadow">
          <p className="font-mono text-xs tracking-widest uppercase mb-3 opacity-60">Featured</p>
          <h3 className="mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Thẻ nổi bật
          </h3>
          <p className="text-sm leading-relaxed opacity-75">
            Thẻ với nền tối, dùng để nhấn mạnh nội dung quan trọng.
          </p>
        </div>

        {/* Accent card */}
        <div
          className="rounded-xl p-6 hover:shadow-sm transition-shadow border border-accent/40"
          style={{ backgroundColor: "#fdf6ec" }}
        >
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Accent</p>
          <h3 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Thẻ accent
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Thẻ với màu accent vàng đất, phù hợp cho callout hoặc highlight.
          </p>
        </div>

        {/* Stat card */}
        <div className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between hover:shadow-sm transition-shadow">
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase">Thống kê</p>
          <div className="mt-4">
            <p className="text-muted-foreground text-sm mb-1">Tổng sinh viên</p>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700, lineHeight: 1, color: "var(--foreground)" }}>
              1,248
            </p>
            <p className="text-xs text-accent mt-2 font-mono">↑ 12.4% so với kỳ trước</p>
          </div>
        </div>

        {/* Profile card */}
        <div className="bg-card border border-border rounded-xl p-6 hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-primary-foreground"
              style={{ backgroundColor: "var(--primary)", fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700 }}
            >
              N
            </div>
            <div>
              <p className="text-foreground font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Nguyễn Văn An</p>
              <p className="text-sm text-muted-foreground">BA26 · UI Designer</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Thành viên tích cực của nhóm thiết kế, chuyên về UX Research.
          </p>
        </div>

        {/* Image card */}
        <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-sm transition-shadow">
          <div className="h-36 bg-muted relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=150&fit=crop&auto=format"
              alt="Design workspace"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-2">Image</p>
            <h3 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>Thẻ có ảnh</h3>
            <p className="text-sm text-muted-foreground mt-1">Kết hợp hình ảnh và nội dung văn bản.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
