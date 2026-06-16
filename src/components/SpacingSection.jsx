const spacingTokens = [
  { token: "4px", label: "xs", usage: "Gap nhỏ giữa icon và text" },
  { token: "8px", label: "sm", usage: "Padding bên trong badge, tag" },
  { token: "12px", label: "md", usage: "Padding nút nhỏ" },
  { token: "16px", label: "base", usage: "Padding nút chuẩn, khoảng cách item" },
  { token: "24px", label: "lg", usage: "Padding card, section spacing nhỏ" },
  { token: "32px", label: "xl", usage: "Khoảng cách giữa các nhóm" },
  { token: "48px", label: "2xl", usage: "Section padding dọc" },
  { token: "64px", label: "3xl", usage: "Spacing trang rộng" },
];

const radiusTokens = [
  { label: "none", value: "0px", cls: "rounded-none" },
  { label: "sm", value: "4px", cls: "rounded-sm" },
  { label: "md", value: "6px", cls: "rounded-md" },
  { label: "lg", value: "8px", cls: "rounded-lg" },
  { label: "xl", value: "12px", cls: "rounded-xl" },
  { label: "2xl", value: "16px", cls: "rounded-2xl" },
  { label: "full", value: "9999px", cls: "rounded-full" },
];

export function SpacingSection() {
  return (
    <section className="py-16 border-t border-border">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted-foreground tracking-widest">06</span>
        <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
          Spacing & Radius
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Spacing */}
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-5">Spacing Scale</p>
          <div className="space-y-3">
            {spacingTokens.map((item) => (
              <div key={item.token} className="flex items-center gap-4">
                <div className="bg-accent/30 border border-accent/50 rounded" style={{ width: item.token, height: "20px", minWidth: item.token }} />
                <div>
                  <span className="font-mono text-xs text-foreground">{item.token}</span>
                  <span className="font-mono text-xs text-muted-foreground ml-2">— {item.label}</span>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Border radius */}
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-5">Border Radius</p>
          <div className="space-y-4">
            {radiusTokens.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div
                  className={`bg-secondary border border-border w-14 h-10 flex-shrink-0 ${item.cls}`}
                />
                <div>
                  <span className="font-mono text-xs text-foreground">{item.value}</span>
                  <span className="font-mono text-xs text-muted-foreground ml-2">— {item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
