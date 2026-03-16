// js/theme.js — Dark / Light mode

let isDark = true;

document.getElementById('theme-toggle').addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.getElementById('theme-toggle').textContent = isDark ? '🌙' : '☀️';
  showToast(isDark ? "🌙 Qorong'u mavzu yoqildi" : '☀️ Yorug\' mavzu yoqildi');
});
