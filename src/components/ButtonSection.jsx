import { useState } from "react";

function Btn({
  variant = "primary",
  size = "md",
  disabled = false,
  children,
}) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-md transition-all cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed";

  const sizes = {
    sm: "px-3 py-1.5 text-sm gap-1.5",
    md: "px-5 py-2.5 text-base gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5",
  };

  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-foreground/80 active:scale-[0.98]",
    secondary: "bg-secondary text-secondary-foreground border border-border hover:bg-muted active:scale-[0.98]",
    outline: "bg-transparent text-foreground border border-foreground hover:bg-foreground hover:text-primary-foreground active:scale-[0.98]",
    ghost: "bg-transparent text-foreground hover:bg-muted active:scale-[0.98]",
    destructive: "bg-destructive text-destructive-foreground hover:opacity-90 active:scale-[0.98]",
    accent: "bg-accent text-accent-foreground hover:opacity-90 active:scale-[0.98]",
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]}`} disabled={disabled} style={{ fontFamily: "'Inter', sans-serif" }}>
      {children}
    </button>
  );
}

export function ButtonSection() {
  const [loading, setLoading] = useState(false);

  return (
    <section className="py-16 border-t border-border">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted-foreground tracking-widest">03</span>
        <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
          Buttons
        </h2>
      </div>

      <div className="space-y-10">
        {/* Variants */}
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-4">Variants</p>
          <div className="flex flex-wrap gap-3">
            <Btn variant="primary">Primary</Btn>
            <Btn variant="secondary">Secondary</Btn>
            <Btn variant="outline">Outline</Btn>
            <Btn variant="ghost">Ghost</Btn>
            <Btn variant="destructive">Destructive</Btn>
            <Btn variant="accent">Accent</Btn>
          </div>
        </div>

        {/* Sizes */}
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-4">Sizes</p>
          <div className="flex flex-wrap items-center gap-3">
            <Btn size="sm">Small</Btn>
            <Btn size="md">Medium</Btn>
            <Btn size="lg">Large</Btn>
          </div>
        </div>

        {/* States */}
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-4">States</p>
          <div className="flex flex-wrap items-center gap-3">
            <Btn>Default</Btn>
            <Btn disabled>Disabled</Btn>
            <button
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md font-medium transition-all cursor-pointer"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1800); }}
            >
              {loading ? (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : null}
              {loading ? "Loading…" : "Click to Load"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}