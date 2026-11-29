# Bé Học Tiếng Việt — Nghiên cứu nội dung & lộ trình đọc

> Tài liệu nghiên cứu cho app `public/be-hoc-tieng-viet/`, ngày 29/11/2026.
> Đối tượng: bé 5 tuổi đến trước lớp 1, nói tiếng Việt ở nhà (nhiều bé sống ở Mỹ), học **đọc** (không viết, không đánh vần) cùng ba mẹ.
> Cách làm: tải trực tiếp trang nguồn (Thi Viện, VnDoc, Lời Giải Hay, trang trường mầm non, văn bản Chương trình GDMN) và đối chiếu nguyên văn. Kết quả WebSearch chỉ dùng để tìm đầu mối. Bài nào chưa đối chiếu được nguyên văn thì ghi rõ **"cần đối chiếu nguyên văn"**.

---

## 0. Trạng thái trong app (cập nhật 29/11/2026)

> Chủ app quyết định: app **phi thương mại**, dùng cả thơ còn bản quyền cho mục đích học tập (mục 6 chỉ còn là tham khảo). Trong ⚙️ có ghi chú nguồn và địa chỉ liên hệ gỡ bài.

**Đang có 43 bài** trong `data/poems.js`, xếp theo lộ trình: cấp 1 (11 bài) · cấp 2 (10) · cấp 3 (15) · cấp 4 (7). Có 5 chủ đề: Thiên nhiên, Con vật, Gia đình & Đồ vật, **Trường lớp** (mới), Trò chơi, cùng chip "⭐ Lộ trình".

| Nhóm | Đã thêm | Ghi chú |
|---|---|---|
| Đồng dao/ca dao (mục 4.1, 4.2, 4.4) | 18 bài: #1–#15, #24 Bồ các, #25 Con gà cục tác lá chanh, #26 Rềnh rềnh ràng ràng (để cấp 3) | Nguyên văn khớp từng dòng với khối `text` ở mục 4 |
| Thơ hiện đại (mục 4.3, 4.5) | 12 bài: Đi học, Làm anh, **Cô và mẹ** (bản mầm non 8 dòng, id `co-va-me`), Hoa kết trái, Gia đình thân thương, Ngoan, Kể cho bé nghe, Hỏi mẹ, Quyển vở của em, Bàn tay cô giáo, Nắng, Bảy sắc cầu vồng | Nguyên văn tải trực tiếp từ trang nguồn ghi trong trường `source`. Lỗi gõ ở nguồn đã đối chiếu nguồn thứ hai: "thổi" (Ngoan), "trông" (Bảy sắc cầu vồng), "cửa sổ" (Nắng), "đồi vắng" (Đi học) |
| Văn xuôi (mục 4.6) | 2 bài: Sẻ anh, sẻ em (sửa lỗi gõ "an hem" → "anh em"); Anh hùng biển cả (**trích 5 câu đầu**, bỏ đoạn dò mìn/tàu giặc vì khó với bé 5 tuổi) | 1 câu = 1 dòng |
| Chưa thêm | #31 Mưa (18 dòng, vượt giới hạn 16 dòng), #34 Lời chào (nhiều ẩn dụ, khó), #27 Lúa ngô, #28 Chi chi chành chành (chưa đối chiếu nguyên văn) | Có thể thêm sau nếu muốn |

**Bài cũ còn "chưa đối chiếu nguồn":** `trang-sang`, `em-chao-me`, `con-ga-trong`, `ga-gay` (trùng câu mở đầu với "Cục ta cục tác").

**Ảnh:** 21/43 bài đã có ảnh trong `images/`; 22 bài còn thiếu (lệnh `npm run bhtv:pages` in danh sách). Gợi ý ảnh từng bài ở mục 4.

---

## 1. Tóm tắt

- **36 bài/đoạn đề xuất**, gồm **10 Cần có**, **13 Nên thêm** và **13 Có thể thêm**. Cả 10 bài "Cần có" đều là **đồng dao/ca dao (dân gian, dùng tự do, chỉ cần ghi nguồn "Đồng dao")**, ngắn 4–14 dòng, đã đối chiếu nguyên văn.
- **Tín hiệu mạnh nhất từ sách giáo khoa:**
  - **"Đi học" (Minh Chính)** có trong **cả 3 bộ** Tiếng Việt 1 (KNTT, CTST, Cánh Diều).
  - **"Làm anh" (Phan Thị Thanh Nhàn)** có trong KNTT và Cánh Diều, cũng có trong danh sách thơ mầm non và danh sách "bài tập đọc tuổi thơ" phụ huynh còn nhớ.
  - **"Mẹ và cô" (Trần Quốc Toàn)** có trong CTST. Mầm non dùng bản rút gọn 8 dòng tên "Cô và mẹ".
  - **"Hoa kết trái" (Thu Hà)** có trong Cánh Diều và rất nhiều trang trường mầm non.
  - Các bài này **còn bản quyền**, nên xếp mức "Nên thêm" và cần chủ app quyết định có xin phép hay không.
- **Đồng dao có mặt trong SGK mới:**
  - "Nhớ ơn" (đồng dao) trong **KNTT tập 2**.
  - "Ông giẳng ông giăng" trong **Cánh Diều tập 2**.
  - "Con mèo mà trèo cây cau" dùng cho bài chính tả Cánh Diều.
  - "Cái Bống" là bài tập đọc của SGK Tiếng Việt 1 cũ (tuần 26).
  - → Có thể ưu tiên dân gian mà vẫn bám sát chương trình.
- **Chương trình GDMN chính thức (5–6 tuổi)** ghi nội dung *"Đọc thơ, ca dao, đồng dao, tục ngữ, hò vè"* và *"Làm quen với cách đọc… hướng đọc từ trái sang phải, từ dòng trên xuống dòng dưới… đọc ngắt nghỉ sau các dấu"*. Điều này khớp với cách app tô từng từ và ngắt khổ theo dấu câu. Chương trình **không quy định danh sách bài thơ cụ thể**: mỗi trường tự chọn.
- **Lộ trình đề xuất có 4 giai đoạn**, khoảng 12–16 tuần, mỗi ngày 5–10 phút. Đi từ bài 4–6 dòng có lặp từ → 8–10 dòng gắn trò chơi → 12–16 dòng có mẫu câu lặp → bài dài hoặc văn xuôi ngắn.
- **Navigation** (đã khớp với cơ chế trang riêng từng bài `<id>/` mới thêm):
  - Thêm **một trường `level` (1–4)**.
  - Thêm **một chip ảo "⭐ Lộ trình"** đứng đầu thanh chủ đề, gom mọi bài theo `level`.
  - Có thể thêm chủ đề **"🤸 Trò chơi"** cho đồng dao trò chơi.
  - Giữ nguyên toàn bộ phần còn lại.
- **Rà soát 11 bài hiện có:**
  - "Con vòi con voi" nên sửa thành **"Con vỏi con voi"**.
  - "Gà gáy" có tác giả ghi **"Đồng giao"** (lỗi gõ). Không tìm thấy nguồn cho nguyên văn bài này, tên bài cũng không khớp nội dung → đề xuất thêm đồng dao "Cục ta cục tác" đã đối chiếu (id mới, không đổi id cũ).
  - Nhiều bài hiện có là của tác giả còn bản quyền hoặc là câu trong SGK cũ.

---

## 2. Bảng xếp hạng ưu tiên

Chú thích:
- **Cấp**: `level` đề xuất (1 dễ nhất → 4 khó nhất).
- **BQ** (bản quyền): **DG** = dân gian, dùng tự do, ghi "Đồng dao/Ca dao". **©** = tác giả hiện đại, còn bảo hộ. **©SGK** = văn bản trong SGK.
- **Danh mục**: `tro-choi` là chủ đề mới đề xuất. Nếu chưa thêm, dùng danh mục ghi trong ngoặc.

