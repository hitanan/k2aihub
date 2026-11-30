/**
 * DỮ LIỆU BÀI THƠ - chỉ sửa file này để thêm/sửa bài, rồi chạy `npm run bhtv:pages`.
 *
 * Mảng `poems` xếp theo LỘ TRÌNH (cấp 1 → 4). Chip "⭐ Lộ trình" và từng chủ đề giữ đúng thứ tự này.
 *  - id:       duy nhất, không dấu, dạng-gach-ngang. Là link công khai /be-hoc-tieng-viet/<id>/ — KHÔNG đổi id đã đăng.
 *  - category: id trong `categories` ("lo-trinh" là chủ đề ảo do app tạo, không khai báo ở đây)
 *  - level:    theo ĐỘ KHÓ THẬT (thiếu thì coi là 2):
 *              1 = ≤ 8 dòng ngắn, lặp nhiều · 2 = 6–10 dòng hoặc lục bát ngắn
 *              3 = 10–16 dòng có mẫu lặp · 4 = dài, có từ cổ/khó, truyện nhiều tình tiết
 *              Văn xuôi KHÔNG mặc định cấp 4: hội thoại/truyện lặp dễ (vd "Chào hỏi", "Cây táo") xếp cấp 1–3.
 *  - author:   không để trống: tên tác giả, hoặc 'Đồng dao' / 'Ca dao' / 'Câu đố (sưu tầm)' / 'Sưu tầm' / 'SGK Tiếng Việt 1 (cũ)'
 *  - source:   (không hiện cho bé) nguồn đã đối chiếu nguyên văn; ghi "trích" nếu chỉ lấy 1 phần
 *  - image:    = TÊN BÀI viết không dấu, chữ thường, nối "-" + ".jpg" (KHÔNG theo id),
 *              vd "Ông sảo ông sao" -> 'ong-sao-ong-sao.jpg'. File đặt trong images/ (thiếu thì ảnh tự ẩn).
 *              `npm run bhtv:pages` báo lỗi kèm tên đúng nếu đặt sai.
 *  - lines:    mỗi phần tử là 1 dòng (văn xuôi: 1 câu/dòng). Dòng kết thúc bằng dấu "." "?" "!"
 *              sẽ tự động cách dòng dưới (ngắt khổ thơ). Có thể chèn '' để ép ngắt khổ.
 *              Giữ nguyên văn nguồn; chỉ được đổi dấu câu, không đổi chữ (trừ lỗi gõ rõ ràng, ghi trong source).
 *              Câu đố: lời giải ghi ở dòng riêng trong ngoặc, vd '(Con heo)'; các câu đố cách nhau bằng ''.
 *              Lời thoại có thể mở đầu bằng "- " (hiện như dấu câu, không đọc).
 * Nghiên cứu, nguồn, bài đề xuất: docs/be-hoc-tieng-viet-research.md (nguyên văn bài đề xuất: docs/be-hoc-tieng-viet/)
 */
