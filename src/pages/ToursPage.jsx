import { useState } from "react";

const TOURS = [
  {
    name: "Hành Trình Bình Minh",
    img: "/images/5.png.png", // Thay thế bằng ảnh cục bộ số 5
    duration: "3 giờ",
    depart: "04:30 sáng",
    price: "350.000₫",
    tag: "Phổ biến nhất",
    tagColor: "#d4792a",
    desc: "Sống trọn khoảnh khắc bình minh trên sông, ngắm cảnh ghe thuyền tấp nập và thưởng thức bữa sáng truyền thống ngay trên sông.",
    includes: ["Đón & trả tại khách sạn", "Hướng dẫn viên song ngữ", "Bữa sáng trên ghe", "Áo phao bảo hiểm"],
    group: "Tối đa 8 người",
  },
  {
    name: "Trải Nghiệm Làm Dân Sông Nước",
    img: "/images/7.png.png", // Thay thế bằng ảnh cục bộ số 7
    duration: "Nửa ngày",
    depart: "05:00 sáng",
    price: "680.000₫",
    tag: "Nổi bật",
    tagColor: "#2d5016",
    desc: "Một ngày làm cư dân miền Tây thực thụ — cùng các thương hồ mua bán trên sông, học nấu món ăn truyền thống và khám phá làng nghề.",
    includes: ["Đón & trả tại khách sạn", "Hướng dẫn viên", "2 bữa ăn", "Lớp nấu ăn miền Tây", "Quà lưu niệm"],
    group: "Tối đa 6 người",
  },
  {
    name: "Tour Ảnh Nghệ Thuật",
    img: "/images/4.png.png", // Thay thế bằng ảnh cục bộ số 4
    duration: "4 giờ",
    depart: "04:00 sáng",
    price: "520.000₫",
    tag: "Cho nhiếp ảnh gia",
    tagColor: "#5b6b5a",
    desc: "Chuyên biệt cho những ai đam mê nhiếp ảnh — khung giờ vàng bình minh với ánh sáng hoàn hảo, góc chụp độc quyền trên sông.",
    includes: ["Ghe riêng tư", "Hướng dẫn chụp ảnh", "Bữa sáng", "Bộ ảnh được chỉnh sửa cơ bản"],
    group: "Tối đa 4 người",
  },
];

export function ToursPage() {
  const [selected, setSelected] = useState(null);
  
  // State quản lý thông tin nhập vào của form
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");

  // Hàm xử lý khi khách hàng bấm xác nhận đặt tour
  const handleBookingSubmit = (tourName) => {
    if (!fullName.trim() || !phone.trim() || !date) {
      alert("⚠️ Vui lòng điền đầy đủ thông tin để tiến hành đặt tour!");
      return;
    }

    // Hiển thị thông báo đặt tour thành công ngọt ngào
    alert(
      `🎉 Đặt Tour Thành Công!\n\n` +
      `Cảm ơn bạn ${fullName} đã lựa chọn trải nghiệm cùng Chợ Nổi Cái Răng.\n` +
      `• Tour: ${tourName}\n` +
      `• Ngày khởi hành: ${date}\n\n` +
      `Chúng tôi sẽ liên hệ đến số điện thoại (${phone}) trong vòng 15 phút để xác nhận lịch trình!`
    );

    // Xóa sạch dữ liệu form and ẩn khu vực nhập liệu sau khi đặt thành công
    setFullName("");
    setPhone("");
    setDate("");
    setSelected(null);
  };

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <div
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1c2b22 0%, #2d5016 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "#e8963a", fontFamily: "'Inter', sans-serif" }}>Danh Mục · Tour</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff" }}>
            Chọn Hành Trình<br /><span style={{ fontStyle: "italic", color: "#e8963a" }}>Của Bạn</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-lg mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Mỗi tour là một cách khác nhau để khám phá vẻ đẹp sông nước Cái Răng — hãy chọn trải nghiệm phù hợp với bạn.
          </p>
        </div>
      </div>

      {/* Tours List */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-8">
        {TOURS.map((tour, i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="grid md:grid-cols-5 gap-0">
              {/* Image */}
              <div className="md:col-span-2 relative">
                <img
                  src={tour.img}
                  alt={tour.name}
                  className="w-full h-64 md:h-full object-cover"
                />
                <span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: tour.tagColor, fontFamily: "'Inter', sans-serif" }}
                >
                  {tour.tag}
                </span>
              </div>

              {/* Content */}
              <div className="md:col-span-3 p-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-4 mb-3">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
                      ⏱ {tour.duration}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
                      🕐 Khởi hành {tour.depart}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
                      👥 {tour.group}
                    </span>
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--foreground)" }}>{tour.name}</h2>
                  <p className="mt-2 text-muted-foreground leading-relaxed text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{tour.desc}</p>
                </div>

                {/* Includes */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-foreground mb-2 uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif" }}>Bao gồm:</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {tour.includes.map((inc) => (
                      <span
                        key={inc}
                        className="text-xs px-2.5 py-1 rounded-full border border-border"
                        style={{ color: "var(--muted-foreground)", fontFamily: "'Inter', sans-serif" }}
                      >
                        ✓ {inc}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>Giá từ</p>
                      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--accent)" }}>{tour.price}</p>
                      <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>/người</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelected(selected === i ? null : i);
                        // Reset lại thông tin form khi đóng/mở tab mới
                        setFullName("");
                        setPhone("");
                        setDate("");
                      }}
                      className="px-6 py-3 rounded-full text-sm font-medium transition-all hover:opacity-90 active:scale-95"
                      style={{ backgroundColor: "var(--primary)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
                    >
                      {selected === i ? "Đóng" : "Đặt ngay"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking form */}
            {selected === i && (
              <div className="border-t border-border bg-secondary p-7">
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: "var(--foreground)", marginBottom: "16px" }}>Thông tin đặt tour</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Họ tên</label>
                    <input
                      type="text"
                      placeholder="Nguyễn Văn An"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Số điện thoại</label>
                    <input
                      type="tel"
                      placeholder="0901 234 567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Ngày tham gia</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2.5 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>
                </div>
                <button
                  onClick={() => handleBookingSubmit(tour.name)}
                  className="px-8 py-3 rounded-full text-sm font-medium transition-all hover:opacity-90 active:scale-95 shadow-sm"
                  style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
                >
                  Xác nhận đặt tour →
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}