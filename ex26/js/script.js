// Bài 26 – Form đăng ký CLB Lập trình Web
// Viết theo phong cách ES6+: const/let, arrow function, template literal.

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('frmClb');
  const ketQua = document.getElementById('ketQua');

  if (!form || !ketQua) return;

  // Lấy giá trị đã cắt khoảng trắng của một trường theo id
  const layGiaTri = (id) => document.getElementById(id).value.trim();

  // Gửi biểu mẫu
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // chặn tải lại trang

    if (!form.checkValidity()) {
      form.reportValidity(); // hiện thông báo của trình duyệt cho ô chưa hợp lệ
      ketQua.classList.add('d-none');
      return;
    }

    const hoTen = layGiaTri('hoTen');
    const maSv = layGiaTri('maSv');
    const lop = layGiaTri('lop');
    const knChecked = form.querySelector('input[name="kn"]:checked');
    const kyNang = knChecked ? knChecked.value : '';

    ketQua.textContent =
      `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove('d-none');
  });

  // Bấm "Nhập lại": ẩn hộp thông báo
  form.addEventListener('reset', () => {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
  });
});
