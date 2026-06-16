const typeScale = [
  { label: "Display", size: "3rem", weight: "700", family: "'Playfair Display', serif", sample: "Hệ thống thiết kế BA26" },
  { label: "H1", size: "2rem", weight: "600", family: "'Playfair Display', serif", sample: "Heading Level One" },
  { label: "H2", size: "1.5rem", weight: "600", family: "'Playfair Display', serif", sample: "Heading Level Two" },
  { label: "H3", size: "1.25rem", weight: "500", family: "'Inter', sans-serif", sample: "Heading Level Three" },
  { label: "Body", size: "1rem", weight: "400", family: "'Inter', sans-serif", sample: "Văn bản nội dung thông thường, dễ đọc, phù hợp cho đoạn văn dài." },
  { label: "Small", size: "0.875rem", weight: "400", family: "'Inter', sans-serif", sample: "Chú thích nhỏ, thông tin phụ trợ" },
  { label: "Mono", size: "0.875rem", weight: "400", family: "'JetBrains Mono', monospace", sample: "const token = '#c8a96e';" },
];

export function TypographySection() {
  return (
    <section className="py-16 border-t border-border">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted-foreground tracking-widest">02</span>
        <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
          Typography
        </h2>
      </div>
      <div className="space-y-1">
        {typeScale.map((item) => (
          <div
            key={item.label}
            className="grid items-center gap-6 py-5 border-b border-border hover:bg-card transition-colors px-4 -mx-4 rounded"
            style={{ gridTemplateColumns: "80px 1fr 160px" }}
          >
            <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">{item.label}</span>
            <span
              style={{
                fontFamily: item.family,
                fontSize: item.size,
                fontWeight: item.weight,
                lineHeight: 1.3,
                color: "var(--foreground)",
              }}
            >
              {item.sample}
            </span>
            <div className="text-right hidden sm:block">
              <p className="font-mono text-xs text-muted-foreground">{item.size} / {item.weight}</p>
              <p className="font-mono text-xs text-muted-foreground mt-0.5 truncate">{item.family.split(",")[0].replace(/'/g, "")}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
