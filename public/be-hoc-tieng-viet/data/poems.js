/**
 * DỮ LIỆU BÀI THƠ - chỉ sửa file này để thêm/sửa bài.
 *
 * Thêm bài mới: copy 1 khối {...} trong POEMS, đổi nội dung.
 *  - id:       duy nhất, không dấu, dạng-gach-ngang
 *  - category: id trong CATEGORIES
 *  - image:    tên file trong thư mục images/ (thiếu file thì ảnh tự ẩn)
 *  - lines:    mỗi phần tử là 1 dòng. Dòng kết thúc bằng dấu "." "?" "!"
 *              sẽ tự động cách dòng dưới (ngắt khổ thơ).
 *              Có thể chèn '' để ép ngắt khổ.
 */
window.APP_DATA = {
  categories: [
    { id: 'thien-nhien', name: '🌤️ Thiên nhiên' },
    { id: 'con-vat', name: '🐥 Con vật' },
    { id: 'gia-dinh', name: '🏡 Gia đình & Đồ vật' }
  ],

  poems: [
    // --- THIÊN NHIÊN ---
    {
      id: 'trang-sang',
      category: 'thien-nhien',
      title: 'Trăng sáng',
      author: 'Nhược Thủy',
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
      id: 'gio-ru-be-ngu',
      category: 'thien-nhien',
      title: 'Gió ru bé ngủ',
      author: '',
      image: 'gio-ru-be-ngu.jpg',
      lines: [
        'Gió lùa kẽ lá',
        'Lá khẽ đu đưa',
        'Gió qua cửa sổ',
        'Bé vừa ngủ trưa.'
      ]
    },

    // --- CON VẬT ---
    {
      id: 'ga-gay',
      category: 'con-vat',
      title: 'Gà gáy',
      author: 'Đồng giao',
      image: 'ga-gay.jpg',
      lines: [
        'Cục ta cục tác',
        'Gà mẹ gọi con',
        'Chim chích lon ton',
        'Chạy về bên mẹ.'
      ]
    },
    {
      id: 'con-voi',
      category: 'con-vat',
      title: 'Con vòi con voi',
      author: 'Đồng dao',
      image: 'con-voi.jpg',
      lines: [
        'Con vòi con voi',
        'Cái vòi đi trước',
        'Hai chân trước đi trước',
        'Hai chân sau đi sau',
        'Còn cái đuôi đi sau rốt.'
      ]
    },
    {
      id: 'chin-chu-lon-con',
      category: 'con-vat',
      title: 'Chín chú lợn con',
      author: '',
      image: 'chin-chu-lon-con.jpg',
      lines: [
        'Ủn à ủn ỉn',
        'Chín chú lợn con',
        'Ăn đã no tròn',
        'Cả đàn đi ngủ.'
      ]
    },
    {
      id: 'con-ga-trong',
      category: 'con-vat',
      title: 'Con gì?',
      author: 'Câu đố',
      image: 'con-ga-trong.jpg',
      lines: [
        'Con gì mào đỏ',
        'Lông mượt như tơ',
        'Sáng sớm tinh mơ',
        'Gọi người thức dậy?'
      ]
    },
    {
      id: 'cuu-ra-bo-suoi',
      category: 'con-vat',
      title: 'Cừu ra bờ suối',
      author: '',
      image: 'cuu-ra-bo-suoi.jpg',
      lines: [
        'Buổi trưa, Cừu chạy theo mẹ ra bờ suối.',
        'Nó thấy bầy hươu nai đã ở đấy rồi.'
      ]
    },

    // --- GIA ĐÌNH & ĐỒ VẬT ---
    {
      id: 'yeu-me',
      category: 'gia-dinh',
      title: 'Yêu mẹ',
      author: 'Nguyễn Bao',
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
      id: 'cai-trong-truong-em',
      category: 'gia-dinh',
      title: 'Cái trống trường em',
      author: 'Thanh Hào',
      image: 'cai-trong-truong-em.jpg',
      lines: [
        'Cái trống trường em',
        'Mùa hè cũng nghỉ',
        'Suốt ba tháng liền',
        'Trống nằm ngẫm nghĩ.'
      ]
    },
    {
      id: 'co-day',
      category: 'gia-dinh',
      title: 'Cô dạy',
      author: 'Phạm Hổ',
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
      id: 'em-chao-me',
      category: 'gia-dinh',
      title: 'Em chào mẹ',
      author: '',
      image: 'em-chao-me.jpg',
      lines: [
        'Khi đi em hỏi',
        'Khi về em chào',
        'Miệng em chúm chím',
        'Mẹ có yêu không nào?'
      ]
    }
  ]
};
