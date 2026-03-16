// js/universities.js — University cards, search & filter

const UNIS = [
  { name: 'MIT',                  country: 'AQSh',             rank: '#1 QS 2025',     score: 'GPA 3.9+',   fill: 95, tag: 'world', top10: true  },
  { name: 'Stanford University',  country: 'AQSh',             rank: '#5 QS 2025',     score: 'GRE 165+',   fill: 92, tag: 'world', top10: true  },
  { name: 'Oxford University',    country: 'UK',               rank: '#3 QS 2025',     score: 'IELTS 7.0+', fill: 90, tag: 'world', top10: true  },
  { name: 'Cambridge University', country: 'UK',               rank: '#2 QS 2025',     score: 'IELTS 7.5+', fill: 93, tag: 'world', top10: true  },
  { name: 'ETH Zurich',           country: 'Shveytsariya',     rank: '#7 QS 2025',     score: 'C1 Nemis',   fill: 85, tag: 'world', top10: true  },
  { name: 'NUS Singapore',        country: 'Singapur',         rank: '#8 QS 2025',     score: 'GPA 3.7+',   fill: 83, tag: 'world', top10: true  },
  { name: 'Imperial College',     country: 'London, UK',       rank: '#6 QS 2025',     score: 'IELTS 6.5+', fill: 84, tag: 'world', top10: true  },
  { name: 'KAIST',                country: 'Janubiy Koreya',   rank: '#47 QS',         score: 'TOEFL 90+',  fill: 72, tag: 'world', top10: false },
  { name: 'Peking University',    country: 'Xitoy',            rank: '#14 QS',         score: 'HSK 5+',     fill: 78, tag: 'world', top10: false },
  { name: 'TU Munich',            country: 'Germaniya',        rank: '#28 QS',         score: 'C1 Nemis',   fill: 74, tag: 'world', top10: false },
  { name: 'TATU',                 country: "Toshkent, UZ",     rank: "#1 O'zbekiston", score: 'DTM 189+',   fill: 88, tag: 'uz',    top10: false },
  { name: 'NUUz',                 country: "Toshkent, UZ",     rank: "#2 O'zbekiston", score: 'DTM 180+',   fill: 82, tag: 'uz',    top10: false },
  { name: 'Westminster Tashkent', country: "Toshkent, UZ",     rank: 'Xalqaro',        score: 'IELTS 5.5+', fill: 70, tag: 'uz',    top10: false },
  { name: 'Turin Polytechnic',    country: "Toshkent, UZ",     rank: 'Xalqaro',        score: 'IELTS 5.0+', fill: 65, tag: 'uz',    top10: false },
  { name: 'Inha University',      country: "Toshkent, UZ",     rank: 'Koreys-Uzbek',   score: 'TOEFL 79+',  fill: 68, tag: 'uz',    top10: false },
  { name: 'WIUT',                 country: "Toshkent, UZ",     rank: 'UK Hamkorlik',   score: 'IELTS 6.0+', fill: 72, tag: 'uz',    top10: false },
];

let activeFilter = 'all';

function renderUnis(data) {
  const grid  = document.getElementById('unis-grid');
  const empty = document.getElementById('unis-empty');
  grid.innerHTML = '';

  if (!data.length) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  data.forEach((u, i) => {
    const card = document.createElement('div');
    card.className = 'uni-card reveal';
    card.style.transitionDelay = (i * 0.05) + 's';
    card.innerHTML = `
      <div class="uni-rank">${u.rank}</div>
      <h4>${u.name}</h4>
      <p>${u.country}</p>
      <div class="uni-score">
        <span>${u.score}</span>
        <div class="uni-bar"><div class="uni-fill" style="width:${u.fill}%"></div></div>
      </div>`;
    grid.appendChild(card);
    requestAnimationFrame(() => revealObserver.observe(card));
  });
}

function filterUnis() {
  const q = document.getElementById('uni-search').value.toLowerCase();
  const data = UNIS.filter(u => {
    const matchFilter =
      activeFilter === 'all' ||
      u.tag === activeFilter ||
      (activeFilter === 'top10' && u.top10);
    const matchQ = !q || u.name.toLowerCase().includes(q) || u.country.toLowerCase().includes(q);
    return matchFilter && matchQ;
  });
  renderUnis(data);
}

document.getElementById('uni-search').addEventListener('input', filterUnis);

document.querySelectorAll('.filter-tab').forEach(btn =>
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    filterUnis();
  })
);

renderUnis(UNIS);
