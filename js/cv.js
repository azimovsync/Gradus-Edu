// js/cv.js — Real-time CV builder

let expEntries = [];
let eduEntries = [];

const CV_LABELS = {
  uz: { exp: "Ish Tajribasi", edu: "Ta'lim", skills: "Ko'nikmalar" },
  ru: { exp: "Опыт работы",   edu: "Образование", skills: "Навыки" },
  en: { exp: "Work Experience", edu: "Education",  skills: "Skills" },
};

const HEAD_LABELS = {
  uz: ["👤 Shaxsiy Ma'lumotlar", "💼 Ish Tajribasi", "🎓 Ta'lim", "⚡ Ko'nikmalar", "🌐 CV Tili"],
  ru: ["👤 Личные Данные", "💼 Опыт Работы", "🎓 Образование", "⚡ Навыки", "🌐 Язык CV"],
  en: ["👤 Personal Info", "💼 Work Experience", "🎓 Education", "⚡ Skills", "🌐 CV Language"],
};

function updateCVLabels() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'uz';
  const l = CV_LABELS[lang] || CV_LABELS.uz;
  const h = HEAD_LABELS[lang] || HEAD_LABELS.uz;

  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set('prev-exp-label',    l.exp);
  set('prev-edu-label',    l.edu);
  set('prev-skills-label', l.skills);

  document.querySelectorAll('.cv-group-head').forEach((el, i) => {
    if (h[i]) el.textContent = h[i];
  });
}

// --- Entry management ---
function addEntry(type) {
  const id = Date.now();
  if (type === 'exp') {
    expEntries.push({ id, role: '', company: '', years: '' });
    renderExpList();
  } else {
    eduEntries.push({ id, degree: '', school: '', years: '' });
    renderEduList();
  }
}

function removeEntry(type, id) {
  if (type === 'exp') { expEntries = expEntries.filter(e => e.id !== id); renderExpList(); }
  else                { eduEntries = eduEntries.filter(e => e.id !== id); renderEduList(); }
}

function updateEntry(type, id, field, val) {
  const arr = type === 'exp' ? expEntries : eduEntries;
  const entry = arr.find(e => e.id === id);
  if (entry) { entry[field] = val; updateCV(); }
}

function renderExpList() {
  document.getElementById('exp-list').innerHTML = expEntries.map(e => `
    <div class="cv-entry">
      <button class="cv-entry-remove" onclick="removeEntry('exp',${e.id})">×</button>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Lavozim</label>
          <input class="form-input" value="${e.role}" oninput="updateEntry('exp',${e.id},'role',this.value)" placeholder="Frontend Developer"/>
        </div>
        <div class="form-group">
          <label class="form-label">Kompaniya</label>
          <input class="form-input" value="${e.company}" oninput="updateEntry('exp',${e.id},'company',this.value)" placeholder="IT Startup"/>
        </div>
      </div>
      <div class="form-group mt12">
        <label class="form-label">Yillar</label>
        <input class="form-input" value="${e.years}" oninput="updateEntry('exp',${e.id},'years',this.value)" placeholder="2022–hozir"/>
      </div>
    </div>`).join('');
  updateCV();
}

function renderEduList() {
  document.getElementById('edu-list').innerHTML = eduEntries.map(e => `
    <div class="cv-entry">
      <button class="cv-entry-remove" onclick="removeEntry('edu',${e.id})">×</button>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Yo'nalish</label>
          <input class="form-input" value="${e.degree}" oninput="updateEntry('edu',${e.id},'degree',this.value)" placeholder="Kompyuter Injiniringi"/>
        </div>
        <div class="form-group">
          <label class="form-label">Universitet</label>
          <input class="form-input" value="${e.school}" oninput="updateEntry('edu',${e.id},'school',this.value)" placeholder="TATU"/>
        </div>
      </div>
      <div class="form-group mt12">
        <label class="form-label">Yillar</label>
        <input class="form-input" value="${e.years}" oninput="updateEntry('edu',${e.id},'years',this.value)" placeholder="2020–2024"/>
      </div>
    </div>`).join('');
  updateCV();
}

