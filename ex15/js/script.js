const phanTuPhepTinh = document.getElementById('phep-tinh');
const phanTuKetQua = document.getElementById('ket-qua');
const luoiPhim = document.getElementById('luoi-phim');

let bieuThuc = '';
let vuaTinhXong = false;

const TOAN_TU = ['+', '−', '×', '÷', '%'];

function chuanHoaKyTu(ch) {
  if (ch === '*') return '×';
  if (ch === '/') return '÷';
  if (ch === '-') return '−';
  return ch;
}

function dinhDangHienThi(chuoi) {
  return chuoi
    .replace(/([+−×÷])/g, ' $1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

function capNhatManHinh(ketQua, laLoi = false) {
  const chuoiHienThi = dinhDangHienThi(bieuThuc);
  phanTuPhepTinh.textContent = chuoiHienThi || '\u00A0';

  if (ketQua !== undefined) {
    phanTuKetQua.textContent = ketQua;
  } else {
    phanTuKetQua.textContent = chuoiHienThi || '0';
  }

  phanTuKetQua.classList.toggle('loi', laLoi);
  phanTuPhepTinh.scrollLeft = phanTuPhepTinh.scrollWidth;
  phanTuKetQua.scrollLeft = phanTuKetQua.scrollWidth;
}

function demNgoac(chuoi) {
  let mo = 0;
  let dong = 0;
  for (const ch of chuoi) {
    if (ch === '(') mo++;
    else if (ch === ')') dong++;
  }
  return mo - dong;
}

function themKyTu(kyTu) {
  const ch = chuanHoaKyTu(kyTu);
  const cuoi = bieuThuc.slice(-1);

  if (vuaTinhXong) {
    if (/[0-9.]/.test(ch)) {
      bieuThuc = '';
    }
    vuaTinhXong = false;
  }

  if (ch === '.') {
    const soHienTai = bieuThuc.split(/[+−×÷%()]/).pop();
    if (soHienTai.includes('.')) return;
    if (!bieuThuc || TOAN_TU.includes(cuoi) || cuoi === '(') {
      bieuThuc += '0.';
    } else if (cuoi === ')') {
      bieuThuc += '×0.';
    } else {
      bieuThuc += '.';
    }
    capNhatManHinh();
    return;
  }

  if (['+', '−', '×', '÷'].includes(ch)) {
    if (!bieuThuc) {
      if (ch === '−') {
        bieuThuc = '−';
        capNhatManHinh();
      }
      return;
    }
    if (cuoi === '(' && ch !== '−') return;
    if (['+', '−', '×', '÷'].includes(cuoi)) {
      if (bieuThuc.length === 1 && bieuThuc === '−') return;
      bieuThuc = bieuThuc.slice(0, -1) + ch;
    } else {
      bieuThuc += ch;
    }
    capNhatManHinh();
    return;
  }

  if (ch === '%') {
    if (!bieuThuc || TOAN_TU.includes(cuoi) || cuoi === '(') return;
    bieuThuc += '%';
    capNhatManHinh();
    return;
  }

  if (ch === '(') {
    if (/[0-9.)%]/.test(cuoi)) {
      bieuThuc += '×(';
    } else {
      bieuThuc += '(';
    }
    capNhatManHinh();
    return;
  }

  if (ch === ')') {
    if (demNgoac(bieuThuc) <= 0) return;
    if (!bieuThuc || ['+', '−', '×', '÷', '('].includes(cuoi)) return;
    bieuThuc += ')';
    capNhatManHinh();
    return;
  }

  if (/[0-9]/.test(ch)) {
    if (cuoi === ')') {
      bieuThuc += '×' + ch;
    } else {
      bieuThuc += ch;
    }
    capNhatManHinh();
  }
}

function xuLyNgoacTuDong() {
  if (vuaTinhXong) {
    bieuThuc = '';
    vuaTinhXong = false;
  }
  const cuoi = bieuThuc.slice(-1);
  const chenhLech = demNgoac(bieuThuc);

  if (chenhLech > 0 && /[0-9.)%]/.test(cuoi)) {
    themKyTu(')');
  } else {
    themKyTu('(');
  }
}

function xoaTatCa() {
  bieuThuc = '';
  vuaTinhXong = false;
  capNhatManHinh('0', false);
}

function xoaMotKyTu() {
  if (vuaTinhXong) {
    xoaTatCa();
    return;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatManHinh();
}

// Bộ phân tích biểu thức an toàn (Recursive Descent Parser, không dùng eval)
function tachToken(chuoi) {
  const s = chuoi.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  const tokens = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dotCount = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === '.') dotCount++;
        numStr += s[i++];
      }
      if (dotCount > 1 || numStr === '.') {
        throw new Error('Số không hợp lệ');
      }
      tokens.push({ loai: 'SO', giaTri: parseFloat(numStr) });
      continue;
    }
    if ('+-*/%()'.includes(ch)) {
      tokens.push({ loai: 'OP', giaTri: ch });
      i++;
      continue;
    }
    throw new Error('Ký tự không hợp lệ');
  }

  return tokens;
}

