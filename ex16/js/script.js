const KHOA_LUU_TRU = 'cse122_ex16_todos';

const duLieuMacDinh = [
  { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
  { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
  { id: 3, ten: 'Quay video OBS nộp bài', done: false }
];

function taiDanhSach() {
  try {
    const duLieu = localStorage.getItem(KHOA_LUU_TRU);
    if (!duLieu) return duLieuMacDinh.map((viec) => ({ ...viec }));
    const parsed = JSON.parse(duLieu);
    return Array.isArray(parsed) ? parsed : duLieuMacDinh.map((viec) => ({ ...viec }));
  } catch {
    return duLieuMacDinh.map((viec) => ({ ...viec }));
  }
}

function luuDanhSach(ds) {
  try {
    localStorage.setItem(KHOA_LUU_TRU, JSON.stringify(ds));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

let danhSachViec = taiDanhSach();
let idTiepTheo = danhSachViec.reduce((max, item) => Math.max(max, item.id), 0) + 1;

const formViec = document.getElementById('form-viec');
const nhapViec = document.getElementById('nhap-viec');
const khungDanhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

function veDanhSach() {
  khungDanhSach.innerHTML = '';

  if (danhSachViec.length === 0) {
    const dongTrong = document.createElement('li');
    dongTrong.className = 'trong';
    dongTrong.textContent = 'Chưa có công việc nào. Hãy thêm việc mới ở trên!';
    khungDanhSach.appendChild(dongTrong);
  } else {
    danhSachViec.forEach((viec) => {
      const li = document.createElement('li');
      if (viec.done) li.classList.add('done');

      const vungViec = document.createElement('div');
      vungViec.className = 'vung-viec';
      vungViec.setAttribute('role', 'checkbox');
      vungViec.setAttribute('aria-checked', String(viec.done));
      vungViec.tabIndex = 0;

      const oKiem = document.createElement('span');
      oKiem.className = 'o-kiem';
      oKiem.setAttribute('aria-hidden', 'true');

      const tenViec = document.createElement('span');
      tenViec.className = 'ten-viec';
      tenViec.textContent = viec.ten;

      const doiTrangThai = () => {
        viec.done = !viec.done;
        luuDanhSach(danhSachViec);
        veDanhSach();
      };

      vungViec.addEventListener('click', doiTrangThai);
      vungViec.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          doiTrangThai();
        }
      });

      vungViec.appendChild(oKiem);
      vungViec.appendChild(tenViec);

      const nutXoa = document.createElement('button');
      nutXoa.type = 'button';
      nutXoa.className = 'nut-xoa';
      nutXoa.textContent = 'Xoá';
      nutXoa.setAttribute('aria-label', `Xoá công việc: ${viec.ten}`);
      nutXoa.addEventListener('click', () => {
        danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
        luuDanhSach(danhSachViec);
        veDanhSach();
      });

      li.appendChild(vungViec);
      li.appendChild(nutXoa);
      khungDanhSach.appendChild(li);
    });
  }

  const soChuaXong = danhSachViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

formViec.addEventListener('submit', (event) => {
  event.preventDefault();
  const tenMoi = nhapViec.value.trim();
  if (!tenMoi) {
    nhapViec.focus();
    return;
  }

  danhSachViec.push({
    id: idTiepTheo++,
    ten: tenMoi,
    done: false
  });

  nhapViec.value = '';
  nhapViec.focus();
  luuDanhSach(danhSachViec);
  veDanhSach();
});

veDanhSach();
