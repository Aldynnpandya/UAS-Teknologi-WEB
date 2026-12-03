const $ = id => document.getElementById(id);
const form = $('form');
const warna = ['#ef4444', '#f59e0b', '#22c55e', '#16a34a'];
const level = ['Lemah', 'Sedang', 'Kuat', 'Sangat kuat'];

const rules = {
  nama: v => v.trim().length >= 3 || 'Nama minimal 3 karakter.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Format email tidak valid.',
  password: v => (v.length >= 8 && /[a-zA-Z]/.test(v) && /\d/.test(v)) || 'Minimal 8 karakter, harus ada huruf dan angka.',
  konfirmasi: v => (v !== '' && v === $('password').value) || 'Konfirmasi harus sama dengan kata sandi.',
  lahir: v => {
    if (!v) return 'Tanggal lahir wajib diisi.';
    const batas = new Date();
    batas.setFullYear(batas.getFullYear() - 17);
    return new Date(v) <= batas || 'Usia minimal 17 tahun.';
  }
};

const cek = id => {
  const hasil = rules[id]($(id).value);
  $(id).parentElement.querySelector('small').textContent = hasil === true ? '' : hasil;
};

const tampilKekuatan = v => {
  const skor = [v.length >= 8, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /\W|_/.test(v)].filter(Boolean).length;
  const i = Math.max(skor - 1, 0);
  $('bar').style.width = v ? (i + 1) * 25 + '%' : '0';
  $('bar').style.background = warna[i];
  $('teks').textContent = v ? 'Kekuatan: ' + level[i] : '';
};

form.addEventListener('input', e => {
  $('sukses').textContent = '';
  cek(e.target.id);
  if (e.target.id === 'password') {
    tampilKekuatan(e.target.value);
    if ($('konfirmasi').value) cek('konfirmasi');
  }
  $('daftar').disabled = !Object.keys(rules).every(id => rules[id]($(id).value) === true);
});

form.addEventListener('submit', e => {
  e.preventDefault();
  $('sukses').textContent = `Registrasi berhasil, selamat datang ${$('nama').value}!`;
  form.reset();
  tampilKekuatan('');
  $('daftar').disabled = true;
});
