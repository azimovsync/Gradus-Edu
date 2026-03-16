// js/i18n.js — Til o'zgartirish moduli

const TRANSLATIONS = {
  uz: {
    'nav.features': 'Xizmatlar',
    'nav.certs': 'Sertifikatlar',
    'nav.unis': 'Universitetlar',
    'nav.cv': 'CV Yaratish',
    'nav.local': 'Atrofingizda',
    'nav.cta': 'Testni Boshlash →',
    'hero.badge': "O'zbekiston №1 Ta'lim Platformasi",
    'hero.title2': 'shakllantiring',
    'hero.sub': "Kitoblar, sertifikatlar, CV, universitetlar, psixologik testlar — hammasi bir joyda.",
    'hero.cta1': 'Bepul Boshlash',
    'hero.cta2': 'Qanday ishlaydi?',
    'hero.stat1': 'Foydalanuvchilar',
    'hero.stat2': 'Kitoblar & Podcastlar',
    'hero.stat3': 'Universitetlar',
    'hero.stat4': 'Mamnun foydalanuvchilar',
    'features.label': 'Xizmatlar',
    'features.title': 'Hamma narsani bir platformadan',
    'features.sub': "Kasbingizdan tortib chet eldagi imkoniyatlargacha — Gradus Edu yoningizda.",
    'f1.title': 'Kitoblar & Podcastlar',
    'f1.desc': "Kasbingizga oid kitoblar va eng dolzarb podcastlar. O'zbek, rus va ingliz tillarida.",
    'f2.title': 'CV Yaratish (AI bilan)',
    'f2.desc': "Professional CV tayyorlang. Xalqaro standartlarga mos ATS-friendly formatda.",
    'f3.title': 'Xalqaro Sertifikatlar',
    'f3.desc': "IELTS, TOEFL, CFA, PMP va boshqa 200+ sertifikatlar uchun roadmap.",
    'f4.title': "Chet Elda Ishlash & O'qish",
    'f4.desc': "Zarur hujjatlar, vizalar, til talablari. 50+ davlat bo'yicha tayyorgarlik rejasi.",
    'f5.title': 'Psixologik Testlar',
    'f5.desc': "MBTI, Holland va boshqa testlar orqali qaysi kasb egasi bo'lishingizni aniqlang.",
    'f6.title': 'Universitetlarga Kirish',
    'f6.desc': "TOP-100 universitetlarga qanday kirish, kirish ballari va stipendiyalar.",
    'f7.title': "Atrofingizdagi O'quv Markazlar",
    'f7.desc': "Kurslar, kutubxonalar, kitob do'konlari haqida ma'lumot va reyting.",
    'f8.title': 'Kitob Bron Qilish',
    'f8.desc': "Yaqin kutubxona yoki kitob do'konidan kitobni onlayn bron qiling.",
    'f9.title': 'Diplomlar Haqida',
    'f9.desc': "O'zbekiston va xorij diplomlarini solishtirish, nostrifikatsiya va tan olinishi.",
  },
  ru: {
    'nav.features': 'Услуги',
    'nav.certs': 'Сертификаты',
    'nav.unis': 'Университеты',
    'nav.cv': 'Создать CV',
    'nav.local': 'Рядом с вами',
    'nav.cta': 'Начать тест →',
    'hero.badge': "Платформа №1 в Узбекистане",
    'hero.title2': 'формируй',
    'hero.sub': "Книги, сертификаты, CV, университеты, психологические тесты — всё в одном месте.",
    'hero.cta1': 'Начать бесплатно',
    'hero.cta2': 'Как это работает?',
    'hero.stat1': 'Пользователи',
    'hero.stat2': 'Книги и Подкасты',
    'hero.stat3': 'Университеты',
    'hero.stat4': 'Довольных пользователей',
    'features.label': 'Услуги',
    'features.title': 'Всё с одной платформы',
    'features.sub': "От вашей профессии до возможностей за рубежом — Gradus Edu рядом с вами.",
    'f1.title': 'Книги и Подкасты',
    'f1.desc': "Книги по вашей профессии и актуальные подкасты. На узбекском, русском и английском.",
    'f2.title': 'Создание CV (с AI)',
    'f2.desc': "Профессиональное ATS-friendly резюме. Соответствует международным стандартам.",
    'f3.title': 'Международные Сертификаты',
    'f3.desc': "Roadmap для IELTS, TOEFL, CFA, PMP и 200+ других сертификатов.",
    'f4.title': 'Работа и учёба за рубежом',
    'f4.desc': "Документы, визы, языковые требования и план подготовки. 50+ стран.",
    'f5.title': 'Психологические Тесты',
    'f5.desc': "MBTI, Holland и другие тесты для определения подходящей профессии.",
    'f6.title': 'Поступление в университеты',
    'f6.desc': "Как поступить в TOP-100, баллы, факультеты и стипендии.",
    'f7.title': 'Учебные центры рядом',
    'f7.desc': "Курсы, библиотеки, книжные магазины с рейтингами рядом с вами.",
    'f8.title': 'Бронирование книг',
    'f8.desc': "Забронируйте книгу онлайн в ближайшей библиотеке или книжном магазине.",
    'f9.title': 'О дипломах',
    'f9.desc': "Сравнение дипломов Узбекистана и зарубежных стран, нострификация.",
  },
  en: {
    'nav.features': 'Services',
    'nav.certs': 'Certifications',
    'nav.unis': 'Universities',
    'nav.cv': 'Build CV',
    'nav.local': 'Near You',
    'nav.cta': 'Start Test →',
    'hero.badge': "Uzbekistan's #1 Education Platform",
    'hero.title2': 'shape',
    'hero.sub': "Books, certifications, CV, universities, psychological tests — all in one place.",
    'hero.cta1': 'Start for Free',
    'hero.cta2': 'How it works?',
    'hero.stat1': 'Users',
    'hero.stat2': 'Books & Podcasts',
    'hero.stat3': 'Universities',
    'hero.stat4': 'Satisfied Users',
    'features.label': 'Services',
    'features.title': 'Everything from one platform',
    'features.sub': "From your profession to global opportunities — Gradus Edu has you covered.",
    'f1.title': 'Books & Podcasts',
    'f1.desc': "Books for your profession and top podcasts. In Uzbek, Russian and English.",
    'f2.title': 'CV Builder (with AI)',
    'f2.desc': "Create a professional CV. ATS-friendly format meeting international standards.",
    'f3.title': 'International Certifications',
    'f3.desc': "Roadmap for IELTS, TOEFL, CFA, PMP and 200+ certifications.",
    'f4.title': 'Work & Study Abroad',
    'f4.desc': "Documents, visas, language requirements and preparation plans. 50+ countries.",
    'f5.title': 'Psychological Tests',
    'f5.desc': "MBTI, Holland and other tests to identify your ideal career path.",
    'f6.title': 'University Admissions',
    'f6.desc': "How to get into TOP-100 universities, admission scores and scholarships.",
    'f7.title': 'Nearby Learning Centers',
    'f7.desc': "Courses, libraries, bookstores with information and ratings near you.",
    'f8.title': 'Book Reservation',
    'f8.desc': "Reserve a book online at your nearest library or bookstore.",
    'f9.title': 'About Diplomas',
    'f9.desc': "Compare Uzbekistan and international diplomas, recognition and nostrification.",
  }
};

let currentLang = 'uz';

function applyLang(lang) {
  currentLang = lang;
  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang)
  );

  if (typeof updateCVLabels === 'function') updateCVLabels();
}

document.querySelectorAll('.lang-btn').forEach(btn =>
  btn.addEventListener('click', () => applyLang(btn.dataset.lang))
);
