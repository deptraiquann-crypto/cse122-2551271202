# Bài 18 – Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

Môn: CSE122 · Chương 3: CSS3 Hiện Đại – Bố Cục & Hiệu Ứng Nâng Cao
Độ khó: Vận dụng · Thời lượng: 30 phút

## 1. Giới thiệu

Trang web trình bày bài viết ẩm thực **"Bông điên điển – Món ngon mùa nước nổi"** kèm hộp chuyên đề **"Hương vị miền Nam"** liệt kê 7 đặc sản, chia thành 2 cột.

## 2. Cấu trúc thư mục

```
cse122-<mã sinh viên>/
└── ex18/
    ├── index.html        # trang chính
    ├── css/
    │   └── style.css     # toàn bộ CSS
    ├── images/
    │   └── diendien.jpg  # ảnh minh họa
    └── README.md
```

Quy tắc đặt tên: thư mục và tệp bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách.

Đối chiếu với đề bản cũ:

| Đề bản cũ | Nộp đúng là |
|---|---|
| `bai18.html` | `ex18/index.html` |
| `Anh/Bai18/Diendien.jpg` | `ex18/images/diendien.jpg` |
| CSS viết trong `<style>` | `ex18/css/style.css` |

## 3. Cách chạy

Mở `ex18/index.html` bằng trình duyệt (không cần cài đặt hay máy chủ).
Hoặc dùng VS Code + Live Server: chuột phải `index.html` → *Open with Live Server*.

## 4. Đặc tả giao diện đã thực hiện

| Thành phần | Selector | Thông số |
|---|---|---|
| Tiêu đề chính | `h1` + `h1 span` | Chữ `#E65100`, 30px đậm; dòng phụ `0.6em`, nét thường (`display: block`) |
| Khung bài báo | `.cot-bai` | `display: grid; grid-template-columns: 2fr 1fr; gap: 24px` |
| Cột trái | `.cot-trai` | 2 đoạn văn |
| Cột phải | `.cot-phai img` | Ảnh `diendien.jpg`, `border-radius: 8px` |
| Drop cap | `.cot-bai p:first-of-type::first-letter` | Chữ `M` màu `#E65100`, cỡ `3rem`, chỉ đoạn đầu tiên |
| Hộp phụ | `aside.huong-vi` | Viền `2px solid #2E7D32`, nền `#f4fbf4`, bo góc 8px |
| Tiêu đề hộp | `.huong-vi h2` | Màu xanh `#2E7D32`, in nghiêng |
| Danh sách | `.huong-vi ul` | `columns: 2` (7 mục), `break-inside: avoid` cho từng `li` |

## 5. Responsive

| Độ rộng màn hình | Hiển thị |
|---|---|
| > 700px | Bài viết 2 cột (2fr : 1fr), danh sách 2 cột |
| ≤ 700px | Bài viết 1 cột, ảnh xuống dưới đoạn văn (cao tối đa 320px, `object-fit: cover`) |
| ≤ 480px | Danh sách đặc sản còn 1 cột, giảm padding và cỡ tiêu đề |

Có thẻ `<meta name="viewport">` để hiển thị đúng trên điện thoại.

## 6. Kỹ thuật trọng tâm

- **CSS Grid** chia bố cục bài báo 2 cột bằng `grid-template-columns: 2fr 1fr`.
- **`:first-of-type` + `::first-letter`** tạo chữ cái đầu rơi chỉ cho đoạn văn đầu. Hai đoạn văn được đặt trong `.cot-trai` để selector chỉ tính trong cột này.
- **`columns: 2`** chia danh sách `<ul>` thành 2 cột trong hộp `<aside>`.

## 7. Lưu ý trước khi nộp

1. **Đổi tên thư mục gốc** `cse122-MSSV` thành `cse122-<mã sinh viên của bạn>` (chữ thường).
2. **Thay ảnh**: `images/diendien.jpg` hiện là ảnh giữ chỗ. Hãy chép ảnh `Diendien.jpg` của đề vào và đổi tên thành `diendien.jpg` (chữ thường, đúng quy tắc đặt tên).
3. Thư mục `images/` có tệp `.gitkeep` để Git vẫn giữ thư mục khi chưa có ảnh.
4. Kiểm tra lại: có đủ `index.html`, `css/style.css`, `images/`; không có tên tiếng Việt, không có dấu cách.

## 8. Nộp bài qua Git

```bash
cd cse122-<mã sinh viên>
git init
git add .
git commit -m "Nop bai ex18"
git remote add origin <url-repository>
git push -u origin main
```
