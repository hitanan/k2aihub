# Bé Học Tiếng Việt

Web tĩnh (không build) giúp bé 5 tuổi học tiếng Việt: ảnh + chữ, chạm từ/câu để nghe (Web Speech API). Ưu tiên tablet, dùng được trên mọi thiết bị.

## Đối tượng & mục tiêu (ưu tiên số 1)

- Bé 5 tuổi đến trước lớp 1 — bé nào cũng học được. Nội dung trên trang không nhắm riêng nhóm nào (không ghi "ở nước ngoài"…).
- Mục tiêu: bé **đọc** được tiếng Việt từ từ (cả từ, cả câu) cùng ba mẹ, để không quên tiếng Việt. **Không** dạy viết, **không** bắt đánh vần.
- Mọi tính năng/nội dung mới phải phục vụ việc nghe → chỉ → đọc cùng → tự đọc. Không thêm đăng nhập, điểm số, bài tập viết/đánh vần.

## Nội dung bài (xem `docs/be-hoc-tieng-viet-research.md`)

- Độ dài: thơ 4–16 dòng, mỗi dòng ≤ 8 tiếng (lục bát được); văn xuôi 2–6 câu ngắn. Bài dài thì lấy 1 khổ và ghi "(trích)". Ngoại lệ có chủ đích (ghi lý do trong `source`): bài mà ý nằm ở khổ cuối (vd "Gà học chữ" 20 dòng), truyện lặp mẫu câu hoặc truyện SGK lớp 1 (tối đa ~15 câu, cấp 3–4).
- Câu đố: mỗi câu đố 2–4 dòng, **lời giải ở dòng riêng trong ngoặc** (vd `(Con heo)`, lấy theo nguồn), các câu đố trong 1 bài cách nhau bằng `''`.
- Lời thoại có thể mở đầu bằng `- `; token chỉ gồm dấu (`-`, `…`) hiện như dấu câu (`.pw`), không bấm/đọc.
- Từ vựng cụ thể, gần gũi (gia đình, con vật, thiên nhiên, sinh hoạt, trường lớp); ưu tiên có vần, nhịp 4 chữ, lặp từ/mẫu câu.
- Chỉ thêm bài khi đã đối chiếu nguyên văn với ít nhất 1 nguồn. Không viết lại lời theo trí nhớ; muốn liền khổ thì chỉ đổi dấu câu, không đổi chữ.
- `author` không để trống: tên tác giả, hoặc `Đồng dao` / `Ca dao` / `Câu đố (sưu tầm)` / `Sưu tầm` / `SGK Tiếng Việt 1 (cũ)`. Tên người hiện "Tác giả: X" (+ JSON-LD Person); các giá trị còn lại hiện nguyên chữ.
- `source` (không hiện cho bé): nguồn đã đối chiếu; ghi "trích khổ 1" nếu chỉ lấy 1 phần; "Chưa đối chiếu…" nếu chưa kiểm được.
- Bản quyền: app phi thương mại, dùng cho học tập; chủ app đã quyết định dùng cả thơ tác giả hiện đại và bài SGK (29/11/2026). Bắt buộc: ghi đúng `author` + `source`; giữ ghi chú bản quyền và địa chỉ liên hệ gỡ bài trong ⚙️; gỡ bài ngay khi tác giả/NXB yêu cầu. Không dùng tranh/scan SGK.
- Ảnh: 1 ảnh/bài, nguồn giấy phép tự do (Pixabay/Unsplash/CC0; CC BY/BY-SA phải ghi công), ảnh ngang, nén khoảng ≤ 200 KB.
- **Tên ảnh = tên bài (`title`) viết không dấu, chữ thường, nối bằng `-`** + đuôi `.jpg`/`.png`/`.webp` — KHÔNG theo `id`. Ví dụ: "Ông sảo ông sao" → `ong-sao-ong-sao.jpg`; "Con gì?" → `con-gi.jpg`; "Sẻ anh, sẻ em" → `se-anh-se-em.jpg`. Trường `image` trong `poems.js` phải đúng tên đó; `npm run bhtv:pages` báo lỗi kèm tên đúng nếu sai, và in danh sách ảnh còn thiếu (đúng tên cần đặt). Đổi `title` thì đổi tên ảnh theo.
- `level` (1–4, thiếu = 2) xếp theo **độ khó thật** với bé: 1 = ≤ 8 dòng ngắn, lặp nhiều · 2 = 6–10 dòng hoặc lục bát ngắn · 3 = 10–16 dòng có mẫu lặp · 4 = dài, có từ cổ/khó, truyện nhiều tình tiết. **Văn xuôi không mặc định cấp 4**: hội thoại hay truyện lặp dễ xếp cấp 1–3 (vd "Chào hỏi" cấp 1, "Cây táo" và "Ngày mới bắt đầu" cấp 3).
- Mảng `poems` xếp theo lộ trình (cấp 1 → 4, trong cùng cấp theo thứ tự nên học). Chủ đề và "⭐ Lộ trình" đều giữ thứ tự này; vuốt đi theo thứ tự đó.

