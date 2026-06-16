import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const FOODS = [
  {
    name: "Bún riêu",
    img: "/images/9.png.png",
    price: "35.000₫",
    location: "Khu vực trung tâm chợ nổi Cái Răng (Sông Cần Thơ)",
    coords: "10.0051, 105.7462",
    desc: "Món bún quen thuộc của miền Tây với nước dùng thanh ngọt, vị chua nhẹ từ cà chua và riêu cua đậm đà.",
    detail: "Thưởng thức một tô bún riêu nóng hổi trên ghe giữa buổi sớm là trải nghiệm đặc trưng của Chợ nổi Cái Răng.",
    tags: ["Bún", "Hải sản", "Truyền thống"],
  },
  {
    name: "Hủ tiếu ghe",
    img: "/images/10.png.png",
    price: "30.000₫",
    location: "Khu vực ghe ăn sáng tập trung (Sông Cần Thơ)",
    coords: "10.0055, 105.7465",
    desc: "Được xem là \"món ăn biểu tượng\" của chợ nổi, hủ tiếu ghe được nấu và phục vụ trực tiếp trên những chiếc ghe nhỏ len lỏi giữa dòng sông.",
    detail: "Nước dùng ngọt thanh từ xương, ăn kèm thịt, tôm và rau tươi đặc trưng miền Tây.",
    tags: ["Hủ tiếu", "Ghe ăn", "Đặc sản"],
  },
  {
    name: "Bún mắm",
    img: "/images/11.png.png",
    price: "70.000₫",
    location: "Dọc tuyến ghe ẩm thực buổi sáng (Sông Cần Thơ)",
    coords: "10.0058, 105.7468",
    desc: "Đặc sản Nam Bộ nổi tiếng với nước dùng nấu từ mắm cá, mang hương vị đậm đà đặc trưng.",
    detail: "Một tô bún mắm thường có cá, tôm, mực và nhiều loại rau dân dã miền Tây.",
    tags: ["Mắm", "Đặc sản", "Miền Tây"],
  },
  {
    name: "Chuối nếp nướng",
    img: "/images/12.png.png",
    price: "15.000₫",
    location: "Các ghe bán bánh và đồ ăn vặt (Sông Cần Thơ)",
    coords: "10.0048, 105.7459",
    desc: "Món ăn dân dã được làm từ chuối bọc nếp dẻo, nướng thơm trên than hồng rồi phủ nước cốt dừa béo ngậy.",
    detail: "Hương vị mộc mạc này gắn liền với đời sống người dân Nam Bộ.",
    tags: ["Ăn vặt", "Đồ ngọt", "Truy nghiệm"],
  },
  {
    name: "Bánh tằm bì",
    img: "/images/13.png.png",
    price: "20.000₫",
    location: "Khu vực ghe phục vụ bữa sáng truyền thống (Sông Cần Thơ)",
    coords: "10.0053, 105.7464",
    desc: "Món ăn đặc sản của miền Tây với sợi bánh tằm mềm dai, ăn cùng bì heo, rau sống và nước mắm chua ngọt.",
    detail: "Hương vị hài hòa giữa vị béo, mặn và ngọt tạo nên nét riêng khó quên.",
    tags: ["Đặc sản", "Ăn sáng", "Miền Tây"],
  },
];

export function FoodPage({ onNavigate, initialFood = null }) {
  const [selected, setSelected] = useState(initialFood);

  return (
    <div className="pt-20 pb-24">
      {/* Header Banner */}
      <div
        className="relative py-20 text-center overflow-hidden"
        style={{ background: "linear-gradient(to bottom, #2d5016, #1c2b22)" }}
      >
        <div className="relative z-10">
          <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "#e8963a", fontFamily: "'Inter', sans-serif" }}>Danh Mục · Ẩm Thực</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff" }}>
            Hương Vị<br /><span style={{ fontStyle: "italic", color: "#e8963a" }}>Chợ Nổi</span>
          </h1>
        </div>
      </div>

      {/* Food grid */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOODS.map((food, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
              onClick={() => setSelected(selected === i ? null : i)}
            >
              <div className="h-64 overflow-hidden relative border-b border-border/30">
                <ImageWithFallback
                  src={food.img}
                  alt={food.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-3 right-3 z-10">
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-medium shadow-md"
                    style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
                  >
                    {food.price}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {food.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: "var(--secondary)", color: "var(--muted-foreground)", fontFamily: "'Inter', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "var(--foreground)" }}>{food.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{food.desc}</p>

                {selected === i && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{food.detail}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); onNavigate("map"); }}
                      className="mt-3 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all hover:opacity-90 active:scale-95 shadow-sm"
                      style={{ backgroundColor: "var(--primary)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
                    >
                      Xem vị trí trên bản đồ
                    </button>
                  </div>
                )}

                <button
                  className="mt-4 text-xs font-medium transition-colors block"
                  style={{ color: "var(--accent)", fontFamily: "'Inter', sans-serif" }}
                >
                  {selected === i ? "Thu gọn ▲" : "Xem thêm ▼"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}