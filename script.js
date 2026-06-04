'use strict';

// ===== 多言語対応 =====
const translations = {
  ja: {
    'nav-home':               'ホーム',
    'nav-about':              '自己紹介',
    'nav-hobbies':            '趣味',
    'nav-contact':            'お問い合わせ',
    'hero-greeting':          'はじめまして',
    'hero-job':               '会社員（事務職）',
    'hero-catch':             '日々の業務を丁寧に。',
    'hero-btn':               'もっと知る',
    'about-title':            '自己紹介',
    'about-p1':               'はじめまして、吉 順太（よし じゅんた）と申します。',
    'about-p2':               '職業は、事務職です。',
    'about-p3':               '趣味は読書やスマホゲームです。休日は近所の散歩でリフレッシュするのが日課です。',
    'profile-name-label':     '氏名',
    'profile-name-value':     '吉 順太',
    'profile-job-label':      '職業',
    'profile-job-value':      '会社員（事務職）',
    'profile-hobby-label':    '趣味',
    'profile-hobby-value':    '読書 / スマホゲーム / 散歩',
    'hobbies-title':          '趣味',
    'hobby1-title':           '読書',
    'hobby1-desc':            'ジャンルを問わず本を読むことが好きです。小説から実用書まで、新しい知識や世界観との出会いを楽しんでいます。',
    'hobby2-title':           'スマホゲーム',
    'hobby2-desc':            '通勤中や休憩時間にスマホゲームを楽しんでいます。リズムゲームが特に好きです。',
    'hobby3-title':           '散歩',
    'hobby3-desc':            '休日に近所を歩き回るのが気分転換になっています。季節の変化を感じながらのんびり歩くのが好きです。',
    'contact-title':          'お問い合わせ',
    'contact-lead':           'お問い合わせは下記のメールアドレスまでお願いします。',
    'contact-required-title': 'メール送信時は以下の内容をご記入ください',
    'required-badge':         '必須',
    'required-name':          'お名前',
    'required-email':         'メールアドレス',
    'required-message':       'お問い合わせの内容',
  },
  en: {
    'nav-home':               'Home',
    'nav-about':              'About',
    'nav-hobbies':            'Hobbies',
    'nav-contact':            'Contact',
    'hero-greeting':          'Nice to meet you',
    'hero-job':               'Office Worker',
    'hero-catch':             'Handling daily tasks with care.',
    'hero-btn':               'Learn More',
    'about-title':            'About Me',
    'about-p1':               'Hello, my name is Junta Yoshi.',
    'about-p2':               'I work as an office clerk.',
    'about-p3':               'My hobbies include reading and mobile games. On days off, I enjoy refreshing myself with walks around the neighborhood.',
    'profile-name-label':     'Name',
    'profile-name-value':     'Junta Yoshi',
    'profile-job-label':      'Occupation',
    'profile-job-value':      'Office Worker',
    'profile-hobby-label':    'Hobbies',
    'profile-hobby-value':    'Reading / Mobile Games / Walking',
    'hobbies-title':          'Hobbies',
    'hobby1-title':           'Reading',
    'hobby1-desc':            'I love reading books of all genres. From novels to non-fiction, I enjoy discovering new knowledge and worlds.',
    'hobby2-title':           'Mobile Games',
    'hobby2-desc':            'I enjoy mobile games during commutes and breaks. I especially love rhythm games.',
    'hobby3-title':           'Walking',
    'hobby3-desc':            'Taking walks around the neighborhood is a great way to refresh. I enjoy strolling at a leisurely pace while appreciating the changing seasons.',
    'contact-title':          'Contact',
    'contact-lead':           'Please send your inquiries to the email address below.',
    'contact-required-title': 'Please include the following in your email',
    'required-badge':         'Required',
    'required-name':          'Your Name',
    'required-email':         'Email Address',
    'required-message':       'Message',
  },
};

const langToggle = document.getElementById('lang-toggle');
let currentLang = (() => {
  const saved = localStorage.getItem('lang');
  if (saved === 'ja' || saved === 'en') return saved;
  return navigator.language.startsWith('en') ? 'en' : 'ja';
})();

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key] !== undefined) el.textContent = translations[lang][key];
  });
  document.title = lang === 'en' ? 'Junta Yoshi | Profile' : '吉 順太 | 自己紹介サイト';
  langToggle.textContent = lang === 'ja' ? 'EN' : 'JP';
  langToggle.setAttribute('aria-label', lang === 'ja' ? 'Switch to English' : '日本語に切り替え');
  localStorage.setItem('lang', lang);
}

applyLang(currentLang);

langToggle.addEventListener('click', () => {
  applyLang(currentLang === 'ja' ? 'en' : 'ja');
});

// ===== ダークモード切り替え =====
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = themeToggle.querySelector('.theme-icon');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeIcon.textContent = dark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
}

const rawTheme = localStorage.getItem('theme');
const savedTheme = ['dark', 'light'].includes(rawTheme) ? rawTheme : null;
if (rawTheme !== null && savedTheme === null) localStorage.removeItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme === 'dark' || (savedTheme === null && prefersDark));

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ===== ヘッダー：スクロール時にシャドウ =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// ===== ハンバーガーメニュー =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// ナビリンク押下でメニューを閉じる
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// ===== アクティブナビ（スクロール位置に応じて） =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// ===== スクロール reveal アニメーション =====
const revealElements = document.querySelectorAll(
  '.about-grid, .hobby-card, .profile-card, .contact-info'
);
revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // カード類は少しずつ遅延して出現
      const delay = entry.target.closest('.hobbies-grid, .strengths')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100
        : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// ===== ホバーリップルエフェクト（趣味カード） =====
document.querySelectorAll('.hobby-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    ripple.classList.add('ripple-effect');
    ripple.style.width  = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left   = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top    = `${e.clientY - rect.top  - size / 2}px`;
    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});