## Cấu trúc

Nguồn (sửa ở đây, commit):
- `../../scripts/bhtv/template.html` — khung HTML của mọi trang; `{{tên}}` là chỗ script điền (seo, cats, poems, title, author, image, lines, htmlAttrs).
- `app.css`, `app.js` — giao diện + logic dùng chung (CSS/JS thuần, không framework).
- `data/poems.js` — **toàn bộ dữ liệu** (`window.APP_DATA`: categories, poems). Thêm/sửa bài chỉ làm ở đây.
- `images/` — ảnh minh họa, đặt tên theo tên bài không dấu (vd "Cô dạy" → `co-day.jpg`); thiếu ảnh thì khung ảnh tự ẩn.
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
- báo lỗi nếu id sai/trùng, category không tồn tại hoặc là `lo-trinh`, `level` ngoài 1–4, `image` không đúng tên bài không dấu (hoặc trùng bài khác), hoặc template thiếu/thừa `{{...}}`; xoá thư mục của bài đã bị xoá khỏi `poems.js` (chỉ thư mục do script tạo).

Sitemap (`app/sitemap.ts`) tự đọc `poems.js` qua `lib/bhtv.ts`.

Trong app: chọn bài/chủ đề/vuốt → `history.pushState` sang `<id>/` (không tải lại trang); chip bài là thẻ `<a href="<id>/">` thật để Google đi theo link. Mở trực tiếp file (`file://`) thì giữ nguyên URL.

## Quy ước

- Thêm bài: thêm object vào `poems` (id không dấu, `category` khớp `categories`, `image` = tên bài không dấu + `.jpg`), đặt ảnh cùng tên vào `images/`, rồi chạy `npm run bhtv:pages`. `id` là đường dẫn công khai — đừng đổi id của bài đã đăng (mất link/SEO); không dùng `data`, `images`, `icons`.
- Chỉ dòng kết thúc bằng dấu chấm `.` (có thể kèm `"` hoặc `'` đóng ngay sau) mới tự động có khoảng cách với dòng dưới (ngắt khổ). `?` `!` `…` `,` không ngắt: câu hỏi/cảm thán thường nằm giữa khổ. `''` để ép ngắt khổ. Regex này có ở cả `app.js` (`render`) và `build.mjs` (`renderLines`), sửa cả hai.
- Cỡ chữ thơ cố định (`--fs` = clamp theo bề rộng màn hình) cho mọi bài; câu dài tự xuống dòng như web thường.
- Chủ đề: chip ảo "⭐ Lộ trình" (`lo-trinh`, định nghĩa trong `app.js`/`build.mjs`, không khai báo trong data) đứng đầu, gom mọi bài theo `level`; **tối đa 7 chủ đề thật** (hiện đủ 7: Thiên nhiên, Con vật, Gia đình & Đồ vật, Bé & Cuộc sống, Trường lớp, Lễ Tết, Trò chơi — "Bé & Cuộc sống" gồm bản thân, lễ phép, giao thông, nghề nghiệp; "Lễ Tết" gồm Tết, Trung thu, cội nguồn). Truyện, câu đố, tục ngữ là thể loại, không tách chủ đề. Chip bài có chấm màu cấp độ (`lv-1`…`lv-4`).
- Lưu bài gần nhất, chủ đề (`cat`), tốc độ, giọng đọc trong `localStorage` (key `beHocTiengViet.v1`). Lần đầu mở: "⭐ Lộ trình", bài đầu tiên của lộ trình.
- Không dùng framework/CDN JS; data nạp bằng `<script>`, không fetch. Sau khi chạy `npm run bhtv:pages`, mở trực tiếp `index.html` là chạy.
- Giữ nút to (≥44px) cho cảm ứng. Ngoại lệ duy nhất: thanh đi nhanh (`#jumpBar`, nút 36px) vì là điều hướng phụ.
- Thanh đi nhanh `#jumpBar` (dưới hàng bài, do `app.js` render, không render sẵn): chấm màu cấp độ (cho bé, không cần biết chữ) + chữ cái đầu tên bài không lặp (cho ba mẹ). Chỉ hiện khi hàng bài phải cuộn. Bấm = cuộn hàng bài tới bài đầu tiên khớp + nháy sáng, **không đổi bài** (bé bấm nhầm cũng không sao). Luôn vừa 1 hàng: thiếu chỗ thì ẩn cả nhóm chữ cái (class `no-letters`), chỉ giữ chấm cấp độ (điện thoại hẹp). Bấm lại cùng chữ cái = tới bài khớp kế tiếp; bấm chấm cấp = luôn tới bài đầu của cấp.
- Tên bài + "Đọc cả bài" (`.card-head`) dính ngay dưới header khi cuộn (`position: sticky; top: var(--hdr)`; JS đo chiều cao header). Khi đang dính thêm class `stuck` → gọn 1 hàng. `keepVisible` (tự cuộn theo chữ đang đọc) lấy đáy thanh này làm mép trên. Không thêm `overflow` cho `.card`/`main` (làm hỏng sticky). **Khi chuyển dính/không dính, JS bù chiều cao đã mất bằng `margin-bottom` (`setStuck`) — bỏ phần bù là trang rung ở cuối cuộn** (co lại → trình duyệt kéo cuộn lên → hết dính → giãn ra → lặp). Đổi bài gọi `refreshSticky()` để đo lại.
- Chuột/bàn phím trên máy tính: lăn/kéo chuột trên các hàng `.chips`, kéo thẻ bài để đổi bài, phím ← →. Kéo xong thì bỏ click đi kèm.
- Tối giản: màn hình của bé chỉ có chủ đề, bài, ảnh, câu thơ. Thông tin cho ba mẹ, ghi chú bản quyền, K2AI Hub… để trong khung ⚙️ (`#settings`, ẩn mặc định).

