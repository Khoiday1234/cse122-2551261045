const formDangKy = document.getElementById('form-dang-ky');
const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhanMK = document.getElementById('xac-nhan-mk');
const tbThanhCong = document.getElementById('tb-thanh-cong');

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, idThongBao, hopLe, thongDiep) {
  const tb = document.getElementById(idThongBao);
  input.classList.remove('ok', 'loi');
  tb.classList.remove('ok', 'loi');

  if (hopLe) {
    input.classList.add('ok');
    tb.classList.add('ok');
    tb.textContent = `✓ ${thongDiep}`;
  } else {
    input.classList.add('loi');
    tb.classList.add('loi');
    tb.textContent = `✗ ${thongDiep}`;
  }

  return hopLe;
}

function kiemTraHoTen() {
  const giaTri = oHoTen.value.trim();
  if (!giaTri) {
    return datTrangThai(oHoTen, 'tb-ho-ten', false, 'Vui lòng nhập họ và tên');
  }
  if (giaTri.length < 2) {
    return datTrangThai(oHoTen, 'tb-ho-ten', false, 'Họ và tên phải có ít nhất 2 ký tự');
  }
  return datTrangThai(oHoTen, 'tb-ho-ten', true, 'Hợp lệ');
}

function kiemTraEmail() {
  const giaTri = oEmail.value.trim();
  if (!giaTri) {
    return datTrangThai(oEmail, 'tb-email', false, 'Vui lòng nhập địa chỉ email');
  }
  if (!giaTri.includes('@')) {
    return datTrangThai(oEmail, 'tb-email', false, 'Email không hợp lệ (thiếu ký tự @)');
  }
  const phan = giaTri.split('@');
  if (phan.length !== 2 || !phan[1] || !phan[1].includes('.')) {
    return datTrangThai(oEmail, 'tb-email', false, 'Email không hợp lệ (thiếu tên miền)');
  }
  if (!REGEX_EMAIL.test(giaTri)) {
    return datTrangThai(oEmail, 'tb-email', false, 'Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)');
  }
  return datTrangThai(oEmail, 'tb-email', true, 'Hợp lệ');
}

function kiemTraMatKhau() {
  const giaTri = oMatKhau.value;
  if (!giaTri) {
    return datTrangThai(oMatKhau, 'tb-mat-khau', false, 'Vui lòng nhập mật khẩu');
  }
  if (giaTri.length < 6) {
    return datTrangThai(oMatKhau, 'tb-mat-khau', false, 'Mật khẩu phải có ít nhất 6 ký tự');
  }
  return datTrangThai(oMatKhau, 'tb-mat-khau', true, 'Hợp lệ');
}

function kiemTraXacNhanMK() {
  const giaTri = oXacNhanMK.value;
  if (!giaTri) {
    return datTrangThai(oXacNhanMK, 'tb-xac-nhan-mk', false, 'Vui lòng xác nhận mật khẩu');
  }
  if (giaTri !== oMatKhau.value) {
    return datTrangThai(oXacNhanMK, 'tb-xac-nhan-mk', false, 'Mật khẩu xác nhận không khớp');
  }
  return datTrangThai(oXacNhanMK, 'tb-xac-nhan-mk', true, 'Hợp lệ');
}

oHoTen.addEventListener('input', () => {
  tbThanhCong.hidden = true;
  kiemTraHoTen();
});

oEmail.addEventListener('input', () => {
  tbThanhCong.hidden = true;
  kiemTraEmail();
});

oMatKhau.addEventListener('input', () => {
  tbThanhCong.hidden = true;
  kiemTraMatKhau();
  if (oXacNhanMK.value.length > 0) {
    kiemTraXacNhanMK();
  }
});

oXacNhanMK.addEventListener('input', () => {
  tbThanhCong.hidden = true;
  kiemTraXacNhanMK();
});

formDangKy.addEventListener('submit', (event) => {
  event.preventDefault();

  const kqHoTen = kiemTraHoTen();
  const kqEmail = kiemTraEmail();
  const kqMatKhau = kiemTraMatKhau();
  const kqXacNhan = kiemTraXacNhanMK();

  if (kqHoTen && kqEmail && kqMatKhau && kqXacNhan) {
    tbThanhCong.textContent = `✓ Đăng ký tài khoản thành công cho ${oHoTen.value.trim()}!`;
    tbThanhCong.hidden = false;
  } else {
    tbThanhCong.hidden = true;
    const oLoiDauTien = formDangKy.querySelector('input.loi');
    if (oLoiDauTien) {
      oLoiDauTien.focus();
    }
  }
});
