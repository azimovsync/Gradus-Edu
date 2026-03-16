// js/test.js — Psixologik test modal

const QUESTIONS = [
  {
    q: "Muammo yechishda qaysi usulni afzal ko'rasiz?",
    opts: ['Mantiqiy tahlil', "Ijodiy yondashuv", "Guruhda muhokama", "Tajriba va sinov"]
  },
  {
    q: "Bo'sh vaqtingizda nima qilishni yaxshi ko'rasiz?",
    opts: ["Kitob yoki maqola o'qish", "Narsa yaratish yoki loyihalash", "Odamlar bilan suhbatlashish", "Tabiatda yoki sport bilan"]
  },
  {
    q: "Qaysi ish muhiti siz uchun qulay?",
    opts: ["Tinch, yolg'iz ishlash", "Ijodiy, rang-barang muhit", "Jamoaviy, muloqotli ish", "Jadal, amaliy ish"]
  },
  {
    q: "Kuchli tomoningiz nima?",
    opts: ["Tahlil va mantiq", "Ijod va dizayn", "Aloqa va empatiya", "Harakat va qo'l mehnati"]
  },
  {
    q: "Qaysi maqsad sizga yaqinroq?",
    opts: ["Muammolarni hal qilish", "Go'zal narsa yaratish", "Odamlarga yordam berish", "Qo'l bilan narsa qurish"]
  },
];

const RESULTS = [
  {
    type: 'Analitik Tafakkurchi',
    emoji: '🔬',
    desc: "Siz murakkab masalalarni tahlil qilish va mantiqiy yechim topishda ustasiz. IT, ilm-fan va muhandislik sohalari siz uchun ideal.",
    careers: ['Dasturchi', 'Data Scientist', 'Muhandis', 'Tadqiqotchi', 'Moliyachi']
  },
  {
    type: 'Ijodiy Innovator',
    emoji: '🎨',
    desc: "Siz g'oyalarni vizual ko'rinishda ifodalashni va yangi narsalar yaratishni yaxshi ko'rasiz. Dizayn va san'at sohalari siz uchun ideal.",
    careers: ['UX Designer', 'Arxitektor', 'Reklama Mutaxassisi', 'Rejissyor', 'Marketing']
  },
  {
    type: "Inson Yo'nalishi",
    emoji: '🤝',
    desc: "Siz odamlar bilan ishlash va ularga yordam berishda eng yaxshisiz. Ijtimoiy va tibbiy sohalar siz uchun ideal.",
    careers: ['Psixolog', "O'qituvchi", 'Doktor', 'HR Mutaxassis', 'Konsultant']
  },
  {
    type: 'Amaliy Harakat',
    emoji: '⚙️',
    desc: "Siz qo'l bilan ishlash va real natijalar ko'rishni yaxshi ko'rasiz. Muhandislik va qurilish sohalari ideal.",
    careers: ['Mexanik', 'Elektrotexnik', 'Qurilishchi', 'Sport Mutaxassisi', 'Agro Muhandis']
  },
];

let testAnswers = [];
let currentQuestion = 0;

function openTest() {
  testAnswers = [];
  currentQuestion = 0;
  renderQuestion();
  document.getElementById('test-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeTest() {
  document.getElementById('test-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function renderQuestion() {
  const body = document.getElementById('test-body');
  if (currentQuestion >= QUESTIONS.length) { showResult(); return; }

  const q   = QUESTIONS[currentQuestion];
  const pct = Math.round(currentQuestion / QUESTIONS.length * 100);

  body.innerHTML = `
    <div class="test-progress">
      <div class="test-progress-label">${currentQuestion + 1} / ${QUESTIONS.length} savol</div>
      <div class="test-progress-bar">
        <div class="test-progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
    <div class="test-question">
      <h3>${q.q}</h3>
      <div class="test-options">
        ${q.opts.map((opt, i) =>
          `<button class="test-option" data-idx="${i}">${opt}</button>`
        ).join('')}
      </div>
    </div>
    <div class="test-nav">
      <button class="btn-secondary" id="test-cancel-btn" style="padding:10px 20px;font-size:13px">Bekor qilish</button>
      <span style="font-size:13px;color:var(--muted)">Javobni tanlang</span>
    </div>`;

  document.getElementById('test-cancel-btn').addEventListener('click', closeTest);

  document.querySelectorAll('.test-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.test-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const idx = parseInt(btn.dataset.idx);
      setTimeout(() => {
        testAnswers.push(idx);
        currentQuestion++;
        renderQuestion();
      }, 380);
    });
  });
}

function showResult() {
  const counts = [0, 0, 0, 0];
  testAnswers.forEach(a => counts[a]++);
  const r = RESULTS[counts.indexOf(Math.max(...counts))];

  document.getElementById('test-body').innerHTML = `
    <div class="test-result">
      <div class="result-emoji">${r.emoji}</div>
      <div class="result-type">${r.type}</div>
      <div class="result-desc">${r.desc}</div>
      <div class="result-careers">
        ${r.careers.map(c => `<span class="result-career">${c}</span>`).join('')}
      </div>
      <div class="result-actions">
        <button class="btn-primary" id="res-cv-btn">📄 CV Yaratish</button>
        <button class="btn-secondary" id="res-retry-btn">🔄 Qayta topshirish</button>
      </div>
    </div>`;

  document.getElementById('res-cv-btn').addEventListener('click', () => {
    closeTest();
    document.getElementById('cv').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('res-retry-btn').addEventListener('click', openTest);
}

// Bind all open-test buttons
['open-test-btn', 'hero-test-btn', 'cta-test-btn', 'nav-test-btn'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', e => { e.preventDefault(); openTest(); });
});

document.getElementById('mobile-test-link').addEventListener('click', e => {
  e.preventDefault();
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
  openTest();
});

document.getElementById('close-test').addEventListener('click', closeTest);
document.getElementById('test-modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeTest();
});