## Chạy thử

Chạy `npm run bhtv:pages` rồi mở `index.html` trong trình duyệt (Chrome/Edge/Safari). Giọng Việt phụ thuộc voice có sẵn trên thiết bị.
Thử link từng bài / pushState / service worker cần web server, vd: `cd public && python -m http.server 8765` rồi mở `http://127.0.0.1:8765/be-hoc-tieng-viet/` (`next dev` không tự phục vụ `index.html` trong thư mục con của `public/`).

## Xem ảnh lớn (lightbox)
- Bấm ảnh bài thơ → phủ kín màn hình (nền tối, ảnh `contain` không cắt, nút ✕ to 52px). Đóng: bấm bất kỳ đâu / ✕ / Esc. Pinch-zoom của trình duyệt vẫn dùng được (`touch-action: pinch-zoom`, viewport không khóa scale). Có biểu tượng 🔍 ở góc ảnh gợi ý bấm được. Lightbox nằm ngoài `.card` nên không kích hoạt vuốt đổi bài; phím ←/→ bị chặn khi đang mở.

## Bài học từ lỗi (đừng lặp lại)
- Trang riêng của bài có `data-poem` trên `<html>`: selector click toàn trang phải loại nó (`[data-poem]:not(html)`), nếu không bấm "Đọc cả bài" (hay chỗ trống) sẽ chạy `selectPoem` → `stopSpeech` → im lặng. Chỉ xảy ra ở trang /<id>/, không ở trang gốc.
- TTS (`speakLine`): giữ tham chiếu utterance (`liveUtts`), chờ ~80ms sau `cancel()`, `resume()` trước `speak()`, watchdog 4s không `onstart` → tự thử giọng Việt khác (nhớ giọng chạy được) rồi mới chạy im lặng + toast; watchdog kết thúc nếu giọng đứng im. Ưu tiên giọng "Natural" (Edge) > Google.
- Chống rung ở đáy trang (tablet): `keepVisible` không cuộn lại khi đã hết chỗ cuộn / cách <350ms; thanh dính đo bằng `getBoundingClientRect` (số lẻ) + trễ 6px; `resize` chỉ đo lại khi đổi bề ngang (thanh địa chỉ Android chỉ đổi chiều cao).
- jumpBar không còn ẩn chữ cái: chấm cấp độ cố định, `.jletters` cuộn ngang (màn 8").

## Cách viết chữ hiển thị (văn phong)
- Khoảng số và ngăn cách ý trong chữ hiển thị cho người dùng (template, tiêu đề SEO, mô tả, thông báo): dùng dấu gạch nối thường `-` có khoảng trắng hai bên, vd `5 - 10 phút`, `Thơ cho bé - Bé Học Tiếng Việt`. KHÔNG dùng gạch `–` (en dash) hay `—` (em dash): nhìn như văn AI viết. Không dùng `—` để ngắt ý giữa câu; viết lại câu hoặc dùng dấu phẩy/ngoặc.
- Dấu ngoặc kép: dùng `"` thẳng, KHÔNG dùng `“ ”` (và `' ` thẳng thay `‘ ’`): ký tự "đẹp" kiểu AI, và gõ/copy sau này dễ lẫn hai loại. Áp dụng cho `poems.js`, template, mô tả SEO. Khi thêm bài, chuyển `“A!”` thành `"A!"`.
- Ngoại lệ: tên/nội dung gốc cần nguyên văn thì giữ; riêng code/regex (vd `PUNCT_ONLY`, bộ lọc dấu khi đọc) giữ cả dạng cong để nhận diện văn bản dán vào; code/regex (vd `PUNCT_ONLY`) có thể chứa các ký tự đó để nhận diện.

## Tốc độ đọc (dạy bài mới)
- 3 mức: 🐌 Rất chậm (0.5), 🐢 Chậm (0.72, mặc định), 🐇 Vừa (0.95). Học bài mới: nghe Rất chậm trước (giống người lớn đọc từng tiếng cho bé mới học), rồi Chậm, rồi Vừa khi bé thuộc. "Đọc cả bài" ở mức Rất chậm nghỉ giữa các dòng dài gấp ~2,2 lần để bé kịp nhắc theo. Mức đã chọn được nhớ trong `localStorage`.
