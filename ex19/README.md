# CSE122 – Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

Bài tập CSS3 hiện đại (Chương 3): bố cục 2 cột bằng CSS Grid, tiêu đề đổ bóng kép, khung viền nét đứt, tô nổi từ khóa.

- **Độ khó:** Cơ bản
- **Thời lượng dự kiến:** 25 phút
- **Sinh viên:** <Họ tên> – <mã sinh viên>

## 1. Cấu trúc thư mục nộp bài

```
cse122-<mã sinh viên>/
├── README.md
└── ex19/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        └── muine.jpg
```

> Đổi tên thư mục gốc `cse122-MSSV` thành `cse122-<mã sinh viên thật>` trước khi nộp.
> Tên thư mục, tệp dùng tiếng Anh, chữ thường, không dấu cách (đúng quy chuẩn nộp bài).

## 2. Đối chiếu với đề

| Đề bản cũ ghi          | Nộp đúng là               |
|------------------------|---------------------------|
| `bai19.html`           | `ex19/index.html`         |
| `Anh/Bai19/muine.jpg`  | `ex19/images/muine.jpg`   |
| CSS viết trong `<style>` | `ex19/css/style.css`    |

## 3. Đáp ứng yêu cầu đề bài

| Yêu cầu | Cách thực hiện |
|---|---|
| Bố cục 2 cột, cột trái 300px | `.page { display: grid; grid-template-columns: 300px 1fr; }` |
| Ảnh bo góc 8px, có bóng đổ | `.page__photo img { border-radius: 8px; box-shadow: ... }` |
| Tiêu đề vàng đồng `#C9A227`, cỡ 28px | `.page__title { color: #C9A227; font-size: 28px; }` |
| Bóng đổ nổi khối (kép) | `text-shadow` gồm 2 lớp: lớp cứng `1px 1px 0` và lớp mờ `3px 3px 4px` |
| Khung viền cam nét đứt, bo góc 8px | `.box { border: 2px dashed #E07B00; border-radius: 8px; }` |
| 2 đoạn văn trong khung | 2 thẻ `<p>` trong `<article class="box">` |
| Tô nổi từ khóa địa danh | `<strong class="keyword">` cho "Phan Thiết" và "Hòn Rơm" (đỏ, đậm) |
| Font chữ | `font-family: "Noto Serif", "Times New Roman", serif;` |

## 4. Responsive

| Độ rộng màn hình | Hành vi |
|---|---|
| > 768px | 2 cột: ảnh 300px – chữ phần còn lại (tối đa 1000px, căn giữa) |
| 561px – 768px | 2 cột, cột ảnh thu còn 220px, tiêu đề 24px |
| ≤ 560px | 1 cột: ảnh ở trên (căn giữa), nội dung ở dưới, tiêu đề 22px, đoạn văn căn trái |

Ảnh luôn co theo cột nhờ `width: 100%; height: auto`. Thẻ `<meta name="viewport">` có sẵn để hiển thị đúng trên điện thoại.

## 5. Lưu ý về hình ảnh

`images/muine.jpg` trong bộ này chỉ là **ảnh minh họa tạm** (đồi cát vẽ bằng code) vì đề không kèm ảnh gốc.
Hãy **thay bằng ảnh đồi cát Mũi Né thật** của đề, giữ nguyên tên `muine.jpg`, đặt trong `ex19/images/`.

## 6. Cách chạy thử

1. Mở thư mục `ex19/` bằng VS Code.
2. Mở `index.html` bằng trình duyệt (hoặc dùng Live Server).
3. Kéo thu nhỏ cửa sổ (hoặc bật DevTools → chế độ thiết bị) để kiểm tra responsive.

## 7. Danh sách kiểm tra trước khi nộp

- [ ] Thư mục gốc đã đổi thành `cse122-<mã sinh viên>`
- [ ] Có đủ `ex19/index.html`, `ex19/css/style.css`, `ex19/images/`
- [ ] Đã thay `muine.jpg` bằng ảnh thật
- [ ] Toàn bộ CSS nằm trong `css/style.css`, không có thẻ `<style>` trong HTML
- [ ] Đường dẫn ảnh là đường dẫn tương đối (`images/muine.jpg`)
- [ ] Trang hiển thị đúng ở cả màn hình rộng và màn hình điện thoại
