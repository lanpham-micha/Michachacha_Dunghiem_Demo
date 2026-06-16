import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icons broken by bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Điều chỉnh tâm bản đồ để khớp với tọa độ mới
const CENTER = [10.0010, 105.7465];

const LOCATIONS = [
  { name: "Khu vực trung tâm chợ nổi", type: "Chợ", pos: [10.0038, 105.7650], desc: "Nơi tập trung nhiều ghe thuyền nhất, bán đủ loại trái cây và nông sản." },
  { name: "Điểm đón khách du lịch", type: "Bến", pos: [10.0025, 105.7630], desc: "Bến thuyền chính để du khách xuống ghe tham quan chợ nổi." },
  { name: "Khu ẩm thực trên sông", type: "Ẩm thực", pos: [10.0045, 105.7660], desc: "Tập trung các ghe bán hủ tiếu, bún riêu, bánh canh phục vụ buổi sáng." },
  { name: "Khu bán trái cây", type: "Trái cây", pos: [10.0042, 105.7635], desc: "Chuyên bán trái cây tươi từ các vườn miền Tây: sầu riêng, xoài, nhãn..." },
  { name: "Điểm tham quan văn hoá", type: "Văn hoá", pos: [10.0028, 105.7665], desc: "Khu vực ghe truyền thống, nơi ghi lại nét văn hoá sống trên sông nước." },
];

// CHỈ ĐỂ DUY NHẤT 1 MẢNG FOODS Ở ĐÂY - TỌA ĐỘ SÔNG CẦN THƠ VÀ ĐUÔI .PNG.PNG CHUẨN
const FOODS = [
  { name: "Bún riêu", img: "/images/9.png.png", price: "35.000₫", desc: "Món bún quen thuộc của miền Tây với nước dùng thanh ngọt, vị chua nhẹ từ cà chua và riêu cua đậm đà.", pos: [10.0051, 105.7462] },
  { name: "Hủ tiếu ghe", img: "/images/10.png.png", price: "30.000₫", desc: "Được xem là \"món ăn biểu tượng\" của chợ nổi, hủ tiếu ghe được nấu và phục vụ trực tiếp trên những chiếc ghe nhỏ len lỏi giữa dòng sông.", pos: [10.0055, 105.7465] },
  { name: "Bún mắm", img: "/images/11.png.png", price: "70.000₫", desc: "Đặc sản Nam Bộ nổi tiếng with nước dùng nấu từ mắm cá, mang hương vị đậm đà đặc trưng.", pos: [10.0058, 105.7468] },
  { name: "Chuối nếp nướng", img: "/images/12.png.png", price: "15.000₫", desc: "Món ăn dân dã được làm từ chuối bọc nếp dẻo, nướng thơm trên than hồng rồi phủ nước cốt dừa béo ngậy.", pos: [10.0048, 105.7459] },
  { name: "Bánh tằm bì", img: "/images/13.png.png", price: "20.000₫", desc: "Món ăn đặc sản của miền Tây với sợi bánh tằm mềm dai, ăn cùng bì heo, rau sống và nước mắm chua ngọt.", pos: [10.0053, 105.7464] },
];

const DIRECTIONS = [
  { mode: "🚤", label: "Đường sông", time: "20–30 phút", desc: "Đi thuyền từ bến Ninh Kiều — cách trải nghiệm được ưa thích nhất" },
  { mode: "🛵", label: "Xe máy/ô tô", time: "15–20 phút", desc: "Theo đường Cách Mạng Tháng 8 về hướng Nam Cần Thơ" },
  { mode: "🚌", label: "Xe buýt", time: "30–40 phút", desc: "Tuyến xe buýt số 6 từ Bến xe Cần Thơ" },
];

