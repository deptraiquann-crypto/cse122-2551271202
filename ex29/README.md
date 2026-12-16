# Bài 29: Bảng dữ liệu sinh viên & Phân trang

**Môn:** CSE122 — Thiết kế giao diện Responsive với Bootstrap 6
**Chủ đề:** Tables, Badges & Pagination (Bootstrap 6.0.0-alpha.2)

## Mô tả

Trang "Bảng kết quả học tập" trình bày danh sách 5 sinh viên theo kiểu bảng quản trị, kèm huy hiệu học kỳ, huy hiệu trạng thái và thanh phân trang.

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
└── ex29/
    ├── index.html
    └── css/
        └── style.css
```

## Cách chạy

1. Mở `ex29/index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code).
2. Cần Internet để nạp Bootstrap 6 và font Noto Serif từ CDN.

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (CSS + JS dạng ES module qua CDN jsDelivr)
- HTML5, CSS3, JavaScript ES6+ (`const`/`let`, arrow function, không dùng `var`)
- Font: `font-family: "Noto Serif", "Times New Roman", serif;`

## Các thành phần Bootstrap 6 đã dùng

| Lớp / thuộc tính | Tác dụng |
|---|---|
| `body.bg-1` | Nền trang (ghi đè thành gradient trắng xanh nhạt trong `style.css`) |
| `.container > .card.shadow-sm > .card-body.p-7` | Khung nội dung chính, nền trắng |
| `.d-flex.justify-content-between.align-items-center.mb-5` | Thanh tiêu đề + huy hiệu học kỳ |
| `.badge.badge-lg.theme-primary` | Huy hiệu "Học kỳ 2 - 2026" |
| `.table-responsive` | Cuộn ngang trên điện thoại |
| `.table.table-striped.table-hover.align-middle` | Bảng xen kẽ dòng, nổi dòng khi rê chuột, căn giữa dọc |
| `thead[data-bs-theme="dark"]` | Đầu bảng nền tối (thay `.table-dark` của v5) |
| `.badge.theme-success` / `.badge.theme-warning` | Huy hiệu "Đạt" / "Thi lại" |
| `ul.pagination.justify-content-center` | Thanh phân trang, căn giữa |

## Giao diện & Responsive

- Nền trang: gradient trắng xanh nhạt; box nội dung chính: nền trắng.
- Màn hình ≤ 767px: giảm padding, tiêu đề và huy hiệu tự xuống dòng.
- Màn hình ≤ 575px: bảng có thanh cuộn ngang (`.table-responsive`), phân trang tự xuống dòng nếu thiếu chỗ.
- Kiểm tra bằng cách thu hẹp trình duyệt xuống 375px.

## JavaScript (ES6+)

Đoạn `<script type="module">` trong `index.html`:

- Bấm trang 1, 2, 3 thì lớp `.active` và `aria-current="page"` chuyển sang trang tương ứng.
- Nút **Trước** / **Sau** chuyển trang và tự bị vô hiệu hóa ở trang đầu / trang cuối.

## Dữ liệu mẫu

| # | Mã SV | Họ và tên | Lớp | Điểm TB | Trạng thái |
|---|---|---|---|---|---|
| 1 | 2251172001 | Nguyễn Văn An | 64KTPM1 | 8.6 | Đạt |
| 2 | 2251172002 | Trần Thị Bình | 64KTPM1 | 7.9 | Đạt |
| 3 | 2251172003 | Lê Hoàng Cường | 64KTPM2 | 6.5 | Đạt |
| 4 | 2251172004 | Phạm Minh Dũng | 64KTPM2 | 4.2 | Thi lại |
| 5 | 2251172005 | Hoàng Thu Hà | 64CNTT1 | 9.1 | Đạt |

## Quy tắc đặt tên

- Thư mục và tệp đặt bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.
- Mỗi bài là một thư mục `exNN` trong repository `cse122-<mã sinh viên>`.
