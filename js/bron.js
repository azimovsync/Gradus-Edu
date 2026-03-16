// js/bron.js — Kitob bron qilish modal

function openBron(place) {
  if (place) document.getElementById('bron-place-name').textContent = '📍 ' + place;
  document.getElementById('bron-form-body').style.display = 'block';
  document.getElementById('bron-success').style.display  = 'none';

  const d = new Date();
  d.setDate(d.getDate() + 1);
  const ds = d.toISOString().split('T')[0];
  document.getElementById('bron-date').min   = ds;
  document.getElementById('bron-date').value = ds;

  document.getElementById('bron-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBron() {
  document.getElementById('bron-modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('bron-submit-btn').addEventListener('click', () => {
  const book  = document.getElementById('bron-book').value.trim();
  const name  = document.getElementById('bron-name').value.trim();
  const phone = document.getElementById('bron-phone').value.trim();

  if (!book || !name || !phone) {
    showToast("⚠️ Barcha maydonlarni to'ldiring");
    return;
  }

  const place = document.getElementById('bron-place').value;
  const date  = document.getElementById('bron-date').value;

  document.getElementById('bron-form-body').style.display = 'none';
  document.getElementById('bron-success').style.display   = 'block';
  document.getElementById('bron-confirm-msg').textContent =
    `"${book}" — ${place.split('(')[0].trim()} joyida ${date} kuni tayyor. ${name} ga SMS yuborildi.`;

  showToast('✅ Bron muvaffaqiyatli tasdiqlandi!');
});

document.getElementById('bron-close-btn').addEventListener('click', closeBron);
document.getElementById('open-bron-btn').addEventListener('click', () => openBron());

document.querySelectorAll('.bron-trigger').forEach(el =>
  el.addEventListener('click', () => openBron(el.dataset.book))
);

document.getElementById('close-bron').addEventListener('click', closeBron);
document.getElementById('bron-modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeBron();
});
