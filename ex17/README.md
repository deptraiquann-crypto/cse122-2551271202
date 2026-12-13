# CSE122 – Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

> **Lưu ý trước khi nộp:** đổi tên thư mục gốc `cse122-msv` thành `cse122-<mã sinh viên>` (chữ thường, ví dụ `cse122-2251172001`).

## 1. Giới thiệu

Trang **"Đăng ký tài khoản"** gồm 4 trường dữ liệu, được kiểm tra hoàn toàn ở phía trình duyệt (client-side validation) bằng JavaScript thuần, không dùng thư viện ngoài và không dùng ảnh ngoài.

- Độ khó: Nâng cao · Thời lượng: 45 phút
- Trọng tâm: kiểm tra đầu vào, biểu thức chính quy (RegExp) cho Email, đối chiếu mật khẩu nhập lại, phản hồi trực quan bằng viền xanh/đỏ.

## 2. Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex17/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

| Tệp | Vai trò |
|---|---|
| `ex17/index.html` | Trang chính; nạp CSS trong `<head>`, nạp JS trước `</body>` |
| `ex17/css/style.css` | Toàn bộ CSS, gồm cả phần responsive |
| `ex17/js/script.js` | Toàn bộ JavaScript kiểm tra dữ liệu |

Tên thư mục/tệp đều bằng tiếng Anh, chữ thường, không dấu cách, đúng quy chuẩn nộp bài.

## 3. Quy tắc kiểm tra

| Trường | Điều kiện hợp lệ | Ví dụ thông báo lỗi |
|---|---|---|
| Họ và tên | Không trống, tối thiểu 2 ký tự (đã `trim`) | ✗ Họ và tên không được để trống |
| Email | Có `@`, có tên người dùng, có tên miền và đuôi, khớp RegExp | ✗ Email không hợp lệ (thiếu tên miền) |
| Mật khẩu | Tối thiểu 6 ký tự | ✗ Mật khẩu phải có ít nhất 6 ký tự |
| Xác nhận mật khẩu | Không rỗng và trùng khớp chính xác với Mật khẩu | ✗ Mật khẩu xác nhận không khớp |

RegExp Email sử dụng:

```js
/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/
```

## 4. Phản hồi trực quan

| Trạng thái | Ô `<input>` | Dòng thông báo |
|---|---|---|
| Lỗi (`.loi`) | Viền `2px solid #dc2626`, nền `#fef2f2` | Chữ đỏ `#dc2626`: `✗ [lý do lỗi]` |
| Hợp lệ (`.ok`) | Viền `2px solid #16a34a`, nền `#ffffff` | Chữ xanh `#16a34a`: `✓ Hợp lệ` |

Thông số giao diện: nền trang `#fff7ed`; khung `form.thedk` rộng tối đa 560px, nền trắng, viền `#fed7aa`, bo góc 12px; nút Đăng ký nền `#c2410c`, chữ trắng, rộng 100%, bo góc 8px.

## 5. Cách hoạt động

1. **Khi gõ (`input` event):** chỉ kiểm tra ô đang gõ. Nếu đang sửa Mật khẩu mà ô Xác nhận đã có nội dung thì ô Xác nhận được kiểm tra lại.
2. **Khi bấm Đăng ký (`submit` event):** `preventDefault()`, kiểm tra cả 4 ô, đưa con trỏ vào ô lỗi đầu tiên. Nếu tất cả hợp lệ sẽ hiện thông báo "Đăng ký thành công".
3. Form dùng thuộc tính `novalidate` để tắt bong bóng báo lỗi mặc định của trình duyệt, nhờ đó giao diện báo lỗi do JavaScript điều khiển hoàn toàn.

## 6. Responsive

| Điểm ngắt | Điều chỉnh |
|---|---|
| Mặc định (máy tính) | Khung `max-width: 560px`, căn giữa |
| `≤ 768px` (máy tính bảng) | Giảm khoảng đệm quanh trang |
| `≤ 480px` (điện thoại) | Khung gần full chiều rộng, giảm padding, tiêu đề 22px; ô nhập giữ `16px` để iOS không tự phóng to |
| `≤ 320px` | Thu gọn thêm padding và cỡ chữ tiêu đề |

Ngoài ra: dùng `box-sizing: border-box`, thẻ `<meta name="viewport">`, `prefers-reduced-motion` và `:focus-visible` cho nút.

## 7. Cách chạy

Không cần cài đặt hay máy chủ. Mở `ex17/index.html` bằng trình duyệt (Chrome, Edge, Firefox…). Có thể dùng Live Server của VS Code.

## 8. Danh sách kiểm thử gợi ý

| Dữ liệu nhập | Kết quả mong đợi |
|---|---|
| Họ tên `Nguyễn Văn An` | ✓ Hợp lệ |
| Họ tên `A` hoặc để trống | ✗ báo lỗi |
| Email `an.nv@` | ✗ thiếu tên miền |
| Email `an.nv` | ✗ thiếu ký tự @ |
| Email `an.nv@tlu.edu.vn` | ✓ Hợp lệ |
| Mật khẩu `123` | ✗ ít nhất 6 ký tự |
| Mật khẩu `123456`, xác nhận `123457` | ✗ không khớp |
| Mật khẩu `123456`, xác nhận `123456` | ✓ Hợp lệ |
| Bấm Đăng ký khi mọi ô đều hợp lệ | Hiện "Đăng ký thành công" |

## 9. Công nghệ

HTML5 · CSS3 (Flexbox, media query) · JavaScript ES5 thuần (DOM, sự kiện, RegExp).
