# cse122-msv — Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Bài tập thuộc Chương 3 (CSS3 hiện đại — Bố cục & hiệu ứng nâng cao). Trang minh họa kỹ thuật Dark / Light Theme bằng biến CSS, nút gạt (toggle switch) bằng JavaScript và hiệu ứng chuyển màu mượt bằng `transition`.

> **Trước khi nộp:** đổi tên thư mục gốc `cse122-msv` thành `cse122-<mã sinh viên>` (chữ thường, ví dụ `cse122-22012345`).

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex22/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

| Tệp | Vai trò |
|---|---|
| `ex22/index.html` | Trang chính; nạp CSS trong `<head>`, nạp JS trước `</body>` |
| `ex22/css/style.css` | Toàn bộ CSS: biến màu, nút gạt, thẻ nội dung, responsive |
| `ex22/js/script.js` | Toàn bộ JavaScript: bật/tắt class `.toi`, lưu lựa chọn |

Bài không dùng ảnh ngoài nên không có thư mục `images/`.

## Yêu cầu đã thực hiện

1. **Biến màu CSS (Custom Properties)**
   - Chế độ Sáng khai báo trong `:root`: `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
   - Chế độ Tối ghi đè trong `body.toi`: `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
2. **Thanh đầu trang `.thanh-dau`**: tiêu đề "Chế độ Tối / Sáng" bên trái; nút gạt hình viên thuốc `.cong-gat` (64px × 32px) bên phải, có chấm tròn trắng trượt khi bật/tắt.
3. **Ba thẻ nội dung** giải thích: Biến CSS, Chuyển đổi bằng JavaScript, Chuyển màu mượt.
4. **Dòng trạng thái** cuối trang, tự cập nhật: "Đây là giao diện ở chế độ TỐI / SÁNG (đang bật)."
5. **Chuyển màu mượt**: `transition` 0.4s cho nền, chữ, viền, nút gạt và chấm tròn.

## Chi tiết kỹ thuật

- **Font chữ:** `font-family: "Noto Serif", "Times New Roman", serif;` — nạp Noto Serif từ Google Fonts, nếu không tải được sẽ dùng Times New Roman.
- **Cách đổi giao diện:** JavaScript bật/tắt class `toi` trên `<body>`; vì các màu đều dùng `var(--...)` nên mọi thành phần tự đổi theo.
- **Lưu lựa chọn:** lưu vào `localStorage`; lần đầu vào trang sẽ theo cài đặt Sáng/Tối của hệ điều hành (`prefers-color-scheme`).
- **Truy cập (a11y):** nút gạt là `<button role="switch">` có `aria-checked`, dùng được bằng bàn phím (Tab, Enter/Space), có viền focus rõ; tôn trọng `prefers-reduced-motion`.

## CSS responsive

| Màn hình | Điều chỉnh |
|---|---|
| ≥ 1200px | Nội dung rộng tối đa 1040px, căn giữa |
| ≤ 768px (tablet) | Giảm padding, tiêu đề 1.3rem |
| ≤ 480px (điện thoại) | Chữ nhỏ hơn, padding thẻ gọn, tiêu đề 1.15rem; nút gạt giữ nguyên 64×32 và không bị co |

Bố cục dùng `flexbox`, `box-sizing: border-box` và `max-width`, nên không bị cuộn ngang trên màn hình nhỏ.

## Cách chạy

Mở trực tiếp `ex22/index.html` bằng trình duyệt (không cần cài đặt hay server). Nhấn nút gạt ở góc phải thanh đầu trang để chuyển đổi Sáng / Tối.

## Quy tắc đặt tên đã tuân thủ

- Thư mục và tệp bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.
- Không dùng `bai22`, `anh`, `hinh-anh`, `trang-chu`.
- CSS ở `css/style.css`, JavaScript ở `js/script.js`, không viết trong `<style>` hay `<script>` nội tuyến.
