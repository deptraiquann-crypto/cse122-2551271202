# CSE122 — Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Bài tập môn Lập trình Web, Chương 2: Lập trình tương tác với JavaScript.

## Mô tả

Ứng dụng To-do chạy hoàn toàn trên trình duyệt, không dùng thư viện hay ảnh ngoài.
Người dùng có thể:

- **Thêm** việc mới bằng nút "Thêm" hoặc phím Enter (ô nhập được xoá trắng sau khi thêm; bỏ qua chuỗi rỗng).
- **Đánh dấu hoàn thành / bỏ đánh dấu** bằng cách bấm vào dòng công việc hoặc ô vuông bên trái
  (ô tô tím `#6d28d9`, chữ gạch ngang và chuyển màu xám `#9ca3af`).
- **Xoá** việc bằng nút "Xoá" (nền `#fde2e2`, chữ `#b91c1c`).
- Xem dòng thống kê **"Còn X việc chưa hoàn thành"** tự cập nhật sau mỗi thao tác.

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex16/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

| Tệp | Vai trò |
| --- | --- |
| `ex16/index.html` | Trang chính; nạp CSS trong `<head>`, nạp JS trước `</body>` |
| `ex16/css/style.css` | Toàn bộ CSS, gồm phần responsive |
| `ex16/js/script.js` | Toàn bộ JavaScript |

> Quy tắc đặt tên: thư mục/tệp bằng tiếng Anh, chữ thường, không dấu cách.
> Đổi `cse122-masinhvien` thành `cse122-<mã sinh viên thật>` trước khi nộp.

## Cách chạy

1. Mở `ex16/index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code).
2. Không cần cài đặt hay build.

## Kỹ thuật sử dụng

- **Mảng trạng thái** `dsViec` (mỗi phần tử: `id`, `ten`, `done`); mọi thao tác cập nhật mảng rồi gọi `hienThi()` để vẽ lại danh sách.
- **DOM**: `createElement`, `append`, `textContent` (an toàn, không chèn HTML người dùng nhập).
- **`<form>` + sự kiện `submit`**: tự hỗ trợ cả phím Enter lẫn nút bấm.
- **Event delegation** trên `<ul>`: một trình nghe click xử lý cả đổi trạng thái và xoá.
- **Truy cập bàn phím**: dòng công việc focus được (`Tab`), `Enter`/`Space` để đổi trạng thái.
- Dùng `filter` để đếm và xoá, `find` để tìm công việc theo `id`.

## Bảng thông số thiết kế

| Thành phần | Selector | Thông số |
| --- | --- | --- |
| Khung ứng dụng | `article.ung-dung` | Rộng 600px, nền `#fff`, bo góc 12px, `overflow: hidden`, `box-shadow: 0 14px 34px rgba(0,0,0,.1)` |
| Tiêu đề | `header` | Nền `#6d28d9`, chữ trắng, `padding: 18px 24px` |
| Thanh nhập | `form.thanh-nhap` | Input `flex: 1`, nút `#6d28d9` |
| Mục công việc | `li` / `li.done` | Viền dưới `1px dashed #ede9fe` |
| Nút Xoá | `button.nut-xoa` | `#fde2e2` / `#b91c1c`, `border-radius: 6px`, `padding: 5px 12px` |
| Chân danh sách | `.chan-trang` | Dòng thống kê số việc chưa hoàn thành |

## Responsive

Khung ứng dụng dùng `width: 100%; max-width: 600px` nên co giãn theo màn hình.

| Màn hình | Thay đổi |
| --- | --- |
| ≤ 640px (tablet nhỏ) | Giảm padding body, header, form, danh sách; thu nhỏ tiêu đề |
| ≤ 420px (điện thoại) | Ứng dụng phủ toàn màn hình (bỏ bo góc/đổ bóng); ô nhập và nút "Thêm" xếp dọc |

Tên việc dài tự xuống dòng (`word-break`), không làm vỡ bố cục.

## Kiểm tra trước khi nộp

- [ ] Thêm bằng nút và bằng Enter; ô nhập được xoá trắng
- [ ] Bấm dòng/ô vuông đổi trạng thái; chữ gạch ngang + màu xám
- [ ] Xoá hoạt động; bộ đếm cập nhật đúng sau mọi thao tác
- [ ] Giao diện ổn ở 1280px, 768px, 375px
- [ ] Thư mục đúng tên `cse122-<mã sinh viên>/ex16/`
