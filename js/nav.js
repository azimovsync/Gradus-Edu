// js/nav.js — Hamburger menu + active nav links + scroll shadow

const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobile-menu');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
});

mob.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    mob.classList.remove('open');
  })
);

// Active nav link on scroll
const allSections = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  allSections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 150) current = s.id;
  });
  navLinks.forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + current)
  );

  // Nav shadow
  document.getElementById('main-nav').style.boxShadow =
    window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,0.25)' : 'none';
});
