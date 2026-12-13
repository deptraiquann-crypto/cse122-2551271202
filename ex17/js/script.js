// ===== Bài 17 - Kiểm tra dữ liệu biểu mẫu (Form Validation) =====
(function () {
  "use strict";

  var form = document.getElementById("form-dk");
  var thanhCong = document.getElementById("thanhcong");

  var oHoTen = document.getElementById("hoten");
  var oEmail = document.getElementById("email");
  var oMatKhau = document.getElementById("matkhau");
  var oXacNhan = document.getElementById("xacnhan");

  // Biểu thức chính quy kiểm tra Email: tên@tênmiền.đuôi
  var REGEX_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  // Mỗi hàm kiểm tra trả về chuỗi lỗi, hoặc "" nếu hợp lệ
  function kiemTraHoTen(v) {
    v = v.trim();
    if (v === "") return "Họ và tên không được để trống";
    if (v.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
    return "";
  }

  function kiemTraEmail(v) {
    v = v.trim();
    if (v === "") return "Email không được để trống";
    if (v.indexOf("@") === -1) return "Email không hợp lệ (thiếu ký tự @)";
    var phan = v.split("@");
    if (phan[0] === "") return "Email không hợp lệ (thiếu tên người dùng)";
    if (phan.length > 2) return "Email không hợp lệ (chỉ được có một ký tự @)";
    if (phan[1] === "") return "Email không hợp lệ (thiếu tên miền)";
    if (!REGEX_EMAIL.test(v)) return "Email không hợp lệ (sai định dạng tên miền)";
    return "";
  }

  function kiemTraMatKhau(v) {
    if (v.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
    return "";
  }

  function kiemTraXacNhan(v) {
    if (v === "") return "Vui lòng nhập lại mật khẩu";
    if (v !== oMatKhau.value) return "Mật khẩu xác nhận không khớp";
    return "";
  }

  // Hiển thị kết quả: viền + nền ô nhập, dòng thông báo bên dưới
  function hienThi(o, thongBaoId, loi) {
    var tb = document.getElementById(thongBaoId);
    o.classList.remove("loi", "ok");
    tb.classList.remove("loi", "ok");

    if (loi) {
      o.classList.add("loi");
      tb.classList.add("loi");
      tb.textContent = "✗ " + loi;
      o.setAttribute("aria-invalid", "true");
    } else {
      o.classList.add("ok");
      tb.classList.add("ok");
      tb.textContent = "✓ Hợp lệ";
      o.setAttribute("aria-invalid", "false");
    }
    return !loi;
  }

  var truong = [
    { o: oHoTen, tb: "tb-hoten", kt: kiemTraHoTen },
    { o: oEmail, tb: "tb-email", kt: kiemTraEmail },
    { o: oMatKhau, tb: "tb-matkhau", kt: kiemTraMatKhau },
    { o: oXacNhan, tb: "tb-xacnhan", kt: kiemTraXacNhan }
  ];

  function kiemTraMot(t) {
    return hienThi(t.o, t.tb, t.kt(t.o.value));
  }

  // Kiểm tra khi người dùng gõ sửa (input event)
  truong.forEach(function (t) {
    t.o.addEventListener("input", function () {
      thanhCong.hidden = true;
      kiemTraMot(t);
      // Đổi mật khẩu thì kiểm tra lại ô xác nhận nếu đã nhập
      if (t.o === oMatKhau && oXacNhan.value !== "") {
        kiemTraMot(truong[3]);
      }
    });
  });

  // Kiểm tra toàn bộ khi bấm nút Đăng ký
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var hopLe = true;
    var oLoiDau = null;

    truong.forEach(function (t) {
      if (!kiemTraMot(t)) {
        hopLe = false;
        if (!oLoiDau) oLoiDau = t.o;
      }
    });

    if (hopLe) {
      thanhCong.hidden = false;
    } else {
      thanhCong.hidden = true;
      oLoiDau.focus();
    }
  });
})();
