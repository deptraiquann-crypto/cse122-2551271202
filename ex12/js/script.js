const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const inNgay = document.getElementById("in-ngay");
const inThang = document.getElementById("in-thang");
const inNam = document.getElementById("in-nam");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function hienThiLoiChao() {
  const gio = new Date().getHours();
  let chao;
  if (gio < 12) {
    chao = "Chào buổi sáng!";
  } else if (gio < 18) {
    chao = "Chào buổi chiều!";
  } else {
    chao = "Chào buổi tối!";
  }
  elChao.textContent = chao;
}

function inLich(ngay, thang, nam) {
  // setFullYear để năm < 100 không bị hiểu thành 19xx
  const d = new Date(2000, 0, 1);
  d.setFullYear(nam, thang - 1, ngay);

  // Kiểm tra ngày hợp lệ (ví dụ 31/02 sẽ bị tràn sang tháng sau)
  if (
    d.getFullYear() !== nam ||
    d.getMonth() !== thang - 1 ||
    d.getDate() !== ngay
  ) {
    return false;
  }

  elNam.textContent = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent = ngay;
  elThu.textContent = dinhDangThu.format(d);
  return true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = parseInt(inNgay.value, 10);
  const thang = parseInt(inThang.value, 10);
  const nam = parseInt(inNam.value, 10);

  if (!inLich(ngay, thang, nam)) {
    alert("Ngày tháng năm không hợp lệ, vui lòng kiểm tra lại!");
  }
});

// Khởi tạo: hiển thị ngày hôm nay
const homNay = new Date();
inNgay.value = homNay.getDate();
inThang.value = homNay.getMonth() + 1;
inNam.value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
hienThiLoiChao();