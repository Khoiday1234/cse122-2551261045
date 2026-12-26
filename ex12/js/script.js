const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function vietHoaChuDau(chuoi) {
  if (!chuoi) return '';
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function capNhatLoiChao() {
  const phanTuChao = document.getElementById('loi-chao');
  const gioHienTai = new Date().getHours();

  if (gioHienTai < 12) {
    phanTuChao.textContent = 'Chào buổi sáng!';
  } else if (gioHienTai < 18) {
    phanTuChao.textContent = 'Chào buổi chiều!';
  } else {
    phanTuChao.textContent = 'Chào buổi tối!';
  }
}

function hienThiToLich(ngay, thang, nam) {
  const phanTuLoi = document.getElementById('thong-bao-loi');

  if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
    phanTuLoi.textContent = 'Vui lòng nhập đầy đủ Ngày, Tháng, Năm hợp lệ.';
    phanTuLoi.hidden = false;
    return;
  }

  if (thang < 1 || thang > 12 || ngay < 1 || ngay > 31 || nam < 100 || nam > 9999) {
    phanTuLoi.textContent = 'Ngày, tháng hoặc năm nằm ngoài phạm vi hợp lệ.';
    phanTuLoi.hidden = false;
    return;
  }

  const doiTuongNgay = new Date(nam, thang - 1, ngay);

  if (
    doiTuongNgay.getFullYear() !== nam ||
    doiTuongNgay.getMonth() !== thang - 1 ||
    doiTuongNgay.getDate() !== ngay
  ) {
    phanTuLoi.textContent = `Ngày ${ngay}/${thang}/${nam} không tồn tại trong lịch.`;
    phanTuLoi.hidden = false;
    return;
  }

  phanTuLoi.hidden = true;
  phanTuLoi.textContent = '';

  const thuTrongTuan = vietHoaChuDau(dinhDangThu.format(doiTuongNgay));

  document.getElementById('hien-nam').textContent = nam;
  document.getElementById('hien-thang').textContent = `Tháng ${thang}`;
  document.getElementById('hien-ngay').textContent = ngay;
  document.getElementById('hien-thu').textContent = thuTrongTuan;
}

document.addEventListener('DOMContentLoaded', () => {
  capNhatLoiChao();

  const ngayMacDinh = parseInt(document.getElementById('nhap-ngay').value, 10);
  const thangMacDinh = parseInt(document.getElementById('nhap-thang').value, 10);
  const namMacDinh = parseInt(document.getElementById('nhap-nam').value, 10);
  hienThiToLich(ngayMacDinh, thangMacDinh, namMacDinh);

  const formLich = document.getElementById('form-lich');
  formLich.addEventListener('submit', (event) => {
    event.preventDefault();

    const ngay = parseInt(document.getElementById('nhap-ngay').value, 10);
    const thang = parseInt(document.getElementById('nhap-thang').value, 10);
    const nam = parseInt(document.getElementById('nhap-nam').value, 10);

    hienThiToLich(ngay, thang, nam);
    capNhatLoiChao();
  });
});
