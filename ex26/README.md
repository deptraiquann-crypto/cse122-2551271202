# CSE122 – Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

Biểu mẫu "Đăng ký Câu lạc bộ Lập trình Web" xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**,
có kiểm tra dữ liệu bằng JavaScript và giao diện responsive.

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex26/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Cách chạy

1. Mở `ex26/index.html` bằng trình duyệt (cần Internet để nạp Bootstrap và font từ CDN).
2. Hoặc dùng VS Code + Live Server: chuột phải `index.html` → *Open with Live Server*.

## Tính năng

| Thành phần | Mô tả |
|---|---|
| Card | `.card.club-card.shadow-sm.mx-auto`, header xanh lá `.bg-success.fg-contrast-success.fw-bold.fs-lg`, thân `.card-body.p-7` |
| Lưới form | `form.row.g-5` + `md:col-6` (2 cột từ ≥ 768px) và `col-12` cho mục dài |
| Trường nhập | `.form-field` + `label.form-label.fw-semibold` + `.form-control` |
| Danh sách Lớp | `<select class="form-control">`: 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1 |
| Kỹ năng yêu thích | 3 radio `.radio` nằm ngang (`d-flex flex-wrap gap-7`), mặc định HTML5 / CSS3 |
| Mục tiêu tham gia | `textarea.form-control` 3 dòng |
| Cam kết | checkbox `.check` (mặc định chọn, bắt buộc) |
| Nút bấm | "Nhập lại" `btn-solid theme-secondary`, "Đăng ký ngay" `btn-solid theme-success` |
| Thông báo | `#ketQua` (`alert theme-success`), ẩn sẵn bằng `d-none` |
| Kiểm tra hợp lệ | `data-bs-validate` (tô viền đỏ qua `:user-invalid`, không dùng `.was-validated`) |

## Hành vi JavaScript (`js/script.js`)

- Gửi form: `e.preventDefault()` để không tải lại trang, rồi gọi `checkValidity()`.
- Hợp lệ → ghi vào `#ketQua`:
  `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …` và bỏ lớp `d-none`.
- Không hợp lệ → hiện cảnh báo của trình duyệt (`reportValidity()`), giữ hộp kết quả ẩn.
- Bấm **Nhập lại** → ẩn hộp thông báo và xóa nội dung.
- Mã nguồn viết theo ES6+: `const`/`let`, arrow function, template literal (không dùng `var`).

## Giao diện responsive (`css/style.css`)

| Màn hình | Hành vi |
|---|---|
| ≥ 768px | Hai cột cho Họ tên/Mã SV và Email/Lớp; nút căn phải |
| < 768px | Các cột xếp chồng; giảm padding thân card; hai nút rộng 100%, "Đăng ký ngay" nằm trên |
| < 480px | Giảm cỡ chữ và lề container; ba radio xếp dọc cho dễ bấm |

Ngoài ra có `:focus-visible` cho bàn phím và tôn trọng `prefers-reduced-motion`.

## Phông chữ

```css
font-family: "Noto Serif", "Times New Roman", serif;
```

Áp dụng cho `body` và cả `input`, `select`, `textarea`, `button` (các thành phần này
không tự kế thừa font). Noto Serif nạp từ Google Fonts; nếu offline sẽ dùng
Times New Roman hoặc serif mặc định.

## Quy chuẩn nộp bài

- Tên thư mục và tệp: tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.
- Không dùng tên tiếng Việt như `bai26`, `anh`, `trang-chu`.
- Không có ảnh ngoài nên không cần thư mục `images/`.
- Thứ tự nạp: Bootstrap CSS → `css/style.css` trong `<head>`; Bootstrap JS (module) → `js/script.js` trước `</body>`.

## Danh sách kiểm tra trước khi nộp

- [ ] Đổi tên thư mục gốc thành `cse122-<mã sinh viên>`
- [ ] Có đủ `ex26/index.html`, `ex26/css/style.css`, `ex26/js/script.js`
- [ ] Mở trang, bấm "Đăng ký ngay" với dữ liệu hợp lệ → hiện thông báo xanh lá
- [ ] Để trống Họ tên rồi gửi → không hiện thông báo thành công
- [ ] Bấm "Nhập lại" → thông báo biến mất
- [ ] Thu nhỏ cửa sổ < 768px → form xếp một cột
