function layTenAnhSo(chuSo) {
  return `images/0${chuSo}.gif`;
}

function taoTheAnhSo(giaTri, nhan) {
  const hangChuc = Math.floor(giaTri / 10);
  const hangDonVi = giaTri % 10;

  return (
    `<img src="${layTenAnhSo(hangChuc)}" alt="${nhan} ${hangChuc}">` +
    `<img src="${layTenAnhSo(hangDonVi)}" alt="${nhan} ${hangDonVi}">`
  );
}

function capNhatLoiChao(gio) {
  const phanTuChao = document.getElementById('loi-chao');

  if (gio < 12) {
    phanTuChao.textContent = 'Chào buổi sáng!';
  } else if (gio < 18) {
    phanTuChao.textContent = 'Chào buổi chiều!';
  } else {
    phanTuChao.textContent = 'Chào buổi tối!';
  }
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  const lopDauHaiCham = giay % 2 === 0 ? 'dau-hai-cham' : 'dau-hai-cham tat';
  const anhHaiCham = `<img class="${lopDauHaiCham}" src="images/haicham.gif" alt=":">`;

  const html =
    taoTheAnhSo(gio, 'Giờ') +
    anhHaiCham +
    taoTheAnhSo(phut, 'Phút') +
    anhHaiCham +
    taoTheAnhSo(giay, 'Giây');

  document.getElementById('dong-ho').innerHTML = html;
  capNhatLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
