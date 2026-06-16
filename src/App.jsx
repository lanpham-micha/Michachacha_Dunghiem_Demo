import { Routes, Route, useNavigate, Link } from "react-router";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { HistoryPage } from "./pages/HistoryPage";
import { HighlightsPage } from "./pages/HighlightsPage";
import { FoodPage } from "./pages/FoodPage";
import { MapPage } from "./pages/MapPage";
import { ToursPage } from "./pages/ToursPage";
import { GuidePage } from "./pages/GuidePage";
import { ReviewsPage } from "./pages/ReviewsPage";

export default function App() {
  const navigate = useNavigate();

  // Hàm hỗ trợ chuyển tiếp từ Bản Đồ sang Ẩm Thực bằng Route
  const navigateToFood = () => {
    navigate("/food");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage onNavigate={(p) => navigate(`/${p === 'home' ? '' : p}`)} />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/highlights" element={<HighlightsPage />} />
          <Route path="/food" element={<FoodPage onNavigate={(p) => navigate(`/${p === 'home' ? '' : p}`)} />} />
          <Route path="/map" element={<MapPage onNavigateToFood={navigateToFood} />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--primary)" }} className="mt-0">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#fff", fontWeight: 700 }}>Chợ Nổi Cái Răng</p>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif" }}>
              Di sản văn hóa phi vật thể Quốc gia — nét đẹp sông nước miền Tây hơn 5 thế kỷ.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium mb-3" style={{ color: "#e8963a", fontFamily: "'Inter', sans-serif" }}>Khám phá</p>
            <div className="space-y-2">
              {[
                { id: "history", label: "Lịch Sử" }, // Sửa từ id: "" sang id: "history" để tránh lỗi chuyển nhầm về trang chủ
                { id: "highlights", label: "Nét Nổi Bật" },
                { id: "food", label: "Ẩm Thực" },
                { id: "map", label: "Bản Đồ" },
                { id: "reviews", label: "Đánh Giá" }
              ].map((p) => (
                <Link
                  key={p.id}
                  to={`/${p.id}`}
                  className="block text-sm transition-colors hover:text-white text-left"
                  style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif" }}
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-3" style={{ color: "#e8963a", fontFamily: "'Inter', sans-serif" }}>Đặt Tour</p>
            <div className="space-y-2">
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif" }}>📞 1800 1234 (miễn phí)</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif" }}>📧 tour@chonoicairang.vn</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif" }}>📍 Cái Răng, Cần Thơ</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>© 2026 Chợ Nổi Cái Răng · BA26 Design System</p>
          <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>10.0000°N, 105.7800°E</p>
        </div>
      </footer>
    </div>
  );
}