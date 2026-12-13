# cse122-mssv — Bài tập CSE122

Repository nộp bài môn CSE122. Mỗi bài là một thư mục `exNN`.

## Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Nâng cấp bài hiệu ứng ảnh từ **IE Filter** cũ sang chuẩn **CSS3 Filter & Transform** hiện đại, kèm bộ lọc **SVG** cho hiệu ứng gợn sóng.

- **Độ khó:** Nâng cao · **Thời lượng:** 45 phút
- **Trọng tâm:** `filter` (grayscale, invert, drop-shadow, blur, opacity), `transform` (`scaleX(-1)`, `scaleY(-1)`), `<svg><filter id="song">`, `background-clip: text`, `mask-image`.

### Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex20/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        └── hoahong.gif
```

| Tệp | Vai trò |
|---|---|
| `ex20/index.html` | Trang chính: khung ảnh, 13 nút, bộ lọc SVG `#song`, đoạn JS nhỏ đổi hiệu ứng |
| `ex20/css/style.css` | Toàn bộ CSS, nạp bằng `<link rel="stylesheet" href="css/style.css">` |
| `ex20/images/hoahong.gif` | Ảnh dùng trong bài, gọi bằng đường dẫn tương đối `images/hoahong.gif` |

### Đối chiếu với đề bản cũ

| Đề bản cũ | Bài nộp |
|---|---|
| `bai20.html` | `ex20/index.html` |
| `Anh/Bai20/hoahong.gif` | `ex20/images/hoahong.gif` |
| CSS trong `<style>` | `ex20/css/style.css` |

### Cách chạy

1. Giải nén, mở `ex20/index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari).
2. Không cần cài đặt hay máy chủ. Có thể dùng Live Server của VS Code nếu muốn tự tải lại khi sửa.

### Yêu cầu đã đáp ứng

**Khung trưng bày `.khung-anh`**
- Nền `#1c2226`, bo góc `12px`.
- Hiển thị ảnh `images/hoahong.gif`.
- Dòng chữ *“Special For You”* in nghiêng, vàng ánh kim bằng `linear-gradient` + `background-clip: text`.

**Thanh điều khiển `.thanh-nut` — 13 nút**
Gray · Xray · Invert · Flip H · FlipV · Glow · Shadow · Bold Shadow · DropShadow · Blur · Wave · Mask · Alpha

**Tương tác**
- Mặc định nút **Gray** được chọn (`grayscale(1)`).
- Bấm nút nào, nút đó sáng xanh `#0d6efd`, ảnh chuyển hiệu ứng tương ứng với `transition` mượt (0,5 giây).
- Nút dùng `aria-pressed` để trình đọc màn hình biết nút đang chọn.

### Bảng 13 hiệu ứng

| Nút | Class trên ảnh | Kỹ thuật CSS |
|---|---|---|
| Gray | `hieu-ung-gray` | `filter: grayscale(1)` |
| Xray | `hieu-ung-xray` | `grayscale(1) invert(1) contrast(1.2)` |
| Invert | `hieu-ung-invert` | `filter: invert(1)` |
| Flip H | `hieu-ung-fliph` | `transform: scaleX(-1)` |
| FlipV | `hieu-ung-flipv` | `transform: scaleY(-1)` |
| Glow | `hieu-ung-glow` | hai lớp `drop-shadow` vàng, không lệch |
| Shadow | `hieu-ung-shadow` | `drop-shadow(5px 5px 3px …)` |
| Bold Shadow | `hieu-ung-bold-shadow` | hai `drop-shadow` đậm, blur 0 |
| DropShadow | `hieu-ung-dropshadow` | `drop-shadow(10px 10px 8px #ff4d6d)` |
| Blur | `hieu-ung-blur` | `filter: blur(4px)` |
| Wave | `hieu-ung-wave` | `filter: url(#song)` (SVG `feTurbulence` + `feDisplacementMap`, có hoạt họa) |
| Mask | `hieu-ung-mask` | `mask-image: radial-gradient(...)` |
| Alpha | `hieu-ung-alpha` | `opacity: 0.5` |

### Responsive

| Màn hình | Hành vi |
|---|---|
| ≥ 1200px | Khung ảnh rộng tối đa 480px |
| 769 – 1199px | Khung ảnh 420px, nút xếp nhiều hàng, tự xuống dòng (`flex-wrap`) |
| ≤ 768px | Giảm khoảng cách và đệm nút |
| ≤ 480px | Nút chia lưới 3 cột, ảnh co theo khung (`max-width: 100%`) |
| ≤ 340px | Nút chia lưới 2 cột |

Các điểm chung: `<meta name="viewport">`, cỡ chữ dùng `clamp()`, nút cao tối thiểu 40px dễ chạm, viền focus rõ khi dùng bàn phím, tôn trọng `prefers-reduced-motion`.

### Lưu ý khi dùng và nộp bài

- **Đổi tên thư mục gốc:** `cse122-mssv` là tên tạm, đổi thành `cse122-<mã sinh viên>` (chữ thường). Ví dụ mã `se123456` → `cse122-se123456`.
- **Thay ảnh:** `images/hoahong.gif` trong gói là ảnh vẽ mẫu để trang chạy được. Chép ảnh hoa hồng thật của đề vào đúng đường dẫn, giữ nguyên tên `hoahong.gif`.
- **Tên thư mục, tệp:** tiếng Anh, chữ thường, không dấu cách, không dùng `bai20`, `anh`...
- **Wave:** `filter: url(#song)` cần phần tử `<svg>` chứa `<filter id="song">` nằm trong cùng trang HTML, nên không tách ra tệp khác.
- Hiệu ứng Wave không chuyển mượt được vì `url()` không nội suy được. Các hiệu ứng còn lại có `transition`.

### Danh sách kiểm tra trước khi nộp

- [ ] Thư mục gốc là `cse122-<mã sinh viên>`, có thư mục `ex20/`
- [ ] Có đủ `index.html`, `css/style.css`, `images/`
- [ ] Đã thay `hoahong.gif` bằng ảnh thật
- [ ] Mở trang: mặc định Gray sáng xanh; bấm đủ 13 nút đều đổi hiệu ứng
- [ ] Thu nhỏ cửa sổ về cỡ điện thoại, bố cục không vỡ
- [ ] Không còn đường dẫn tuyệt đối hay `bai20.html`, `Anh/Bai20/`
