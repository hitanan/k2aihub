# Bé Học Tiếng Việt

Web tĩnh (không build) giúp bé 5 tuổi học tiếng Việt: ảnh + chữ, chạm từ/câu để nghe (Web Speech API). Ưu tiên tablet, dùng được trên mọi thiết bị.

## Đối tượng & mục tiêu (ưu tiên số 1)

- Bé 5 tuổi đến trước lớp 1 — bé nào cũng học được. Nội dung trên trang không nhắm riêng nhóm nào (không ghi "ở nước ngoài"…).
- Mục tiêu: bé **đọc** được tiếng Việt từ từ (cả từ, cả câu) cùng ba mẹ, để không quên tiếng Việt. **Không** dạy viết, **không** bắt đánh vần.
- Mọi tính năng/nội dung mới phải phục vụ việc nghe → chỉ → đọc cùng → tự đọc. Không thêm đăng nhập, điểm số, bài tập viết/đánh vần.

## Nội dung bài (xem `docs/be-hoc-tieng-viet-research.md`)

- Độ dài: thơ 4–16 dòng, mỗi dòng ≤ 8 tiếng (lục bát được); văn xuôi 2–6 câu ngắn. Bài dài thì lấy 1 khổ và ghi "(trích)".
- Từ vựng cụ thể, gần gũi (gia đình, con vật, thiên nhiên, sinh hoạt, trường lớp); ưu tiên có vần, nhịp 4 chữ, lặp từ/mẫu câu.
- Chỉ thêm bài khi đã đối chiếu nguyên văn với ít nhất 1 nguồn. Không viết lại lời theo trí nhớ; muốn liền khổ thì chỉ đổi dấu câu, không đổi chữ.
- `author` không để trống: tên tác giả, hoặc `Đồng dao` / `Ca dao` / `Câu đố (sưu tầm)` / `Sưu tầm` / `SGK Tiếng Việt 1 (cũ)`. Tên người hiện "Tác giả: X" (+ JSON-LD Person); các giá trị còn lại hiện nguyên chữ.
- `source` (không hiện cho bé): nguồn đã đối chiếu; ghi "trích khổ 1" nếu chỉ lấy 1 phần; "Chưa đối chiếu…" nếu chưa kiểm được.
- Bản quyền: app phi thương mại, dùng cho học tập; chủ app đã quyết định dùng cả thơ tác giả hiện đại và bài SGK (29/11/2026). Bắt buộc: ghi đúng `author` + `source`; giữ ghi chú bản quyền và địa chỉ liên hệ gỡ bài trong ⚙️; gỡ bài ngay khi tác giả/NXB yêu cầu. Không dùng tranh/scan SGK.
- Ảnh: 1 ảnh/bài, tên file = `id`, nguồn giấy phép tự do (Pixabay/Unsplash/CC0; CC BY/BY-SA phải ghi công), nén khoảng ≤ 200 KB.
- `level` (1–4, thiếu = 2): 1 = ≤ 7 dòng ngắn, có lặp · 2 = 6–10 dòng hoặc lục bát ngắn · 3 = 10–16 dòng có mẫu lặp · 4 = dài, có từ cổ, hoặc văn xuôi.
- Mảng `poems` xếp theo lộ trình (cấp 1 → 4, trong cùng cấp theo thứ tự nên học). Chủ đề và "⭐ Lộ trình" đều giữ thứ tự này; vuốt đi theo thứ tự đó.

## Cấu trúc

Nguồn (sửa ở đây, commit):
- `../../scripts/bhtv/template.html` — khung HTML của mọi trang; `{{tên}}` là chỗ script điền (seo, cats, poems, title, author, image, lines, htmlAttrs).
- `app.css`, `app.js` — giao diện + logic dùng chung (CSS/JS thuần, không framework).
- `data/poems.js` — **toàn bộ dữ liệu** (`window.APP_DATA`: categories, poems). Thêm/sửa bài chỉ làm ở đây.
- `images/` — ảnh minh họa, đặt tên theo `id` bài (vd `co-day.jpg`); thiếu ảnh thì khung ảnh tự ẩn.
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA (cài ra màn hình chính, offline). Sửa file nào thì tăng `VERSION` trong `sw.js`.

Sinh tự động (**không sửa tay, không commit** — đã `.gitignore`):
- `index.html` — trang gốc `/be-hoc-tieng-viet/`.
- `<id>/index.html` — trang riêng từng bài `/be-hoc-tieng-viet/<id>/`.

