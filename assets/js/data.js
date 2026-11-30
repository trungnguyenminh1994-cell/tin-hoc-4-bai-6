/* Complete Lesson & Mini-game Content for Tin Hoc 4: Bai 6 (Su dung phan mem khi duoc phep)
 * 100% faithful to info/TIN HOC 4 - BAI 6..pptx (19 slides)
 */
(function (global) {
  'use strict';

  const STATIONS = [
    {
      id: 1,
      slug: 'phan-loai-phan-mem',
      shortTitle: 'Trạm 1',
      title: 'Khởi động: Phân loại 8 phần mềm',
      subtitle: 'Quan sát giá trên Cửa hàng Ứng dụng để phân biệt Miễn phí và Không miễn phí',
      badge: 'Thám tử Cửa hàng',
      maxStars: 3
    },
    {
      id: 2,
      slug: 'sieu-thi-va-go-phim',
      shortTitle: 'Trạm 2',
      title: 'Siêu thị Miễn phí & Luyện gõ phím',
      subtitle: 'Chọn đúng phần mềm miễn phí và thử tài gõ phím nhanh, chính xác',
      badge: 'Mắt tinh & Tay nhanh',
      maxStars: 3
    },
    {
      id: 3,
      slug: 'dao-duc-ban-quyen',
      shortTitle: 'Trạm 3',
      title: 'Rạp phim Đạo đức số & Cố vấn nhí',
      subtitle: 'Khám phá câu chuyện Khoa, An, Minh, tư vấn cho Lan và mở khóa 4 lí do dùng bản quyền',
      badge: 'Hiệp sĩ Bản quyền',
      maxStars: 3
    },
    {
      id: 4,
      slug: 'cung-ban-den-truong',
      shortTitle: 'Trạm 4',
      title: 'Đại chiến: Cùng Bạn Đến Trường',
      subtitle: 'Vượt qua 4 chướng ngại vật trên đường đến trường bằng kiến thức Tin học 4',
      badge: 'Nhà vô địch Đường tới trường',
      maxStars: 4
    },
    {
      id: 5,
      slug: 'chung-nhan',
      shortTitle: 'Trạm 5',
      title: 'Bảng vàng & Chứng nhận Công dân số nhí',
      subtitle: 'Xem tổng kết sao, huy hiệu và in Giấy chứng nhận hoàn thành Bài 6',
      badge: 'Công dân số nhí',
      maxStars: 0
    }
  ];

  /* Slide 4: 8 Microsoft Store cards */
  const STAGE1_APPS = [
    {
      id: 'app-1',
      order: 1,
      name: '123 Numbers: Animals',
      category: 'Education',
      rating: '0 đánh giá',
      priceLabel: '27.900,00 đ',
      isFree: false,
      icon: 'numbers',
      explain: 'Thẻ ghi giá 27.900,00 đ nên đây là phần mềm không miễn phí (cần trả phí để mua).'
    },
    {
      id: 'app-2',
      order: 2,
      name: 'Microsoft Edge Browser',
      category: 'Productivity',
      rating: '4.5 ★ (35)',
      priceLabel: 'Miễn phí',
      isFree: true,
      icon: 'edge',
      explain: 'Trình duyệt web Microsoft Edge ghi rõ Miễn phí nên em có thể tải và dùng không tốn tiền.'
    },
    {
      id: 'app-3',
      order: 3,
      name: 'Tutor for Adobe Photoshop',
      category: 'Education',
      rating: '0 đánh giá',
      priceLabel: '219.900,00 đ',
      isFree: false,
      icon: 'photoshop',
      explain: 'Ứng dụng này có giá 219.900,00 đ nên là phần mềm không miễn phí.'
    },
    {
      id: 'app-4',
      order: 4,
      name: "Kiran's Typing Tutor",
      category: 'Education',
      rating: '4.5 ★ (4)',
      priceLabel: 'Miễn phí',
      isFree: true,
      icon: 'typing',
      explain: "Kiran's Typing Tutor là phần mềm luyện gõ phím miễn phí rất quen thuộc với học sinh."
    },
    {
      id: 'app-5',
      order: 5,
      name: 'Bé Tô Màu',
      category: 'Kids & family',
      rating: '4.5 ★ (17)',
      priceLabel: 'Miễn phí',
      isFree: true,
      icon: 'coloring',
      explain: 'Ứng dụng Bé Tô Màu ghi Miễn phí trên cửa hàng ứng dụng.'
    },
    {
      id: 'app-6',
      order: 6,
      name: 'Basic Math for Kids',
      category: 'Education',
      rating: '0 đánh giá',
      priceLabel: '43.900,00 đ',
      isFree: false,
      icon: 'basicmath',
      explain: 'Ứng dụng học toán này có giá 43.900,00 đ nên là phần mềm không miễn phí.'
    },
    {
      id: 'app-7',
      order: 7,
      name: 'mtd · Lac Viet Dictionaries',
      category: 'Education',
      rating: '3.0 ★ (52)',
      priceLabel: '219.900,00 đ',
      isFree: false,
      icon: 'lacviet',
      explain: 'Từ điển Lạc Việt có giá 219.900,00 đ nên cần mua bản quyền để sử dụng.'
    },
    {
      id: 'app-8',
      order: 8,
      name: 'Scratch 3',
      category: 'Education',
      rating: '5.0 ★ (26)',
      priceLabel: 'Miễn phí',
      isFree: true,
      icon: 'scratch',
      explain: 'Scratch 3 là phần mềm lập trình kéo thả miễn phí dành cho học sinh.'
    }
  ];

  /* Slide 6: Multi-select free software */
  const STAGE2_QUIZ_APPS = [
    {
      id: 'A',
      name: 'Unikey (Bàn phím tiếng Việt)',
      category: 'Productivity',
      stars: '5.0 ★ (30)',
      priceLabel: 'Miễn phí',
      isFree: true,
      icon: 'unikey'
    },
    {
      id: 'B',
      name: 'Fast Math for Kids',
      category: 'Education',
      stars: '0 đánh giá',
      priceLabel: '43.900,00 đ',
      isFree: false,
      icon: 'fastmath'
    },
    {
      id: 'C',
      name: 'TUX PAINT',
      category: 'Education',
      stars: '0 đánh giá',
      priceLabel: '53.900,00 đ',
      isFree: false,
      icon: 'tuxpaint'
    },
    {
      id: 'D',
      name: 'Kids Games Learning Science',
      category: 'Education',
      stars: '5.0 ★ (1)',
      priceLabel: 'Miễn phí',
      isFree: true,
      icon: 'science'
    }
  ];

  /* Slide 7: Typing challenge */
  const STAGE2_TYPING = {
    viText: 'Tin học giúp em học tập tốt hơn.',
    plainText: 'Tin hoc giup em hoc tap tot hon.'
  };

  /* Slide 9: Interactive comic dialogue (Khoa, An, Minh) */
  const STAGE3_COMIC = [
    {
      speaker: 'Khoa',
      avatar: 'an',
      side: 'left',
      tone: 'blue',
      text: 'Mấy hôm nay, phần mềm trình chiếu của tớ luôn thông báo "Product Activation Failed" và trở nên khó sử dụng. Tại sao vậy nhỉ?'
    },
    {
      speaker: 'An',
      avatar: 'lan',
      side: 'right',
      tone: 'green',
      text: 'Đó là phần mềm có bản quyền nhưng phần mềm trên máy của bạn đã hết hạn. Cần phải trả phí cho nhà sản xuất để phần mềm được tiếp tục sử dụng bình thường.'
    },
    {
      speaker: 'Minh',
      avatar: 'minh',
      side: 'left',
      tone: 'amber',
      text: 'Tớ biết có người tìm được cách để vẫn sử dụng được phần mềm đó mà không phải trả tiền đấy!'
    },
    {
      speaker: 'An',
      avatar: 'lan',
      side: 'right',
      tone: 'green',
      text: 'Đó là việc làm vừa vi phạm pháp luật, vừa ảnh hưởng đến quyền lợi của người làm ra phần mềm.'
    },
    {
      speaker: 'Khoa',
      avatar: 'an',
      side: 'left',
      tone: 'blue',
      text: 'Tớ không lựa chọn cách làm đó vì nó còn gây ra mất an toàn đối với máy tính của mình nữa!'
    }
  ];

  /* Slide 8: Lan's scenario */
  const STAGE3_LAN = {
    story: 'Lan muốn sử dụng một phần mềm học tập có trả phí. Một người bạn gửi cho Lan đường link tải phần mềm bẻ khóa miễn phí. Lan rất thích và định cài đặt vào máy tính.',
    adviceQuestion: '1. Em sẽ khuyên Lan điều gì?',
    adviceOptions: [
      {
        id: 'a',
        text: 'Khuyên Lan không nên cài phần mềm bẻ khóa, hãy nhờ bố mẹ mua bản quyền hoặc tìm phần mềm học tập miễn phí chính thống thay thế.',
        correct: true,
        feedback: 'Tuyệt vời! Đây là lời khuyên văn minh, an toàn và tuân thủ pháp luật.'
      },
      {
        id: 'b',
        text: 'Khuyên Lan cứ tải nhanh về dùng thử cho tiết kiệm tiền, hỏng máy thì sửa sau.',
        correct: false,
        feedback: 'Chưa đúng rồi! Dùng phần mềm bẻ khóa vừa vi phạm pháp luật vừa rất dễ làm hỏng máy tính vì virus.'
      },
      {
        id: 'c',
        text: 'Khuyên Lan tải về rồi gửi link cho cả lớp cùng cài đặt.',
        correct: false,
        feedback: 'Không nên đâu! Chia sẻ phần mềm bẻ khóa là tiếp tay cho hành vi vi phạm bản quyền và lây lan mã độc.'
      }
    ],
    riskQuestion: '2. Chọn TẤT CẢ tác hại có thể xảy ra khi dùng phần mềm bẻ khóa:',
    riskOptions: [
      { id: 'r1', text: 'Máy tính có nguy cơ bị nhiễm virus, mã độc hoặc mất dữ liệu', isRisk: true },
      { id: 'r2', text: 'Vi phạm pháp luật và xâm phạm quyền lợi người tạo ra phần mềm', isRisk: true },
      { id: 'r3', text: 'Không được nhà sản xuất hỗ trợ cập nhật khi gặp sự cố', isRisk: true },
      { id: 'r4', text: 'Giúp máy tính chạy nhanh hơn và an toàn hơn', isRisk: false }
    ]
  };

  /* Slide 10: 4 reasons to use licensed software */
  const STAGE3_REASONS = [
    {
      num: '01',
      title: 'An toàn thông tin',
      text: 'Giữ được an toàn thông tin trên máy tính, tránh virus và phần mềm độc hại.',
      color: 'green'
    },
    {
      num: '02',
      title: 'Đúng pháp luật',
      text: 'Tránh nguy cơ vi phạm pháp luật về quyền sở hữu trí tuệ.',
      color: 'amber'
    },
    {
      num: '03',
      title: 'Được hỗ trợ kỹ thuật',
      text: 'Có thể được hỗ trợ từ nhà sản xuất khi phần mềm gặp sự cố hoặc trục trặc.',
      color: 'red'
    },
    {
      num: '04',
      title: 'Tôn trọng tác giả',
      text: 'Bảo vệ quyền lợi của người làm ra sản phẩm có ích cho xã hội.',
      color: 'blue'
    }
  ];

  /* Slides 14-17: "Cùng Bạn Đến Trường" 4 road obstacles */
  const STAGE4_OBSTACLES = [
    {
      id: 1,
      obstacleType: 'log',
      obstacleName: 'Chặng 1: Khúc gỗ chắn đường',
      question: 'Rủi ro nào sau đây KHÔNG CÓ khi dùng phần mềm có bản quyền?',
      options: [
        { key: 'A', text: 'Máy tính bị nhiễm virus.', correct: false },
        { key: 'B', text: 'Vi phạm pháp luật.', correct: false },
        { key: 'C', text: 'Bị đánh cắp thông tin.', correct: false },
        { key: 'D', text: 'Bị mất điện.', correct: true }
      ],
      correctFeedback: 'Chính xác! Phần mềm có bản quyền giúp tránh virus, tránh vi phạm pháp luật và tránh bị đánh cắp thông tin. Mất điện là sự cố điện lưới, không liên quan đến rủi ro bản quyền!',
      wrongFeedback: 'Hãy đọc kỹ câu hỏi nhé! Rủi ro nào KHÔNG liên quan tới phần mềm?'
    },
    {
      id: 2,
      obstacleType: 'rocks',
      obstacleName: 'Chặng 2: Đống đá lớn',
      question: 'Phần mềm nào dưới đây là KHÔNG MIỄN PHÍ?',
      options: [
        { key: 'A', text: 'Kids Games Learning Science', correct: false },
        { key: 'B', text: "Kiran's Typing Tutor", correct: false },
        { key: 'C', text: 'Word (Microsoft Word)', correct: true },
        { key: 'D', text: 'Unikey', correct: false }
      ],
      correctFeedback: 'Chuẩn xác! Microsoft Word là phần mềm có trả phí bản quyền; còn Kids Games Learning Science, Kiran\'s Typing Tutor và Unikey đều miễn phí.',
      wrongFeedback: 'Gợi ý nhỏ: Phần mềm soạn thảo văn bản thuộc bộ Microsoft Office cần mua bản quyền đấy!'
    },
    {
      id: 3,
      obstacleType: 'puddle',
      obstacleName: 'Chặng 3: Vũng nước cản đường',
      question: 'Việc nào sau đây là sử dụng máy tính đúng cách?',
      options: [
        { key: 'A', text: 'Đặt máy tính ở nơi khô thoáng', correct: true },
        { key: 'B', text: 'Để cặp sách hoặc các đồ vật nặng lên máy tính', correct: false },
        { key: 'C', text: 'Sử dụng bút bi để viết lên bề mặt màn hình điện thoại thông minh', correct: false },
        { key: 'D', text: 'Truy cập tùy tiện vào bất kì trang thông tin nào trên Internet', correct: false }
      ],
      correctFeedback: 'Xuất sắc! Đặt máy tính ở nơi khô thoáng giúp bảo vệ linh kiện, tránh ẩm ướt và chập điện.',
      wrongFeedback: 'Ôi, hành động đó có thể làm hỏng thiết bị hoặc gây mất an toàn đấy! Thử chọn lại nhé.'
    },
    {
      id: 4,
      obstacleType: 'gate',
      obstacleName: 'Chặng 4: Cổng trường Thử thách (Tình huống anh Bình)',
      question: 'Nếu biết anh Bình sử dụng phần mềm không có bản quyền thì em sẽ nói gì với anh Bình?',
      options: [
        {
          key: 'A',
          text: '"Anh Bình ơi, dùng phần mềm không bản quyền vừa dễ nhiễm virus mất dữ liệu, vừa vi phạm pháp luật. Anh hãy dùng bản có bản quyền hoặc chọn phần mềm miễn phí thay thế nhé!"',
          correct: true
        },
        {
          key: 'B',
          text: '"Anh Bình giỏi quá, anh chỉ em cách tải miễn phí phần mềm trả phí với!"',
          correct: false
        },
        {
          key: 'C',
          text: 'Mặc kệ không nói gì vì đó là máy tính của anh Bình.',
          correct: false
        }
      ],
      correctFeedback: 'Hoan hô! Em đã khuyên anh Bình rất lễ phép, có lý lẽ rõ ràng và thể hiện tinh thần của một Công dân số nhí gương mẫu!',
      wrongFeedback: 'Thử nghĩ xem lời khuyên nào vừa lễ phép, vừa giúp anh Bình hiểu tác hại của phần mềm không bản quyền nhé!'
    }
  ];

  global.TH4Data = {
    STATIONS,
    STAGE1_APPS,
    STAGE2_QUIZ_APPS,
    STAGE2_TYPING,
    STAGE3_COMIC,
    STAGE3_LAN,
    STAGE3_REASONS,
    STAGE4_OBSTACLES
  };
})(window);
