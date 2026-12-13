(function () {
  var congGat = document.getElementById("congGat");
  var trangThai = document.getElementById("trangThai");
  var KHOA = "bai22-giao-dien";

  function ghiNho(giaTri) {
    try { localStorage.setItem(KHOA, giaTri); } catch (e) {}
  }

  function docGhiNho() {
    try { return localStorage.getItem(KHOA); } catch (e) { return null; }
  }

  function apDung(toi) {
    document.body.classList.toggle("toi", toi);
    congGat.setAttribute("aria-checked", String(toi));
    congGat.setAttribute("aria-label", toi ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối");
    trangThai.textContent = "Đây là giao diện ở chế độ " + (toi ? "TỐI" : "SÁNG") + " (đang bật).";
  }

  // Khởi tạo: ưu tiên lựa chọn đã lưu, nếu chưa có thì theo hệ điều hành
  var daLuu = docGhiNho();
  var macDinhToi = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  apDung(daLuu ? daLuu === "toi" : macDinhToi);

  congGat.addEventListener("click", function () {
    var toi = !document.body.classList.contains("toi");
    apDung(toi);
    ghiNho(toi ? "toi" : "sang");
  });
})();