| # | Bài | Tác giả | Nguồn / lớp | Dòng | Cấp | Ưu tiên | Danh mục | `id` | BQ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Tập tầm vông | Đồng dao | Thi Viện; trò chơi dân gian | 4 | 1 | **Cần có** | tro-choi (gia-dinh) | `tap-tam-vong` | DG |
| 2 | Con cua hai càng | Đồng dao | Thi Viện | 6 | 1 | **Cần có** | con-vat | `con-cua-hai-cang` | DG |
| 3 | Cục ta cục tác (Con gà, con diều) | Đồng dao | Thi Viện | 7 | 1 | **Cần có** | con-vat | `con-ga-con-dieu` | DG |
| 4 | Kéo cưa lừa xẻ (khổ 1) | Đồng dao | Thi Viện | 5 | 1 | **Cần có** | tro-choi (gia-dinh) | `keo-cua-lua-xe` | DG |
| 5 | Con mèo mà trèo cây cau | Đồng dao/Ca dao | Thi Viện; chính tả TV1 Cánh Diều tập 2 (~tr.84) | 4 | 2 | **Cần có** | con-vat | `con-meo-treo-cay-cau` | DG |
| 6 | Cái bống là cái bống bang | Đồng dao/Ca dao | Thi Viện; Tập đọc TV1 cũ (tuần 26) | 4 | 2 | **Cần có** | gia-dinh | `cai-bong` | DG |
| 7 | Bà còng đi chợ trời mưa | Đồng dao | Thi Viện (có bản phổ nhạc) | 6 | 2 | **Cần có** | gia-dinh | `ba-cong-di-cho` | DG |
| 8 | Nu na nu nống | Đồng dao | Thi Viện (gắn thẻ "thơ SGK"); danh sách MN 4–5 tuổi | 8 | 2 | **Cần có** | tro-choi (gia-dinh) | `nu-na-nu-nong` | DG |
| 9 | Dung dăng dung dẻ | Đồng dao | Thi Viện; danh sách đồng dao MN | 10 | 2 | **Cần có** | tro-choi (gia-dinh) | `dung-dang-dung-de` | DG |
| 10 | Nhớ ơn | Đồng dao | **TV1 KNTT tập 2**, chủ đề Đất nước và con người | 14 | 3 | **Cần có** | gia-dinh | `nho-on` | DG |
| 11 | Gánh gánh gồng gồng | Đồng dao | Thi Viện | 15 | 3 | Nên thêm | gia-dinh | `ganh-ganh-gong-gong` | DG |
| 12 | Đi cầu đi quán | Đồng dao | Thi Viện | 12 | 3 | Nên thêm | gia-dinh | `di-cau-di-quan` | DG |
| 13 | Tập tầm vông, con công hay múa | Đồng dao | Thi Viện | 14 | 3 | Nên thêm | con-vat | `con-cong-hay-mua` | DG |
| 14 | Ông sảo ông sao | Đồng dao | Thi Viện | 11 | 3 | Nên thêm | thien-nhien | `ong-sao` | DG |
| 15 | Ông giẳng ông giăng | Đồng dao | **TV1 Cánh Diều tập 2** (chủ điểm Gia đình) | 18 | 4 | Nên thêm | thien-nhien | `ong-giang` | DG |
| 16 | Đi học | Minh Chính (Hoàng Minh Chính) | **TV1 KNTT, CTST, Cánh Diều** | 12 | 3 | Nên thêm | gia-dinh | `di-hoc` | © |
| 17 | Làm anh | Phan Thị Thanh Nhàn | TV1 KNTT, Cánh Diều; MN; TV2 cũ | 16 | 3 | Nên thêm | gia-dinh | `lam-anh` | © |
| 18 | Mẹ và cô | Trần Quốc Toàn | TV1 CTST (MN dùng bản 8 dòng "Cô và mẹ") | 12 | 3 | Nên thêm | gia-dinh | `me-va-co` | © |
| 19 | Hoa kết trái | Thu Hà | TV1 Cánh Diều; nhiều trường MN | 12 | 3 | Nên thêm | thien-nhien | `hoa-ket-trai` | © |
| 20 | Gia đình thân thương | Phạm Đức An | TV1 CTST | 12 | 3 | Nên thêm | gia-dinh | `gia-dinh-than-thuong` | © |
| 21 | Ngoan | Quang Huy | TV1 Cánh Diều | 8 | 2 | Nên thêm | gia-dinh | `ngoan` | © |
| 22 | Kể cho bé nghe | Trần Đăng Khoa | TV1 Cánh Diều | 16 | 3 | Nên thêm | con-vat | `ke-cho-be-nghe` | © |
| 23 | Sẻ anh, sẻ em (văn xuôi) | Theo Minh Phương | TV1 Cánh Diều | 6 câu | 4 | Nên thêm | con-vat | `se-anh-se-em` | © |
| 24 | Bồ các là bác chim ri | Đồng dao | Thi Viện | 6 | 2 | Có thể thêm | con-vat | `bo-cac` | DG |
| 25 | Con gà cục tác lá chanh | Ca dao/Đồng dao | Thi Viện | 4 | 2 | Có thể thêm | con-vat | `con-ga-cuc-tac` | DG |
| 26 | Rềnh rềnh ràng ràng | Đồng dao | Thi Viện | 15 | 4 | Có thể thêm | tro-choi (gia-dinh) | `renh-renh-rang-rang` | DG |
| 27 | Lúa ngô là cô đậu nành | Đồng dao | Thi Viện (*cần đối chiếu nguyên văn*) | 6 | 2 | Có thể thêm | thien-nhien | `lua-ngo` | DG |
| 28 | Chi chi chành chành | Đồng dao | Thi Viện (*nhiều dị bản, cần đối chiếu*) | 6–7 | 4 | Có thể thêm | tro-choi | `chi-chi-chanh-chanh` | DG |
| 29 | Bảy sắc cầu vồng | Ngọc Hà | TV1 KNTT tập 2 | 16 | 4 | Có thể thêm | thien-nhien | `bay-sac-cau-vong` | © |
| 30 | Hỏi mẹ | Nguyễn Xuân Bồi | TV1 KNTT tập 2 | 12 | 3 | Có thể thêm | thien-nhien | `hoi-me` | © |
| 31 | Mưa | Nguyễn Diệu | TV1 CTST tập 2 | 18 | 4 | Có thể thêm | thien-nhien | `mua` | © |
| 32 | Bàn tay cô giáo | Định Hải | MN 4–5 tuổi; danh sách "tập đọc tuổi thơ" | 16 | 4 | Có thể thêm | gia-dinh | `ban-tay-co-giao` | © |
| 33 | Nắng | Mai Văn Hai | TV1 Cánh Diều | 10 | 4 | Có thể thêm | thien-nhien | `nang` | © |
| 34 | Lời chào | Nguyễn Hoàng Sơn | TV1 KNTT tập 2 | 16 | 4 | Có thể thêm | gia-dinh | `loi-chao` | © |
| 35 | Quyển vở của em | Quang Huy | TV1 Cánh Diều; TV2 cũ | 12 | 3 | Có thể thêm | gia-dinh | `quyen-vo-cua-em` | © |
| 36 | Anh hùng biển cả (văn xuôi) | Theo Lê Quang Long | TV1 Cánh Diều | 4 câu | 4 | Có thể thêm | con-vat | `anh-hung-bien-ca` | © |

---

## 3. So sánh nguồn & tín hiệu cộng đồng

### 3.1 Các nguồn đã khảo sát

- **Chương trình GDMN** (Văn bản hợp nhất 01/VBHN-BGDĐT, 2021).
  - Phần 5–6 tuổi ghi: *"Nghe các bài hát, bài thơ, ca dao, đồng dao, tục ngữ, câu đố, hò, vè phù hợp với độ tuổi"* và *"Đọc thơ, ca dao, đồng dao, tục ngữ, hò vè"*.
  - Phần "Làm quen với đọc, viết" ghi: *"Hướng đọc, viết: từ trái sang phải, từ dòng trên xuống dòng dưới… đọc ngắt nghỉ sau các dấu"*.
  - **Không có danh mục bài thơ bắt buộc.** Bài cụ thể do trường chọn, thường lấy từ bộ "Tuyển tập thơ ca, truyện kể, câu đố cho trẻ mầm non" (NXB Giáo dục). Chưa xem được mục lục bộ này.
- **TV1 Kết nối tri thức (KNTT), tập 2.** Đã đối chiếu từng bài trên VnDoc. Các bài thơ: Làm anh, Quạt cho bà ngủ (Thạch Quỳ), Ngôi nhà (Tô Hà), Đi học, Cây bàng và lớp học (Minh Tâm), Giờ ra chơi và Trong giấc mơ buổi sáng (Nguyễn Lãm Thắng), Lời chào, Bảy sắc cầu vồng, Hỏi mẹ, Buổi trưa hè (Huy Cận, trích), Hoa phượng (Lê Huy Hòa), **Nhớ ơn (Đồng dao)**.
- **TV1 Cánh Diều, tập 2.** Đã đối chiếu trên Lời Giải Hay. Mỗi chủ điểm có 3 bài đọc, gồm các bài thơ: Nắng, Đi học, Kể cho bé nghe, **Ông giẳng ông giăng (đồng dao)**, Ngoan, Quyển vở của em, Hoa kết trái, Làm anh, Chuyện ở lớp (Tô Hà). Văn xuôi: Sẻ anh sẻ em, Chuyện trong vườn, Anh hùng biển cả…
- **TV1 Chân trời sáng tạo (CTST), tập 2.** Đã đối chiếu trên Lời Giải Hay. Các bài thơ: Như bông hoa nhỏ (Đặng Vương Hưng), Mưa, Chào xuân (Nguyễn Phước Bảo Khôi), Gia đình thân thương, Mẹ và cô, Ngưỡng cửa (Vũ Quần Phương), Trong chiếc cặp của em (Thanh Nguyên, trích), Đi học, Làng em buổi sáng, Gửi lời chào lớp Một (Hữu Tưởng).
- **Danh sách "bài thơ hay cho bé" của các trường mầm non và blog phụ huynh.** Các bài lặp lại nhiều: Yêu mẹ, Bàn tay cô giáo, Làm anh, Cô và mẹ, Hoa kết trái, Nu na nu nống.
- **Danh sách "những trang sách tập đọc huyền thoại"** (trang TH Lê Đức Thọ). Đây là tín hiệu về những bài **phụ huynh còn nhớ**, quan trọng vì chính phụ huynh là người dạy: Cái trống trường em, Quyển vở của em, Làm anh, Gửi lời chào lớp một, Bàn tay cô giáo.

### 3.2 Bài xuất hiện ở nhiều nguồn

| Bài | KNTT | CTST | Cánh Diều | Mầm non | Khác |
|---|---|---|---|---|---|
| Đi học | ✔ tập 2 tr.48–49 | ✔ tập 2 tr.101 | ✔ chủ điểm Trường học | — | — |
| Làm anh | ✔ tập 2 tr.28–29 | — | ✔ chủ điểm Gia đình | ✔ (4–5 tuổi) | TV2 (2002), danh sách hoài niệm |
| Mẹ và cô / Cô và mẹ | — | ✔ tập 2 tr.68 | — | ✔ bản 8 dòng | — |
| Hoa kết trái | — | — | ✔ chủ điểm Thiên nhiên | ✔ nhiều trường | — |
| Quyển vở của em | — | — | ✔ chủ điểm Trường học | ✔ | TV2 (2002), danh sách hoài niệm |
| Con mèo mà trèo cây cau | — | — | ✔ chính tả | ✔ | Ngữ văn 7 cũ (Thi Viện) |
| Cái bống | — | — | — | ✔ | TV1 cũ, tuần 26 |
| Ông giẳng ông giăng | — | — | ✔ | ✔ | — |
| Nhớ ơn | ✔ | — | — | — | — |

**Cách chọn:** ưu tiên (1) ngắn và có vần, nhịp 4 chữ; (2) từ cụ thể; (3) xuất hiện ở ≥2 nguồn hoặc nằm trong SGK mới; (4) **dùng được công khai không vướng bản quyền**. Vì tiêu chí (4), các bài hiện đại dù được yêu thích nhất cũng chỉ xếp ở "Nên thêm".

---

## 4. Chi tiết từng bài

> **Quy ước văn bản:**
> - Bài dân gian ghi **nguyên văn đúng như trang nguồn đã đối chiếu**, kể cả dấu câu.
> - Lưu ý cho app: dòng kết thúc bằng `.` `?` `!` sẽ tạo ngắt khổ. Thi Viện hay chấm câu sau mỗi 2 dòng, nên muốn liền khổ thì chỉ đổi `.` giữa khổ thành `,`. Không đổi chữ.
> - Bài **còn bản quyền không chép toàn văn** ở đây. Chỉ ghi dòng đầu để nhận diện và link trang đã đối chiếu nguyên văn.
>
> **Quy ước ảnh:**
> - "✔ Commons" nghĩa là đã kiểm tra tên file và giấy phép qua Wikimedia Commons API.
> - CC BY/CC BY-SA **phải ghi công** tác giả ảnh. CC0/Public domain/Pixabay/Unsplash không bắt buộc ghi công.
> - "🔎 link tìm kiếm" là trang kết quả tìm kiếm, chưa chọn ảnh cụ thể.

### 4.1 Đồng dao / ca dao — CẦN CÓ

