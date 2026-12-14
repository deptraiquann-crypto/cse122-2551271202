# CSE122 — Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Bài làm môn CSE122, Chương 3: CSS3 Hiện đại — Bố cục & Hiệu ứng nâng cao.

## Mô tả

Trang `ex24/index.html` hiển thị **Bảng giá khoá học** gồm 3 gói, viết bằng HTML + CSS thuần (không dùng Bootstrap, không dùng ảnh ngoài).

| Gói | Nhãn | Giá | Quyền lợi | Nút |
|---|---|---|---|---|
| Starter | CƠ BẢN | 0 đ | 12 bài HTML/CSS · Video hướng dẫn · Hỗ trợ qua email | Bắt đầu |
| Pro | PHỔ BIẾN NHẤT | 499 k/tháng | 30 bài HTML/CSS/JS · Bootstrap 6 · Chấm bài + phản hồi · Hỗ trợ 1-1 | Đăng ký ngay |
| Team | NÂNG CAO | 1.2 tr/tháng | Mọi quyền lợi gói Pro · Dự án nhóm · Mentor riêng | Liên hệ |

> Nội dung gói Pro theo đề cập nhật ngày 10/12/2026 (“Bootstrap 6”).

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex24/
    ├── index.html
    └── css/
        └── style.css
```

Tên thư mục/tệp viết thường, tiếng Anh, không dấu cách. Đổi `sv000000` thành mã sinh viên thật trước khi nộp.

## Kỹ thuật chính

- **Lưới 3 cột:** `.pricing { display: grid; grid-template-columns: repeat(3, 1fr); }`.
- **Ba thẻ cao bằng nhau:** `align-items: stretch` (mặc định của grid).
- **Nút thẳng hàng ở đáy:** `.plan` là Flexbox dọc (`flex-direction: column`), danh sách quyền lợi `.features { flex: 1 }`.
- **Làm nổi bật gói giữa (`.plan.hot`):**
  - viền `2px solid #4f46e5`
  - `transform: translateY(-10px)`
  - đổ bóng `rgba(79, 70, 229, 0.22)`
- **Nút gói Pro:** nền `#4f46e5`, chữ trắng.
- **Font:** `font-family: "Noto Serif", "Times New Roman", serif;`

## Responsive

| Độ rộng | Hành vi |
|---|---|
| > 992px | 3 cột, khoảng cách 24px |
| ≤ 992px | 3 cột, thu nhỏ khoảng cách và padding |
| ≤ 768px | **1 cột**, thẻ rộng tối đa 420px căn giữa, **bỏ `translateY`** của gói Pro |

## Cách chạy

Mở trực tiếp `ex24/index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code). Không cần cài đặt thêm.

## Kiểm tra trước khi nộp

- [ ] Đúng cấu trúc `cse122-<mã sinh viên>/ex24/index.html` và `ex24/css/style.css`
- [ ] `index.html` nạp CSS bằng `<link rel="stylesheet" href="css/style.css">` trong `<head>`
- [ ] Nội dung 3 gói đúng đề (Pro: “Bootstrap 6”)
- [ ] Thu nhỏ trình duyệt ≤ 768px: 1 cột, gói Pro không còn nhấc lên