// --- Live preview update ---
function updateCV() {
  const name   = document.getElementById('cv-name').value   || 'Ismi Familiyasi';
  const role   = document.getElementById('cv-role').value   || 'Kasb / Lavozim';
  const email  = document.getElementById('cv-email').value  || 'email@gmail.com';
  const phone  = document.getElementById('cv-phone').value  || '+998 90 000 00 00';
  const city   = document.getElementById('cv-city').value   || 'Toshkent';
  const skills = document.getElementById('cv-skills').value;

  document.getElementById('prev-name').textContent    = name;
  document.getElementById('prev-role').textContent    = role;
  document.getElementById('prev-contact').innerHTML   = `${email}<br/>${phone}<br/>${city}`;

  const expEl = document.getElementById('prev-exp');
  expEl.innerHTML = expEntries.length
    ? expEntries.map(e =>
        `<div class="cvp-item">${[e.role, e.company, e.years].filter(Boolean).join(' — ')}</div>`
      ).join('')
    : '<div class="cvp-item muted">Ma\'lumot kiriting...</div>';

  const eduEl = document.getElementById('prev-edu');
  eduEl.innerHTML = eduEntries.length
    ? eduEntries.map(e =>
        `<div class="cvp-item">${[e.school, e.degree, e.years].filter(Boolean).join(' — ')}</div>`
      ).join('')
    : '<div class="cvp-item muted">Ma\'lumot kiriting...</div>';

  const skillsEl = document.getElementById('prev-skills');
  skillsEl.innerHTML = skills
    ? skills.split(',').map(s => s.trim()).filter(Boolean)
        .map(s => `<span class="cvp-skill">${s}</span>`).join('')
    : '<span class="cvp-skill">React</span><span class="cvp-skill">Python</span>';

  suggestSkills(role);
}

// --- AI skill suggestions ---
const SKILL_MAP = {
  developer: ['JavaScript', 'React', 'Node.js', 'Git', 'TypeScript'],
  designer:  ['Figma', 'Adobe XD', 'Illustrator', 'UI/UX', 'Sketch'],
  data:      ['Python', 'SQL', 'Pandas', 'TensorFlow', 'Tableau'],
  manager:   ['Leadership', 'Agile', 'Jira', 'PMP', 'MS Office'],
  doctor:    ['Clinical Research', 'Patient Care', 'Medical Ethics', 'Anatomy'],
  default:   ['Microsoft Office', 'Communication', 'Problem Solving', 'Teamwork', 'Time Management'],
};

let suggestTimer;
function suggestSkills(role) {
  const area = document.getElementById('ai-suggest-area');
  clearTimeout(suggestTimer);
  if (!role || role === 'Kasb / Lavozim') { area.innerHTML = ''; return; }

  const r = role.toLowerCase();
  const key =
    r.match(/develop|dastur|program/)    ? 'developer' :
    r.match(/design/)                    ? 'designer'  :
    r.match(/data|ma['']lumot|analyt/)   ? 'data'      :
    r.match(/manager|boshqar|director/)  ? 'manager'   :
    r.match(/doktor|doctor|tibb|nurse/)  ? 'doctor'    : 'default';

  suggestTimer = setTimeout(() => {
    area.innerHTML = `
      <div class="ai-suggest-label">🤖 AI tavsiyalari:</div>
      <div>
        ${SKILL_MAP[key].map(c =>
          `<span class="ai-chip" onclick="addSkill('${c}')">${c} +</span>`
        ).join('')}
      </div>`;
  }, 300);
}

function addSkill(skill) {
  const inp = document.getElementById('cv-skills');
  if (!inp.value.includes(skill)) {
    inp.value = inp.value ? inp.value + ', ' + skill : skill;
    updateCV();
    showToast('✅ ' + skill + " qo'shildi");
  }
}

// --- Download / Print ---
function downloadCV() {
  const name    = document.getElementById('cv-name').value || 'CV';
  const preview = document.getElementById('cv-preview');
  const w = window.open('', '_blank');

  w.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>${name} — CV</title>
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'DM Sans', sans-serif; padding: 32px; max-width: 700px; margin: 0 auto; color: #1a1a2e; font-size: 14px; }
    @media print { body { padding: 16px; } }
  </style>
</head>
<body>
  ${preview.innerHTML.replace(/<button[^>]*>.*?<\/button>/gs, '')}
</body>
</html>`);

  w.document.close();
  setTimeout(() => { w.focus(); w.print(); }, 600);
  showToast('📄 CV tayyorlanmoqda...');
}

// --- Bind buttons ---
document.getElementById('add-exp-btn').addEventListener('click', () => addEntry('exp'));
document.getElementById('add-edu-btn').addEventListener('click', () => addEntry('edu'));

document.getElementById('cv-download-btn').addEventListener('click', downloadCV);
document.getElementById('cv-dl-btn2').addEventListener('click', downloadCV);

['cv-name','cv-role','cv-email','cv-phone','cv-city','cv-skills','cv-lang'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateCV);
});

// Initialize with one entry each
addEntry('exp');
addEntry('edu');
