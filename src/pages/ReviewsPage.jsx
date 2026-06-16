import { useState } from "react";

// Dữ liệu mẫu ban đầu (Đã chuẩn hóa ảnh cục bộ .png.png của bạn)
const INITIAL_REVIEWS = [
  {
    id: 1,
    name: "Hoàng Trần",
    avatar: "/images/1.png.png",
    rating: 5,
    date: "12 Tháng 5, 2026",
    tourType: "Hành Trình Bình Minh",
    content: "Trải nghiệm tuyệt vời nhất trong chuyến đi Cần Thơ của gia đình tôi. Đặt tour lúc 4h30 sáng, trời còn mờ sương. Ngồi ghe xem mặt trời mọc và ăn bát hủ tiếu nóng hổi ngay trên sông thực sự là một cảm giác không thể quên.",
    images: ["/images/5.png.png"],
  },
  {
    id: 2,
    name: "Lê Cẩm tú",
    avatar: "/images/1.png.png",
    rating: 5,
    date: "03 Tháng 4, 2026",
    tourType: "Tour Ảnh Nghệ Thuật",
    content: "Chú lái ghe rất nhiệt tình, chủ động tìm các góc ánh sáng đẹp để mình chụp ảnh. Trái cây mua trực tiếp từ ghe của người dân rất tươi và rẻ. 10 điểm cho dịch vụ!",
    images: [],
  },
  {
    id: 3,
    name: "Minh Quân",
    avatar: "/images/1.png.png",
    rating: 4,
    date: "28 Tháng 3, 2026",
    tourType: "Trải Nghiệm Làm Dân Sông Nước",
    content: "Mọi thứ đều hoàn hảo, đồ ăn ngon, không khí nhộn nhịp. Điểm trừ duy nhất là cuối tuần đông ghe nên hơi tắc nghẽn giao thông trên sông một chút. Khuyên các bạn nên đi vào giữa tuần để thư thả hơn.",
    images: ["/images/3.png.png"],
  },
];

