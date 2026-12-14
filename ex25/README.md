# CSE122 – Bài 25: Trang du lịch với Navbar & Grid

Trang chủ giới thiệu các điểm đến của **CSE.TLU Travel**, dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**.

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex25/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 3-thac-ban-gioc.jpg
        └── 4-fansipan.jpg
```

Tên thư mục và tệp viết thường, tiếng Anh, nối bằng dấu gạch ngang, đúng quy chuẩn nộp bài.

## Cách chạy

1. Mở `ex25/index.html` bằng trình duyệt (cần Internet để nạp Bootstrap và Google Fonts qua CDN).
2. Hoặc dùng Live Server của VS Code: chuột phải `index.html` → *Open with Live Server*.

## Nội dung đã thực hiện

| Thành phần | Cách làm |
|---|---|
| Nạp thư viện | CSS Bootstrap 6 + `css/style.css` trong `<head>`; JS bundle nạp bằng `<script type="module">` ở cuối `<body>` |
| Nền trang | `<body class="bg-1">` |
| Navbar | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"`; brand `navbar-brand fw-bold`; nút `btn-icon navbar-toggler` với `data-bs-toggle="drawer"` |
| Menu | `<dialog class="drawer drawer-end" id="menu">` gồm `drawer-header` (tiêu đề + `btn-close`) và `drawer-body` chứa `ul.nav.navbar-nav.ms-auto` với 3 mục: Trang chủ (`active`, `aria-current="page"`), Điểm đến, Liên hệ |
| Hero | `.container.py-7` → `.p-7.mb-7.bg-white.rounded-5.shadow-sm` chứa `h1.fs-3xl.fw-bold` và `p.fg-3.mb-0` |
| Lưới | `.row.g-7` với 3 cột `.md:col-4` (≥ 768px chia 3 cột, nhỏ hơn xếp chồng) |
| Thẻ | `.card.h-100.shadow-sm`, `img.card-img-top`, `.card-body` (`h5.card-title`, `p.card-text.fg-3`, `a.btn-outline.theme-primary.btn-sm.align-self-start`) |
| Footer | `.bg-black.fg-white.text-center.py-5.mt-7` |

## CSS tùy chỉnh (`css/style.css`)

- `font-family: "Noto Serif", "Times New Roman", serif;` cho toàn trang (nạp Noto Serif từ Google Fonts, có font dự phòng).
- `.card-img-top { height: 180px; object-fit: cover; }` để 3 ảnh luôn cao bằng nhau.
- Responsive bằng media query: ảnh 150px trên điện thoại nhỏ (< 576px), 180px từ tablet, 200px trên màn hình ≥ 1400px.
- Giảm chuyển động khi người dùng bật `prefers-reduced-motion`.

## Kiểm tra responsive

| Độ rộng | Kết quả mong đợi |
|---|---|
| ≥ 1024px | Menu nằm ngang trong navbar, nút hamburger ẩn |
| 768 – 1023px | Menu thu vào hamburger; 3 thẻ nằm ngang 3 cột |
| < 768px | Thẻ xếp chồng 1 cột 100%; bấm hamburger để mở drawer từ bên phải |

## Lưu ý

- Bootstrap 6 chỉ có JS dạng module; thiếu `type="module"` thì nút thu gọn không hoạt động.
- Breakpoint viết dạng tiền tố (`md:col-4`, `lg:navbar-expand`), không phải `col-md-4`.
- Ảnh trong `images/` hiện là ảnh giữ chỗ; thay bằng ảnh thật cùng tên tệp trước khi nộp.
