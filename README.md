# ♟️ Website Trung tâm Cờ vua Bright Chess 

> **Khẩu hiệu thương hiệu:** *"THINK BRIGHTER, MOVE BETTER – MỘT NƯỚC CỜ, VẠN TƯ DUY"*  
> **Độ tuổi tuyển sinh:** Dành cho trẻ từ 4 tuổi trở lên  
> **Hình thức đào tạo:** Học trực tiếp tại trung tâm & học trực tuyến (90 phút/buổi • 02 buổi/tuần), Học trực tuyến kèm 1vs1 , học trực tuyến theo nhóm, đào tạo thi đấu chuyên nghiệp.

Website đã deploy tại : https://bright-chess.vercel.app/#trang-chu 
Cap nhat day du thong tin cua dan hlv
Con chinh sua them nhieu nua
---

## 1. Cấu trúc dự án

```text
d:\Web Trung Tâm Cờ Vua Bright Chess\
├── index.html                   # Giao diện chính hoàn chỉnh (Responsive Mobile-First & Multi-view)
├── server.js                    # Máy chủ HTTP tĩnh chạy tại cổng 3000 (truy cập trên máy tính & điện thoại)
├── css/
│   └── styles.css               # Hệ thống Design Tokens dịu mắt, Dark Mode, hiệu ứng chuyển động
├── js/
│   ├── data.js                  # Dữ liệu cấu hình (Lộ trình LEVEL 1 -> LEVEL 8, Lịch học, HLV, Feature Flags)
│   └── app.js                   # Logic tương tác (Bộ lọc 2 tiêu chí, Stepper LEVEL, Lịch học, Form đăng ký)
├── assets/
│   └── LOGO.png                 # Logo chính thức của Trung tâm Cờ vua Bright Chess
└── README.md                    # Hướng dẫn sử dụng & tùy chỉnh
```

---

## 2. Cách chạy website trên trình duyệt

1. **Chạy qua máy chủ Node.js tích hợp sẵn:**
   ```powershell
   node server.js
   ```
   Sau đó mở trình duyệt tại địa chỉ `http://localhost:3000`.
2. **Hoặc mở trực tiếp:** Nhấp đúp chuột vào file `index.html`.

---

## 3. Cách tùy chỉnh dữ liệu (`js/data.js`)

Toàn bộ dữ liệu động và cấu hình hiển thị được quản lý tập trung tại `js/data.js`:
- **`features.enableLeaderboardAndNews`**: Đặt `false` để tạm ẩn trang Bảng xếp hạng & Tin tức; đổi thành `true` khi cần hiển thị công khai trở lại.
- **`roadmapStages`**: Chỉnh sửa nội dung 4 giai đoạn đào tạo và chuẩn đầu ra từ `LEVEL 1` đến `LEVEL 8`.
- **`courseAdvisor`**: Cấu hình bộ lọc gợi ý lộ trình theo 2 tiêu chí độc lập (Độ tuổi học viên & Mức độ hiểu biết cờ vua hiện tại).
- **`weekdaySchedule` & `weekendSchedule`**: Quản lý riêng biệt lịch học trong tuần (Thứ 2 – Thứ 6) và lịch học cuối tuần (Thứ 7 & Chủ Nhật).
- **`coaches`**: Cập nhật thông tin, kinh nghiệm và thành tích của đội ngũ huấn luyện viên.
