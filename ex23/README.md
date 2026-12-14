# CSE122 — Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

- **Sinh viên:** _Họ tên_ — _mã sinh viên_
- **Môn học:** CSE122 — Chương 3: CSS3 Hiện đại — Bố cục & Hiệu ứng nâng cao
- **Độ khó:** Cơ bản · **Thời lượng:** 25 phút

## 1. Mô tả

Trang web hiển thị **Thư viện ảnh — Hiệu ứng Hover** gồm 6 ảnh danh thắng Việt Nam trên lưới 3 cột. Khi rê chuột lên ảnh, ảnh phóng to mượt mà trong khung và lớp phủ chú thích ở đáy ảnh vẫn hiển thị rõ.

## 2. Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex23/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        ├── 3-ban-gioc.jpg
        ├── 4-fansipan.jpg
        ├── 5-cuu-long.jpg
        └── 6-phong-nha.jpg
```

Quy tắc đặt tên: tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.

## 3. Kỹ thuật chính

| Yêu cầu | Cách thực hiện |
|---|---|
| Lưới 3 cột | `display: grid; grid-template-columns: repeat(3, 1fr)` |
| Ô ảnh `.o-anh` | `border-radius: 12px`, `box-shadow` mềm, `overflow: hidden` |
| Ảnh | `height: 180px; object-fit: cover` |
| Phóng to khi hover | `.o-anh:hover img { transform: scale(1.12); }` + `transition` |
| Lớp phủ `.lop-phu` | `position: absolute` ở đáy ô, nền `linear-gradient` từ đen mờ sang trong suốt |
| Font chữ | `font-family: "Noto Serif", "Times New Roman", serif;` |

## 4. Responsive

| Độ rộng màn hình | Bố cục |
|---|---|
| > 800px | 3 cột |
| 521px – 800px | 2 cột |
| ≤ 520px | 1 cột, ảnh cao 220px |

Ngoài ra:
- `@media (hover: none)`: tắt phóng to trên thiết bị cảm ứng.
- `@media (prefers-reduced-motion: reduce)`: tắt hiệu ứng chuyển động cho người dùng cần giảm chuyển động.

## 5. Chú thích ngữ nghĩa & truy cập

- Dùng `<figure>` / `<figcaption>` cho mỗi ảnh và chú thích.
- Mọi ảnh đều có thuộc tính `alt` mô tả nội dung.
- Khai báo `<html lang="vi">` và thẻ `viewport`.

## 6. Cách chạy

1. Tải repository về máy.
2. Mở `ex23/index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code).
3. Rê chuột lên từng ảnh để xem hiệu ứng.

> Lưu ý: các ảnh trong `ex23/images/` hiện là ảnh giữ chỗ; thay bằng ảnh thật cùng tên tệp.

## 7. Lịch sử commit

Bài được thực hiện theo nhiều commit nhỏ, thông điệp theo chuẩn Conventional Commits (`chore`, `feat`, `style`, `docs`).

## 8. Kiểm thử thủ công

- [x] Lưới hiển thị 3 cột ở màn hình rộng
- [x] Ảnh phóng to 1.12 lần khi rê chuột, không tràn khỏi khung
- [x] Lớp phủ gradient hiển thị rõ chữ trên mọi ảnh
- [x] Giao diện không vỡ ở 768px và 375px
- [x] Tên thư mục, tệp đúng quy chuẩn nộp bài
