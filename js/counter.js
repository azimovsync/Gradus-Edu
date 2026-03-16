// js/counter.js — Animated number counters

function animateCounter(el, target) {
  const suffix = el.querySelector('span') ? el.querySelector('span').outerHTML : '';
  const steps  = 60;
  const duration = 1800;
  let cur = 0, n = 0;

  const iv = setInterval(() => {
    n++;
    cur = Math.min(Math.round(target / steps * n), target);
    const display = cur >= 1000 ? (cur / 1000).toFixed(1) + 'K' : cur;
    el.innerHTML = display + suffix;
    if (cur >= target) clearInterval(iv);
  }, duration / steps);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = '1';
      animateCounter(e.target, parseInt(e.target.dataset.count));
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
