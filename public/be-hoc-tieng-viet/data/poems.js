/**
 * DỮ LIỆU BÀI THƠ - chỉ sửa file này để thêm/sửa bài, rồi chạy `npm run bhtv:pages`.
 *
 * Mảng `poems` xếp theo LỘ TRÌNH (cấp 1 → 4). Chip "⭐ Lộ trình" và từng chủ đề giữ đúng thứ tự này.
 *  - id:       duy nhất, không dấu, dạng-gach-ngang. Là link công khai /be-hoc-tieng-viet/<id>/ — KHÔNG đổi id đã đăng.
 *  - category: id trong `categories` ("lo-trinh" là chủ đề ảo do app tạo, không khai báo ở đây)
 *  - level:    1 = ≤ 7 dòng ngắn, có lặp · 2 = 6–10 dòng hoặc lục bát ngắn
 *              3 = 10–16 dòng có mẫu lặp · 4 = dài, có từ cổ, hoặc văn xuôi   (thiếu thì coi là 2)
 *  - author:   không để trống: tên tác giả, hoặc 'Đồng dao' / 'Ca dao' / 'Câu đố (sưu tầm)' / 'Sưu tầm' / 'SGK Tiếng Việt 1 (cũ)'
 *  - source:   (không hiện cho bé) nguồn đã đối chiếu nguyên văn; ghi "trích" nếu chỉ lấy 1 phần
 *  - image:    = TÊN BÀI viết không dấu, chữ thường, nối "-" + ".jpg" (KHÔNG theo id),
 *              vd "Ông sảo ông sao" -> 'ong-sao-ong-sao.jpg'. File đặt trong images/ (thiếu thì ảnh tự ẩn).
 *              `npm run bhtv:pages` báo lỗi kèm tên đúng nếu đặt sai.
 *  - lines:    mỗi phần tử là 1 dòng (văn xuôi: 1 câu/dòng). Dòng kết thúc bằng dấu "." "?" "!"
 *              sẽ tự động cách dòng dưới (ngắt khổ thơ). Có thể chèn '' để ép ngắt khổ.
 *              Giữ nguyên văn nguồn; chỉ được đổi dấu câu, không đổi chữ (trừ lỗi gõ rõ ràng, ghi trong source).
 * Chi tiết, nguồn, ảnh gợi ý: docs/be-hoc-tieng-viet-research.md
 */
window.APP_DATA = {
  categories: [
    { id: 'thien-nhien', name: '🌤️ Thiên nhiên' },
    { id: 'con-vat', name: '🐥 Con vật' },
    { id: 'gia-dinh', name: '🏡 Gia đình & Đồ vật' },
    { id: 'truong-lop', name: '🏫 Trường lớp' },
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
      category: 'gia-dinh',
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
    }
  ]
};
