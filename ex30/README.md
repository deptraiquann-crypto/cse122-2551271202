# Bài 30 — Bảng điều khiển quản trị Admin Dashboard

**Môn học:** CSE122 — Thiết kế giao diện Web
**Chương 4:** Thiết kế giao diện Responsive với Bootstrap 6
**Chủ đề:** Bố cục Admin Dashboard hoàn chỉnh (Sidebar, Stat Cards, Progress & List Group)

## 1. Mô tả

Trang "Bảng điều khiển quản trị — CSE.TLU Admin" toàn màn hình, xây dựng bằng **Bootstrap 6.0.0-alpha.2** (nạp từ CDN), gồm:

- **Thanh bên trái (sidebar)** rộng 230px: tiêu đề *CSE.TLU Admin* và menu dọc 4 mục (Tổng quan đang chọn, Sinh viên, Bài tập, Báo cáo).
- **Khu vực nội dung chính:**
  - Thanh tiêu đề "Bảng điều khiển học phần Web" cùng nút *+ Thêm bài tập*.
  - 4 thẻ chỉ số thống kê (Sinh viên 128, Đã nộp 96, Chưa nộp 32, Điểm TB 7.8), mỗi thẻ có thanh tiến độ cao 6px.
  - Khối *Tiến độ theo chương* dạng `list-group` với 4 huy hiệu trạng thái.

Giao diện: nền trang **trắng xanh nhạt** (`#eaf4fb`), các box chính (thẻ, danh sách) nền **trắng**, font chữ `"Noto Serif", "Times New Roman", serif`.

## 2. Cấu trúc thư mục nộp bài

```
cse122-<mã sinh viên>/
└── ex30/
    ├── index.html
    └── css/
        └── style.css
```

- `index.html`: trang chính của bài.
- `css/style.css`: toàn bộ CSS tự viết (font, màu nền, sidebar 230px, thanh tiến độ 6px, responsive).
- Bài không dùng ảnh ngoài nên không có thư mục `images/`.
- Tên thư mục, tệp: tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.

## 3. Các lớp Bootstrap 6 chính

| Khu vực | Lớp sử dụng | Ghi chú |
|---|---|---|
| Khung toàn màn hình | `container-fluid px-0` > `row g-0 min-vh-100` | Cao tối thiểu 100vh, không khe hở giữa 2 cột |
| Sidebar | `aside.sidebar.bg-inverse.fg-white.p-5` | `.sidebar { width: 230px; }` trong `style.css` |
| Menu dọc | `nav flex-column gap-1`, `nav-link w-100 justify-content-start` | Mục đang chọn: `active bg-primary fg-white rounded` + `aria-current="page"` |
| Nội dung | `main.col.p-7` | Tự co giãn chiếm phần còn lại |
| Thẻ KPI | `row g-5` + 4 × `md:col-3` > `card shadow-sm border-0 h-100` | 4 cột từ 768px, dưới đó mỗi thẻ 1 hàng |
| Thanh tiến độ | `progress` > `progress-bar theme-*` | `role="progressbar"`, `aria-valuenow`, chiều cao 6px |
| Danh sách | `list-group list-group-flush` | Mỗi dòng có `badge theme-*` bên phải |

Lưu ý Bootstrap 6: đổi màu bằng `theme-*` (không còn `btn-primary`, `text-bg-*`); dùng `bg-inverse`, `fg-white`, `fg-opacity-50` thay cho `bg-dark`, `text-white`, `text-white-50`.

## 4. Responsive

| Kích thước màn hình | Hiển thị |
|---|---|
| ≥ 768px | Sidebar 230px bên trái, 4 thẻ KPI cùng một hàng |
| < 768px | Sidebar xếp lên trên toàn chiều rộng, menu chuyển thành hàng ngang; mỗi thẻ KPI chiếm 1 hàng; tiêu đề và nút tự xuống dòng |
| < 992px | Giảm khoảng đệm vùng nội dung cho gọn |

## 5. JavaScript

Bài chỉ nạp thư viện Bootstrap 6 dạng module ES (`<script type="module">`), không có mã JavaScript tự viết. Nếu bổ sung về sau, viết theo phong cách ES6+ (`const`/`let`, arrow function, không dùng `var`).

## 6. Cách chạy

1. Mở thư mục `ex30/` bằng VS Code.
2. Mở `index.html` bằng Live Server (hoặc trình duyệt). Cần kết nối Internet để tải Bootstrap và font Noto Serif từ CDN.
3. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục responsive.

## 7. Công nghệ

HTML5 · CSS3 · Bootstrap 6.0.0-alpha.2 · Google Fonts (Noto Serif)