function tinhBieuThucAnToan(chuoi) {
  const tokens = tachToken(chuoi);
  if (tokens.length === 0) throw new Error('Biểu thức trống');

  let viTri = 0;

  function xem() {
    return tokens[viTri];
  }

  function lay() {
    return tokens[viTri++];
  }

  function docCongTru() {
    let giaTri = docNhanChia();
    while (xem() && xem().loai === 'OP' && (xem().giaTri === '+' || xem().giaTri === '-')) {
      const op = lay().giaTri;
      const phai = docNhanChia();
      giaTri = op === '+' ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  }

  function docNhanChia() {
    let giaTri = docDonNgoi();
    while (xem() && xem().loai === 'OP' && (xem().giaTri === '*' || xem().giaTri === '/' || xem().giaTri === '%')) {
      const op = lay().giaTri;
      if (op === '%') {
        // Nếu sau '%' là số hoặc '(' thì tính chia lấy dư; ngược lại tính phần trăm (n / 100)
        const tiep = xem();
        if (tiep && (tiep.loai === 'SO' || (tiep.loai === 'OP' && tiep.giaTri === '('))) {
          const phai = docDonNgoi();
          if (phai === 0) throw new Error('Không chia cho 0');
          giaTri = giaTri % phai;
        } else {
          giaTri = giaTri / 100;
        }
      } else {
        const phai = docDonNgoi();
        if (op === '/') {
          if (phai === 0) throw new Error('Không chia cho 0');
          giaTri = giaTri / phai;
        } else {
          giaTri = giaTri * phai;
        }
      }
    }
    return giaTri;
  }

  function docDonNgoi() {
    if (xem() && xem().loai === 'OP' && (xem().giaTri === '+' || xem().giaTri === '-')) {
      const op = lay().giaTri;
      const giaTri = docDonNgoi();
      return op === '-' ? -giaTri : giaTri;
    }
    return docCoBan();
  }

  function docCoBan() {
    const token = xem();
    if (!token) throw new Error('Lỗi cú pháp');

    if (token.loai === 'SO') {
      lay();
      return token.giaTri;
    }

    if (token.loai === 'OP' && token.giaTri === '(') {
      lay();
      const giaTri = docCongTru();
      if (!xem() || xem().giaTri !== ')') {
        throw new Error('Thiếu dấu ngoặc');
      }
      lay();
      return giaTri;
    }

    throw new Error('Lỗi cú pháp');
  }

  const ketQua = docCongTru();
  if (viTri < tokens.length) {
    throw new Error('Lỗi cú pháp');
  }
  if (!Number.isFinite(ketQua)) {
    throw new Error('Lỗi tính toán');
  }
  return ketQua;
}

function dinhDangSo(so) {
  if (Object.is(so, -0)) return '0';
  const lamTron = Number(so.toPrecision(12));
  return lamTron.toString();
}

function tinhKetQua() {
  if (!bieuThuc) return;

  try {
    const ketQuaSo = tinhBieuThucAnToan(bieuThuc);
    const chuoiKetQua = dinhDangSo(ketQuaSo);
    capNhatManHinh(chuoiKetQua, false);
    bieuThuc = chuoiKetQua.replace('-', '−');
    vuaTinhXong = true;
  } catch (err) {
    capNhatManHinh(err.message || 'Lỗi cú pháp', true);
    vuaTinhXong = true;
  }
}

luoiPhim.addEventListener('click', (event) => {
  const nut = event.target.closest('button');
  if (!nut) return;

  const hanhDong = nut.dataset.hanhDong;
  const giaTri = nut.dataset.giaTri;

  if (hanhDong === 'xoa') {
    xoaTatCa();
  } else if (hanhDong === 'ngoac') {
    xuLyNgoacTuDong();
  } else if (hanhDong === 'tinh') {
    tinhKetQua();
  } else if (giaTri !== undefined) {
    themKyTu(giaTri);
  }
});

document.addEventListener('keydown', (event) => {
  const k = event.key;

  if (/^[0-9.]$/.test(k) || ['+', '-', '*', '/', '%', '(', ')'].includes(k)) {
    event.preventDefault();
    themKyTu(k);
  } else if (k === 'Enter' || k === '=') {
    event.preventDefault();
    tinhKetQua();
  } else if (k === 'Backspace') {
    event.preventDefault();
    xoaMotKyTu();
  } else if (k === 'Escape' || k.toLowerCase() === 'c') {
    event.preventDefault();
    xoaTatCa();
  }
});
