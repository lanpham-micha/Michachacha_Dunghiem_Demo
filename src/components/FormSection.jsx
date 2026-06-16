import { useState } from "react";

export function FormSection() {
  const [checked, setChecked] = useState(false);
  const [toggled, setToggled] = useState(true);
  const [radio, setRadio] = useState("option1");
  const [select, setSelect] = useState("ux");
  const [textarea, setTextarea] = useState("");

  return (
    <section className="py-16 border-t border-border">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted-foreground tracking-widest">05</span>
        <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
          Form Elements
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left column */}
        <div className="space-y-6">
          {/* Text input */}
          <div>
            <label className="block text-sm text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Họ và tên
            </label>
            <input
              type="text"
              placeholder="Nguyễn Văn An"
              className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Email
            </label>
            <input
              type="email"
              placeholder="an.nguyen@ba26.edu.vn"
              className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          {/* Error state */}
          <div>
            <label className="block text-sm text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Mật khẩu <span className="text-destructive">*</span>
            </label>
            <input
              type="password"
              defaultValue="123"
              className="w-full px-4 py-2.5 bg-input-background border border-destructive rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-destructive/40 transition-shadow"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <p className="text-xs text-destructive mt-1.5">Mật khẩu phải có ít nhất 8 ký tự.</p>
          </div>

          {/* Select */}
          <div>
            <label className="block text-sm text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Chuyên ngành
            </label>
            <select
              value={select}
              onChange={(e) => setSelect(e.target.value)}
              className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow appearance-none cursor-pointer"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <option value="ux">UX Design</option>
              <option value="ui">UI Design</option>
              <option value="product">Product Design</option>
              <option value="research">UX Research</option>
            </select>
          </div>

          {/* Textarea */}
          <div>
            <label className="block text-sm text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Giới thiệu bản thân
            </label>
            <textarea
              value={textarea}
              onChange={(e) => setTextarea(e.target.value)}
              rows={4}
              placeholder="Chia sẻ về kinh nghiệm và mục tiêu của bạn…"
              className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow resize-none"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <p className="text-xs text-muted-foreground mt-1 text-right font-mono">{textarea.length}/300</p>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-8">
          {/* Checkbox */}
          <div>
            <p className="text-sm text-foreground mb-3" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Checkbox</p>
            <div className="space-y-3">
              {["UX Research", "Interaction Design", "Visual Design"].map((item) => (
                <label key={item} className="flex items-center gap-3 cursor-pointer group">
                  <div
                    className="w-5 h-5 rounded border-2 border-border flex items-center justify-center transition-colors group-hover:border-foreground"
                    style={{ backgroundColor: item === "UX Research" ? "var(--primary)" : "transparent", borderColor: item === "UX Research" ? "var(--primary)" : undefined }}
                  >
                    {item === "UX Research" && (
                      <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                        <path d="M1 3.5L4 6.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>{item}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Radio */}
          <div>
            <p className="text-sm text-foreground mb-3" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Radio Group</p>
            <div className="space-y-3">
              {[
                { value: "option1", label: "Sinh viên năm 1" },
                { value: "option2", label: "Sinh viên năm 2" },
                { value: "option3", label: "Sinh viên năm 3" },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-3 cursor-pointer group" onClick={() => setRadio(opt.value)}>
                  <div className="w-5 h-5 rounded-full border-2 border-border flex items-center justify-center transition-colors group-hover:border-foreground"
                    style={{ borderColor: radio === opt.value ? "var(--primary)" : undefined }}>
                    {radio === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                  </div>
                  <span className="text-sm text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Toggle */}
          <div>
            <p className="text-sm text-foreground mb-3" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Toggle</p>
            <div className="space-y-3">
              {[
                { label: "Nhận thông báo email", state: toggled, set: setToggled },
                { label: "Chế độ tối", state: checked, set: setChecked },
              ].map((item) => (
                <label key={item.label} className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>{item.label}</span>
                  <button
                    role="switch"
                    aria-checked={item.state}
                    onClick={() => item.set(!item.state)}
                    className="relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ring/50"
                    style={{ backgroundColor: item.state ? "var(--primary)" : "var(--switch-background)" }}
                  >
                    <span
                      className="block w-4 h-4 bg-white rounded-full shadow transition-transform absolute top-1"
                      style={{ transform: item.state ? "translateX(1.5rem)" : "translateX(0.25rem)" }}
                    />
                  </button>
                </label>
              ))}
            </div>
          </div>

          {/* Badge states */}
          <div>
            <p className="text-sm text-foreground mb-3" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>Badges</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Mặc định", bg: "bg-secondary", text: "text-secondary-foreground" },
                { label: "Thành công", bg: "bg-green-100", text: "text-green-800" },
                { label: "Cảnh báo", bg: "bg-yellow-100", text: "text-yellow-800" },
                { label: "Lỗi", bg: "bg-red-100", text: "text-red-700" },
                { label: "Accent", bg: "bg-accent/20", text: "text-foreground" },
              ].map((b) => (
                <span
                  key={b.label}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${b.bg} ${b.text}`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