// Custom icons
const makeIcon = (color, emoji) =>
  L.divIcon({
    className: "",
    html: `<div style="
      width:36px;height:36px;border-radius:50%;
      background:${color};
      border:3px solid #fff;
      box-shadow:0 2px 8px rgba(0,0,0,0.3);
      display:flex;align-items:center;justify-content:center;
      font-size:16px;cursor:pointer;
    ">${emoji}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -38],
  });

const locationIcon = makeIcon("#2d5016", "📍");
const foodIcon = makeIcon("#d4792a", "🍜");

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => { map.setView(center, map.getZoom(), { animate: true }); }, [center]);
  return null;
}

export function MapPage({ onNavigateToFood }) {
  const [tab, setTab] = useState("locations");

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif" }}>Danh Mục · Bản Đồ</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--foreground)" }}>
          Tìm Đường Đến<br /><span style={{ fontStyle: "italic", color: "var(--accent)" }}>Chợ Nổi Cái Răng</span>
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-8">
        {/* Map */}
        <div className="lg:col-span-2">
          {/* Layer tabs */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => setTab("locations")}
              className="px-4 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{ fontFamily: "'Inter', sans-serif", backgroundColor: tab === "locations" ? "var(--primary)" : "var(--secondary)", color: tab === "locations" ? "#fff" : "var(--muted-foreground)" }}
            >
              📍 Địa điểm
            </button>
            <button
              onClick={() => setTab("foods")}
              className="px-4 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{ fontFamily: "'Inter', sans-serif", backgroundColor: tab === "foods" ? "var(--accent)" : "var(--secondary)", color: tab === "foods" ? "#fff" : "var(--muted-foreground)" }}
            >
              🍜 Món ăn
            </button>
          </div>

          {/* Leaflet Map */}
          <div className="rounded-2xl overflow-hidden border border-border" style={{ height: "460px" }}>
            <MapContainer
              center={CENTER}
              zoom={16}
              style={{ width: "100%", height: "100%" }}
              zoomControl={true}
              scrollWheelZoom={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Location markers */}
              {tab === "locations" ? LOCATIONS.map((loc, i) => (
                <Marker key={i} position={loc.pos} icon={locationIcon}>
                  <Popup>
                    <div style={{ fontFamily: "'Inter', sans-serif", minWidth: "180px" }}>
                      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.95rem", marginBottom: "4px" }}>{loc.name}</p>
                      <span style={{ display: "inline-block", padding: "1px 8px", borderRadius: "999px", fontSize: "11px", backgroundColor: "#e8e3d8", color: "#6b6252", marginBottom: "6px" }}>{loc.type}</span>
                      <p style={{ fontSize: "12px", color: "#6b6252", lineHeight: 1.5 }}>{loc.desc}</p>
                    </div>
                  </Popup>
                </Marker>
              )) : null}

              {/* Food markers */}
              {tab === "foods" ? FOODS.map((food, i) => (
                <Marker key={i} position={food.pos} icon={foodIcon}>
                  <Popup>
                    <div style={{ fontFamily: "'Inter', sans-serif", minWidth: "180px", padding: "2px" }}>
                      <img src={food.img} alt={food.name} style={{ width: "100%", height: "110px", objectFit: "cover", borderRadius: "12px", marginBottom: "8px" }} />
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "6px", marginBottom: "4px" }}>
                        <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.9rem", lineHeight: 1.3 }}>{food.name}</p>
                        <span style={{ flexShrink: 0, backgroundColor: "#d4792a", color: "#fff", fontSize: "11px", fontWeight: 600, padding: "2px 7px", borderRadius: "999px" }}>{food.price}</span>
                      </div>
                      <p style={{ fontSize: "11px", color: "#6b6252", lineHeight: 1.5, marginBottom: "8px" }}>{food.desc}</p>
                      <button
                        onClick={() => onNavigateToFood(i)}
                        style={{ width: "100%", padding: "6px", backgroundColor: "#2d5016", color: "#fff", border: "none", borderRadius: "8px", fontSize: "12px", fontWeight: 500, cursor: "pointer" }}
                      >
                        Xem chi tiết →
                      </button>
                    </div>
                  </Popup>
                </Marker>
              )) : null}
            </MapContainer>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Address */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)", marginBottom: "12px" }}>Địa chỉ</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <div>
                  <p className="text-sm font-medium text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>Chợ nổi Cái Răng</p>
                  <p className="text-xs text-muted-foreground">Phường Lê Bình, Quận Cái Răng, TP. Cần Thơ</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5">🕐</span>
                <div>
                  <p className="text-sm font-medium text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>Giờ họp chợ</p>
                  <p className="text-xs text-muted-foreground">4:00 – 11:00 sáng (tốt nhất: 5–7 giờ)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Directions */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)", marginBottom: "12px" }}>Di chuyển</h3>
            <div className="space-y-4">
              {DIRECTIONS.map((d) => (
                <div key={d.label} className="flex gap-3">
                  <span className="text-xl flex-shrink-0">{d.mode}</span>
                  <div>
                    <p className="text-sm font-medium text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>{d.label} · {d.time}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Food list */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)", marginBottom: "12px" }}>Món ăn trên sông</h3>
            <div className="space-y-3">
              {FOODS.map((food, i) => (
                <div
                  key={i}
                  onClick={() => { setTab("foods"); }}
                  className="w-full flex items-center gap-3 hover:opacity-80 transition-opacity text-left cursor-pointer"
                >
                  <img src={food.img} alt={food.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate" style={{ fontFamily: "'Inter', sans-serif" }}>{food.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif" }}>{food.price}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); onNavigateToFood(i); }}
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-110"
                    style={{ backgroundColor: "var(--accent)", color: "#fff" }}
                    title="Xem chi tiết món ăn"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}