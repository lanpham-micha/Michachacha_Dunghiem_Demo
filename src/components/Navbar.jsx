import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "./ui/sheet";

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
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50"
      style={{ backgroundColor: "rgba(250, 246, 239, 0.95)", backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 cursor-pointer">
          <img 
            src="/images/1.png.png" 
            alt="Logo Chợ Nổi Cái Răng" 
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="flex flex-col space-y-1">
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem", color: "var(--primary)", lineHeight: 1 }}>
              Chợ Nổi
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", lineHeight: 1 }}>
              Cái Răng · Cần Thơ
            </p>
          </div>
        </Link>

        {/* Desktop nav (Chỉ hiện trên máy tính) */}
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

        {/* CTA đặt tour trên Desktop */}
        <div className="hidden lg:flex">
          <Link
            to="/tours"
            className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
          >
            Đặt Tour
          </Link>
        </div>

        {/* Burger Menu dành cho Mobile (Ẩn trên máy tính, hiện trên điện thoại) */}
        <div className="flex lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="p-2 text-primary hover:bg-secondary rounded-lg transition-colors cursor-pointer">
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px] p-6 bg-[#faf6ef]">
              <SheetHeader className="text-left mb-6">
                <SheetTitle style={{ fontFamily: "'Playfair Display', serif", color: "var(--primary)" }}>
                  Menu Khám Phá
                </SheetTitle>
              </SheetHeader>
              
              {/* Danh sách các link trong Burger Menu */}
              <div className="flex flex-col gap-2">
                {PAGES.map((p) => {
                  const targetPath = `/${p.id}`;
                  const isActive = currentPath === targetPath || (p.id === "" && currentPath === "/");

                  return (
                    <Link
                      key={p.id}
                      to={targetPath}
                      onClick={() => setOpen(false)} // Tự động đóng menu khi bấm chuyển trang
                      className="px-4 py-3 rounded-xl text-base transition-all text-left"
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
                
                {/* Nút đặt tour phiên bản mobile nằm cuối danh sách */}
                <Link
                  to="/tours"
                  onClick={() => setOpen(false)}
                  className="mt-4 px-4 py-3 rounded-full text-center text-sm font-medium block shadow-sm"
                  style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
                >
                  Đặt Tour Ngay
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}