window.APP_DATA = {
  categories: [
    { id: 'thien-nhien', name: '🌤️ Thiên nhiên' },
    { id: 'con-vat', name: '🐥 Con vật' },
    { id: 'gia-dinh', name: '🏡 Gia đình & Đồ vật' },
    { id: 'be-cuoc-song', name: '🧒 Bé & Cuộc sống' },
    { id: 'truong-lop', name: '🏫 Trường lớp' },
    { id: 'le-tet', name: '🎉 Lễ Tết' },
    { id: 'tro-choi', name: '🤸 Trò chơi' }
  ],

  poems: [
    // ===================== CẤP 1 — Nghe & chỉ =====================
    {
      id: 'con-voi',
      category: 'con-vat',
      level: 1,
      title: 'Con vỏi con voi',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'con-voi-con-voi.jpg',
      lines: [
        'Con vỏi con voi',
        'Cái vòi đi trước',
        'Hai chân trước đi trước',
        'Hai chân sau đi sau',
        'Còn cái đuôi đi sau rốt.'
      ]
    },
    {
      id: 'tap-tam-vong',
      category: 'tro-choi',
      level: 1,
      title: 'Tập tầm vông',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'tap-tam-vong.jpg',
      lines: [
        'Tập tầm vông, tay không tay có,',
        'Tập tầm vó, tay có tay không.',
        'Tay nào không? Tay nào có?',
        'Tay nào có? Tay nào không?...'
      ]
    },
    {
      id: 'ban-moi',
      category: 'truong-lop',
      level: 1,
      title: 'Bạn mới',
      author: 'Nguyệt Mai',
      source: 'Thơ mầm non, bản được nhiều trường chép nhất (MN Dương Xá, Trấn Dương, Thạch Bàn); bản khác: "Em rủ bạn chơi… Khen em đoàn kết"',
      image: 'ban-moi.jpg',
      lines: [
        'Bạn mới đến trường',
        'Hãy còn nhút nhát',
        'Em dạy bạn hát',
        'Rủ bạn cùng chơi',
        'Cô thấy cô cười',
        'Cô khen đoàn kết.'
      ]
    },
    {
      id: 'chin-chu-lon-con',
      category: 'con-vat',
      level: 1,
      title: 'Chín chú lợn con',
      author: 'Sưu tầm',
      source: 'Thơ "Đàn lợn" dùng ở nhà trẻ (mamnon15.com)',
      image: 'chin-chu-lon-con.jpg',
      lines: [
        'Ủn à ủn ỉn',
        'Chín chú lợn con',
        'Ăn đã no tròn',
        'Cả đàn đi ngủ.'
      ]
    },
    {
      id: 'bap-cai-xanh',
      category: 'thien-nhien',
      level: 1,
      title: 'Bắp cải xanh',
      author: 'Phạm Hổ',
      source: 'Thơ mầm non (MN 1 Q3, MN Sơn Ca 12); có bản ghi "Xanh mát mắt" (chưa đối chiếu)',
      image: 'bap-cai-xanh.jpg',
      lines: [
        'Bắp cải xanh',
        'Xanh man mát',
        'Lá cải sắp',
        'Sắp vòng tròn',
        'Búp cải non',
        'Nằm ngủ giữa.'
      ]
    },
    {
      id: 'con-cua-hai-cang',
      category: 'con-vat',
      level: 1,
      title: 'Con cua hai càng',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'con-cua-hai-cang.jpg',
      lines: [
        'Con cua hai càng',
        'Con cua bò ngang',
        'Nó đi rềnh ràng',
        'Nó đi lang thang',
        'Nó đi vô hang',
        'Tìm đâu cho thấy.'
      ]
    },
    {
      id: 'dem-sao',
      category: 'tro-choi',
      level: 1,
      title: 'Đếm sao',
      author: 'Đồng dao',
      source: 'Đồng dao trò chơi (MN Thủy Tiên Củ Chi ghi số "10"; vanvn.net dị bản 2 ghi "mười")',
      image: 'dem-sao.jpg',
      lines: [
        'Một ông sao sáng',
        'Hai ông sáng sao',
        'Tôi đố anh chị nào',
        'Một hơi đếm hết',
        'Từ một ông sao sáng',
        'Đến mười ông sáng sao.'
      ]
    },
    {
      id: 'gio-ru-be-ngu',
      category: 'thien-nhien',
      level: 1,
      title: 'Gió ru bé ngủ',
      author: 'SGK Tiếng Việt 1 (cũ)',
      source: 'SGK Tiếng Việt 1 cũ, bài 31 Ôn tập',
      image: 'gio-ru-be-ngu.jpg',
      lines: [
        'Gió lùa kẽ lá',
        'Lá khẽ đu đưa',
        'Gió qua cửa sổ',
        'Bé vừa ngủ trưa.'
      ]
    },
    {
      id: 'chao-hoi',
      category: 'be-cuoc-song',
      level: 1,
      title: 'Chào hỏi',
      author: 'Trần Văn Minh, Đinh Ngọc Thu',
      source: 'Tiếng Việt Thực Hành – Mẫu Giáo (2021), bài 9 "Tập đọc" — trích, bỏ 2 dòng tên riêng (Bê, Phi); tác giả không giữ bản quyền',
      image: 'chao-hoi.jpg',
      lines: [
        'Chào bác! Bác khỏe không?',
        'Chào cô! Cô khỏe không?',
        'Chào chú! Chú khỏe không?',
        'Chào chị! Chị khỏe không?',
        'Chào anh! Anh khỏe không?',
        'Chào bạn! Bạn khỏe không?',
        'Kính chào ông! Ông khỏe không?',
        'Kính chào bà! Bà khỏe không?'
      ]
    },
    {
      id: 'con-ga-con-dieu',
      category: 'con-vat',
      level: 1,
      title: 'Cục ta cục tác',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net), tên "Con gà, con diều"',
      image: 'cuc-ta-cuc-tac.jpg',
      lines: [
        'Cục ta cục tác',
        'Con diều hung ác',
        'Bay lượn trên đầu',
        'Gà con ở đâu',
        'Mau về mẹ ủ',
        'Mẹ con đông đủ',
        'Chẳng sợ diều hâu.'
      ]
    },
    {
      id: 'keo-cua-lua-xe',
      category: 'tro-choi',
      level: 1,
      title: 'Kéo cưa lừa xẻ',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net) — trích khổ 1',
      image: 'keo-cua-lua-xe.jpg',
      lines: [
        'Kéo cưa lừa xẻ,',
        'Ông thợ nào khoẻ,',
        'Về ăn cơm vua.',
        'Ông thợ nào thua,',
        'Về bú tí mẹ.'
      ]
    },
    {
      id: 'em-chao-me',
      category: 'be-cuoc-song',
      level: 1,
      title: 'Em chào mẹ',
      author: 'Sưu tầm',
      source: 'Chưa đối chiếu được nguồn',
      image: 'em-chao-me.jpg',
      lines: [
        'Khi đi em hỏi',
        'Khi về em chào',
        'Miệng em chúm chím',
        'Mẹ có yêu không nào?'
      ]
    },
    {
      id: 'cai-trong-truong-em',
      category: 'truong-lop',
      level: 1,
      title: 'Cái trống trường em',
      author: 'Thanh Hào',
      source: 'SGK Tiếng Việt 2 (2002) — trích khổ 1',
      image: 'cai-trong-truong-em.jpg',
      lines: [
        'Cái trống trường em',
        'Mùa hè cũng nghỉ',
        'Suốt ba tháng liền',
        'Trống nằm ngẫm nghĩ.'
      ]
    },
    {
      id: 'con-ga-trong',
      category: 'con-vat',
      level: 1,
      title: 'Con gì?',
      author: 'Câu đố (sưu tầm)',
      source: 'Chưa đối chiếu được nguồn',
      image: 'con-gi.jpg',
      lines: [
        'Con gì mào đỏ',
        'Lông mượt như tơ',
        'Sáng sớm tinh mơ',
        'Gọi người thức dậy?'
      ]
    },
    {
      id: 'ga-gay',
      category: 'con-vat',
      level: 1,
      title: 'Gà gáy',
      author: 'Sưu tầm',
      source: 'Chưa đối chiếu được nguồn',
      image: 'ga-gay.jpg',
      lines: [
        'Cục ta cục tác',
        'Gà mẹ gọi con',
        'Chim chích lon ton',
        'Chạy về bên mẹ.'
      ]
    },

    // ===================== CẤP 2 — Đọc cùng =====================
    {
      id: 'nu-na-nu-nong',
      category: 'tro-choi',
      level: 2,
      title: 'Nu na nu nống',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net), bản "đánh trống phất cờ"',
      image: 'nu-na-nu-nong.jpg',
      lines: [
        'Nu na nu nống,',
        'Đánh trống phất cờ.',
        'Mở cuộc thi đua,',
        'Thi chân đẹp đẽ.',
        'Chân ai sạch sẽ,',
        'Gót đỏ hồng hào.',
        'Không bẩn tí nào,',
        'Được vào đánh trống.'
      ]
    },
    {
      id: 'dung-dang-dung-de',
      category: 'tro-choi',
      level: 2,
      title: 'Dung dăng dung dẻ',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'dung-dang-dung-de.jpg',
      lines: [
        'Dung dăng dung dẻ,',
        'Dắt trẻ đi chơi.',
        'Đến cổng nhà trời,',
        'Lạy cậu lạy mợ.',
        'Cho cháu về quê,',
        'Cho dê đi học.',
        'Cho cóc ở nhà,',
        'Cho gà bới bếp.',
        'Xì xì xì xụp,',
        'Ngồi thụp xuống đây.'
      ]
    },
    {
      id: 'doi-mat-cua-em',
      category: 'be-cuoc-song',
      level: 2,
      title: 'Đôi mắt của em',
      author: 'Lê Thị Mỹ Phượng',
      source: 'Thơ mầm non (MN Bầu Cát, MN Bắc Biên, MN Dương Xá); tên tác giả có trang ghi "Phương"',
      image: 'doi-mat-cua-em.jpg',
      lines: [
        'Đôi mắt xinh xinh',
        'Đôi mắt tròn tròn',
        'Giúp em nhìn thấy',
        'Mọi vật xung quanh',
        'Em yêu em quý',
        'Đôi mắt xinh xinh',
        'Giữ cho đôi mắt',
        'Ngày càng sáng hơn.'
      ]
    },
    {
      id: 'di-choi-pho',
      category: 'be-cuoc-song',
      level: 2,
      title: 'Đi chơi phố',
      author: 'Triệu Thị Lê',
      source: 'Thơ mầm non chủ đề Giao thông (MN Thái Sơn, Sơn Ca 12, Trấn Dương, Vạn Hương, Bắc Biên)',
      image: 'di-choi-pho.jpg',
      lines: [
        'Đi chơi phố',
        'Gặp đèn đỏ',
        'Dừng lại thôi',
        'Không qua vội',
        'Đèn vàng rồi',
        'Tiếp đèn xanh',
        'Nào nhanh nhanh',
        'Qua đường nhé!'
      ]
    },
    {
      id: 'yeu-me',
      category: 'gia-dinh',
      level: 2,
      title: 'Yêu mẹ',
      author: 'Nguyễn Bao',
      source: 'Trang trường mầm non (MN Đình Xuyên, MN Họa Mi)',
      image: 'yeu-me.jpg',
      lines: [
        'Mẹ đi làm',
        'Từ sáng sớm',
        'Dậy thổi cơm',
        'Mua thịt cá',
        'Em kề má',
        'Được mẹ thơm',
        'Ơi mẹ ơi',
        'Yêu mẹ lắm.'
      ]
    },
    {
      id: 'dan-hoa-tang-me',
      category: 'gia-dinh',
      level: 2,
      title: 'Dán hoa tặng mẹ',
      author: 'Khải Minh',
      source: 'Thơ mầm non (mamnonhoami.edu.vn, mnbengoan-tandinh.hcm.edu.vn — 2 nguồn khớp nhau); thêm dấu chấm sau dòng 4 để ngắt khổ',
      image: 'dan-hoa-tang-me.jpg',
      lines: [
        'Em dán được cái hoa',
        'Cô cho mang về nhà',
        'Nói rằng: “Con biếu mẹ',
        'Quà ngày tết tháng ba”.',
        'Xoa đầu em mẹ bảo:',
        '“Con dán đẹp thế à?',
        'Mẹ cảm ơn cô giáo',
        'Dạy con tặng mẹ hoa”.'
      ]
    },
    {
      id: 'bai-hoc-vo-long',
      category: 'gia-dinh',
      level: 2,
      title: 'Bài học vỡ lòng',
      author: 'Nguyễn Lãm Thắng',
      source: 'Thi Viện (tác giả tự đăng 2009); blog minh họa chủ đề Gia đình mầm non',
      image: 'bai-hoc-vo-long.jpg',
      lines: [
        'Ba là con của ai?',
        'Là con ông bà nội',
        'Mẹ là con của ai?',
        'Là con ông bà ngoại',
        'Con là con của ai?',
        'Là con của ba mẹ',
        'Con học trường nào nhỉ?',
        'Con học trường Mầm Non!'
      ]
    },
    {
      id: 'co-va-me',
      category: 'truong-lop',
      level: 2,
      title: 'Cô và mẹ',
      author: 'Trần Quốc Toàn',
      source: 'Bản mầm non (meschool.vn); bản SGK "Mẹ và cô" 12 dòng ở TV1 Chân trời sáng tạo tập 2',
      image: 'co-va-me.jpg',
      lines: [
        'Buổi sáng bé chào mẹ',
        'Chạy tới ôm cổ cô',
        'Buổi chiều bé chào cô',
        'Rồi sà vào lòng mẹ.',
        'Mặt trời mọc rồi lặn,',
        'Trên đôi chân lon ton',
        'Hai chân trời của con',
        'Là mẹ và cô giáo.'
      ]
    },
    {
      id: 'loi-chao',
      category: 'be-cuoc-song',
      level: 2,
      title: 'Lời chào',
      author: 'Phạm Cúc',
      source: 'Thơ mầm non (toploigiai.vn, hocsinhgioi.vn khớp nhau; truyendangian.com ghi "trên gác"). Khác bài "Lời chào đi trước" của Nguyễn Hoàng Sơn',
      image: 'loi-chao.jpg',
      lines: [
        'Đi về con chào mẹ',
        'Ra vườn cháu chào bà',
        'Ông làm việc trên nhà',
        'Cháu lên: Chào ông ạ!',
        'Lời chào thân thương quá',
        'Làm mát ruột cả nhà',
        'Đẹp hơn mọi bông hoa',
        'Cháu kính yêu trao tặng',
        'Chỉ những người đi vắng',
        'Cháu không được tặng “chào”.'
      ]
    },
    {
      id: 'do-be-con-gi',
      category: 'con-vat',
      level: 2,
      title: 'Đố bé: con gì?',
      author: 'Câu đố (sưu tầm)',
      source: 'Câu đố mầm non (MN Thượng Thanh, MN Bồ Đề khớp nhau); lời giải trong ngoặc theo nguồn',
      image: 'do-be-con-gi.jpg',
      lines: [
        'Con gì ăn no',
        'Bụng to mắt híp',
        'Mồm kêu ụt ịt',
        'Nằm thở phì phò',
        '(Con heo)',
        '',
        'Con gì chân ngắn',
        'Mà lại có màng',
        'Mỏ bẹt màu vàng',
        'Hay kêu cạp cạp?',
        '(Con vịt)',
        '',
        'Cái mỏ xinh xinh',
        'Hai chân tí xíu',
        'Lông vàng mát dịu',
        '“Chiếp! Chiếp!” suốt ngày.',
        '(Con gà con)'
      ]
    },
    {
      id: 'con-ga-cuc-tac',
      category: 'con-vat',
      level: 2,
      title: 'Con gà cục tác lá chanh',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'con-ga-cuc-tac-la-chanh.jpg',
      lines: [
        'Con gà cục tác lá chanh,',
        'Con lợn ủn ỉn mua hành cho tôi.',
        'Con chó khóc đứng, khóc ngồi,',
        'Mẹ ơi đi chợ mua tôi đồng riềng.'
      ]
    },
    {
      id: 'con-meo-treo-cay-cau',
      category: 'con-vat',
      level: 2,
      title: 'Con mèo mà trèo cây cau',
      author: 'Ca dao',
      source: 'Thi Viện (thivien.net); chính tả TV1 Cánh Diều tập 2',
      image: 'con-meo-ma-treo-cay-cau.jpg',
      lines: [
        'Con mèo mà trèo cây cau,',
        'Hỏi thăm chú chuột đi đâu vắng nhà.',
        'Chú chuột đi chợ đằng xa,',
        'Mua mắm mua muối giỗ cha chú mèo.'
      ]
    },
    {
      id: 'cai-bong',
      category: 'gia-dinh',
      level: 2,
      title: 'Cái bống',
      author: 'Ca dao',
      source: 'Thi Viện (thivien.net); tập đọc TV1 cũ, tuần 26',
      image: 'cai-bong.jpg',
      lines: [
        'Cái bống là cái bống bang,',
        'Khéo sảy, khéo sàng cho mẹ nấu cơm.',
        'Mẹ bống đi chợ đường trơn,',
        'Bống ra gánh đỡ chạy cơn mưa ròng.'
      ]
    },
    {
      id: 'ba-cong-di-cho',
      category: 'gia-dinh',
      level: 2,
      title: 'Bà còng đi chợ',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'ba-cong-di-cho.jpg',
      lines: [
        'Bà còng đi chợ trời mưa,',
        'Cái tôm cái tép đi đưa bà còng.',
        'Đưa bà đến quãng đường đông,',
        'Đưa bà vào tận ngõ trong nhà bà.',
        'Tiền bà trong túi rơi ra,',
        'Tép, tôm nhặt được trả bà mua rau.'
      ]
    },
    {
      id: 'bo-cac',
      category: 'con-vat',
      level: 2,
      title: 'Bồ các là bác chim ri',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'bo-cac-la-bac-chim-ri.jpg',
      lines: [
        'Bồ các là bác chim ri',
        'Chim ri là dì sáo sậu',
        'Sáo sậu là cậu sáo đen',
        'Sáo đen là em tu hú',
        'Tu hú là chú bồ các',
        'Bồ các là bác chim ri...'
      ]
    },
    {
      id: 'cong-cha-nhu-nui-thai-son',
      category: 'gia-dinh',
      level: 2,
      title: 'Công cha như núi Thái Sơn',
      author: 'Ca dao',
      source: 'Ca dao — Văn Lang San Jose, Việt Ngữ Cấp 1 tr.24 ("Công ơn cha mẹ"); goiy.vn (dẫn Mã Giang Lân, NXB GD 1999)',
      image: 'cong-cha-nhu-nui-thai-son.jpg',
      lines: [
        'Công cha như núi Thái Sơn,',
        'Nghĩa mẹ như nước trong nguồn chảy ra.',
        'Một lòng thờ mẹ kính cha,',
        'Cho tròn chữ hiếu mới là đạo con.'
      ]
    },
    {
      id: 'den-giao-thong',
      category: 'be-cuoc-song',
      level: 2,
      title: 'Đèn giao thông',
      author: 'Mỹ Trang',
      source: 'Thơ mầm non chủ đề Giao thông (MN Toàn Thắng, MN Tân Tiến khớp nhau)',
      image: 'den-giao-thong.jpg',
      lines: [
        'Đèn xanh, đèn đỏ, đèn vàng',
        'Ba đèn tín hiệu an toàn giao thông',
        'Đi đường bé nhớ nghe không!',
        'Đèn xanh tín hiệu đó thông đường rồi',
        'Đèn vàng đi chậm lại thôi,',
        'Đèn đỏ dừng lại, kẻo rồi đâm nhau',
        'Bé ngoan, bé nhớ làu làu',
        'Xanh: đi, đỏ: phải dừng mau đúng rồi'
      ]
    },
    {
      id: 'tet-dang-vao-nha',
      category: 'le-tet',
      level: 2,
      title: 'Tết đang vào nhà',
      author: 'Nguyễn Hồng Kiên',
      source: 'TV1 Kết nối tri thức tập 1, tr.174 (bài 81) — bản SGK; mầm non có dị bản "Cười vui… / Rung rinh… / Trời đất…"',
      image: 'tet-dang-vao-nha.jpg',
      lines: [
        'Hoa đào trước ngõ',
        'Cười tươi sáng hồng',
        'Hoa mai trong vườn',
        'Lung linh cánh trắng.',
        'Sân nhà đầy nắng',
        'Mẹ phơi áo hoa',
        'Em dán tranh gà',
        'Ông treo câu đối.',
        'Tết đang vào nhà',
        'Sắp thêm một tuổi',
        'Đất trời nở hoa.'
      ]
    },
    {
      id: 'do-be-co-the',
      category: 'be-cuoc-song',
      level: 2,
      title: 'Đố bé: cơ thể',
      author: 'Câu đố (sưu tầm)',
      source: 'Câu đố mầm non 4 tuổi chủ đề cơ thể (MN Việt Hưng; MN Bồ Đề); lời giải trong ngoặc theo nguồn',
      image: 'do-be-co-the.jpg',
      lines: [
        'Hai cô nằm nghỉ hai phòng',
        'Ngày thì mở cửa ra trông',
        'Đêm thì đóng cửa',
        'Lấp trong ra ngoài',
        '(Đôi mắt)',
        '',
        'Năm ông cùng ở một nhà',
        'Tình huynh nghĩa đệ vào ra thuận hòa',
        'Bốn ông tuổi đã lên ba',
        'Một ông đã già lại mới lên hai',
        '(Năm ngón tay)'
      ]
    },
    {
      id: 'ngoan',
      category: 'gia-dinh',
      level: 2,
      title: 'Ngoan',
      author: 'Quang Huy',
      source: 'TV1 Cánh Diều tập 2, chủ điểm Gia đình (loigiaihay.com, thohay.vn)',
      image: 'ngoan.jpg',
      lines: [
        'Trăng ngoan trăng sáng sân nhà',
        'Đèn ngoan đèn thắp cho bà ngồi may',
        'Nước ngoan rửa trắng bàn tay',
        'Lửa ngoan giúp mẹ thổi đầy nồi cơm',
        'Trái ngoan trái chín đỏ vườn',
        'Gió ngoan gió quạt hương thơm khắp nhà',
        'Biết vâng lời mẹ lời cha',
        'Yêu cô, yêu bạn, ấy là bé ngoan'
      ]
    },

    // ===================== CẤP 3 — Bé đọc từng câu =====================
    {
      id: 'dan-ga-con',
      category: 'con-vat',
      level: 3,
      title: 'Đàn gà con',
      author: 'Phạm Hổ',
      source: 'Thơ mầm non, còn gọi "Mười quả trứng tròn" (MN Tiên Dược A; MN Chim Én có dị bản đảo dòng 3–4)',
      image: 'dan-ga-con.jpg',
      lines: [
        'Mười quả trứng tròn',
        'Mẹ gà ấp ủ',
        'Mười chú gà con',
        'Hôm nay ra đủ',
        'Lòng trắng, lòng đỏ',
        'Thành mỏ, thành chân.',
        'Cái mỏ tí hon,',
        'Cái chân bé xíu',
        'Lông vàng mát dịu',
        'Mắt đen sáng ngời',
        'Ơi chú gà ơi!',
        'Ta yêu chú lắm.'
      ]
    },
    {
      id: 'tham-nha-ba',
      category: 'gia-dinh',
      level: 3,
      title: 'Thăm nhà bà',
      author: 'Như Mao',
      source: 'Thơ mầm non (MN Tiên Dược A; MN Sơn Ca 12 có dị bản "Đến thăm bà")',
      image: 'tham-nha-ba.jpg',
      lines: [
        'Thăm nhà bà',
        'Bà đi vắng',
        'Có đàn gà',
        'Chơi ngoài nắng',
        'Cháu đứng ngắm',
        'Đàn gà con',
        'Rồi gọi luôn',
        'Bập, bập, bập',
        'Chúng lật đật',
        'Chạy thật nhanh',
        'Xúm vòng quanh',
        'Kêu “chiếp chiếp”',
        'Gà mải miết',
        'Nhặt thóc vàng',
        'Cháu nhẹ nhàng',
        'Lùa vào mát.'
      ]
    },
    {
      id: 'cay-tao',
      category: 'thien-nhien',
      level: 3,
      title: 'Cây táo',
      author: 'Diệu Hòa',
      source: 'Truyện mầm non (MN Hoa Thủy Tiên, MN 10A Tân Bình) — trích các câu lặp "Cây ơi! Cây lớn mau!"; có trang ghi tác giả Trần Thị Tân',
      image: 'cay-tao.jpg',
      lines: [
        'Ông trồng cây táo xuống đất.',
        'Bé tưới nước cho cây.',
        'Con Gà Trống đi qua nói to:',
        '- Cây ơi! Cây lớn mau!',
        'Thế là những chiếc lá non bật ra.',
        'Những con Bươm Bướm bay qua cũng nói to:',
        '- Cây ơi! Cây lớn mau!',
        'Thế là cây ra đầy hoa.',
        'Một hôm, ông, bé, Gà, Bươm Bướm cùng nói to:',
        '- Cây ơi! Cây lớn mau!',
        'Thế là những quả táo chín ngon lành hiện ra.'
      ]
    },
    {
      id: 'ganh-ganh-gong-gong',
      category: 'gia-dinh',
      level: 3,
      title: 'Gánh gánh gồng gồng',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'ganh-ganh-gong-gong.jpg',
      lines: [
        'Gánh gánh gồng gồng,',
        'Gánh sông gánh núi,',
        'Gánh củi gánh cành.',
        'Ta chạy cho nhanh,',
        'Về xây nhà bếp.',
        'Nấu nồi cơm nếp,',
        'Chia ra năm phần.',
        'Một phần cho mẹ,',
        'Một phần cho cha.',
        'Một phần cho bà,',
        'Một phần cho chị.',
        'Một phần cho anh,',
        'Ta chạy cho nhanh.',
        'Về xây nhà bếp,',
        'Nấu nồi cơm nếp...'
      ]
    },
    {
      id: 'di-cau-di-quan',
      category: 'gia-dinh',
      level: 3,
      title: 'Đi cầu đi quán',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'di-cau-di-quan.jpg',
      lines: [
        'Đi cầu đi quán',
        'Đi bán lợn con',
        'Đi mua cái xoong',
        'Đem về đun nấu',
        'Mua quả dưa hấu',
        'Về biếu ông bà',
        'Mua một đàn gà',
        'Về cho ăn thóc',
        'Mua lược chải tóc',
        'Mua cặp gài đầu',
        'Đi mau về mau',
        'Kẻo trời sắp tối'
      ]
    },
    {
      id: 'renh-renh-rang-rang',
      category: 'tro-choi',
      level: 3,
      title: 'Rềnh rềnh ràng ràng',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'renh-renh-rang-rang.jpg',
      lines: [
        'Rềnh rềnh ràng ràng',
        'Ba gang chiếu trải',
        'Xích lại cho gần',
        'Một người hai chân',
        'Hai người bốn chân',
        'Ba người sáu chân',
        'Bốn người tám chân',
        'Chân gầy chân béo',
        'Dệt vải cho bà',
        'Vải hoa vải trắng',
        'Đến mai trời nắng',
        'Đem vải ra phơi',
        'Đến mốt đẹp trời',
        'Đem ra may áo',
        'Rềnh rềnh ràng ràng'
      ]
    },
    {
      id: 'con-cong-hay-mua',
      category: 'con-vat',
      level: 3,
      title: 'Con công hay múa',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net), "Tập tầm vông, con công hay múa"',
      image: 'con-cong-hay-mua.jpg',
      lines: [
        'Tập tầm vông,',
        'Con công hay múa,',
        'Nó múa làm sao?',
        'Nó rụt cổ vào,',
        'Nó xoè cánh ra.',
        'Nó đậu cành đa,',
        'Nó kêu ríu rít.',
        'Nó đậu cành mít,',
        'Nó kêu vịt chè.',
        'Nó đậu cành tre,',
        'Nó kêu bè muống.',
        'Nó đỗ dưới ruộng,',
        'Nó kêu tầm vông.',
        'Con công hay múa...'
      ]
    },
    {
      id: 'ong-sao',
      category: 'thien-nhien',
      level: 3,
      title: 'Ông sảo ông sao',
      author: 'Đồng dao',
      source: 'Thi Viện (thivien.net)',
      image: 'ong-sao-ong-sao.jpg',
      lines: [
        'Ông sảo ông sao',
        'Ông vào cửa sổ',
        'Ông ở với tôi',
        'Ông ngồi lên chiếu',
        'Tôi biếu củ khoai',
        'Ông nhai nhóp nhép',
        'Cái tôm cái tép',
        'Ông ghém với rau',
        'Ăn mau chóng lớn',
        'Ông ngồi dậy',
        'Ông về trời'
      ]
    },
    {
      id: 'meo-con-luoi-hoc',
      category: 'truong-lop',
      level: 3,
      title: 'Mèo con lười học',
      author: 'P. Vô-rôn-cô (Thúy Toàn dịch)',
      source: 'Thơ mầm non, bản 10 dòng (MN Thạch Cầu, Sơn Ca 12, 30/4 Sài Gòn); thêm ngoặc kép cho lời thoại. Tên tác giả chỉ thấy qua kết quả tìm kiếm',
      image: 'meo-con-luoi-hoc.jpg',
      lines: [
        'Mèo con buồn bực',
        'Mai phải đến trường',
        'Bèn kiếm cớ luôn',
        '“Cái đuôi tôi ốm”',
        'Cừu mới be toáng',
        '“Tôi sẽ chữa lành',
        'Nhưng muốn cho nhanh',
        'Cắt đuôi khỏi hết”',
        '“Cắt đuôi ấy chết',
        'Tôi đi học đây.”'
      ]
    },
    {
      id: 'hoa-ket-trai',
      category: 'thien-nhien',
      level: 3,
      title: 'Hoa kết trái',
      author: 'Thu Hà',
      source: 'TV1 Cánh Diều tập 2, chủ điểm Thiên nhiên; nguyên văn theo mamnonhoami.edu.vn',
      image: 'hoa-ket-trai.jpg',
      lines: [
        'Hoa cà tim tím',
        'Hoa mướp vàng vàng',
        'Hoa lựu chói chang',
        'Đỏ như đóm lửa.',
        'Hoa vừng nho nhỏ',
        'Hoa đỗ xinh xinh',
        'Hoa mận trắng tinh',
        'Rung rinh trong gió.',
        'Này các bạn nhỏ',
        'Đừng hái hoa tươi',
        'Hoa yêu mọi người',
        'Nên hoa kết trái.'
      ]
    },
    {
      id: 'gia-dinh-than-thuong',
      category: 'gia-dinh',
      level: 3,
      title: 'Gia đình thân thương',
      author: 'Phạm Đức An',
      source: 'TV1 Chân trời sáng tạo tập 2, tr.53 (loigiaihay.com)',
      image: 'gia-dinh-than-thuong.jpg',
      lines: [
        'Ba làm ngựa cưỡi',
        'Mẹ chơi ú òa',
        'Con cười nắc nẻ',
        'Phi ngựa đường xa.',
        'Ông ngồi kể chuyện',
        'Bà hát dân ca',
        'Cánh cò đưa võng',
        'Đồng gần đồng xa.',
        'Ông, bà, ba, mẹ',
        'Người bạn đầu tiên',
        'Thân thương biết mấy',
        'Suốt đời không quên.'
      ]
    },
    {
      id: 'be-lam-bao-nhieu-nghe',
      category: 'be-cuoc-song',
      level: 3,
      title: 'Bé làm bao nhiêu nghề',
      author: 'Yên Thao',
      source: 'Thơ mầm non 5–6 tuổi (MN Gia Thượng ghi tác giả; MN Dương Xá, Long Biên A ghi dòng 11 "Một ngày ở nhà trẻ")',
      image: 'be-lam-bao-nhieu-nghe.jpg',
      lines: [
        'Bé chơi làm thợ nề',
        'Xây nên bao nhà cửa',
        'Bé chơi làm thợ mỏ',
        'Đào lên thật nhiều than',
        'Bé chơi làm thợ hàn',
        'Nối nhịp cầu đất nước',
        'Bé chơi làm thầy thuốc',
        'Chữa bệnh cho mọi người',
        'Bé chơi làm cô nuôi',
        'Xúc cơm cho cháu bé',
        'Mỗi ngày ở nhà trẻ',
        'Bé “làm” bao nhiêu nghề',
        'Chiều mẹ đến đón về',
        'Bé lại là … cái Cún.'
      ]
    },
    {
      id: 'nho-on',
      category: 'gia-dinh',
      level: 3,
      title: 'Nhớ ơn',
      author: 'Đồng dao',
      source: 'Tiếng Việt 1 Kết nối tri thức, tập 2 (đối chiếu VnDoc)',
      image: 'nho-on.jpg',
      lines: [
        'Ăn một bát cơm',
        'Nhớ người cày ruộng',
        'Ăn đĩa rau muống',
        'Nhớ người đào ao',
        'Ăn một quả đào',
        'Nhớ người vun gốc',
        'Ăn một con ốc',
        'Nhớ người đi mò',
        'Sang đò,',
        'Nhớ người chèo chống',
        'Nằm võng,',
        'Nhớ người mắc dây',
        'Đứng mát gốc cây',
        'Nhớ người trồng trọt.'
      ]
    },
    {
      id: 'trang-sang',
      category: 'thien-nhien',
      level: 3,
      title: 'Trăng sáng',
      author: 'Nhược Thủy',
      source: 'Chưa đối chiếu nguyên văn',
      image: 'trang-sang.jpg',
      lines: [
        'Sân nhà em sáng quá',
        'Nhờ ánh trăng sáng ngời',
        'Trăng tròn như cái đĩa',
        'Lơ lửng mà không rơi.',
        'Những đêm nào trăng khuyết',
        'Trông giống con thuyền trôi',
        'Em đi trăng theo bước',
        'Như muốn cùng đi chơi.'
      ]
    },
    {
      id: 'co-day',
      category: 'truong-lop',
      level: 3,
      title: 'Cô dạy',
      author: 'Phạm Hổ',
      source: 'Thơ mầm non',
      image: 'co-day.jpg',
      lines: [
        'Mẹ, mẹ ơi Cô dạy',
        'Phải giữ sạch đôi tay',
        'Bàn tay mà dây bẩn',
        'Sách, áo cũng bẩn ngay.',
        'Mẹ, mẹ ơi Cô dạy',
        'Cãi nhau là không vui',
        'Cái miệng nó xinh thế',
        'Chỉ nói điều hay thôi.'
      ]
    },
    {
      id: 'len-sau',
      category: 'truong-lop',
      level: 3,
      title: 'Lên sáu',
      author: 'Tản Đà',
      source: 'Tản Đà, "Lên sáu" (1919), bài học số 1 — trích, bản chữ hiện đại của Thi Viện; Văn Lang San Jose dạy với tựa "Em học Quốc ngữ". Đã hết bản quyền',
      image: 'len-sau.jpg',
      lines: [
        'Sách quốc ngữ,',
        'Chữ nước ta.',
        'Con cái nhà,',
        'Đều phải học.',
        'Miệng thì đọc,',
        'Tai thì nghe.',
        'Chớ ngủ nhè,',
        'Chớ láu táu.',
        'Con lên sáu,',
        'Đang vỡ lòng,',
        'Học cho thông,',
        'Thầy khỏi mắng.'
      ]
    },
    {
      id: 'di-hoc',
      category: 'truong-lop',
      level: 3,
      title: 'Đi học',
      author: 'Minh Chính',
      source: 'TV1 Chân trời sáng tạo tập 2, tr.101 (loigiaihay.com); cũng có trong KNTT và Cánh Diều',
      image: 'di-hoc.jpg',
      lines: [
        'Hôm qua em tới trường',
        'Mẹ dắt tay từng bước',
        'Hôm nay mẹ lên nương',
        'Một mình em tới lớp.',
        'Trường của em be bé',
        'Nằm lặng giữa rừng cây',
        'Cô giáo em tre trẻ',
        'Dạy em hát rất hay.',
        'Hương rừng thơm đồi vắng',
        'Nước suối trong thầm thì',
        'Cọ xòe ô che nắng',
        'Râm mát đường em đi.'
      ]
    },
    {
      id: 'quyen-vo-cua-em',
      category: 'truong-lop',
      level: 3,
      title: 'Quyển vở của em',
      author: 'Quang Huy',
      source: 'TV1 Cánh Diều tập 2, chủ điểm Trường học (loigiaihay.com)',
      image: 'quyen-vo-cua-em.jpg',
      lines: [
        'Quyển vở này mở ra',
        'Bao nhiêu trang giấy trắng',
        'Từng dòng kẻ ngay ngắn',
        'Như chúng em xếp hàng.',
        'Lật từng trang, từng trang',
        'Giấy trắng sờ mát rượi',
        'Thơm tho mùi giấy mới',
        'Nắn nót bàn tay xinh.',
        'Ơi quyển vở mới tinh',
        'Em viết cho sạch, đẹp',
        'Chữ đẹp là tính nết',
        'Của những người trò ngoan.'
      ]
    },
    {
      id: 'lam-anh',
      category: 'gia-dinh',
      level: 3,
      title: 'Làm anh',
      author: 'Phan Thị Thanh Nhàn',
      source: 'TV1 Kết nối tri thức tập 2, tr.28 (vndoc.com); cũng có trong Cánh Diều',
      image: 'lam-anh.jpg',
      lines: [
        'Làm anh khó đấy',
        'Phải đâu chuyện đùa',
        'Với em gái nhỏ',
        'Phải “người lớn” cơ.',
        'Khi em bé khóc',
        'Anh phải dỗ dành',
        'Nếu em bé ngã',
        'Anh nâng dịu dàng.',
        'Mẹ cho quà bánh',
        'Chia em phần hơn',
        'Có đồ chơi đẹp',
        'Cũng nhường em luôn.',
        'Làm anh thật khó',
        'Nhưng mà thật vui',
        'Ai yêu em bé',
        'Thì làm được thôi.'
      ]
    },
    {
      id: 'ngoi-nha',
      category: 'gia-dinh',
      level: 3,
      title: 'Ngôi nhà',
      author: 'Tô Hà',
      source: 'TV1 Kết nối tri thức tập 2, tr.40 (LGH, VnDoc khớp nhau)',
      image: 'ngoi-nha.jpg',
      lines: [
        'Em yêu nhà em',
        'Hàng xoan trước ngõ',
        'Hoa xao xuyến nở',
        'Như mây từng chùm.',
        'Em yêu tiếng chim',
        'Đầu hồi lảnh lót',
        'Mái vàng thơm phức',
        'Rạ đầy sân phơi.',
        'Em yêu ngôi nhà',
        'Gỗ, tre mộc mạc',
        'Như yêu đất nước',
        'Bốn mùa chim ca.'
      ]
    },
    {
      id: 'quat-cho-ba-ngu',
      category: 'gia-dinh',
      level: 3,
      title: 'Quạt cho bà ngủ',
      author: 'Thạch Quỳ',
      source: 'TV1 Kết nối tri thức tập 2, tr.34 (VnDoc, LGH; chọn "Cốc chén nằm im" theo 3 nguồn)',
      image: 'quat-cho-ba-ngu.jpg',
      lines: [
        'Ơi chích chòe ơi!',
        'Chim đừng hót nữa,',
        'Bà em ốm rồi,',
        'Lặng cho bà ngủ.',
        'Bàn tay bé nhỏ',
        'Vẫy quạt thật đều',
        'Ngấn nắng thiu thiu',
        'Đậu trên tường trắng.',
        'Căn nhà đã vắng',
        'Cốc chén nằm im',
        'Đôi mắt lim dim',
        'Ngủ ngon bà nhé.',
        'Hoa cam, hoa khế',
        'Chín lặng trong vườn,',
        'Bà mơ tay cháu',
        'Quạt đầy hương thơm.'
      ]
    },
    {
      id: 'hoi-me',
      category: 'thien-nhien',
      level: 3,
      title: 'Hỏi mẹ',
      author: 'Nguyễn Xuân Bồi',
      source: 'TV1 Kết nối tri thức tập 2, tr.132 (vndoc.com)',
      image: 'hoi-me.jpg',
      lines: [
        'Ai quạt thành gió',
        'Thổi mây ngang trời',
        'Ai nhuộm mẹ ơi',
        'Bầu trời xanh thế?',
        'Ông sao thì bé',
        'Trăng rằm thì to',
        'Cuội ngồi gốc đa',
        'Phải chăn trâu mãi.',
        'Mẹ ơi có phải',
        'Cuội buồn lắm không?',
        'Nên chú phi công',
        'Bay lên thăm Cuội?'
      ]
    },
    {
      id: 'ke-cho-be-nghe',
      category: 'con-vat',
      level: 3,
      title: 'Kể cho bé nghe',
      author: 'Trần Đăng Khoa',
      source: 'TV1 Cánh Diều tập 2, chủ điểm Thiên nhiên (loigiaihay.com)',
      image: 'ke-cho-be-nghe.jpg',
      lines: [
        'Hay nói ầm ĩ',
        'Là con vịt bầu',
        'Hay hỏi đâu đâu',
        'Là con chó vện',
        'Hay chăng dây điện',
        'Là con nhện con',
        'Ăn no quay tròn',
        'Là cối xay lúa',
        'Mồm thở ra gió',
        'Là cái quạt hòm',
        'Không thèm cỏ non',
        'Là con trâu sắt',
        'Rồng phun nước bạc',
        'Là chiếc máy bơm',
        'Dùng miệng nấu cơm',
        'Là cua, là cáy'
      ]
    },
    {
      id: 'tia-nang-di-dau',
      category: 'thien-nhien',
      level: 3,
      title: 'Tia nắng đi đâu?',
      author: 'Thụy Anh',
      source: 'TV1 Kết nối tri thức tập 2, tr.124 (LGH, VnDoc; bản SGK "Mai lại gặp nhau")',
      image: 'tia-nang-di-dau.jpg',
      lines: [
        'Buổi sáng thức dậy',
        'Bé thấy buồn cười:',
        'Có ai đang nhảy',
        'Một bài vui vui.',
        'Đó là tia nắng',
        'Nhảy trong lòng tay',
        'Nhảy trên bàn học',
        'Nhảy trên tán cây.',
        'Tối đến giờ ngủ',
        'Sực nhớ bé tìm',
        'Tìm tia nắng nhỏ:',
        'Ngủ rồi. Lặng im…',
        'Bé nằm ngẫm nghĩ:',
        '- Nắng ngủ ở đâu?',
        '- Nắng ngủ nhà nắng!',
        'Mai lại gặp nhau.'
      ]
    },
    {
      id: 'trong-giac-mo-buoi-sang',
      category: 'thien-nhien',
      level: 3,
      title: 'Trong giấc mơ buổi sáng',
      author: 'Nguyễn Lãm Thắng',
      source: 'TV1 Kết nối tri thức tập 2, tr.126 (VnDoc, LGH, goiy.vn khớp nhau)',
      image: 'trong-giac-mo-buoi-sang.jpg',
      lines: [
        'Trong giấc mơ buổi sáng',
        'Em gặp ông mặt trời',
        'Mang túi đầy hoa nắng',
        'Rải hoa vàng khắp nơi.',
        'Trong giấc mơ buổi sáng',
        'Em qua thảo nguyên xanh',
        'Có rất nhiều hoa lạ',
        'Mang tên bạn lớp mình.',
        'Trong giấc mơ buổi sáng',
        'Em thấy một dòng sông',
        'Chảy tràn dòng sữa trắng',
        'Đi qua ban mai hồng.',
        'Trong giấc mơ buổi sáng',
        'Em nghe rõ bên tai',
        'Lời của chú gà trống:',
        '- Dậy mau đi! Học bài!…'
      ]
    },
    {
      id: 'lon-len-ban-lam-gi',
      category: 'be-cuoc-song',
      level: 3,
      title: 'Lớn lên bạn làm gì?',
      author: 'Thái Dương',
      source: 'TV1 Kết nối tri thức tập 2, tr.152 (LGH, VnDoc)',
      image: 'lon-len-ban-lam-gi.jpg',
      lines: [
        'Lớn lên bạn làm gì?',
        'Tớ muốn làm thủy thủ',
        'Lái tàu vượt sóng dữ,',
        'Băng qua nhiều đại dương.',
        'Lớn lên bạn làm gì?',
        'Tớ sẽ làm đầu bếp,',
        'Làm bánh ngọt thật đẹp,',
        'Nấu món mì… siêu ngon.',
        'Lớn lên bạn làm gì?',
        'À, tớ đi gieo hạt…',
        'Mỗi khi vào mùa gặt',
        'Lúa vàng reo trên đồng.',
        'Lớn lên bạn làm gì?',
        'Câu hỏi này… khó quá!',
        'Để tớ làm bài đã…',
        'Rồi ngày mai, nghĩ dần…'
      ]
    },
    {
      id: 'ngay-moi-bat-dau',
      category: 'thien-nhien',
      level: 3,
      title: 'Ngày mới bắt đầu',
      author: 'Thu Hương',
      source: 'Theo Thu Hương, TV1 Kết nối tri thức tập 2, tr.128 (LGH, timdapan, lop1.edu.vn); VnDoc/VJ gộp câu 9–10 — cần đối chiếu SGK in',
      image: 'ngay-moi-bat-dau.jpg',
      lines: [
        'Buổi sáng tinh mơ, mặt trời nhô lên đỏ rực.',
        'Những tia nắng tỏa khắp nơi, đánh thức mọi vật.',
        'Nắng chiếu vào tổ chim.',
        'Chim bay ra khỏi tổ, cất tiếng hót.',
        'Nắng chiếu vào tổ ong.',
        'Ong bay ra khỏi tổ, đi kiếm mật.',
        'Nắng chiếu vào chuồng gà.',
        'Đàn gà lục tục ra khỏi chuồng, đi kiếm mồi.',
        'Nắng chiếu vào nhà, gọi bé đang nằm ngủ.',
        'Bé thức dậy, chuẩn bị đến trường.',
        'Một ngày mới bắt đầu.'
      ]
    },

    // ===================== CẤP 4 — Bé tự đọc =====================
    {
      id: 'nang',
      category: 'thien-nhien',
      level: 4,
      title: 'Nắng',
      author: 'Mai Văn Hai',
      source: 'TV1 Cánh Diều tập 2; nguyên văn theo Thi Viện và mamnonhoami.edu.vn',
      image: 'nang.jpg',
      lines: [
        'Nắng lên cao theo bố',
        'Xây thẳng mạch tường vôi',
        'Lại trải vàng sân phơi',
        'Hong thóc khô cho mẹ.',
        'Nắng chạy nhanh lắm nhé',
        'Chẳng ai đuổi kịp đâu.',
        'Thoắt đã về vườn rau',
        'Soi cho ông nhặt cỏ',
        'Rồi xuyên qua cửa sổ',
        'Nắng giúp bà xâu kim.'
      ]
    },
    {
      id: 'ban-tay-co-giao',
      category: 'truong-lop',
      level: 4,
      title: 'Bàn tay cô giáo',
      author: 'Định Hải',
      source: 'Thơ mầm non (meschool.vn)',
      image: 'ban-tay-co-giao.jpg',
      lines: [
        'Bàn tay cô giáo',
        'Tết tóc cho em',
        'Về nhà mẹ khen',
        'Tay cô đến khéo!',
        'Bàn tay cô giáo',
        'Vá áo cho em',
        'Như tay chị cả',
        'Như tay mẹ hiền.',
        'Hai bàn tay cô',
        'Dạy em múa dẻo',
        'Hai bàn tay cô',
        'Dạy em đến khéo.',
        'Cô dắt em đi',
        'Trên đường tới lớp',
        'Đường đẹp quê hương',
        'Đường dài đất nước.'
      ]
    },
    {
      id: 'ga-hoc-chu',
      category: 'truong-lop',
      level: 4,
      title: 'Gà học chữ',
      author: 'Phan Trung Hiếu',
      source: 'Thơ mầm non 5–6 tuổi (MN Gia Thượng ghi tác giả; MN Thạch Bàn, Tiên Dược A có dị bản nhỏ). Giữ cả bài 20 dòng vì ý nằm ở khổ cuối',
      image: 'ga-hoc-chu.jpg',
      lines: [
        'Ngày đầu đến lớp',
        'Cô dạy chữ O',
        'Gà trống thích chí',
        'Gáy vang “ò…ó”',
        'Thương cô Gà Mái',
        'Đánh vần chẳng xong',
        'Lục cà lục cục',
        'Kiếm ổ rơm nằm.',
        'Đến môn tập viết',
        'Gà trống bới cào',
        'Nét chữ xiêu vẹo',
        'Hàng thấp hàng cao.',
        'Mái Mơ hớn hở',
        'Nộp bài cho cô',
        'Tục ta tục tác',
        'Quả trứng tròn vo.',
        'Mới hay gà mái',
        'Luyện chữ cả đêm',
        'O tròn quả trứng',
        'Ai ai cũng thèm.'
      ]
    },
    {
      id: 'bay-sac-cau-vong',
      category: 'thien-nhien',
      level: 4,
      title: 'Bảy sắc cầu vồng',
      author: 'Ngọc Hà',
      source: 'TV1 Kết nối tri thức tập 2, tr.108 (vndoc.com, loigiaihay.com)',
      image: 'bay-sac-cau-vong.jpg',
      lines: [
        'Vừa mưa lại nắng',
        'Hay có cầu vồng',
        'Bảy màu tươi thắm',
        'Bé mừng vui trông.',
        'Màu đỏ mặt trời',
        'Màu cam đu đủ',
        'Màu vàng cá bơi',
        'Lục kia màu lá.',
        'Màu lam đám mây',
        'Màu chàm áo mẹ',
        'Màu tím hoa sim',
        'Bảy màu yêu thế.',
        'Cầu vồng ẩn hiện',
        'Rồi lại tan mau',
        'Đất trời bừng tỉnh',
        'Sau cơn mưa rào.'
      ]
    },
    {
      id: 'ong-giang',
      category: 'thien-nhien',
      level: 4,
      title: 'Ông giẳng ông giăng',
      author: 'Đồng dao',
      source: 'Tiếng Việt 1 Cánh Diều, tập 2; Thi Viện (thivien.net)',
      image: 'ong-giang-ong-giang.jpg',
      lines: [
        'Ông giẳng ông giăng,',
        'Xuống chơi với tôi.',
        'Có bầu có bạn,',
        'Có ván cơm xôi.',
        'Có nồi cơm nếp,',
        'Có nệp bánh chưng.',
        'Có lưng hũ rượu,',
        'Có khướu đánh đu.',
        'Thằng cu vỗ chài,',
        'Bắt trai bỏ giỏ.',
        'Cái đỏ ẵm em,',
        'Đi xem đánh cá.',
        'Có rá vo gạo,',
        'Có gáo múc nước.',
        'Có lược chải đầu,',
        'Có trâu cày ruộng.',
        'Có muống thả ao,',
        'Ông sao trên trời.'
      ]
    },
    {
      id: 'cuu-ra-bo-suoi',
      category: 'con-vat',
      level: 4,
      title: 'Cừu ra bờ suối',
      author: 'SGK Tiếng Việt 1 (cũ)',
      source: 'SGK Tiếng Việt 1 cũ, bài 42 (ưu – ươu)',
      image: 'cuu-ra-bo-suoi.jpg',
      lines: [
        'Buổi trưa, Cừu chạy theo mẹ ra bờ suối.',
        'Nó thấy bầy hươu nai đã ở đấy rồi.'
      ]
    },
    {
      id: 'doi-tai-xau-xi',
      category: 'con-vat',
      level: 4,
      title: 'Đôi tai xấu xí',
      author: 'Sưu tầm',
      source: 'Theo "Kể chuyện cho bé mầm non", TV1 Kết nối tri thức tập 2, tr.8 (LGH, VnDoc, VJ)',
      image: 'doi-tai-xau-xi.jpg',
      lines: [
        'Thỏ có đôi tai dài và to.',
        'Bị bạn bè chê, thỏ buồn lắm.',
        'Thỏ bố động viên: “Rồi con sẽ thấy đôi tai mình rất đẹp”.',
        'Một lần, thỏ và các bạn đi chơi xa, quên khuấy đường về.',
        'Ai cũng hoảng sợ.',
        'Thỏ chợt dỏng tai: “Suỵt! Có tiếng bố tớ gọi”.',
        'Cả nhóm đi theo hướng có tiếng gọi.',
        'Tất cả về được tới nhà.',
        'Các bạn tấm tắc khen tai thỏ thật tuyệt.',
        'Từ đó, thỏ không còn buồn vì đôi tai nữa.'
      ]
    },
    {
      id: 'sinh-nhat-cua-voi-con',
      category: 'con-vat',
      level: 4,
      title: 'Sinh nhật của voi con',
      author: 'Lâm Anh',
      source: 'TV1 Kết nối tri thức tập 2, tr.18 (LGH; VnDoc/VJ ghi "nghe thấy" — cần đối chiếu SGK in)',
      image: 'sinh-nhat-cua-voi-con.jpg',
      lines: [
        'Hôm nay là sinh nhật của voi con, nhưng nó bị ốm.',
        'Đang buồn bã, bỗng voi con nghe tiếng gọi.',
        'Thì ra các bạn đến chúc mừng sinh nhật voi.',
        'Thỏ trắng mang cà rốt.',
        'Gấu đen ngoạm nguyên một nải chuối.',
        'Khỉ vàng và sóc nâu tặng voi tiết mục “ngúc ngoắc đuôi”.',
        'Vẹt mỏ khoằm thay mặt các bạn nói những lời chúc tốt đẹp.',
        'Voi con vui ơi là vui.',
        'Nó huơ vòi mấy vòng để cảm ơn các bạn.'
      ]
    },
    {
      id: 'nu-hon-tren-ban-tay',
      category: 'gia-dinh',
      level: 4,
      title: 'Nụ hôn trên bàn tay',
      author: 'Au-đrây Pen (Đỗ Nhật Nam dịch)',
      source: 'Theo Au-đrây Pen, "Nụ hôn trên bàn tay", TV1 Kết nối tri thức tập 2, tr.24 (VnDoc, VJ, LGH)',
      image: 'nu-hon-tren-ban-tay.jpg',
      lines: [
        'Ngày đầu đi học, Nam hồi hộp lắm.',
        'Mẹ nhẹ nhàng đặt một nụ hôn vào bàn tay Nam và dặn:',
        '- Mỗi khi lo lắng, con hãy áp bàn tay này lên má. Mẹ lúc nào cũng ở bên con.',
        'Nam cảm thấy thật ấm áp.',
        'Cậu im lặng rồi đột nhiên mỉm cười:',
        '- Mẹ đưa tay cho con nào!',
        'Nam đặt một nụ hôn vào bàn tay mẹ rồi thủ thỉ:',
        '- Bây giờ thì mẹ cũng có nụ hôn trên bàn tay rồi. Con yêu mẹ!',
        'Nam chào mẹ và tung tăng bước vào lớp.'
      ]
    },
    {
      id: 'anh-hung-bien-ca',
      category: 'con-vat',
      level: 4,
      title: 'Anh hùng biển cả',
      author: 'Lê Quang Long',
      source: 'Theo Lê Quang Long, TV1 Cánh Diều tập 2, chủ điểm Thiên nhiên (loigiaihay.com) — trích 5 câu đầu',
      image: 'anh-hung-bien-ca.jpg',
      lines: [
        'Cá heo sống dưới nước nhưng không đẻ trứng như cá.',
        'Nó sinh con và nuôi con bằng sữa.',
        'Cá heo là tay bơi giỏi nhất của biển.',
        'Nó có thể bơi nhanh vun vút như tên bắn.',
        'Cá heo rất thông minh.'
      ]
    },
    {
      id: 'se-anh-se-em',
      category: 'con-vat',
      level: 4,
      title: 'Sẻ anh, sẻ em',
      author: 'Minh Phương',
      source: 'Theo Minh Phương, TV1 Cánh Diều tập 2, chủ điểm Gia đình (loigiaihay.com, vietjack.com); sửa lỗi gõ "an hem" → "anh em", bỏ gạch đầu dòng lời thoại',
      image: 'se-anh-se-em.jpg',
      lines: [
        'Trong vườn có một tổ chim sẻ.',
        'Trời rét, hai chú chim nhỏ nằm co ro.',
        'Thương em, sẻ anh cố sức kéo những cọng rơm nhỏ trong tổ che cho em.',
        'Gần trưa, sẻ mẹ bay về:',
        'Mẹ chỉ tìm được một con sâu.',
        'Sẻ em ăn trước nhé!',
        'Sẻ anh vui vẻ: “Vâng ạ.”',
        'Nhưng sẻ em lắc đầu: “Mẹ đưa anh ăn trước đi.”',
        'Sẻ mẹ bèn chia cho mỗi con một phần.',
        'Thế là hai anh em cùng ăn ngon lành.',
        'Thấy các con thương yêu nhau, sẻ mẹ quên cả mệt, lại bay đi kiếm mồi.'
      ]
    },
    {
      id: 'tieng-vong-cua-nui',
      category: 'con-vat',
      level: 4,
      title: 'Tiếng vọng của núi',
      author: 'Sưu tầm',
      source: 'Theo "365 truyện kể hằng đêm", TV1 Kết nối tri thức tập 2, tr.98 (LGH, VnDoc, VJ); bỏ dấu chấm thừa sau ngoặc kép',
      image: 'tieng-vong-cua-nui.jpg',
      lines: [
        'Đang đi chơi trong núi, gấu con chợt nhìn thấy một hạt dẻ.',
        'Gấu con vui mừng reo lên: “A!”',
        'Ngay lập tức, có tiếng “A!” vọng lại.',
        'Gấu con ngạc nhiên kêu to: “Bạn là ai?”',
        'Lại có tiếng vọng ra từ vách núi: “Bạn là ai?”',
        'Gấu con hét lên: “Sao không nói cho tôi biết?”',
        'Núi cũng đáp lại như vậy.',
        'Gấu con bực tức: “Tôi ghét bạn.”',
        'Khắp nơi có tiếng vọng: “Tôi ghét bạn.”',
        'Gấu con tủi thân, òa khóc.',
        'Về nhà, gấu con kể cho mẹ nghe.',
        'Gấu mẹ cười bảo: “Con hãy quay lại và nói với núi: Tôi yêu bạn.”',
        'Gấu con làm theo lời mẹ.',
        'Quả nhiên, có tiếng vọng lại: “Tôi yêu bạn.”',
        'Gấu con bật cười vui vẻ.'
      ]
    }
  ]
};
