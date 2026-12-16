# Bài 28 — Trình chiếu ảnh Carousel & Tabs

Môn **CSE122** · Chương 4: Thiết kế giao diện responsive với Bootstrap 6

Trang giới thiệu hành trình du lịch gồm bộ trình chiếu ảnh (Carousel) và ba tab thông tin (Nav Pills / Tab Content).

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
└── ex28/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        └── 3-thac-ban-gioc.jpg
```

| Tệp / thư mục | Vai trò |
|---|---|
| `index.html` | Trang chính của bài |
| `css/style.css` | Toàn bộ CSS tùy chỉnh, nạp trong `<head>` |
| `images/` | Ảnh của bài, gọi bằng đường dẫn tương đối |

## Công nghệ

- Bootstrap **6.0.0-alpha.2** nạp qua CDN (CSS và JavaScript dạng `module`)
- Font chữ: `"Noto Serif", "Times New Roman", serif`
- Không viết thêm JavaScript riêng; mọi tương tác do Bootstrap xử lý bằng thuộc tính `data-bs-*`

## Chức năng

**Carousel `#trinh`**
- 3 slide: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc
- Hộp chú thích tự dựng bằng tiện ích (Bootstrap 6 đã bỏ `.carousel-caption`)
- Hàng điều khiển phủ trên ảnh `.carousel-overlay-controls`: nút Trước, chỉ mục 3 chấm, nút Tiếp
- Tự chạy khi mở trang nhờ `data-bs-autoplay="true"`

**Tabs `.nav-pills`**
- 3 tab: Giới thiệu (`#t1`), Lịch trình (`#t2`), Chi phí (`#t3`)
- Dùng `data-bs-toggle="tab"`; khung nội dung `.tab-content` có hiệu ứng mờ dần mặc định của v6

## Responsive

| Màn hình | Điều chỉnh |
|---|---|
| Từ 768px trở lên | Container tối đa 900px, ảnh cao 360px |
| Dưới 768px | Ảnh cao 280px, tiêu đề nhỏ hơn |
| Dưới 576px | Ảnh cao 220px, chú thích thu gọn, tab tự xuống dòng |

Ảnh dùng `object-fit: cover` nên không bị méo ở mọi kích thước. Hiệu ứng chuyển động được tắt khi hệ điều hành bật `prefers-reduced-motion`.

## Cách chạy

1. Mở `ex28/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code.
2. Cần có kết nối mạng để tải Bootstrap và font Noto Serif từ CDN.

## Quy tắc đặt tên

- Một repository cho cả môn: `cse122-<mã sinh viên>`; mỗi bài là một thư mục `exNN`.
- Thư mục và tệp đặt bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.
- Không dùng tiếng Việt, kể cả không dấu.
