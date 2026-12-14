# CSE122 - Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion

Trang "Danh lam thắng cảnh" dùng **Bootstrap 6.0.0-alpha.2** (CDN), gồm lưới Card, hộp thoại Dialog và Accordion.

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
└── ex27/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 2-son-doong.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg
```

Tên thư mục và tệp đều là tiếng Anh, chữ thường, nối bằng dấu gạch ngang.

## Chức năng

1. **Lưới 3 Card** (`.row.g-7`, mỗi cột `sm:col-6 lg:col-4`): 1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px. Mỗi thẻ có ảnh cao 175px (`object-fit: cover`), tiêu đề, mô tả và nút "Chi tiết".
2. **Dialog chi tiết**: thẻ `<dialog class="dialog" id="md">` gốc của trình duyệt. Nút "Chi tiết" dùng `data-bs-toggle="dialog" data-bs-target="#md"`, kèm `data-title` và `data-info`.
3. **Accordion** (`<details name="ac">`): mở mục này thì mục kia tự đóng, không cần JavaScript. Mục "Kinh nghiệm du lịch" mở mặc định.

## JavaScript (ES6+)

Script nằm trong `<script type="module">` ở cuối `index.html`:

- Dùng `const`, arrow function, destructuring và optional chaining, không dùng `var`.
- Lắng nghe `show.bs.dialog` trên `#md`, đọc `event.relatedTarget.dataset` để gán tiêu đề và nội dung.

## CSS responsive

- Font toàn trang: `font-family: "Noto Serif", "Times New Roman", serif;`
- Ảnh thẻ cao 175px (150px trên điện thoại nhỏ), cỡ chữ tiêu đề dùng `clamp()`.
- Dialog rộng `min(92vw, 32rem)` để vừa mọi màn hình.
- Mũi tên Accordion xoay khi mở mục.
- Màu nền: trang xanh nhạt (`#e3f2fd`), các box (Card, Accordion, Dialog) màu trắng; toàn bộ chữ màu đen.

## Chạy thử

Mở `ex27/index.html` bằng trình duyệt (cần Internet để tải Bootstrap từ CDN).

## Ghi chú

- Ba ảnh trong `images/` hiện là **ảnh giữ chỗ**. Thay bằng ảnh thật của đề, giữ nguyên tên tệp.
- Giá tour/vé trong `data-info` là nội dung minh họa, có thể sửa theo đề.