// Component vẽ Ngôi sao đánh giá
function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < rating ? "#e8963a" : "none"}
          stroke={i < rating ? "#e8963a" : "var(--border)"}
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [filter, setFilter] = useState("Tất cả");
  const [showForm, setShowForm] = useState(false);

  // Các trường thông tin của form nhập liệu
  const [newTypeName, setNewTypeName] = useState("");
  const [newTourType, setNewTourType] = useState("Hành Trình Bình Minh");
  const [newRating, setNewRating] = useState(5);
  const [newContent, setNewContent] = useState("");
  const [newImageUrl, setNewImageUrl] = useState(""); // Ô nhập link ảnh mới bổ sung

  const filters = ["Tất cả", "Hành Trình Bình Minh", "Trải Nghiệm Làm Dân Sông Nước", "Tour Ảnh Nghệ Thuật"];

  // Hàm xử lý đăng bài viết mới kèm ảnh lên trang web
  const handlePostReview = (e) => {
    e.preventDefault();
    if (!newTypeName.trim() || !newContent.trim()) {
      alert("⚠️ Vui lòng điền tên và nội dung chia sẻ chân thực của bạn!");
      return;
    }

    const today = new Date();
    const formattedDate = `${today.getDate()} Tháng ${today.getMonth() + 1}, ${today.getFullYear()}`;

    // Xử lý mảng hình ảnh nếu khách có nhập link hoặc ảnh số cục bộ
    const reviewImages = [];
    if (newImageUrl.trim()) {
      reviewImages.push(newImageUrl.trim());
    }

    const newReviewObj = {
      id: Date.now(),
      name: newTypeName,
      avatar: "/images/1.png.png", 
      rating: Number(newRating),
      date: formattedDate,
      tourType: newTourType,
      content: newContent,
      images: reviewImages // Đẩy ảnh vào mảng dữ liệu bài viết
    };

    setReviews([newReviewObj, ...reviews]);

    // Reset sạch form
    setNewTypeName("");
    setNewContent("");
    setNewRating(5);
    setNewTourType("Hành Trình Bình Minh");
    setNewImageUrl("");
    setShowForm(false);

    alert("🎉 Bài đánh giá kèm hình ảnh của bạn đã được đăng thành công!");
  };

  const filteredReviews = filter === "Tất cả" 
    ? reviews 
    : reviews.filter(r => r.tourType === filter);

  return (
    <div className="pt-20 pb-24">
      {/* Header Banner */}
      <div
        className="relative py-20 text-center overflow-hidden"
        style={{ background: "linear-gradient(to bottom, #2d5016, #1c2b22)" }}
      >
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <p className="text-sm tracking-widest uppercase mb-2" style={{ color: "#e8963a", fontFamily: "'Inter', sans-serif" }}>Đánh Giá · Trải Nghiệm</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff" }}>
            Tiếng Nói Từ<br /><span style={{ fontStyle: "italic", color: "#e8963a" }}>Du Khách</span>
          </h1>
          <p className="mt-4 text-white/70" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem" }}>
            Hơn 5.000+ du khách đã đồng hành cùng chúng tôi khám phá di sản văn hóa phi vật thể quốc gia này.
          </p>
          
          <div className="mt-8 flex justify-center items-center gap-4 bg-white/10 backdrop-blur-md w-max mx-auto px-6 py-4 rounded-2xl border border-white/20">
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700, color: "#fff", lineHeight: 1 }}>4.9</p>
            </div>
            <div className="text-left">
              <StarRating rating={5} />
              <p className="text-sm mt-1 text-white/80" style={{ fontFamily: "'Inter', sans-serif" }}>Dựa trên {reviews.length} đánh giá</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all"
              style={{ 
                fontFamily: "'Inter', sans-serif", 
                backgroundColor: filter === f ? "var(--primary)" : "var(--secondary)", 
                color: filter === f ? "#fff" : "var(--muted-foreground)" 
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full object-cover border border-border"
                  />
                  <div>
                    <p className="text-foreground font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>{review.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{review.date}</p>
                  </div>
                </div>
                <StarRating rating={review.rating} />
              </div>
              
              <span 
                className="inline-block px-2.5 py-1 rounded-md text-xs font-medium mb-3"
                style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif", opacity: 0.9 }}
              >
                {review.tourType}
              </span>

              <p className="text-sm text-foreground leading-relaxed mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                "{review.content}"
              </p>

              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 mt-4">
                  {review.images.map((img, idx) => (
                    <img 
                      key={idx} 
                      src={img} 
                      alt="Review ảnh" 
                      className="w-full h-44 object-cover rounded-xl border border-border shadow-xs"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>Chưa có đánh giá nào cho danh mục này.</p>
          </div>
        )}
      </div>

      {/* Write a Review Form */}
      <div className="max-w-4xl mx-auto px-6 mt-8 mb-12">
        {showForm ? (
          <div className="bg-card border border-border rounded-3xl p-8 shadow-sm animate-fadeIn">
            <h2 className="text-xl font-semibold mb-6 text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>Viết đánh giá của riêng bạn</h2>
            <form onSubmit={handlePostReview} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Tên hiển thị</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    value={newTypeName}
                    onChange={(e) => setNewTypeName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Hành trình trải nghiệm</label>
                  <select
                    value={newTourType}
                    onChange={(e) => setNewTourType(e.target.value)}
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="Hành Trình Bình Minh">Hành Trình Bình Minh</option>
                    <option value="Trải Nghiệm Làm Dân Sông Nước">Trải Nghiệm Làm Dân Sông Nước</option>
                    <option value="Tour Ảnh Nghệ Thuật">Tour Ảnh Nghệ Thuật</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Đánh giá điểm số (Số sao)</label>
                  <select
                    value={newRating}
                    onChange={(e) => setNewRating(e.target.value)}
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ 5 Sao (Xuất sắc)</option>
                    <option value="4">⭐⭐⭐⭐ 4 Sao (Rất tốt)</option>
                    <option value="3">⭐⭐⭐ 3 Sao (Bình thường)</option>
                  </select>
                </div>
                {/* Khu vực thêm link hình ảnh mới được tích hợp */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Đường dẫn hình ảnh chuyến đi (Tùy chọn)</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: /images/5.png.png hoặc link ảnh công khai"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>Nội dung chia sẻ chân thực</label>
                <textarea
                  rows="4"
                  placeholder="Chia sẻ cảm xúc, đồ ăn, không khí chợ nổi mà bạn cảm nhận được..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ring/50 resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 text-sm font-medium text-muted-foreground bg-secondary rounded-full hover:bg-secondary/80 transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-medium text-white rounded-full hover:opacity-95 transition-opacity"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  Gửi Đánh Giá Lên Sàn →
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div 
            className="rounded-3xl p-10 text-center border border-border relative overflow-hidden"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            <div className="relative z-10">
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--foreground)", marginBottom: "12px" }}>
                Chia sẻ trải nghiệm của bạn
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
                Hình ảnh và những dòng chia sẻ chân thực của bạn sẽ giúp du khách khác có chuyến đi hoàn hảo hơn.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="px-8 py-3.5 rounded-full text-base font-medium transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: "'Inter', sans-serif" }}
              >
                Viết Đánh Giá Mới
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}