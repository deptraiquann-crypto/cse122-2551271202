// Mảng trạng thái công việc
let dsViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];
let idTiepTheo = 4;

const form = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const ul = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

function hienThi() {
  ul.innerHTML = "";
  dsViec.forEach(function (viec) {
    const li = document.createElement("li");
    li.dataset.id = viec.id;
    li.tabIndex = 0;
    if (viec.done) li.classList.add("done");

    const o = document.createElement("span");
    o.className = "o-kiem";

    const ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten; // textContent: tránh chèn HTML

    const xoa = document.createElement("button");
    xoa.type = "button";
    xoa.className = "nut-xoa";
    xoa.textContent = "Xoá";

    li.append(o, ten, xoa);
    ul.appendChild(li);
  });
  capNhatDem();
}

function capNhatDem() {
  const conLai = dsViec.filter(function (v) { return !v.done; }).length;
  chanTrang.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

function themViec(ten) {
  dsViec.push({ id: idTiepTheo++, ten: ten, done: false });
  hienThi();
}

function doiTrangThai(id) {
  const viec = dsViec.find(function (v) { return v.id === id; });
  if (viec) viec.done = !viec.done;
  hienThi();
}

function xoaViec(id) {
  dsViec = dsViec.filter(function (v) { return v.id !== id; });
  hienThi();
}

// Thêm việc (nút "Thêm" hoặc phím Enter đều kích hoạt submit)
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === "") {
    oNhap.focus();
    return;
  }
  themViec(ten);
  oNhap.value = "";
  oNhap.focus();
});

// Event delegation: bấm dòng/ô vuông để đổi trạng thái, bấm "Xoá" để xoá
ul.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.closest(".nut-xoa")) {
    xoaViec(id);
  } else {
    doiTrangThai(id);
  }
});

// Hỗ trợ bàn phím: Enter / Space trên dòng để đổi trạng thái
ul.addEventListener("keydown", function (e) {
  if (e.target.tagName !== "LI") return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    doiTrangThai(Number(e.target.dataset.id));
  }
});

hienThi();