#### 1. Tập tầm vông — `tap-tam-vong`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/T%E1%BA%ADp-t%E1%BA%A7m-v%C3%B4ng-tay-kh%C3%B4ng-tay-c%C3%B3/poem-37I5cYt0RfU-lRheaosBDg) · 4 dòng · Cấp 1 · Danh mục `tro-choi` (hoặc `gia-dinh`)
- **Từ khóa:** tay, không, có, nào.
- **Vì sao chọn:** cực ngắn, lặp từ, là trò chơi giấu đồ trong tay chơi được ngay với ba mẹ. Bé đọc chữ "tay / không / có" nhiều lần.
- **Ảnh:** 🔎 [Pixabay "hands fists"](https://pixabay.com/images/search/hands%20fists/)

```text
Tập tầm vông, tay không tay có,
Tập tầm vó, tay có tay không.
Tay nào không? Tay nào có?
Tay nào có? Tay nào không?...
```

#### 2. Con cua hai càng — `con-cua-hai-cang`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Con-cua-hai-c%C3%A0ng/poem-5qCohDTN3wzLlEId40DInA) · 6 dòng · Cấp 1 · `con-vat`
- **Từ khóa:** con cua, hai càng, bò ngang, hang.
- **Vì sao chọn:** 5 dòng liền cùng vần "-ang", mẫu câu "Nó đi…" lặp lại, bé đoán và đọc theo rất nhanh.
- **Ảnh:** ✔ Commons, [Scylla serrata by OpenCage.jpg](https://commons.wikimedia.org/wiki/File:Scylla_serrata_by_OpenCage.jpg) (cua bùn, CC BY-SA 2.5)

```text
Con cua hai càng
Con cua bò ngang
Nó đi rềnh ràng
Nó đi lang thang
Nó đi vô hang
Tìm đâu cho thấy.
```

#### 3. Cục ta cục tác (Thi Viện đặt tên "Con gà, con diều") — `con-ga-con-dieu`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Con-g%C3%A0-con-di%E1%BB%81u/poem-O8AUMQqvcaKoKM39TnQI3w) · 7 dòng · Cấp 1 · `con-vat`
- **Từ khóa:** gà con, mẹ, diều hâu, bay.
- **Vì sao chọn:** tượng thanh "cục ta cục tác" bé thích, ý mẹ che chở con, 4 chữ một dòng. **Nên thay cho bài "Gà gáy" hiện có** (xem mục 5).
- **Ảnh:** ✔ Commons, [Pekin hen with seven chicks, March 2021 01.jpg](https://commons.wikimedia.org/wiki/File:Pekin_hen_with_seven_chicks,_March_2021_01.jpg) (CC BY-SA 4.0)

```text
Cục ta cục tác
Con diều hung ác
Bay lượn trên đầu
Gà con ở đâu
Mau về mẹ ủ
Mẹ con đông đủ
Chẳng sợ diều hâu.
```

#### 4. Kéo cưa lừa xẻ (khổ 1) — `keo-cua-lua-xe`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/K%C3%A9o-c%C6%B0a-l%E1%BB%ABa-x%E1%BA%BB/poem-3-Tia6hZP3HL3PnHb6RMbQ) · 5 dòng (bài gốc 10 dòng) · Cấp 1 · `tro-choi` (hoặc `gia-dinh`)
- **Từ khóa:** thợ, khỏe, cơm, mẹ.
- **Vì sao chọn:** hai người nắm tay kéo qua kéo lại theo nhịp từng chữ, rất hợp cho ba mẹ đọc cùng con. Chỉ nên dùng khổ 1 vì khổ 2 ("Làm ít ăn nhiều, Nằm đâu ngủ đấy…") ý chê bai, ít hợp. Thêm "(trích)" vào tên hoặc ghi chú nguồn.
- **Ảnh:** ✔ Commons, [Two man saw.JPG](https://commons.wikimedia.org/wiki/File:Two_man_saw.JPG) (Public domain)

```text
Kéo cưa lừa xẻ,
Ông thợ nào khoẻ,
Về ăn cơm vua.
Ông thợ nào thua,
Về bú tí mẹ.
```

#### 5. Con mèo mà trèo cây cau — `con-meo-treo-cay-cau`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Con-m%C3%A8o-m%C3%A0-tr%C3%A8o-c%C3%A2y-cau/poem-1iC67MFmGIeX-ekiGJbagA) (gắn thẻ Ngữ văn 7 cũ). Bài này được dùng cho bài *Chính tả tập chép* TV1 Cánh Diều tập 2, khoảng tr.84, theo [Edulive](https://edulive.net/bai-giang-tieng-viet-lop-1-sach-canh-dieu-tap-2) (trang 84 chưa xác minh trên bản SGK).
- 4 dòng lục bát · Cấp 2 · `con-vat`
- **Từ khóa:** mèo, chuột, cây cau, đi chợ, mắm, muối.
- **Vì sao chọn:** câu chuyện nhỏ có hỏi và đáp, vui. Ai cũng thuộc nên ông bà ba mẹ đọc cùng được. Dòng 8 chữ hơi dài nên xếp cấp 2.
- **Dị bản** (Thi Viện ghi): "mày" thay "mà", "cao" thay "cau", "đường xa" thay "đằng xa".
- **Ảnh:** ✔ Commons, [Cairo-climbing-tree-cat.jpg](https://commons.wikimedia.org/wiki/File:Cairo-climbing-tree-cat.jpg) (Public domain)

```text
Con mèo mà trèo cây cau,
Hỏi thăm chú chuột đi đâu vắng nhà.
Chú chuột đi chợ đằng xa,
Mua mắm mua muối giỗ cha chú mèo.
```

#### 6. Cái bống là cái bống bang — `cai-bong`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/C%C3%A1i-b%E1%BB%91ng-l%C3%A0-c%C3%A1i-b%E1%BB%91ng-bang/poem-b3NmuiyOuarNGNbeHlAfow). Bài tập đọc "Cái Bống" của SGK TV1 cũ, tuần 26, chủ điểm Gia đình, học thuộc lòng ([VnDoc](https://vndoc.com/ly-thuyet-tieng-viet-1-tap-doc-cai-bong-162251)).
- 4 dòng lục bát · Cấp 2 · `gia-dinh`
- **Từ khóa:** mẹ, nấu cơm, đi chợ, mưa, gánh.
- **Vì sao chọn:** bé ngoan giúp mẹ, rất quen với ông bà ba mẹ. Thi Viện có **4 bài khác nhau cùng tên**, nên dùng đúng bản này.
- **Ảnh:** 🔎 [Pixabay "child helping mother"](https://pixabay.com/images/search/child%20helping%20mother/)

```text
Cái bống là cái bống bang,
Khéo sảy, khéo sàng cho mẹ nấu cơm.
Mẹ bống đi chợ đường trơn,
Bống ra gánh đỡ chạy cơn mưa ròng.
```

#### 7. Bà còng đi chợ trời mưa — `ba-cong-di-cho`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/B%C3%A0-c%C3%B2ng-%C4%91i-ch%E1%BB%A3-tr%E1%BB%9Di-m%C6%B0a/poem-rEPGlYlEHvEX2XeqUcwCUQ) (gắn thẻ thơ phổ nhạc) · 6 dòng lục bát · Cấp 2 · `gia-dinh`
- **Từ khóa:** bà, chợ, mưa, tôm, tép, tiền, rau.
- **Vì sao chọn:** có bài hát quen thuộc, bé hát rồi đọc. Ý giúp đỡ và trả lại của rơi.
- **Ảnh:** 🔎 [Pixabay "grandmother umbrella rain"](https://pixabay.com/images/search/grandmother%20umbrella%20rain/)

```text
Bà còng đi chợ trời mưa,
Cái tôm cái tép đi đưa bà còng.
Đưa bà đến quãng đường đông,
Đưa bà vào tận ngõ trong nhà bà.
Tiền bà trong túi rơi ra,
Tép, tôm nhặt được trả bà mua rau.
```

#### 8. Nu na nu nống — `nu-na-nu-nong`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Nu-na-nu-n%E1%BB%91ng-%C4%91%C3%A1nh-tr%E1%BB%91ng-ph%E1%BA%A5t-c%E1%BB%9D/poem-n2IypIz3VhjJtbd-eEuteA) (bản "đánh trống phất cờ", gắn thẻ thơ SGK) · 8 dòng · Cấp 2 · `tro-choi`
- **Từ khóa:** chân, sạch sẽ, gót, hồng hào, trống.
- **Vì sao chọn:** trò chơi đập nhẹ vào chân theo từng chữ. Mỗi chữ một nhịp nên rất hợp với tính năng tô từ của app. Ý giữ chân sạch.
- **Dị bản:** [MeSchool](https://meschool.vn/blogs/nuoi-day-tre/nhung-bai-tho-hay-cho-tre-mam-non) đăng bản không có dòng "Thi chân đẹp đẽ" và thêm dòng cuối "Tùng tùng tùng tùng." Chọn một bản và ghi nguồn.
- **Ảnh:** 🔎 [Pixabay "children feet"](https://pixabay.com/images/search/children%20feet/)

```text
Nu na nu nống,
Đánh trống phất cờ.
Mở cuộc thi đua,
Thi chân đẹp đẽ.
Chân ai sạch sẽ,
Gót đỏ hồng hào.
Không bẩn tí nào,
Được vào đánh trống.
```

#### 9. Dung dăng dung dẻ — `dung-dang-dung-de`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Dung-d%C4%83ng-dung-d%E1%BA%BB-d%E1%BA%AFt-tr%E1%BA%BB-%C4%91i-ch%C6%A1i/poem-K5EM_Jr8w-hyZhoGEhi1oQ) · 10 dòng · Cấp 2 · `tro-choi`
- **Từ khóa:** trẻ, đi chơi, quê, dê, cóc, gà, bếp, ngồi.
- **Vì sao chọn:** đồng dao trò chơi nổi tiếng nhất, có tên con vật và kết bằng động tác "ngồi thụp xuống" bé rất thích.
- **Dị bản** (Thi Viện): "cửa nhà chòi" / "ngõ nhà trời" thay "cổng nhà trời"; "Xì xà xì xụp"; "Cho chó về quê".
- **Ảnh:** ✔ Commons, [Children hold hands while walking together.jpg](https://commons.wikimedia.org/wiki/File:Children_hold_hands_while_walking_together.jpg) (CC BY 2.0)

```text
Dung dăng dung dẻ,
Dắt trẻ đi chơi.
Đến cổng nhà trời,
Lạy cậu lạy mợ.
Cho cháu về quê,
Cho dê đi học.
Cho cóc ở nhà,
Cho gà bới bếp.
Xì xì xì xụp,
Ngồi thụp xuống đây.
```

#### 10. Nhớ ơn — `nho-on`
- **Nguồn:** **TV1 KNTT tập 2**, chủ đề Đất nước và con người, bài 5 "Nhớ ơn", có yêu cầu "Học thuộc lòng bài đồng dao". Nguyên văn đối chiếu tại [VnDoc](https://vndoc.com/giai-tieng-viet-1-trang-156-157-bai-5-nho-on-234861) (VnDoc ghi câu hỏi ở tr.154, tiêu đề trang ghi tr.156–157).
- 14 dòng · Cấp 3 · `gia-dinh`
- **Từ khóa:** bát cơm, rau muống, quả đào, con ốc, đò, võng, gốc cây.
- **Vì sao chọn:** mẫu "Ăn… / Nhớ người…" lặp lại nên dễ thuộc dù dài. Bài nằm trong SGK mới, mà lại là đồng dao nên dùng tự do.
- **Ảnh:** ✔ Commons, [A bowl of rice.jpg](https://commons.wikimedia.org/wiki/File:A_bowl_of_rice.jpg) (CC0)

```text
Ăn một bát cơm
Nhớ người cày ruộng
Ăn đĩa rau muống
Nhớ người đào ao
Ăn một quả đào
Nhớ người vun gốc
Ăn một con ốc
Nhớ người đi mò
Sang đò,
Nhớ người chèo chống
Nằm võng,
Nhớ người mắc dây
Đứng mát gốc cây
Nhớ người trồng trọt.
```

### 4.2 Đồng dao — NÊN THÊM

#### 11. Gánh gánh gồng gồng — `ganh-ganh-gong-gong`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/G%C3%A1nh-g%C3%A1nh-g%E1%BB%93ng-g%E1%BB%93ng/poem--gEAM4_OJo0tzRtkmmFEQg) · 15 dòng · Cấp 3 · `gia-dinh`
- **Từ khóa:** mẹ, cha, bà, chị, anh, cơm nếp, nhà bếp.
- **Vì sao chọn:** dạy tên người thân qua mẫu "Một phần cho…". Trò chơi cõng nhau, vòng lặp ở cuối.
- **Ảnh:** ✔ Commons, [VN - palanche.jpg](https://commons.wikimedia.org/wiki/File:VN_-_palanche.jpg) (quang gánh, CC BY-SA 4.0)

```text
Gánh gánh gồng gồng,
Gánh sông gánh núi,
Gánh củi gánh cành.
Ta chạy cho nhanh,
Về xây nhà bếp.
Nấu nồi cơm nếp,
Chia ra năm phần.
Một phần cho mẹ,
Một phần cho cha.
Một phần cho bà,
Một phần cho chị.
Một phần cho anh,
Ta chạy cho nhanh.
Về xây nhà bếp,
Nấu nồi cơm nếp...
```

#### 12. Đi cầu đi quán — `di-cau-di-quan`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/%C4%90i-c%E1%BA%A7u-%C4%91i-qu%C3%A1n-%C4%91i-b%C3%A1n-l%E1%BB%A3n-con/poem-UyFAsBPhuz-_Ltzl4a1u-A) · 12 dòng · Cấp 3 · `gia-dinh`
- **Từ khóa:** mua, xoong, dưa hấu, ông bà, đàn gà, thóc, lược, tóc.
- **Vì sao chọn:** đồ vật trong nhà rất cụ thể, mẫu "Mua… / Về…" dễ đoán.
- **Ảnh:** ✔ Commons, [Watermelon slice, May 2024.jpg](https://commons.wikimedia.org/wiki/File:Watermelon_slice,_May_2024.jpg) (CC BY-SA 4.0)

```text
Đi cầu đi quán
Đi bán lợn con
Đi mua cái xoong
Đem về đun nấu
Mua quả dưa hấu
Về biếu ông bà
Mua một đàn gà
Về cho ăn thóc
Mua lược chải tóc
Mua cặp gài đầu
Đi mau về mau
Kẻo trời sắp tối
```

#### 13. Tập tầm vông, con công hay múa — `con-cong-hay-mua`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/T%E1%BA%ADp-t%E1%BA%A7m-v%C3%B4ng-con-c%C3%B4ng-hay-m%C3%BAa/poem-qDzv4dBV3mwhS4LZeg0fgg) (thơ phổ nhạc) · 14 dòng · Cấp 3 · `con-vat`
- **Từ khóa:** con công, múa, cổ, cánh, cành đa, cành mít, cành tre, ruộng.
- **Vì sao chọn:** bé vừa đọc vừa làm động tác rụt cổ, xòe cánh. Mẫu "Nó đậu cành… / Nó kêu…" lặp lại.
- **Ảnh:** ✔ Commons, [Peacock displaying at Manor Farm 02.jpg](https://commons.wikimedia.org/wiki/File:Peacock_displaying_at_Manor_Farm_02.jpg) (CC BY-SA 4.0)

```text
Tập tầm vông,
Con công hay múa,
Nó múa làm sao?
Nó rụt cổ vào,
Nó xoè cánh ra.
Nó đậu cành đa,
Nó kêu ríu rít.
Nó đậu cành mít,
Nó kêu vịt chè.
Nó đậu cành tre,
Nó kêu bè muống.
Nó đỗ dưới ruộng,
Nó kêu tầm vông.
Con công hay múa...
```

#### 14. Ông sảo ông sao — `ong-sao`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/%C3%94ng-s%E1%BA%A3o-%C3%B4ng-sao/poem-kQOD7LSHo1VQ2kGJJajzPw) · 11 dòng · Cấp 3 · `thien-nhien`
- **Từ khóa:** ông sao, cửa sổ, chiếu, củ khoai, tôm, tép, rau, trời.
- **Vì sao chọn:** bé mời ông sao vào nhà ăn khoai, rất trẻ thơ, dòng ngắn. Bổ sung cho bài "Trăng sáng" hiện có.
- **Ảnh:** ✔ Commons, [Starry night (175371483).jpg](https://commons.wikimedia.org/wiki/File:Starry_night_(175371483).jpg) (CC BY 3.0)

```text
Ông sảo ông sao
Ông vào cửa sổ
Ông ở với tôi
Ông ngồi lên chiếu
Tôi biếu củ khoai
Ông nhai nhóp nhép
Cái tôm cái tép
Ông ghém với rau
Ăn mau chóng lớn
Ông ngồi dậy
Ông về trời
```

#### 15. Ông giẳng ông giăng — `ong-giang`
- **Nguồn:** **TV1 Cánh Diều tập 2**, chủ điểm Gia đình, bài đọc 1 ([Lời Giải Hay](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-110-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132955.html)). Trùng nguyên văn với [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/%C3%94ng-gi%E1%BA%B3ng-%C3%B4ng-gi%C4%83ng-xu%E1%BB%91ng-ch%C6%A1i-v%E1%BB%9Bi-t%C3%B4i/poem-_bk_ZgUUyidf5axGSiPloA). Khác biệt duy nhất là dòng cuối: Thi Viện "trời...", SGK "trời.".
- 18 dòng · Cấp 4 · `thien-nhien`
- **Từ khóa:** ông trăng, xôi, cơm nếp, bánh chưng, đánh cá, gạo, nước, lược, trâu, ao, ông sao.
- **Vì sao chọn:** có trong SGK mới, mẫu "Có…" lặp lại, nhiều đồ vật quen thuộc.
- **Lưu ý cho phụ huynh:** có từ cổ cần giải nghĩa cho bé (nệp, khướu, thằng cu, cái đỏ) và câu "Có lưng hũ rượu". Bài dài nên để giai đoạn cuối.
- **Ảnh:** ✔ Commons, [Full moon in the evening in the dry paddy fields of Don Det Laos.jpg](https://commons.wikimedia.org/wiki/File:Full_moon_in_the_evening_in_the_dry_paddy_fields_of_Don_Det_Laos.jpg) (CC BY-SA 4.0)

```text
Ông giẳng ông giăng,
Xuống chơi với tôi.
Có bầu có bạn,
Có ván cơm xôi.
Có nồi cơm nếp,
Có nệp bánh chưng.
Có lưng hũ rượu,
Có khướu đánh đu.
Thằng cu vỗ chài,
Bắt trai bỏ giỏ.
Cái đỏ ẵm em,
Đi xem đánh cá.
Có rá vo gạo,
Có gáo múc nước.
Có lược chải đầu,
Có trâu cày ruộng.
Có muống thả ao,
Ông sao trên trời.
```

### 4.3 Thơ hiện đại trong SGK / mầm non — NÊN THÊM (còn bản quyền)

> Không chép toàn văn vì còn bản quyền. Mỗi bài đều đã đối chiếu nguyên văn tại link ghi kèm. Chỉ đưa lên site công khai khi chủ app đồng ý (xem mục 6).

| # | Bài · `id` | Tác giả · Nguồn | Dòng · Cấp · Danh mục | Dòng đầu (nhận diện) | Từ khóa · Vì sao | Ảnh |
|---|---|---|---|---|---|---|
| 16 | **Đi học** · `di-hoc` | Minh Chính. KNTT ghi "Hoàng Minh Chính" ([VnDoc](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-48-49-bai-2-di-hoc-232149)), Cánh Diều ghi "Theo Minh Chính" ([LGH](https://loigiaihay.com/bai-chu-diem-truong-hoc-trang-92-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132943.html)), CTST ghi "Minh Chính" ([LGH](https://loigiaihay.com/bai-2-di-hoc-trang-101-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a124230.html)) | 12 · 3 · gia-dinh | "Hôm qua em tới trường" | trường, mẹ, cô giáo, rừng, suối. **Có trong cả 3 bộ sách.** Bản trên mạng lệch vài chữ ("tới/đến", "Râm/Dâm mát") → đối chiếu SGK | 🔎 [Pixabay "child walking to school"](https://pixabay.com/images/search/child%20walking%20to%20school/) |
| 17 | **Làm anh** · `lam-anh` | Phan Thị Thanh Nhàn. KNTT ([VnDoc](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-28-29-bai-2-lam-anh-226054)), Cánh Diều ([LGH](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-137-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132965.html)), MN ([MeSchool](https://meschool.vn/blogs/nuoi-day-tre/nhung-bai-tho-hay-cho-tre-mam-non)) | 16 · 3 · gia-dinh | "Làm anh khó đấy" | em bé, dỗ dành, chia, nhường. Rất hợp nhà có em nhỏ. Có chỗ lệch "Anh/Em nâng dịu dàng" → đối chiếu | ✔ Commons, [Big brother holding little brother's hand…](https://commons.wikimedia.org/wiki/File:Big_brother_holding_little_brother%27s_hand_walking_home_from_school,_Shiraz,_Iran_(15515926721).jpg) (CC BY 2.0) |
| 18 | **Mẹ và cô** · `me-va-co` | Trần Quốc Toàn. CTST tập 2 tr.68 ([LGH](https://loigiaihay.com/bai-3-me-va-co-trang-68-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122288.html)). MN dùng bản 8 dòng "Cô và mẹ" ([MeSchool](https://meschool.vn/blogs/nuoi-day-tre/nhung-bai-tho-hay-cho-tre-mam-non)) | 12 (bản MN 8) · 3 (bản MN: 2) · gia-dinh | "Buổi sáng con chào mẹ" | mẹ, cô, sáng, chiều, mặt trời. Gói trọn một ngày của bé. Bản 8 dòng hợp giai đoạn đầu | 🔎 [Pixabay "mother hugging child"](https://pixabay.com/images/search/mother%20hugging%20child/) |
| 19 | **Hoa kết trái** · `hoa-ket-trai` | Thu Hà. Cánh Diều, chủ điểm Thiên nhiên ([LGH](https://loigiaihay.com/bai-chu-diem-thien-nhien-trang-128-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132962.html), trang này chỉ có ảnh bài thơ). Nguyên văn đối chiếu tại [MN Họa Mi](https://mamnonhoami.edu.vn/tho-thieu-nhi/hoa-ket-trai.html) | 12 · 3 · thien-nhien | "Hoa cà tim tím" | màu sắc (tím, vàng, đỏ, trắng), hoa cà, mướp, lựu, vừng, đỗ, mận. Dạy màu và cây | ✔ Commons, [Eggplant flower brinjal.jpg](https://commons.wikimedia.org/wiki/File:Eggplant_flower_brinjal.jpg) (CC BY-SA 4.0) |
| 20 | **Gia đình thân thương** · `gia-dinh-than-thuong` | Phạm Đức An. CTST tập 2 tr.53 ([LGH](https://loigiaihay.com/bai-1-gia-dinh-than-thuong-trang-53-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122278.html)) | 12 · 3 · gia-dinh | "Ba làm ngựa cưỡi" | ba, mẹ, ông, bà, ú òa, kể chuyện, dân ca. Dùng "Ba", gần với gia đình miền Nam và gia đình ở Mỹ | 🔎 [Pixabay "grandparents child playing"](https://pixabay.com/images/search/grandparents%20child%20playing/) |
| 21 | **Ngoan** · `ngoan` | Quang Huy. Cánh Diều, chủ điểm Gia đình ([LGH](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-110-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132955.html)) | 8 lục bát · 2 · gia-dinh | "Trăng ngoan trăng sáng sân nhà" | trăng, đèn, nước, lửa, trái, gió, vâng lời. Mẫu "X ngoan…" lặp lại | 🔎 [Pixabay "moon night house"](https://pixabay.com/images/search/moon%20night%20house/) |
| 22 | **Kể cho bé nghe** · `ke-cho-be-nghe` | Trần Đăng Khoa. Cánh Diều, chủ điểm Thiên nhiên ([LGH](https://loigiaihay.com/bai-chu-diem-thien-nhien-trang-101-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132947.html)) | 16 · 3 · con-vat | "Hay nói ầm ĩ" | vịt bầu, chó vện, nhện, quạt, máy bơm, cua. Như câu đố, bé đoán đáp án nên rất thích | ✔ Commons, [Muscovy duck portrait.jpg](https://commons.wikimedia.org/wiki/File:Muscovy_duck_portrait.jpg) (vịt bầu/vịt xiêm, CC BY-SA 4.0) |

### 4.4 Đồng dao — CÓ THỂ THÊM

#### 24. Bồ các là bác chim ri — `bo-cac`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/B%E1%BB%93-c%C3%A1c-l%C3%A0-b%C3%A1c-chim-ri/poem-q65blutAZWd8-_20ifvstQ) · 6 dòng · Cấp 2 · `con-vat`
- **Vì sao chọn:** vòng lặp tên chim và tên người thân (bác, dì, cậu, em, chú), vui như bài líu lưỡi. Tên chim lạ với bé ở Mỹ.
- **Ảnh:** 🔎 [Openverse "myna bird"](https://openverse.org/search/image?q=myna%20bird)

```text
Bồ các là bác chim ri
Chim ri là dì sáo sậu
Sáo sậu là cậu sáo đen
Sáo đen là em tu hú
Tu hú là chú bồ các
Bồ các là bác chim ri...
```

#### 25. Con gà cục tác lá chanh — `con-ga-cuc-tac`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Con-g%C3%A0-c%E1%BB%A5c-t%C3%A1c-l%C3%A1-chanh/poem-kBwWld3lyxnjHJAZJAfFCQ) · 4 dòng lục bát · Cấp 2 · `con-vat`
- **Vì sao chọn:** rất phổ biến ở mầm non, có tượng thanh và con vật nhà. Lưu ý: ý ngầm là gia vị nấu món ăn (dí dỏm kiểu người lớn). Có bản ghi "Bà ơi" thay "Mẹ ơi".
- **Ảnh:** 🔎 [Pixabay "chicken pig dog farm"](https://pixabay.com/images/search/chicken%20pig%20dog%20farm/)

```text
Con gà cục tác lá chanh,
Con lợn ủn ỉn mua hành cho tôi.
Con chó khóc đứng, khóc ngồi,
Mẹ ơi đi chợ mua tôi đồng riềng.
```

#### 26. Rềnh rềnh ràng ràng — `renh-renh-rang-rang`
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/R%E1%BB%81nh-r%E1%BB%81nh-r%C3%A0ng-r%C3%A0ng/poem-UL1ZCnLl0-3sllZHiibIzQ) · 15 dòng · Cấp 4 · `tro-choi`
- **Vì sao chọn:** đếm chân (1 người 2 chân, 2 người 4 chân…), gắn với toán và với "dệt vải cho bà".
- **Ảnh:** ✔ Commons, [Likhang Yakan … hand loom weaving habi 01.jpg](https://commons.wikimedia.org/wiki/File:Likhang_Yakan_October_11_2026_extraordinary_hand_loom_weaving_habi_01.jpg) (CC BY 4.0)

```text
Rềnh rềnh ràng ràng
Ba gang chiếu trải
Xích lại cho gần
Một người hai chân
Hai người bốn chân
Ba người sáu chân
Bốn người tám chân
Chân gầy chân béo
Dệt vải cho bà
Vải hoa vải trắng
Đến mai trời nắng
Đem vải ra phơi
Đến mốt đẹp trời
Đem ra may áo
Rềnh rềnh ràng ràng
```

#### 27. Lúa ngô là cô đậu nành — `lua-ngo` — **cần đối chiếu nguyên văn**
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/L%C3%BAa-ng%C3%B4-l%C3%A0-c%C3%B4-%C4%91%E1%BA%ADu-n%C3%A0nh/poem-pbLptaStJdi6vmXOdUHlXQ) · 6 dòng
- **Lý do chưa đưa nguyên văn:** bản Thi Viện có dòng 2 nghi lỗi gõ ("Đậu nạnh là anh đưa chuột"). Cần một nguồn thứ hai trước khi dùng. Từ vựng có lúa ngô, đậu nành, dưa chuột, dưa gang, dưa hấu.
- **Ảnh:** 🔎 [Pixabay "cucumber watermelon"](https://pixabay.com/images/search/cucumber%20watermelon/)

#### 28. Chi chi chành chành — `chi-chi-chanh-chanh` — **cần đối chiếu nguyên văn**
- **Nguồn:** [Thi Viện](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Chi-chi-ch%C3%A0nh-ch%C3%A0nh/poem-Rfn0ZJWnou8MELmfYRzq5w)
- **Lý do chưa đưa nguyên văn:** bản chính ở Thi Viện mở đầu "Chu tri rành rành", kèm 6 dị bản và chú giải lịch sử. Bản trẻ hay hát ("Chi chi chành chành, Cái đanh thổi lửa…") khác nhau giữa các nguồn.
- **Gợi ý:** chỉ dùng như trò chơi, chọn đúng một dị bản và ghi rõ nguồn. Nghĩa khó với bé.
- **Ảnh:** 🔎 [Pixabay "children hands game"](https://pixabay.com/images/search/children%20hands%20game/)

### 4.5 Thơ hiện đại — CÓ THỂ THÊM (còn bản quyền)

| # | Bài · `id` | Tác giả · Nguồn (đã đối chiếu) | Dòng · Cấp · Danh mục | Dòng đầu | Ghi chú | Ảnh |
|---|---|---|---|---|---|---|
| 29 | Bảy sắc cầu vồng · `bay-sac-cau-vong` | Ngọc Hà. KNTT tập 2 tr.108 ([VnDoc](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-108-109-bai-2-bay-sac-cau-vong-229864)) | 16 · 4 · thien-nhien | "Vừa mưa lại nắng" | 7 màu gắn với vật quen (đu đủ, lá, mây…). Có từ khó: lục, lam, chàm | ✔ Commons, [Rainbow over the house in the sugar cane fields.JPG](https://commons.wikimedia.org/wiki/File:Rainbow_over_the_house_in_the_sugar_cane_fields.JPG) (CC BY-SA 3.0) |
| 30 | Hỏi mẹ · `hoi-me` | Nguyễn Xuân Bồi. KNTT tập 2 tr.132 ([VnDoc](https://vndoc.com/giai-tieng-viet-1-trang-132-133-bai-4-hoi-me-234629)) | 12 · 3 · thien-nhien | "Ai quạt thành gió" | câu hỏi trẻ thơ về gió, trời, trăng, chú Cuội | ✔ Commons, [Full Moon Luc Viatour.jpg](https://commons.wikimedia.org/wiki/File:Full_Moon_Luc_Viatour.jpg) (CC BY-SA 3.0) |
| 31 | Mưa · `mua` | Nguyễn Diệu. CTST tập 2 tr.35 ([LGH](https://loigiaihay.com/bai-1-mua-trang-35-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122031.html)) | 18 · 4 · thien-nhien | "Mưa rơi tí tách" | tượng thanh, hình ảnh "xếp hàng lần lượt" | 🔎 [Pixabay "rain drops leaf"](https://pixabay.com/images/search/rain%20drops%20leaf/) |
| 32 | Bàn tay cô giáo · `ban-tay-co-giao` | Định Hải. MN 4–5 tuổi ([MeSchool](https://meschool.vn/blogs/nuoi-day-tre/nhung-bai-tho-hay-cho-tre-mam-non)); có trong [danh sách tập đọc tuổi thơ](https://thleductho.hcm.edu.vn/suu-tam-chia-se/nhung-trang-sach-tap-doc-huyen-thoai-gan-lien-voi-tuoi-tho/ctmb/112631/892807) | 16 · 4 · gia-dinh | "Bàn tay cô giáo" | phụ huynh còn nhớ. Có ý trừu tượng ở khổ cuối | 🔎 [Pixabay "braiding hair"](https://pixabay.com/images/search/braiding%20hair/) |
| 33 | Nắng · `nang` | Mai Văn Hai. Cánh Diều, chủ điểm Gia đình ([LGH](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-83-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132941.html)) | 10 · 4 · thien-nhien | "Nắng lên cao theo bố" | nắng giúp bố, mẹ, ông, bà | 🔎 [Pixabay "sunlight garden"](https://pixabay.com/images/search/sunlight%20garden/) |
| 34 | Lời chào · `loi-chao` | Nguyễn Hoàng Sơn. KNTT tập 2 tr.68 ([VnDoc](https://vndoc.com/giai-tieng-viet-1-trang-68-69-bai-2-loi-chao-234484)) | 16 · 4 · gia-dinh | "Đi đến nơi nào" | lễ phép. Nhiều hình ảnh ẩn dụ (khó) | 🔎 [Pixabay "child waving hello"](https://pixabay.com/images/search/child%20waving%20hello/) |
| 35 | Quyển vở của em · `quyen-vo-cua-em` | Quang Huy. Cánh Diều, chủ điểm Trường học ([LGH](https://loigiaihay.com/bai-chu-diem-truong-hoc-trang-119-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132960.html)). Tác giả xác nhận qua [Tuyensinh247](https://tuyensinh247.com/bai-tap-513660.html) | 12 · 3 · gia-dinh | "Quyển vở này mở ra" | đồ dùng học tập. Phụ huynh còn nhớ (TV2 cũ) | 🔎 [Pixabay "open notebook"](https://pixabay.com/images/search/open%20notebook/) |

### 4.6 Đoạn văn ngắn

Bài văn xuôi hay trong SGK đều còn bản quyền. Đã đối chiếu 2 bài nổi bật:

| # | Bài · `id` | Nguồn | Độ dài · Cấp | Câu đầu | Vì sao | Ảnh |
|---|---|---|---|---|---|---|
| 23 | **Sẻ anh, sẻ em** · `se-anh-se-em` · Nên thêm | Theo Minh Phương. Cánh Diều, chủ điểm Gia đình ([LGH](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-110-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132955.html)) | 6 câu · 4 | "Trong vườn có một tổ chim sẻ." | anh em nhường nhau, có lời thoại ngắn. Bản LGH có lỗi gõ ("hai an hem") → **đối chiếu SGK** | ✔ Commons, [Savannah Sparrow chicks in nest.jpg](https://commons.wikimedia.org/wiki/File:Savannah_Sparrow_chicks_in_nest.jpg) (CC BY-SA 3.0) |
| 36 | **Anh hùng biển cả** · `anh-hung-bien-ca` · Có thể thêm | Theo Lê Quang Long. Cánh Diều, chủ điểm Thiên nhiên ([LGH](https://loigiaihay.com/bai-chu-diem-thien-nhien-trang-128-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132962.html)) | 4 câu · 4 | "Cá heo sống dưới nước nhưng không đẻ trứng như cá." | kiến thức thú vị, câu ngắn | ✔ Commons, [Tursiops truncatus 01.jpg](https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_01.jpg) (Public domain) |

**Gợi ý thực tế:** muốn có văn xuôi dùng công khai thì cách an toàn nhất là **tự soạn** theo khuôn của bài "Cừu ra bờ suối" hiện có:
- 2–4 câu, mỗi câu ≤ 10–12 tiếng.
- Nhân vật là con vật hoặc bé, động từ cụ thể, có lặp chủ ngữ.
- Ví dụ khuôn (tự soạn, không trích nguồn): *"Mèo con dậy sớm. Mèo con rửa mặt. Mèo con chào mẹ rồi đi học."*

---

## 5. Rà soát 11 bài hiện có trong `data/poems.js`

| `id` | Nhận xét | Đề xuất |
|---|---|---|
| `con-voi` | Thi Viện ghi **"Con vỏi, con voi"** (dấu hỏi), đồng dao gắn thẻ "Bài thơ trong SGK". Bản đầy đủ có thêm 2 dòng "Tôi xin kể nốt, / Cái chuyện con voi..." ([nguồn](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/Con-v%E1%BB%8Fi-con-voi/poem-gVfeMdc8j33g-dGEjO3wQA)) | Sửa `title` thành "Con vỏi con voi". Dòng 1 sửa thành "Con vỏi con voi". **Giữ nguyên `id`** (là link công khai). Cấp 1 |
| `ga-gay` | `author: 'Đồng giao'` là lỗi gõ. Không tìm thấy nguồn nào có đúng 4 dòng này (tìm kết hợp "Gà mẹ gọi con" + "Chim chích lon ton" không ra). Tên "Gà gáy" không khớp nội dung (gà mẹ gọi con) | Thêm bài mới `con-ga-con-dieu` ("Cục ta cục tác", mục 4.1 #3, đã đối chiếu). Với `ga-gay`: sửa tác giả thành "Sưu tầm", ghi "cần đối chiếu". Muốn xoá thì phải chấp nhận mất link `/ga-gay/` (CLAUDE.md: không đổi/xoá id đã đăng). Không đổi nội dung bên dưới id cũ |
| `yeu-me` | Nhiều trường MN ghi tác giả **Nguyễn Bao** ([MN Đình Xuyên](https://mndinhxuyen.hanoi.edu.vn/nha-tre/tho-yeu-me/ctmb/4933/141563), [MN Họa Mi](https://mamnonhoami.edu.vn/tho-thieu-nhi/bai-tho-yeu-me.html)). Bản trên mạng lệch chữ: "Được mẹ thơm/yêu", "Ơi/Ôi mẹ ơi", "Yêu mẹ lắm / Con yêu mẹ lắm" | Giữ (Cấp 2). Còn bản quyền (©) |
| `gio-ru-be-ngu` | Bài đọc trong **SGK TV1 cũ, bài 31 Ôn tập** (ia–ua–ưa), không rõ tác giả ([giaoan.org](https://giaoan.org/bai-giang-hoc-van-lop-1-bai-31-truong-tieu-hoc-ho-tung-mau-2051/)). Tên "Gió ru bé ngủ" do app đặt | Ghi `author: 'SGK Tiếng Việt 1 (cũ)'`. Cấp 1. ©SGK |
| `chin-chu-lon-con` | Thơ "Đàn lợn" (Sưu tầm), dùng ở nhà trẻ ([mamnon15](http://mamnon15.com/tho-dan-lon-con/)) | `author: 'Sưu tầm'`. Cấp 1 |
| `con-ga-trong` | Câu đố "Con gì mào đỏ…": chưa đối chiếu được nguồn | Giữ, ghi "Câu đố (sưu tầm)", cần đối chiếu |
| `cuu-ra-bo-suoi` | **SGK TV1 cũ, bài 42 (ưu–ươu), tr.87**. Nguồn lệch "bầy hươu nai" / "hươu, nai" ([Dân trí](https://dantri.com.vn/giao-duc/nxb-giao-duc-giai-thich-san-trong-sgk-tieng-viet-lop-1-1382307529.htm)) | `author: 'SGK Tiếng Việt 1 (cũ)'`. Cấp 4 (văn xuôi). ©SGK |
| `trang-sang` | Nhược Thủy. Chưa đối chiếu nguyên văn trong lần này | Giữ. Cấp 3. © |
| `cai-trong-truong-em` | Thanh Hào, SGK TV2 (2002), có trong danh sách hoài niệm. App chỉ dùng khổ 1 | Ghi "(trích)". Cấp 1. © |
| `co-day` | Phạm Hổ (mất 2007 → bảo hộ đến hết năm 2057) | Giữ. Cấp 3. © |
| `em-chao-me` | Chưa tìm được nguồn đáng tin | Ghi "Sưu tầm", cần đối chiếu. Cấp 1 |

---

## 6. Bản quyền — ghi chú cho chủ app

- **Dân gian (đồng dao, ca dao, câu đố dân gian).** Luật SHTT Điều 23: người dùng **phải dẫn chiếu xuất xứ** ("Đồng dao", "Ca dao") và **giữ gìn giá trị đích thực**, tức không sửa lời tùy tiện. Không có độc quyền tài sản, nên **dùng công khai được**. Lưu ý: bản ghi chép hoặc bản phổ nhạc cụ thể có thể có tác giả riêng. Hãy dùng lời gốc, đừng chép phần chú giải của người biên soạn.
- **Thơ của tác giả hiện đại.** Điều 27: bảo hộ **suốt đời tác giả + 50 năm** sau năm mất. Gần như mọi bài thơ trong SGK hiện hành và trong tuyển tập mầm non **còn bảo hộ**. Ví dụ Trần Đăng Khoa còn sống; Phạm Hổ mất 2007 nên được bảo hộ đến hết 2057. Ở Mỹ, các bài này cũng được bảo hộ theo Công ước Berne.
- **Văn bản SGK không ghi tác giả** (như "Gió lùa kẽ lá…", "Buổi trưa, Cừu…") thuộc quyền của nhóm tác giả sách hoặc NXB Giáo dục.
- **Mỗi bài giờ có trang công khai riêng** (`/be-hoc-tieng-viet/<id>/`, có JSON-LD và sitemap) nên Google index được toàn văn. Vì vậy rủi ro bản quyền cao hơn so với một app chỉ dùng trong nhà.
- **Tranh minh họa SGK** luôn có bản quyền. **Không dùng ảnh chụp hay scan SGK.**
- **Khuyến nghị:**
  1. Site công khai nên **ưu tiên toàn bộ nhóm "Cần có"** (dân gian).
  2. Bài hiện đại chỉ đưa lên khi đã xin phép tác giả/NXB, hoặc chủ app chấp nhận rủi ro. Có thể bật cờ để các bài © chỉ hiện ở bản dùng riêng trong gia đình.
  3. Ghi `author` đầy đủ cho mọi bài.
  4. Ảnh CC BY/BY-SA phải ghi công.
- *Đây là ghi chú để tham khảo, không phải tư vấn pháp lý. Chủ app quyết định.*

---

## 7. Lộ trình học (dành cho phụ huynh)

**Nguyên tắc:**
- Mỗi ngày **5–10 phút**.
- Mỗi tuần **2–3 bài mới** và ôn bài cũ.
- Chỉ lên bài khó hơn khi bé **tự đọc được khoảng 80%** bài hiện tại.
- Để tốc độ đọc 🐢 **Chậm** ở giai đoạn 1–2.

| Giai đoạn | Thời gian | Đặc điểm bài | Bài (★ = mới đề xuất; còn lại là bài hiện có) |
|---|---|---|---|
| **1. Nghe & chỉ** (Cấp 1) | Tuần 1–3 | 4–7 dòng, 4 chữ/dòng, lặp từ, có tượng thanh | Con vỏi con voi · ★Tập tầm vông · Chín chú lợn con · ★Con cua hai càng · Gió ru bé ngủ · ★Cục ta cục tác · ★Kéo cưa lừa xẻ · Em chào mẹ · Cái trống trường em · Con gì? |
| **2. Đọc cùng** (Cấp 2) | Tuần 4–7 | 6–10 dòng hoặc lục bát 4–6 dòng, gắn trò chơi/bài hát | ★Nu na nu nống · ★Dung dăng dung dẻ · Yêu mẹ · ★Con mèo mà trèo cây cau · ★Cái bống · ★Bà còng đi chợ · ★Bồ các · (©) Ngoan · (©) Cô và mẹ (bản MN 8 dòng) |
| **3. Bé đọc từng câu** (Cấp 3) | Tuần 8–12 | 10–16 dòng, có mẫu câu lặp | ★Gánh gánh gồng gồng · ★Đi cầu đi quán · ★Con công hay múa · ★Ông sảo ông sao · ★Nhớ ơn · Trăng sáng · Cô dạy · (©) Mẹ và cô · Làm anh · Gia đình thân thương · Hoa kết trái · Đi học · Kể cho bé nghe |
| **4. Bé tự đọc** (Cấp 4) | Tuần 13+ | bài dài, từ cổ/trừu tượng, văn xuôi | ★Ông giẳng ông giăng · ★Rềnh rềnh ràng ràng · Cừu ra bờ suối · (©) Sẻ anh, sẻ em · Bảy sắc cầu vồng · Mưa · Bàn tay cô giáo … |

**Một buổi 5–10 phút:**
1. **Ôn (1 phút):** bé đọc lại một bài đã thuộc, để bé thấy mình giỏi.
2. **Nghe (1–2 phút):** bấm ▶️ *Đọc cả bài* 1–2 lần. Bé nhìn chữ được tô theo giọng đọc. Nói chuyện về ảnh: "Con gì đây?".
3. **Chỉ (1–2 phút):** ba mẹ hỏi "Chữ *mèo* đâu?", bé tìm và chạm vào từ để nghe. Mỗi lần chỉ 2–3 từ khóa.
4. **Đọc cùng (2 phút):** đọc từng dòng, ba mẹ đọc trước, bé đọc lặp lại. Bài đồng dao trò chơi thì vừa đọc vừa chơi (vỗ chân, kéo cưa, nắm tay…).
5. **Bé tự đọc (1–2 phút):** bé tự đọc, quên thì chạm 🔊 ở đầu dòng. Ba mẹ khen cụ thể ("Con đọc đúng chữ *chuột* rồi!").
6. **Không bắt đánh vần, không bắt viết.** Nếu bé mệt, dừng ngay ở bước 2–3.

---

## 8. Đề xuất navigation (tối thiểu)

**Hiện tại:** chip chủ đề → chip bài → thẻ bài. Vuốt trái/phải chuyển bài trong cùng chủ đề. Cách này đơn giản và đúng với bé 5 tuổi, **nên giữ**.

### 8.1 Dữ liệu (`data/poems.js`): thêm tối đa 3 trường tùy chọn

```js
{
  id: 'dung-dang-dung-de',
  category: 'tro-choi',
  level: 2,                       // MỚI: 1–4 (1 dễ nhất). Thiếu thì coi là 2.
  title: 'Dung dăng dung dẻ',
  author: 'Đồng dao',
  source: 'Thi Viện (thivien.net)', // MỚI, tùy chọn: nguồn đối chiếu, không hiện cho bé
  image: 'dung-dang-dung-de.jpg',
  imageCredit: 'Ảnh: Wikimedia Commons, CC BY 2.0', // MỚI, tùy chọn: ghi công ảnh
  lines: [ /* ... */ ]
}
```

- **Chủ đề:** tối đa 5. Đề xuất thêm `{ id: 'tro-choi', name: '🤸 Trò chơi' }` cho đồng dao trò chơi (Dung dăng, Nu na, Kéo cưa, Tập tầm vông, Rềnh rềnh). Khi có từ 4 bài về trường lớp trở lên (Cô dạy, Cái trống trường em, Đi học, Quyển vở của em) thì có thể tách `truong-lop` ra khỏi `gia-dinh`.
- **Trong mỗi chủ đề, xếp bài theo `level` tăng dần ngay trong mảng**, vì vuốt đi theo thứ tự mảng.

### 8.2 Giao diện (`index.html`): 3 thay đổi nhỏ

1. **Chip ảo "⭐ Lộ trình"** đứng đầu thanh chủ đề.
   - Định nghĩa trong `index.html`, không đặt trong data, để không ai gán nhầm bài vào chip này.
   - Chọn chip này thì thanh bài hiện **mọi bài, sắp theo `level`, cùng cấp thì giữ thứ tự mảng**. Vuốt sẽ đi lần lượt theo lộ trình.
   - Gợi ý code: `const listFor = c => c === 'lo-trinh' ? [...POEMS].sort((a, b) => (a.level || 2) - (b.level || 2)) : POEMS.filter(p => p.category === c);`. Dùng chung cho `render()`, vuốt và `selectCategory()`. Hàm `sort` ổn định từ ES2019.
2. **Chấm màu cấp độ trên chip bài** (CSS class `lv-1`…`lv-4`, ví dụ chấm xanh lá, xanh dương, cam, tím). Không thêm chữ để chip không dài ra. Bé nhận màu, ba mẹ hiểu cấp.
3. **Nhớ chủ đề đang chọn:** thêm `cat` vào cùng key `localStorage` hiện có. Lần mở đầu tiên mặc định vào "⭐ Lộ trình".

**Khớp với cơ chế trang-từng-bài hiện có** (theo CLAUDE.md mới):
- "⭐ Lộ trình" chỉ là **trạng thái giao diện**, không có URL riêng. Chọn bài hay vuốt vẫn `pushState` sang `<id>/` như bây giờ.
- Trang `<id>/` sinh sẵn thì render với chủ đề thật của bài (để SEO). Sau đó JS đọc `cat` trong `localStorage` và chuyển sang "Lộ trình" nếu bé đang học theo lộ trình.
- Chip chủ đề và chip bài đang được render sẵn bởi `scripts/bhtv/build.mjs` (và `scripts/bhtv/template.html`) (`renderCats`, lọc theo `category`). Vì vậy cần sửa cả script này: thêm chip ảo và class `lv-x` cho chip bài, đồng thời bỏ qua `lo-trinh` khi kiểm tra `category`.
- Sau khi sửa: chạy `npm run bhtv:pages` và tăng `VERSION` trong `sw.js`.

**Không nên thay đổi:**
- **`id` của bài đã đăng** (là đường dẫn công khai, ảnh hưởng SEO). `level`, `source`, `imageCredit` chỉ là trường thêm, không ảnh hưởng URL.
- Các trường cũ (`id`, `category`, `title`, `author`, `image`, `lines`), cách đặt tên ảnh theo `id`, và quy tắc ngắt khổ theo dấu câu.
- Điều hướng hai hàng chip + vuốt; chạm từ/câu để nghe; tô từng từ.
- Không thêm framework, CDN hay `fetch`; giữ nút ≥ 44px; không đổi key `localStorage`.
- Không thêm đăng nhập, điểm số, bài tập đánh vần/viết hay màn hình cài đặt phức tạp cho bé. Nếu muốn có nút "⭐ Đã thuộc" cho ba mẹ đánh dấu thì để sau và lưu cùng key.

---

## 9. Đề xuất bổ sung vào `public/be-hoc-tieng-viet/CLAUDE.md`

- **Đối tượng & mục tiêu:** bé 5–6 tuổi (nhiều bé ở nước ngoài). Mục tiêu là **đọc** cả từ, cả câu cùng ba mẹ. **Không** đánh vần, **không** viết.
- **Độ dài:**
  - Thơ 4–16 dòng; dòng ≤ 8 tiếng (lục bát được).
  - Văn xuôi 2–6 câu, mỗi câu ≤ 12 tiếng.
  - Bài dài thì cắt khổ và thêm "(trích)" vào `title` hoặc `source`.
- **Từ vựng:** cụ thể, gần gũi (gia đình, con vật, thiên nhiên, sinh hoạt, trường lớp). Ưu tiên bài có vần, nhịp 4 chữ, có lặp từ hoặc mẫu câu.
- **Chính xác:** chỉ thêm bài khi đã đối chiếu nguyên văn với ít nhất 1 nguồn và ghi vào `source`. Không tự sửa hay "nhớ lại" lời. Muốn liền khổ thì chỉ đổi dấu câu, không đổi chữ.
- **`author`** không để trống: tên tác giả, hoặc `Đồng dao` / `Ca dao` / `Câu đố dân gian` / `Sưu tầm` / `SGK Tiếng Việt 1 (cũ)`.
- **Bản quyền:** ưu tiên dân gian. Bài của tác giả hiện đại (bảo hộ suốt đời + 50 năm) chỉ thêm khi chủ app đồng ý. Không dùng tranh hay scan SGK.
- **Ảnh:**
  - 1 ảnh/bài, tên file = `id`.
  - Nguồn giấy phép tự do: ưu tiên Pixabay/Unsplash/CC0/Public domain. CC BY/BY-SA thì ghi `imageCredit`.
  - Nên nén ảnh (khoảng ≤ 200 KB, ngang).
- **`level` (nếu áp dụng):**
  - 1 = ≤ 7 dòng ngắn, có lặp.
  - 2 = 6–10 dòng hoặc lục bát ngắn.
  - 3 = 10–16 dòng có mẫu lặp.
  - 4 = dài, có từ cổ hoặc văn xuôi.
  - Trong mỗi chủ đề, xếp bài theo `level` tăng dần.
- **Chủ đề:** tối đa 5 chủ đề thật, cộng chip ảo "⭐ Lộ trình" do `index.html` và script build tạo.
- *(CLAUDE.md đã có sẵn: `id` cố định, chạy `npm run bhtv:pages`, tăng `VERSION` trong `sw.js`. Không cần lặp lại.)*

---

## 10. Những điểm chưa xác minh được

- **Danh mục thơ chính thức cho mẫu giáo lớn:** chương trình không quy định bài cụ thể. Chưa xem được mục lục bộ "Tuyển tập thơ ca, truyện kể, câu đố cho trẻ mầm non" (NXBGD).
- **Số trang:**
  - Số trang Cánh Diều lấy theo **trang mở đầu chủ điểm** trên Lời Giải Hay, không phải trang của từng bài.
  - Trang 84 của bài chính tả "Con mèo mà trèo cây cau" chỉ dựa trên Edulive/Vinastudy.
- **Nguyên văn SGK của bài hiện đại:** đối chiếu qua trang giải bài tập (VnDoc, Lời Giải Hay), chưa đối chiếu với bản in. Đã thấy lệch chữ ở "Đi học", "Làm anh", "Sẻ anh, sẻ em".
- **Cần đối chiếu nguyên văn:** "Lúa ngô là cô đậu nành", "Chi chi chành chành", và các bài hiện có `ga-gay`, `em-chao-me`, `con-ga-trong`, `trang-sang`.
- **Ảnh:**
  - Ảnh Commons đã kiểm tra tên file và giấy phép qua API, chưa xem trực quan từng ảnh. Nên mở link xem trước khi tải.
  - Các mục "🔎" mới là link tìm kiếm, chưa chọn ảnh cụ thể.
- **Năm mất của đa số tác giả hiện đại:** chỉ khẳng định với Phạm Hổ (2007). Các tác giả khác coi như còn bảo hộ.

---

## 11. Nguồn tham khảo

**Văn bản chính thức & pháp lý**
- Văn bản hợp nhất 01/VBHN-BGDĐT (2021), Chương trình GDMN: [caselaw.vn](https://caselaw.vn/van-ban-phap-luat/364454-van-ban-hop-nhat-so-01-vbhn-bgddt-ngay-13-04-2021-cua-bo-giao-duc-va-dao-tao-hop-nhat-thong-tu-ve-chuong-trinh-giao-duc-mam-non) · [thuvienphapluat.vn](https://thuvienphapluat.vn/van-ban/Giao-duc/Van-ban-hop-nhat-01-VBHN-BGDDT-2021-Thong-tu-Chuong-trinh-Giao-duc-mam-non-472930.aspx)
- Luật Sở hữu trí tuệ (Điều 23, 27): [nhandan.vn](https://nhandan.vn/luat-so-huu-tri-tue-post507690.html) · [Bản quyền Việt Nam, dân gian](https://vietnamcopyright.com.vn/bao-ho-quyen-tac-gia-doi-voi-tac-pham-van-hoc-nghe-thuat-dan-gian/) · [CITT TDTU, thời hạn bảo hộ](https://citt.tdtu.edu.vn/tin-tuc/2025/shtt-5-noi-dung-gioi-han-quyen-va-thoi-han-bao-ho-quyen-tac-gia-theo-luat-so-huu-tri)

**Đồng dao / ca dao (nguyên văn)**
- Thi Viện, nhóm "Vè, đồng dao": [danh mục](https://www.thivien.net/Khuy%E1%BA%BFt-danh-Vi%E1%BB%87t-Nam/V%C3%A8-%C4%91%E1%BB%93ng-dao/group-f8BabIiRLSdYEAWq0O13FQ). Link từng bài ghi ở mục 4.
- Danh sách đồng dao mầm non: [Sunflower Steiner](https://sunflowersteiner.edu.vn/tin-tuc/tong-hop-10-bai-dong-dao-hay-cho-tre-mam-non/) · [MN Quán Đồ Sơn](https://mnquandoson.haiphong.edu.vn/hoat-dong-giao-duc/tuyen-tap-nhung-bai-dong-dao-hay-nhat-cho-be/ctmb/16082/36866) · [Toplist](https://toplist.vn/top-list/bai-dong-dao-hay-nhat-cho-tre-em-13024.htm)
- Cái Bống trong TV1 cũ: [VnDoc](https://vndoc.com/ly-thuyet-tieng-viet-1-tap-doc-cai-bong-162251)
- Con mèo mà trèo cây cau, chính tả Cánh Diều: [Edulive](https://edulive.net/bai-giang-tieng-viet-lop-1-sach-canh-dieu-tap-2) · [Vinastudy](https://vinastudy.vn/tieng-viet-lop-1-bo-canh-dieu-chuong-trinh-moi-c50251.html)

**Tiếng Việt 1 (CT GDPT 2018)**
- KNTT, mục lục và bài đọc: [VnDoc, mục lục](https://vndoc.com/giai-tieng-viet-1-ket-noi-tri-thuc-voi-cuoc-song) · [Lời Giải Hay, tập 2](https://loigiaihay.com/tieng-viet-1-tap-2-ket-noi-tri-thuc-voi-cuoc-song-e28614.html). Từng bài: [Làm anh](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-28-29-bai-2-lam-anh-226054), [Đi học](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-48-49-bai-2-di-hoc-232149), [Lời chào](https://vndoc.com/giai-tieng-viet-1-trang-68-69-bai-2-loi-chao-234484), [Bảy sắc cầu vồng](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-108-109-bai-2-bay-sac-cau-vong-229864), [Hỏi mẹ](https://vndoc.com/giai-tieng-viet-1-trang-132-133-bai-4-hoi-me-234629), [Nhớ ơn](https://vndoc.com/giai-tieng-viet-1-trang-156-157-bai-5-nho-on-234861), [Quạt cho bà ngủ](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-34-35-bai-4-quat-cho-ba-ngu-226135), [Ngôi nhà](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-40-41-bai-6-ngoi-nha-226145), [Giờ ra chơi](https://vndoc.com/giai-bai-tap-tieng-viet-1-trang-60-61-bai-6-gio-ra-choi-232202), [Trong giấc mơ buổi sáng](https://vndoc.com/giai-tieng-viet-1-trang-126-127-bai-2-trong-giac-mo-buoi-sang-234564)
- Cánh Diều, mục lục: [Lời Giải Hay](https://loigiaihay.com/sgk-tieng-viet-1-canh-dieu-c1350.html). Các chủ điểm: [Gia đình tr.83](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-83-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132941.html), [Trường học tr.92](https://loigiaihay.com/bai-chu-diem-truong-hoc-trang-92-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132943.html), [Thiên nhiên tr.101](https://loigiaihay.com/bai-chu-diem-thien-nhien-trang-101-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132947.html), [Gia đình tr.110](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-110-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132955.html), [Trường học tr.119](https://loigiaihay.com/bai-chu-diem-truong-hoc-trang-119-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132960.html), [Thiên nhiên tr.128](https://loigiaihay.com/bai-chu-diem-thien-nhien-trang-128-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132962.html), [Gia đình tr.137](https://loigiaihay.com/bai-chu-diem-gia-dinh-trang-137-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132965.html), [Trường học tr.146](https://loigiaihay.com/bai-chu-diem-truong-hoc-trang-146-sgk-tieng-viet-lop-1-tap-2-canh-dieu-a132973.html)
- CTST, mục lục: [Lời Giải Hay](https://loigiaihay.com/sgk-tieng-viet-1-chan-troi-sang-tao-c1186.html). Từng bài: [Mưa](https://loigiaihay.com/bai-1-mua-trang-35-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122031.html), [Gia đình thân thương](https://loigiaihay.com/bai-1-gia-dinh-than-thuong-trang-53-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122278.html), [Mẹ và cô](https://loigiaihay.com/bai-3-me-va-co-trang-68-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122288.html), [Ngưỡng cửa](https://loigiaihay.com/bai-2-nguong-cua-trang-74-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122305.html), [Đi học](https://loigiaihay.com/bai-2-di-hoc-trang-101-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a124230.html), [Như bông hoa nhỏ](https://loigiaihay.com/bai-3-nhu-bong-hoa-nho-trang-32-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122028.html), [Chào xuân](https://loigiaihay.com/bai-1-chao-xuan-trang-44-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a122040.html), [Gửi lời chào lớp Một](https://loigiaihay.com/bai-2-gui-loi-chao-lop-mot-trang-146-sgk-tieng-viet-lop-1-tap-2-chan-troi-sang-tao-a124341.html)

**Mầm non & tín hiệu cộng đồng**
- [MeSchool, 35+ bài thơ mầm non theo độ tuổi](https://meschool.vn/blogs/nuoi-day-tre/nhung-bai-tho-hay-cho-tre-mam-non)
- [MN Họa Mi, Hoa kết trái](https://mamnonhoami.edu.vn/tho-thieu-nhi/hoa-ket-trai.html) · [MN Họa Mi, Yêu mẹ](https://mamnonhoami.edu.vn/tho-thieu-nhi/bai-tho-yeu-me.html) · [MN Đình Xuyên, Yêu mẹ](https://mndinhxuyen.hanoi.edu.vn/nha-tre/tho-yeu-me/ctmb/4933/141563)
- [TH Lê Đức Thọ, Những trang sách tập đọc huyền thoại](https://thleductho.hcm.edu.vn/suu-tam-chia-se/nhung-trang-sach-tap-doc-huyen-thoai-gan-lien-voi-tuoi-tho/ctmb/112631/892807)
- Danh sách thơ 5–6 tuổi của các trường: [MN 30/4 Q.1](https://mn30thang4q1.hcm.edu.vn/goc-tho-ca/bai-tho-cho-tre-tu-5-6-tuoi/ctmb/82861/467714) · [MN Thạch Bàn](https://mnthachban.longbien.edu.vn/truyen-tho-cau-do/13-bai-tho-chu-de-truong-mam-non-hay-nhat-cho-cac-be/ctmb/4677/492156)
- Nguồn gốc bài hiện có: [Gió lùa kẽ lá, TV1 cũ bài 31](https://giaoan.org/bai-giang-hoc-van-lop-1-bai-31-truong-tieu-hoc-ho-tung-mau-2051/) · [Cừu ra bờ suối, Dân trí](https://dantri.com.vn/giao-duc/nxb-giao-duc-giai-thich-san-trong-sgk-tieng-viet-lop-1-1382307529.htm) · [Đàn lợn con](http://mamnon15.com/tho-dan-lon-con/) · [Quyển vở của em, Tuyensinh247](https://tuyensinh247.com/bai-tap-513660.html)

**Ảnh (giấy phép tự do)**
- Wikimedia Commons: link từng file ghi ở mục 4 (đã kiểm tra giấy phép qua API).
- Tìm thêm: [Pixabay](https://pixabay.com/) (Pixabay Content License, không bắt buộc ghi công) · [Unsplash](https://unsplash.com/) · [Openverse](https://openverse.org/)