## SEO & trang từng bài

Sinh trang (ở thư mục gốc dự án): `npm run bhtv:pages`. Tự chạy trước `npm run dev` / `npm run build`; CI chạy trong `.github/workflows/deploy.yml` trước `next build`.

Script `scripts/bhtv/build.mjs`:
- đọc `template.html` + `poems.js`, sinh trang gốc và mỗi bài 1 trang: SEO riêng (title, description, canonical, Open Graph, JSON-LD CreativeWork/WebApplication + BreadcrumbList), render sẵn chip, tên bài, ảnh, câu thơ để Google đọc được khi không chạy JS;
- trang gốc có `<base href="./">`, trang bài có `<base href="../">` + `data-poem` trên `<html>`: gốc đường dẫn tương đối được chốt lúc tải trang, nên sau `pushState` sang `<id>/` ảnh, link, URL kế tiếp vẫn đúng. Không bỏ thẻ `<base>`;
- render sẵn với chủ đề "⭐ Lộ trình" (giống lần đầu mở app) → mỗi trang có link tới mọi bài;
- markup render sẵn phải giống hệt markup `app.js` render (sửa một bên thì sửa cả bên kia: `renderCats/renderPoemChips/renderLines` ↔ `render()`; `PATH_CAT`, `levelOf`, `listFor`, `authorText`, `NOT_PERSON` có ở cả hai file);
- báo lỗi nếu id sai/trùng, category không tồn tại hoặc là `lo-trinh`, `level` ngoài 1–4, hoặc template thiếu/thừa `{{...}}`; xoá thư mục của bài đã bị xoá khỏi `poems.js` (chỉ thư mục do script tạo).

Sitemap (`app/sitemap.ts`) tự đọc `poems.js` qua `lib/bhtv.ts`.

Trong app: chọn bài/chủ đề/vuốt → `history.pushState` sang `<id>/` (không tải lại trang); chip bài là thẻ `<a href="<id>/">` thật để Google đi theo link. Mở trực tiếp file (`file://`) thì giữ nguyên URL.

## Quy ước

- Thêm bài: thêm object vào `poems` (id không dấu, `category` khớp `categories`, `image` là tên file trong `images/`), rồi chạy `npm run bhtv:pages`. `id` là đường dẫn công khai — đừng đổi id của bài đã đăng (mất link/SEO); không dùng `data`, `images`, `icons`.
- Dòng kết thúc `.` `?` `!` tự động có khoảng cách với dòng dưới (ngắt khổ); `''` để ép ngắt khổ.
- Cỡ chữ thơ cố định (`--fs` = clamp theo bề rộng màn hình) cho mọi bài; câu dài tự xuống dòng như web thường.
- Chủ đề: chip ảo "⭐ Lộ trình" (`lo-trinh`, định nghĩa trong `app.js`/`build.mjs`, không khai báo trong data) đứng đầu, gom mọi bài theo `level`; tối đa 5 chủ đề thật. Chip bài có chấm màu cấp độ (`lv-1`…`lv-4`).
- Lưu bài gần nhất, chủ đề (`cat`), tốc độ, giọng đọc trong `localStorage` (key `beHocTiengViet.v1`). Lần đầu mở: "⭐ Lộ trình", bài đầu tiên của lộ trình.
- Không dùng framework/CDN JS; data nạp bằng `<script>`, không fetch. Sau khi chạy `npm run bhtv:pages`, mở trực tiếp `index.html` là chạy.
- Giữ nút to (≥44px) cho cảm ứng.
- Tối giản: màn hình của bé chỉ có chủ đề, bài, ảnh, câu thơ. Thông tin cho ba mẹ, ghi chú bản quyền, K2AI Hub… để trong khung ⚙️ (`#settings`, ẩn mặc định).

## Chạy thử

Chạy `npm run bhtv:pages` rồi mở `index.html` trong trình duyệt (Chrome/Edge/Safari). Giọng Việt phụ thuộc voice có sẵn trên thiết bị.
Thử link từng bài / pushState / service worker cần web server, vd: `cd public && python -m http.server 8765` rồi mở `http://127.0.0.1:8765/be-hoc-tieng-viet/` (`next dev` không tự phục vụ `index.html` trong thư mục con của `public/`).
