import { Link, useLocation } from "react-router";

const PAGES = [
  { id: "", label: "Trang Chủ" },
  { id: "history", label: "Lịch Sử" },
  { id: "highlights", label: "Nét Nổi Bật" },
  { id: "food", label: "Ẩm Thực" },
  { id: "map", label: "Bản Đồ" },
  { id: "tours", label: "Tour" },
  { id: "guide", label: "Cẩm Nang" },
  { id: "reviews", label: "Đánh Giá" },
];

export function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50"
      style={{ backgroundColor: "rgba(250, 246, 239, 0.95)", backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo dùng ảnh cục bộ và đã căn chỉnh giãn cách chữ */}
        <Link to="/" className="flex items-center gap-2.5 cursor-pointer">
          <img 
            src="/images/1.png.png" 
            alt="Logo Chợ Nổi Cái Răng" 
            className="w-9 h-9 rounded-full object-cover"
          />
          {/* Thay đổi từ leading-none thành cấu trúc flex giãn cách dòng */}
          <div className="flex flex-col space-y-1">
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem", color: "var(--primary)", lineHeight: 1 }}>
              Chợ Nổi
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", lineHeight: 1 }}>
              Cái Răng · Cần Thơ
            </p>
          </div>
        </Link>

        {/* Desktop nav dùng thẻ Link */}
        <div className="hidden lg:flex items-center gap-0.5">
          {PAGES.map((p) => {
            const targetPath = `/${p.id}`;
            const isActive = currentPath === targetPath || (p.id === "" && currentPath === "/");

            return (
              <Link
                key={p.id}
                to={targetPath}
                className="px-3.5 py-2 rounded-lg text-sm transition-all cursor-pointer"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "var(--primary)" : "var(--muted-foreground)",
                  backgroundColor: isActive ? "var(--secondary)" : "transparent",
                }}
              >
                {p.label}
              </Link>
            );
          })}
        </div>

        {/* CTA đặt tour */}
        <div className="hidden lg:flex">
          <Link
            to="/tours"
            className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
          >
            Đặt Tour
          </Link>
        </div>
      </div>
    </nav>
  );
}