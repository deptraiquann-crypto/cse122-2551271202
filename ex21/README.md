# cse122-<mã sinh viên>

Repository nộp bài môn **CSE122 – Lập trình Web**. Mỗi bài là một thư mục `exNN`.

## Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

| Mục | Nội dung |
|---|---|
| Thư mục | `ex21/` |
| Độ khó | Vận dụng |
| Thời lượng | 35 phút |
| Trọng tâm | `grid-template-areas`, `@media` gộp về 1 cột trên di động |

### Cấu trúc thư mục

```
cse122-<mã sinh viên>/
├── README.md
└── ex21/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── LogoTT.gif
        ├── Nen_banner.jpg
        ├── Qcao01.gif
        └── Qcao02.gif
```

### Mô tả giao diện

Trang chia thành 4 vùng bằng CSS Grid:

1. **Banner** (`grid-area: banner`): trải suốt 3 cột, nền `#C62828` kèm ảnh nền `Nen_banner.jpg`, bên trái là `LogoTT.gif`, bên cạnh là tiêu đề "Hệ thống bài tập Lập trình Web".
2. **Menu** (`grid-area: menu`, rộng `200px`): nền chuyển sắc `#C62828 → #8E0000`, gồm 4 liên kết: Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại.
3. **Nội dung chính** (`grid-area: main`): tiêu đề "Bài tập HTML cơ bản", thanh nền vàng liệt kê Đảo chuỗi • Phân tích chuỗi • Tìm và thay thế, và khung nội dung chào mừng.
4. **Quảng cáo** (`grid-area: qc`): hai ảnh `Qcao01.gif`, `Qcao02.gif`.

Bản đồ vùng trên desktop:

```css
grid-template-columns: 200px 1fr 180px;
grid-template-areas:
  "banner banner banner"
  "menu   main   qc";
```

### Responsive

| Kích thước màn hình | Hành vi |
|---|---|
| > 992px (desktop) | 3 cột: menu 200px / nội dung / quảng cáo 180px |
| ≤ 992px (tablet) | Thu hẹp cột menu (170px) và quảng cáo (140px) |
| ≤ 768px (di động) | Gộp về **1 cột**, thứ tự: banner → menu → main → qc; menu thành lưới 2 cột, quảng cáo xếp ngang |
| ≤ 480px (di động nhỏ) | Menu 1 cột; danh sách bài tập xuống dòng dạng gạch đầu dòng |

### Font chữ

```css
font-family: "Noto Serif", "Times New Roman", serif;
```

Trình duyệt dùng Noto Serif nếu máy có cài; nếu không sẽ dùng Times New Roman, cuối cùng là font serif mặc định.

### Cách chạy

Không cần cài đặt hay build. Mở `ex21/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code. Để kiểm tra responsive, nhấn `F12` rồi bật Device Toolbar (`Ctrl + Shift + M`).

### Lưu ý trước khi nộp

- **Đổi tên thư mục gốc** `cse122-masv` thành `cse122-<mã sinh viên của bạn>` (chữ thường).
- **Thay 4 ảnh trong `ex21/images/`** bằng ảnh gốc của đề (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`). Các ảnh hiện có chỉ là ảnh tạm để trang hiển thị được. Giữ đúng tên tệp để đường dẫn trong HTML/CSS không bị hỏng.
- Toàn bộ CSS nằm trong `css/style.css`, nạp bằng `<link rel="stylesheet" href="css/style.css">`; không viết CSS trong `<style>`.
- Mọi ảnh gọi bằng đường dẫn tương đối (`images/...`; trong CSS là `../images/...`).
