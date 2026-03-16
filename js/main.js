// js/main.js — Global init & ESC key handler

// ESC closes any open modal
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeTest();
    closeBron();
  }
});
