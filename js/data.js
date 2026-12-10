/* ==========================================================================
   TRUNG TÂM CỜ VUA BRIGHT CHESS - DỮ LIỆU CẤU HÌNH TRUNG TÂM
   Dễ dàng cập nhật thông tin Khóa học, Lịch học, HLV và cấu hình hiển thị
   ========================================================================== */

window.BRIGHT_CHESS_DATA = {
  /* Cấu hình URL Web App của Google Apps Script để tự động ghi vào Google Sheet */
  googleSheetConfig: {
    // Dán URL Web App (có dạng https://script.google.com/macros/s/.../exec) vào đây:
    scriptUrl: "https://script.google.com/macros/s/AKfycbwobo00NYFFBZjLdYs5DNioQnB1mlN5Ya9yaT04zZAfXu5KETzCYSe7A_FYxI8FQkuaIA/exec"
  },

  /* Cấu hình bật/tắt các phân khu (Feature Flags) */
  features: {
    enableLeaderboardAndNews: false // Tạm ẩn trang Bảng xếp hạng & Tin tức theo yêu cầu; đổi thành true khi cần mở lại
  },

  /* Cấu hình hệ thống giao diện theo mùa (Seasonal Theme System)
     Hỗ trợ: "default", "christmas" (có thể mở rộng: "spring", "summer", "autumn") */
  seasonalTheme: {
    active: "christmas",
    snowCountDesktop: 34,
    snowCountMobile: 16,
    music: {
      enabled: true,
      audioUrl: "", // Có thể điền "assets/merry-christmas.mp3" nếu muốn dùng file MP3 riêng; để trống sẽ phát nhạc nền Giáng Sinh du dương tích hợp sẵn
      volume: 0.24
    }
  },

  brand: {
    name: "Trung tâm Cờ vua Bright Chess",
    shortName: "BRIGHT CHESS",
    slogan: "THINK BRIGHTER, MOVE BETTER",
    subSlogan: "MỘT NƯỚC CỜ, VẠN TƯ DUY",
    ageRange: "Dành cho trẻ từ 4 tuổi trở lên",
    hotlineDisplay: "035 256 2044",
    hotlineTel: "0352562044",
    zaloUrl: "https://zalo.me/0352562044",
    email: "brightchessbtv250805@gmail.com",
    address: "945/31/4 đường Lê Khả Phiêu, Phường An Lạc, TP. Hồ Chí Minh, Việt Nam",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=945/31/4+Lê+Khả+Phiêu,+An+Lạc,+Hồ+Chí+Minh",
    facebookUrl: "https://www.facebook.com/BrightChess",
    tiktokUrl: "https://www.tiktok.com/@bright.chess",
    workingHours: "Thứ 2 – Chủ Nhật (08:00 – 20:00), các ca học cuối tuần cố định vào Thứ 7 & Chủ Nhật."
  },

  /* ------------------------------------------------------------------------
     LỘ TRÌNH ĐÀO TẠO THEO LEVEL (KID 1, KID 2 & LEVEL 1 ĐẾN LEVEL 8)
     ------------------------------------------------------------------------ */
  roadmapStages: [
    {
      id: "stage-kid",
      title: "Nhập Môn",
      badge: "KID 1 – KID 2",
      ageRecommendation: "Phù hợp cho học viên đã nắm luật cơ bản (KID 1) đến phát triển chiến thuật (KID 2)",
      duration: "90 phút/buổi • 02 buổi/tuần",
      accentColor: "#E5C158",
      summary: "Làm chủ kỹ thuật di chuyển, ăn quân, kiểm soát thế trận và vận dụng các chiến thuật chiếu bí.",
      description: "Chương trình Nhập Môn (KID 1 – KID 2) giúp học viên củng cố kiến thức nền tảng, phát triển khả năng quan sát và tư duy chiến thuật trên bàn cờ. Học viên được rèn luyện từ kỹ thuật tấn công – phòng thủ, trao đổi quân có lợi đến ghi biên bản, kiểm soát trung tâm và phối hợp các quân cờ để thực hiện thế chiếu bí.",
      outcomes: [
        "Nắm vững giá trị quân cờ, cách sắp xếp bàn cờ, di chuyển quân, luật phong cấp và nhập thành.",
        "Nhận diện quân mục tiêu, lựa chọn nước ăn quân hợp lý, trao đổi quân có lợi và hạn chế sai lầm.",
        "Thành thạo các phương pháp thoát chiếu (ăn quân, che chắn, di chuyển Vua) và kỹ năng phòng thủ bảo vệ đội hình.",
        "Biết ghi biên bản ván đấu, nhận diện cột mở, đường chéo, hàng ngang và kiểm soát trung tâm trong khai cuộc.",
        "Phát hiện và khai thác quân không được bảo vệ, tận dụng sai lầm của đối phương.",
        "Thực hiện các thế chiếu bí bằng Hậu, Xe, Tượng, Tốt, Mã và phối hợp nhiều quân cờ theo kế hoạch."
      ],
      levels: [
        {
          code: "KID 1",
          name: "Nền tảng kỹ thuật – Làm chủ quân cờ và kỹ năng tấn công – phòng thủ",
          focus: "Giá trị và cách sắp xếp quân cờ, kỹ thuật di chuyển, ăn quân, tấn công mục tiêu, trao đổi quân có lợi và các phương pháp phòng thủ cơ bản. Làm quen với luật phong cấp và nhập thành.",
          outputStandard: "Có khả năng thực hiện đúng các kỹ thuật cơ bản, nhận diện mục tiêu tấn công, lựa chọn nước ăn quân phù hợp, xử lý tình huống Vua bị chiếu và vận dụng các nguyên tắc phòng thủ trong ván đấu."
        },
        {
          code: "KID 2",
          name: "Phát triển chiến thuật – Kiểm soát thế trận và nâng cao kỹ thuật chiếu bí",
          focus: "Ghi biên bản, kiểm soát trung tâm, khai thác cột mở, đường chéo, hàng ngang; kỹ thuật tấn công quân mục tiêu, khai thác quân không được bảo vệ, xử lý tình huống chiếu và thực hành các thế chiếu bí bằng từng quân hoặc phối hợp nhiều quân.",
          outputStandard: "Có khả năng ghi biên bản, phân tích các vị trí quan trọng trên bàn cờ, vận dụng nguyên tắc khai cuộc và nhận diện cơ hội chiến thuật. Thực hiện được các thế chiếu bí cơ bản, biết phối hợp quân và xây dựng phương án tấn công có tính toán trong ván đấu."
        }
      ]
    },
    {
      id: "stage-1",
      title: "Vỡ lòng",
      badge: "LEVEL 1 – LEVEL 2",
      ageRecommendation: "Phù hợp cho trẻ từ 4 – 6 tuổi hoặc mới bắt đầu",
      duration: "90 phút/buổi • 02 buổi/tuần",
      accentColor: "#E5C158",
      summary: "Làm quen bàn cờ, nhận diện quân cờ và nắm vững luật đi cơ bản qua phương pháp trực quan, sinh động.",
      description: "Chương trình thiết kế phù hợp cho trẻ từ 4 tuổi trở lên mới bắt đầu tiếp xúc với cờ vua. Thông qua phương pháp kể chuyện và các hoạt động tương tác trí tuệ trên bàn cờ, học viên hình thành niềm yêu thích tự nhiên, rèn thói quen ngồi tập trung và làm quen văn hóa thi đấu lịch sự.",
      outcomes: [
        "Nhận diện thành thạo bàn cờ 64 ô, tọa độ cột/hàng cùng tên gọi, cách di chuyển và bắt quân của cả 6 loại quân cờ.",
        "Hiểu khái niệm chiếu Vua, cách thoát chiếu (chạy, chắn, ăn) và phân biệt chiếu hết – hòa cờ.",
        "Rèn luyện thói quen ngồi học nghiêm túc, duy trì sự tập trung và nghi thức bắt tay tôn trọng bạn cùng chơi.",
        "Phát triển khả năng quan sát không gian hai chiều và phản xạ tính toán nước đi cơ bản."
      ],
      levels: [
        {
          code: "LEVEL 1",
          name: "Làm quen bàn cờ và luật đi quân cơ bản",
          focus: "Làm quen bàn cờ 64 ô, tọa độ, cách đi và bắt quân của Xe, Tượng, Hậu, Vua, Mã, Tốt thông qua các bài học trực quan.",
          outputStandard: "Hiểu đúng cách di chuyển của từng quân cờ và thực hiện đúng thao tác trên bàn cờ tiêu chuẩn."
        },
        {
          code: "LEVEL 2",
          name: "Luật đặc biệt và chiếu hết căn bản",
          focus: "Nắm vững các luật đặc biệt (nhập thành, phong cấp, bắt Tốt qua đường), nhận biết chiếu hết trong 1 nước và hoàn thành ván cờ trọn vẹn.",
          outputStandard: "Biết vận dụng đầy đủ luật cờ vua cơ bản để tự chơi hoàn chỉnh một ván đấu đúng luật."
        }
      ]
    },
    {
      id: "stage-2",
      title: "Cơ bản",
      badge: "LEVEL 3 – LEVEL 4",
      ageRecommendation: "Phù hợp cho học viên từ 6 – 9 tuổi đã biết luật cơ bản",
      duration: "90 phút/buổi • 02 buổi/tuần",
      accentColor: "#3D7A49",
      summary: "Nắm vững luật cờ vua quốc tế, các đòn phối hợp chiếu hết cơ bản, nguyên tắc khai cuộc và giá trị quân cờ.",
      description: "Xây dựng nền tảng tư duy cờ vua bài bản theo quy chuẩn quốc tế FIDE. Học viên hiểu rõ giá trị tương đối của từng quân cờ, biết tính toán trao đổi quân hợp lý và áp dụng các nguyên tắc quan trọng trong giai đoạn khai cuộc.",
      outcomes: [
        "Nắm vững luật thi đấu cờ vua quốc tế FIDE (nguyên tắc chạm quân, sử dụng đồng hồ thi đấu và ghi biên bản cơ bản).",
        "Thực hiện thành thạo các kỹ thuật chiếu hết cơ bản bằng Hậu, hai Xe, một Xe và các mẫu chiếu hết nền tảng.",
        "Hiểu và vận dụng 3 nguyên tắc khai cuộc: kiểm soát trung tâm, phát triển quân nhanh và nhập thành bảo vệ Vua.",
        "Hình thành thói quen quan sát nước đi của đối phương và suy nghĩ mục đích trước khi thực hiện nước cờ."
      ],
      levels: [
        {
          code: "LEVEL 3",
          name: "Nền tảng tư duy và luật thi đấu quốc tế",
          focus: "Giá trị điểm số quân cờ, trao đổi quân có lợi, phòng thủ căn bản, chiếu hết trong 1 – 2 nước và nguyên tắc khai cuộc.",
          outputStandard: "Biết đánh giá giá trị quân cờ, tránh mất quân không cần thiết và triển khai quân đúng nguyên tắc khai cuộc."
        },
        {
          code: "LEVEL 4",
          name: "Đòn phối hợp và tàn cuộc căn bản",
          focus: "Các đòn chiến thuật nền tảng (tấn công đôi, ghim quân cơ bản), nhận diện bẫy khai cuộc thường gặp và tàn cuộc Tốt cơ bản.",
          outputStandard: "Nhận biết và thực hiện được các đòn phối hợp cơ bản để giành lợi thế trong ván đấu."
        }
      ]
    },
    {
      id: "stage-3",
      title: "Trung cấp",
      badge: "LEVEL 5 – LEVEL 6",
      ageRecommendation: "Phù hợp cho học viên từ 7 – 13 tuổi đã có nền tảng",
      duration: "90 phút/buổi • 02 buổi/tuần",
      accentColor: "#D95D43",
      summary: "Rèn luyện chiến thuật trung cuộc, các đòn phối hợp nâng cao, kỹ năng tàn cuộc và tâm lý thi đấu.",
      description: "Bước phát triển từ người biết chơi cờ sang học viên có tư duy chiến thuật rõ ràng. Học viên được trang bị hệ thống các đòn phối hợp trung cuộc, biết lập kế hoạch tấn công và xử lý các hình cờ tàn cuộc thường gặp.",
      outcomes: [
        "Vận dụng các đòn chiến thuật trung cuộc: ghim (Pin), xiên (Skewer), tấn công đôi (Fork), tấn công mở, thu hút, đánh lạc hướng và loại bỏ quân bảo vệ.",
        "Rèn kỹ năng tính toán biến từ 2 – 4 nước đi và lựa chọn nước đi ứng cử viên hợp lý.",
        "Nắm vững kỹ thuật tàn cuộc Tốt (quy tắc hình vuông, đối Vua, ô xung yếu) và tàn cuộc Xe căn bản.",
        "Rèn luyện tâm lý thi đấu bình tĩnh, biết phân bổ thời gian trên đồng hồ thi đấu."
      ],
      levels: [
        {
          code: "LEVEL 5",
          name: "Chiến thuật trung cuộc và tính toán nước đi",
          focus: "Hệ thống các đòn phối hợp chiến thuật trọng tâm, khai thác vị trí Vua chưa nhập thành và phương pháp tìm nước đi ứng cử viên.",
          outputStandard: "Chủ động phát hiện cơ hội chiến thuật và phòng tránh các đòn phối hợp của đối phương trong trung cuộc."
        },
        {
          code: "LEVEL 6",
          name: "Lập kế hoạch chiến lược và kỹ thuật tàn cuộc",
          focus: "Đánh giá hình cờ trung cuộc, cấu trúc Tốt, tích cực hóa quân cờ, kiểm soát cột mở và xử lý tàn cuộc Vua + Tốt, tàn cuộc Xe cơ bản.",
          outputStandard: "Biết xây dựng kế hoạch chiến lược theo thế trận và chuyển hóa ưu thế ở tàn cuộc."
        }
      ]
    },
    {
      id: "stage-4",
      title: "Nâng cao & Thi đấu",
      badge: "LEVEL 7 – LEVEL 8",
      ageRecommendation: "Phù hợp cho học viên từ 8 tuổi trở lên định hướng nâng cao, thi đấu",
      duration: "90 phút/buổi • 02 buổi/tuần",
      accentColor: "#B84230",
      summary: "Phân tích ván đấu chuyên sâu, xây dựng hệ thống khai cuộc cá nhân và rèn bản lĩnh tham gia các giải đấu.",
      description: "Chương trình đào tạo chuyên sâu dành cho học viên muốn phát triển năng lực thi đấu. Học viên được hướng dẫn xây dựng hệ thống khai cuộc phù hợp với phong cách cá nhân, phân tích biên bản ván đấu và rèn luyện tâm lý thi đấu giải.",
      outcomes: [
        "Xây dựng hệ thống khai cuộc cá nhân cho cả quân Trắng và quân Đen phù hợp với lối chơi.",
        "Nâng cao kỹ năng đánh giá thế trận tĩnh và động, phối hợp quân dài hạn và chuyển hóa ưu thế.",
        "Phân tích các ván đấu mẫu và tự rút kinh nghiệm từ biên bản thi đấu thực tế của bản thân.",
        "Rèn luyện bản lĩnh, tác phong và kinh nghiệm tham gia các giải cờ vua học đường, câu lạc bộ và các giải phong trào."
      ],
      levels: [
        {
          code: "LEVEL 7",
          name: "Hệ thống khai cuộc và chiến lược trung cuộc chuyên sâu",
          focus: "Xây dựng hệ thống khai cuộc cho quân Trắng và quân Đen, nắm bắt ý tưởng chiến lược của từng dạng cấu trúc hình cờ.",
          outputStandard: "Chủ động làm chủ thế trận sau khai cuộc và biết cách điều quân chiến lược ở trung cuộc."
        },
        {
          code: "LEVEL 8",
          name: "Phân tích thực chiến và kỹ năng thi đấu giải",
          focus: "Phòng thủ tích cực trong thế cờ khó, xử lý tàn cuộc nhiều quân, quản lý thời gian và chuẩn bị tâm lý thi đấu cho các thể thức cờ tiêu chuẩn, cờ nhanh, cờ chớp.",
          outputStandard: "Hoàn thiện kỹ năng thi đấu toàn diện, sẵn sàng tham gia cọ xát tại các giải đấu cờ vua."
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     DỮ LIỆU BỘ LỌC GỢI Ý LỘ TRÌNH (2 TIÊU CHÍ ĐỘC LẬP: ĐỘ TUỔI & MỨC ĐỘ HIỂU BIẾT)
     ------------------------------------------------------------------------ */
  courseAdvisor: {
    ageGroups: [
      { id: "age-4-6", label: "Từ 4 – 6 tuổi" },
      { id: "age-6-9", label: "Từ 6 – 9 tuổi" },
      { id: "age-9-12", label: "Từ 9 – 12 tuổi" },
      { id: "age-12-plus", label: "Trên 12 tuổi" }
    ],
    knowledgeLevels: [
      {
        id: "know-none",
        label: "Chưa biết chơi cờ vua",
        shortDesc: "Chưa biết mặt quân cờ hoặc chưa nắm rõ cách đi quân"
      },
      {
        id: "know-basic-rules",
        label: "Đã biết luật và cách đi quân cơ bản",
        shortDesc: "Biết cách di chuyển các quân cờ nhưng chưa nắm luật đặc biệt, nguyên tắc khai cuộc"
      },
      {
        id: "know-foundation",
        label: "Đã có kiến thức nền tảng và biết chơi",
        shortDesc: "Chơi được ván cờ hoàn chỉnh, muốn học thêm các đòn phối hợp chiến thuật"
      },
      {
        id: "know-experienced",
        label: "Đã có kinh nghiệm chơi, muốn nâng cao chiến thuật hoặc thi đấu",
        shortDesc: "Đã nắm vững cơ bản, muốn rèn chiến lược chuyên sâu và kỹ năng thi đấu giải"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     A. LỊCH HỌC TRONG TUẦN (THỨ HAI – THỨ SÁU)
     Lưu ý: Chỉ hiển thị các ca học đã được xác nhận chính thức.
     Khi trung tâm có khung giờ cố định trong tuần, thêm phần tử vào mảng weekdaySchedule.
     ------------------------------------------------------------------------ */
  weekdaySchedule: [],
  weekdayScheduleInfo: {
    title: "Lịch học trong tuần (Thứ Hai – Thứ Sáu)",
    statusLabel: "Xếp lớp theo trình độ LEVEL & đăng ký thực tế",
    description: "Các lớp học trong tuần (từ thứ Hai đến thứ Sáu, hình thức trực tiếp và trực tuyến) được trung tâm sắp xếp theo từng LEVEL và nhu cầu khung giờ thực tế của học viên. Quý phụ huynh vui lòng đăng ký kiểm tra trình độ đầu vào hoặc liên hệ qua Zalo để được thông báo lịch lớp trong tuần đang mở phù hợp nhất.",
    formValue: "Lịch trong tuần (Thứ 2 - Thứ 6): Cần tư vấn khung giờ theo LEVEL"
  },

  /* ------------------------------------------------------------------------
     B. LỊCH HỌC CUỐI TUẦN (THỨ BẢY & CHỦ NHẬT)
     ------------------------------------------------------------------------ */
  weekendSchedule: [
    {
      shiftId: "ca-1",
      period: "Buổi sáng",
      shiftName: "Ca 1",
      time: "08:30 – 10:00",
      duration: "90 phút",
      days: "Thứ 7 & Chủ Nhật",
      classesAvailable: "LEVEL 1 – LEVEL 6",
      mode: "Trực tiếp & Trực tuyến",
      status: "Đang nhận học viên",
      formValue: "Cuối tuần (T7/CN) - Sáng Ca 1: 08:30 - 10:00"
    },
    {
      shiftId: "ca-2",
      period: "Buổi sáng",
      shiftName: "Ca 2",
      time: "10:00 – 11:30",
      duration: "90 phút",
      days: "Thứ 7 & Chủ Nhật",
      classesAvailable: "LEVEL 1 – LEVEL 8",
      mode: "Trực tiếp & Trực tuyến",
      status: "Khung giờ nhiều học viên đăng ký",
      formValue: "Cuối tuần (T7/CN) - Sáng Ca 2: 10:00 - 11:30"
    },
    {
      shiftId: "ca-3",
      period: "Buổi chiều",
      shiftName: "Ca 3",
      time: "14:30 – 16:00",
      duration: "90 phút",
      days: "Thứ 7 & Chủ Nhật",
      classesAvailable: "LEVEL 1 – LEVEL 6",
      mode: "Trực tiếp & Trực tuyến",
      status: "Đang nhận học viên",
      formValue: "Cuối tuần (T7/CN) - Chiều Ca 3: 14:30 - 16:00"
    },
    {
      shiftId: "ca-4",
      period: "Buổi chiều",
      shiftName: "Ca 4",
      time: "16:00 – 17:30",
      duration: "90 phút",
      days: "Thứ 7 & Chủ Nhật",
      classesAvailable: "LEVEL 3 – LEVEL 8 & Lớp nâng cao",
      mode: "Trực tiếp & Trực tuyến",
      status: "Đang nhận học viên",
      formValue: "Cuối tuần (T7/CN) - Chiều Ca 4: 16:00 - 17:30"
    }
  ],

  /* ------------------------------------------------------------------------
     ĐỘI NGŨ HUẤN LUYỆN VIÊN CHÍNH THỨC (DỮ LIỆU CHUẨN BRIGHT CHESS)
     ------------------------------------------------------------------------ */
  coaches: [
    {
      id: "coach-mvc",
      name: "Mai Văn Chiến",
      initials: "MVC",
      position: "Founder – Trung tâm Cờ vua Bright Chess",
      isFounder: true,
      avatarUrl: "assets/maivanchien.jpg",
      watermark: "♔",
      experience: [
        "4 năm kinh nghiệm gia sư giáo dục tại eTeacher.",
        "Từng trực tiếp giảng dạy cờ vua tại Trung tâm Kapla và CLB Chess Master.",
        "Quản lý vận hành trung tâm."
      ],
      achievements: [],
      tags: []
    },
    {
      id: "coach-nnpq",
      name: "Nguyễn Ngọc Phương Quyên",
      initials: "NNPQ",
      position: "Huấn luyện viên Cờ vua",
      isFounder: false,
      avatarUrl: "assets/NGUUYENNGOCPHUONGQUYEN.jpg",
      watermark: "♕",
      experience: [
        "Có kinh nghiệm dạy cờ vua tại CVSG 1,5 năm."
      ],
      achievements: [
        {
          medal: "HCV",
          text: "Huy chương Vàng Đồng đội – Hội khỏe Phù Đổng Toàn quốc 2024."
        },
        {
          medal: "HCB",
          text: "Huy chương Bạc Cá nhân – Hội khỏe Phù Đổng Toàn quốc 2024."
        },
        {
          medal: "HCĐ",
          text: "Hạng III Cá nhân – Giải Vô địch Cờ vua Nhanh Cúp “Tài năng trẻ” Mở rộng lần thứ III (2018)."
        },
        {
          medal: "",
          text: "Đạt nhiều thành tích cấp Tỉnh."
        }
      ],
      tags: ["national"]
    },
    {
      id: "coach-npn",
      name: "Nguyễn Phương Ngân",
      initials: "NPN",
      position: "CEO – Huấn luyện viên Cờ vua",
      roleBadge: "CEO",
      isFounder: false,
      avatarUrl: "assets/NGUYENPHUONNGAN.jpg",
      watermark: "♘",
      experience: [
        "2 năm kinh nghiệm Huấn luyện viên tại CLB Chess Master.",
        "3 năm kinh nghiệm trợ giảng tại trường Tiểu học.",
        "Trực tiếp đào tạo học viên đạt thành tích cấp CLB, Thành phố."
      ],
      achievements: [
        {
          medal: "HCĐ",
          text: "Huy chương Đồng Cá nhân – Hội khỏe Phù Đổng Toàn quốc 2024."
        },
        {
          medal: "HCĐ",
          text: "Huy chương Đồng Đồng đội – Giải Cờ vua Trẻ Toàn quốc 2015."
        },
        {
          medal: "HCĐ",
          text: "Huy chương Đồng Cờ siêu chớp – Giải Cúp CLB Quốc gia."
        },
        {
          medal: "",
          text: "Đạt nhiều thành tích cấp Tỉnh, Thành phố."
        }
      ],
      tags: ["national", "elementary"]
    },
    {
      id: "coach-btv",
      name: "Bạch Triều Vĩ",
      initials: "BTV",
      position: "Huấn luyện viên Cờ vua",
      subtitle: "Vận động viên Cấp 2",
      isFounder: false,
      avatarUrl: "assets/BACHTRIEUVI.jpg",
      watermark: "♘",
      experience: [
        "2–3 năm kinh nghiệm Huấn luyện viên tại CLB Cờ vua Sài Gòn (CVSG) và CLB Chess Master.",
        "Trực tiếp đào tạo học viên đạt thành tích cấp CLB, Thành phố và Quốc gia."
      ],
      achievements: [
        {
          medal: "HCV",
          text: "Huy chương Vàng Bảng Challenger – Giải Cần Thơ ChessKid Mở rộng 2025."
        },
        {
          medal: "HCV",
          text: "Huy chương Vàng – Giải Cờ vua Đại học Ngân hàng TP.HCM."
        },
        {
          medal: "HCĐ",
          text: "Huy chương Đồng – Giải Cờ vua Trẻ Quốc gia 2025 (Bảng U20)."
        },
        {
          medal: "",
          text: "Đạt nhiều thành tích cấp Tỉnh."
        }
      ],
      tags: ["national"]
    }
  ],

  /* ------------------------------------------------------------------------
     BẢNG XẾP HẠNG HỌC VIÊN / GIẢI ĐẤU NỘI BỘ (ĐANG TẠM ẨN TRÊN GIAO DIỆN)
     Dữ liệu được giữ nguyên để kích hoạt lại trong tương lai
     ------------------------------------------------------------------------ */
  leaderboard: [
    {
      rank: 1,
      name: "Nguyễn Hoàng Minh Khang",
      age: 11,
      levelCode: "LEVEL 7",
      category: "level5-8",
      points: 1840,
      achievement: "Vô địch Bright Chess Cup • HCV cấp Quận",
      winStreak: "8,5 / 9 ván"
    },
    {
      rank: 2,
      name: "Trần Lê Bảo Châu",
      age: 9,
      levelCode: "LEVEL 5",
      category: "level5-8",
      points: 1725,
      achievement: "Á quân giải nội bộ • Kỳ thủ nữ xuất sắc",
      winStreak: "7,5 / 9 ván"
    },
    {
      rank: 3,
      name: "Lê Phúc Thịnh",
      age: 12,
      levelCode: "LEVEL 7",
      category: "level5-8",
      points: 1690,
      achievement: "Hạng Ba giải nội bộ • HCB cờ nhanh cấp trường",
      winStreak: "7,0 / 9 ván"
    },
    {
      rank: 4,
      name: "Võ Gia Khiêm",
      age: 6,
      levelCode: "LEVEL 2",
      category: "level1-4",
      points: 1580,
      achievement: "Quán quân bảng U6 khối Vỡ lòng",
      winStreak: "6,5 / 7 ván"
    },
    {
      rank: 5,
      name: "Đỗ Ngọc Thiên Ân",
      age: 8,
      levelCode: "LEVEL 4",
      category: "level1-4",
      points: 1545,
      achievement: "Học viên tiến bộ tiêu biểu",
      winStreak: "6,5 / 8 ván"
    },
    {
      rank: 6,
      name: "Phan Tuấn Kiệt",
      age: 13,
      levelCode: "LEVEL 8",
      category: "level5-8",
      points: 1520,
      achievement: "Top 5 giải Cờ vua trẻ TP. Hồ Chí Minh mở rộng",
      winStreak: "6,0 / 8 ván"
    },
    {
      rank: 7,
      name: "Huỳnh Mai Phương",
      age: 5,
      levelCode: "LEVEL 1",
      category: "level1-4",
      points: 1460,
      achievement: "Giải học viên tập trung & kỷ luật",
      winStreak: "5,5 / 7 ván"
    },
    {
      rank: 8,
      name: "Ngô Đức Duy",
      age: 7,
      levelCode: "LEVEL 3",
      category: "level1-4",
      points: 1435,
      achievement: "Giải Nhất bảng U8 khối Cơ bản",
      winStreak: "6,0 / 7 ván"
    },
    {
      rank: 9,
      name: "Bùi Khánh Ngân",
      age: 6,
      levelCode: "LEVEL 2",
      category: "level1-4",
      points: 1390,
      achievement: "Giải Nhì bảng U6 khối Vỡ lòng",
      winStreak: "5,0 / 7 ván"
    }
  ],

  /* ------------------------------------------------------------------------
     TIN TỨC & SỰ KIỆN (ĐANG TẠM ẨN TRÊN GIAO DIỆN)
     Dữ liệu được giữ nguyên để kích hoạt lại trong tương lai
     ------------------------------------------------------------------------ */
  newsArticles: [
    {
      id: "news-1",
      tag: "Giải đấu nội bộ",
      tagColor: "#D95D43",
      date: "Chủ Nhật hàng tuần • 08:30 – 11:30",
      title: "Giải đấu giao lưu cuối tuần: Bright Chess Weekend Cup – Rèn bản lĩnh thực chiến",
      excerpt: "Sân chơi định kỳ dành cho học viên từ LEVEL 1 đến LEVEL 8. Các em được trải nghiệm sử dụng đồng hồ thi đấu quốc tế, rèn tâm lý bình tĩnh và giao lưu kết bạn.",
      readTime: "3 phút đọc",
      content: `
        <p class="mb-4"><strong>Bright Chess Weekend Cup</strong> là hoạt động thi đấu giao lưu định kỳ được tổ chức tại cơ sở 945/31/4 Lê Khả Phiêu, Phường An Lạc, TP. Hồ Chí Minh dành cho học viên từ 4 tuổi trở lên.</p>
        <h4 class="font-bold text-lg mb-2 text-[#24452B] dark:text-[#E5C158]">Vì sao trẻ nên tham gia giải đấu giao lưu cuối tuần?</h4>
        <ul class="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Áp dụng kiến thức vào thực tế:</strong> Giúp học viên chuyển hóa bài học về khai cuộc, đòn chiến thuật và tàn cuộc thành kỹ năng xử lý trên bàn cờ.</li>
          <li><strong>Làm quen áp lực thời gian:</strong> Học viên thực hành sử dụng đồng hồ thi đấu tiêu chuẩn quốc tế.</li>
          <li><strong>Văn hóa thi đấu văn minh:</strong> Sau mỗi ván đấu, huấn luyện viên cùng học viên phân tích những nước đi hay và điểm cần rút kinh nghiệm.</li>
        </ul>
        <p>Phụ huynh có thể đăng ký trực tiếp tại quầy lễ tân hoặc nhắn tin qua Zalo <strong>035 256 2044</strong>.</p>
      `
    },
    {
      id: "news-2",
      tag: "Hoạt động học viện",
      tagColor: "#E5C158",
      date: "Tin hoạt động",
      title: "Học viên Bright Chess tự tin tham gia giải Cờ vua trẻ cấp Thành phố",
      excerpt: "Các học viên thuộc khối Trung cấp và Nâng cao đã có dịp cọ xát, thể hiện bản lĩnh và tinh thần thi đấu kỷ luật tại sân chơi cấp Thành phố.",
      readTime: "4 phút đọc",
      content: `
        <p class="mb-4">Trung tâm Cờ vua Bright Chess chúc mừng các học viên thuộc khối <strong>Trung cấp (LEVEL 5 – LEVEL 6)</strong> và <strong>Nâng cao & Thi đấu (LEVEL 7 – LEVEL 8)</strong> đã hoàn thành kỳ thi đấu Cờ vua trẻ cấp Thành phố.</p>
        <h4 class="font-bold text-lg mb-2 text-[#24452B] dark:text-[#E5C158]">Dấu ấn từ sự kiên trì và kỷ luật</h4>
        <p class="mb-3">Đằng sau mỗi ván đấu là quá trình rèn luyện đều đặn, những buổi phân tích biên bản trên Smart TV cùng đội ngũ huấn luyện viên và sự đồng hành của phụ huynh.</p>
        <p>Nhiều em lần đầu tham gia giải đấu lớn nhưng đã thể hiện phong thái điềm tĩnh, tuân thủ luật FIDE và thi đấu tập trung – đúng với tinh thần <strong>“THINK BRIGHTER, MOVE BETTER – MỘT NƯỚC CỜ, VẠN TƯ DUY”</strong>.</p>
      `
    },
    {
      id: "news-3",
      tag: "Cẩm nang phụ huynh",
      tagColor: "#3D7A49",
      date: "Góc giáo dục tư duy",
      title: "Cẩm nang cùng con học cờ vua: 5 cách đồng hành giúp trẻ hình thành thói quen tư duy",
      excerpt: "Làm thế nào để phụ huynh chưa biết chơi cờ vua vẫn có thể đồng hành, khích lệ con rèn luyện tính kiên nhẫn và khả năng tập trung tại nhà?",
      readTime: "5 phút đọc",
      content: `
        <p class="mb-4">Nhiều phụ huynh chia sẻ với Bright Chess rằng: <em>“Ba mẹ không biết chơi cờ vua thì làm sao kèm con ở nhà?”</em>. Thực tế, sự đồng hành tốt nhất của cha mẹ nằm ở việc xây dựng thói quen tư duy tích cực:</p>
        <ol class="list-decimal pl-5 space-y-2 mb-4">
          <li><strong>Hỏi con về “Nước cờ tâm đắc nhất”:</strong> Sau mỗi buổi học 90 phút, hãy khuyến khích con chia sẻ lại một đòn chiến thuật mới học.</li>
          <li><strong>Khen ngợi quá trình suy nghĩ thay vì chỉ chú trọng kết quả thắng thua:</strong> Khi con ngồi suy nghĩ kỹ cho một nước cờ khó, hãy ghi nhận sự kiên nhẫn đó.</li>
          <li><strong>Duy trì 15 phút giải thế cờ mỗi tối:</strong> Thay vì sử dụng thiết bị điện tử thụ động, vài bài tập cờ thế mỗi ngày giúp trẻ rèn luyện sự tập trung.</li>
          <li><strong>Tạo góc bàn cờ tại nhà:</strong> Một bộ bàn cờ đặt sẵn ở góc học tập sẽ khuyến khích trẻ chủ động bày cờ và suy ngẫm.</li>
          <li><strong>Duy trì môi trường giao lưu lành mạnh:</strong> Việc gặp gỡ thầy cô và bạn bè cùng sở thích tại trung tâm giúp trẻ tự tin hơn trong giao tiếp.</li>
        </ol>
      `
    }
  ]
};
