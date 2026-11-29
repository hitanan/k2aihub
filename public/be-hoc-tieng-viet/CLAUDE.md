# Bé Học Tiếng Việt

Web tĩnh (không build) giúp bé 5 tuổi học tiếng Việt: ảnh + chữ, chạm từ/câu để nghe (Web Speech API). Ưu tiên tablet, dùng được trên mọi thiết bị.

## Cấu trúc

- `index.html` — giao diện + logic (HTML/CSS/JS thuần, ổn định, hạn chế sửa).
- `data/poems.js` — **toàn bộ dữ liệu** (`window.APP_DATA`: categories, poems). Thêm/sửa bài chỉ làm ở đây.
- `images/` — ảnh minh họa, đặt tên theo `id` bài (vd `co-day.jpg`); thiếu ảnh thì khung ảnh tự ẩn.

## Quy ước

- Thêm bài: thêm object vào `poems` (id không dấu, `category` khớp `categories`, `image` là tên file trong `images/`).
- Dòng kết thúc `.` `?` `!` tự động có khoảng cách với dòng dưới (ngắt khổ); `''` để ép ngắt khổ.
- Cỡ chữ thơ cố định (`--fs` = clamp theo bề rộng màn hình) cho mọi bài; câu dài tự xuống dòng như web thường.
- Lưu bài gần nhất, tốc độ, giọng đọc trong `localStorage` (key `beHocTiengViet.v1`).
- Không dùng framework/CDN JS; mở trực tiếp `index.html` là chạy (data nạp bằng `<script>`, không fetch).
- Giữ nút to (≥44px) cho cảm ứng.

## Chạy thử

Mở `index.html` trong trình duyệt (Chrome/Edge/Safari). Giọng Việt phụ thuộc voice có sẵn trên thiết bị.
