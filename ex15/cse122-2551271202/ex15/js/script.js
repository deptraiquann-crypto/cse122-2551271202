// Máy tính bỏ túi - tính biểu thức bằng bộ phân tích cú pháp, KHÔNG dùng eval().
const OPS = '+−×÷';

function tokenize(s) {
  const tokens = [];
  const re = /\s*(\d+\.?\d*|\.\d+|[+−×÷()%])/gy;
  let m, last = 0;
  while ((m = re.exec(s)) !== null) { tokens.push(m[1]); last = re.lastIndex; }
  if (s.slice(last).trim() !== '') throw new Error('Ký tự không hợp lệ');
  return tokens;
}

function tinh(s) {
  const t = tokenize(s);
  let i = 0;
  const peek = () => t[i];
  const next = () => t[i++];

  function expr() {
    let v = term();
    while (peek() === '+' || peek() === '−') v = next() === '+' ? v + term() : v - term();
    return v;
  }
  function term() {
    let v = unary();
    while (peek() === '×' || peek() === '÷') {
      if (next() === '×') v *= unary();
      else {
        const d = unary();
        if (d === 0) throw new Error('Chia cho 0');
        v /= d;
      }
    }
    return v;
  }
  function unary() {
    if (peek() === '−') { next(); return -unary(); }
    return postfix();
  }
  function postfix() {
    let v = primary();
    while (peek() === '%') { next(); v /= 100; }
    return v;
  }
  function primary() {
    const x = next();
    if (x === '(') {
      const v = expr();
      if (next() !== ')') throw new Error('Thiếu )');
      return v;
    }
    if (x !== undefined && /^[\d.]/.test(x)) return parseFloat(x);
    throw new Error('Biểu thức sai');
  }

  const kq = expr();
  if (i < t.length) throw new Error('Biểu thức sai');
  return kq;
}

function dinhDang(n) {
  if (!isFinite(n)) throw new Error('Không hợp lệ');
  return String(parseFloat(n.toPrecision(12)));
}

function dongNgoac(s) {
  const mo = (s.match(/\(/g) || []).length;
  const dong = (s.match(/\)/g) || []).length;
  return s + ')'.repeat(Math.max(0, mo - dong));
}

if (typeof document !== 'undefined') {
  const elPhepTinh = document.querySelector('.phep-tinh');
  const elKetQua = document.querySelector('.ket-qua');
  let bieuThuc = '';
  let daTinh = false;

  function hienThi() {
    elPhepTinh.textContent = bieuThuc;
    if (bieuThuc === '') { elKetQua.textContent = '0'; return; }
    try { elKetQua.textContent = dinhDang(tinh(dongNgoac(bieuThuc))); }
    catch (e) { /* đang nhập dở: giữ kết quả cũ */ }
  }

  function nhap(c) {
    const cuoi = bieuThuc.slice(-1);
    if (daTinh) {
      // Gõ số mới -> bắt đầu lại; gõ phép tính -> tính tiếp từ kết quả
      if (!OPS.includes(c) && c !== '%') bieuThuc = '';
      daTinh = false;
    }
    if (OPS.includes(c)) {
      if (bieuThuc === '' || cuoi === '(') { if (c === '−') bieuThuc += c; }
      else if (OPS.includes(cuoi)) bieuThuc = bieuThuc.slice(0, -1) + c;
      else bieuThuc += c;
    } else if (c === '%') {
      if (/[\d)%]$/.test(bieuThuc)) bieuThuc += c;
    } else if (c === '.') {
      const so = bieuThuc.split(/[+−×÷()%]/).pop();
      if (!so.includes('.')) bieuThuc += so === '' ? '0.' : '.';
    } else {
      if (cuoi === ')' || cuoi === '%') bieuThuc += '×';
      bieuThuc += c;
    }
    hienThi();
  }

  function ngoac() {
    daTinh = false;
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);
    if (mo > dong && /[\d)%]/.test(cuoi)) bieuThuc += ')';
    else {
      if (/[\d)%]/.test(cuoi)) bieuThuc += '×';
      bieuThuc += '(';
    }
    hienThi();
  }

  function xoaHet() { bieuThuc = ''; daTinh = false; elKetQua.classList.remove('loi'); hienThi(); }
  function xoaMot() { bieuThuc = bieuThuc.slice(0, -1); daTinh = false; hienThi(); }

  function bang() {
    if (bieuThuc === '') return;
    try {
      const kq = dinhDang(tinh(dongNgoac(bieuThuc)));
      elPhepTinh.textContent = dongNgoac(bieuThuc) + ' =';
      elKetQua.textContent = kq;
      bieuThuc = kq.replace('-', '−');
      daTinh = true;
    } catch (e) {
      elKetQua.textContent = 'Lỗi';
    }
  }

  document.querySelector('.ban-phim').addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;
    const { action, value } = nut.dataset;
    if (action === 'clear') xoaHet();
    else if (action === 'equals') bang();
    else if (action === 'paren') ngoac();
    else nhap(value);
  });

  document.addEventListener('keydown', (e) => {
    const k = e.key;
    const map = { '-': '−', '*': '×', '/': '÷' };
    if (/^[0-9.%+]$/.test(k)) nhap(k);
    else if (map[k]) { e.preventDefault(); nhap(map[k]); }
    else if (k === '(' || k === ')') ngoac();
    else if (k === 'Enter' || k === '=') { e.preventDefault(); bang(); }
    else if (k === 'Backspace') xoaMot();
    else if (k === 'Escape' || k === 'c' || k === 'C') xoaHet();
  });
}

if (typeof module !== 'undefined') module.exports = { tinh, dinhDang };
