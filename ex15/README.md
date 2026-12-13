# cse122-2551271202

Kho bài tập môn **CSE122 – Lập trình tương tác với JavaScript**.
Mỗi bài nằm trong một thư mục `exNN` riêng.

## Description

**ex15 – Máy tính bỏ túi đơn giản (Calculator)**: ứng dụng máy tính chạy hoàn toàn
trên trình duyệt, không dùng ảnh ngoài.

- Màn hình 2 dòng: biểu thức đang nhập (`.phep-tinh`) và kết quả cỡ lớn 34px (`.ket-qua`).
- Bàn phím lưới 4 cột × 5 hàng, nút `0` chiếm 2 cột (`grid-column: span 2`).
- Hỗ trợ `+`, `−`, `×`, `÷`, `%`, ngoặc `( )`, số thập phân, nút `C` và `=`.
- Tính biểu thức **an toàn** bằng bộ phân tích cú pháp tự viết, không dùng `eval()`.
- Hiển thị kết quả tạm thời ngay khi đang nhập, báo "Lỗi" khi chia cho 0.
- Dùng được bằng bàn phím: số, `+ - * /`, `Enter`, `Backspace`, `Esc`.
- Responsive: thân máy co theo màn hình dưới 768px và 480px.

## Cấu trúc thư mục

```
cse122-2551271202/
├── README.md
└── ex15/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Installation / Usage

1. Tải hoặc clone repository:
   ```
   git clone https://github.com/<username>/cse122-2551271202.git
   ```
2. Mở tệp `ex15/index.html` bằng trình duyệt (Chrome, Edge, Firefox).
3. Bấm phím trên màn hình hoặc dùng bàn phím để nhập phép tính, bấm `=` để xem kết quả.

Không cần cài thêm thư viện hay chạy máy chủ.

## Technologies

- HTML5 – cấu trúc trang
- CSS3 – CSS Grid (`repeat(4, 1fr)`), media query responsive
- JavaScript (ES6) – xử lý sự kiện, phân tích và tính biểu thức

## Demo

![Demo máy tính](ex15/images/demo.png)

## Author

- Sinh viên: *[Họ và tên]*
- Mã sinh viên: **2551271202**
- Môn học: CSE122
