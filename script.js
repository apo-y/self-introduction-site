'use strict';

// ===== 多言語対応 =====
const translations = {
  ja: {
    'name-full':              '吉 順太',
    'hero-name-first':        '吉',
    'hero-name-second':       '順太',
    'avatar-initial':         '吉',
    'nav-home':               'ホーム',
    'nav-about':              '自己紹介',
    'nav-hobbies':            '趣味',
    'nav-contact':            'お問い合わせ',
    'skip-link':              'メインコンテンツへスキップ',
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
    'contact-lead':           '問い合わせは以下のメールアドレスからお願いします。',
    'contact-required-title': '※必須項目',
    'contact-required-name':  '名前',
    'contact-required-email': 'メールアドレス',
    'contact-required-message': '問い合わせの内容',
    'snow-on':                '雪のエフェクト：ON（押すとOFF）',
    'snow-off':               '雪のエフェクト：OFF（押すとON）',
  },
  en: {
    'name-full':              'Junta Yoshi',
    'hero-name-first':        'Junta',
    'hero-name-second':       'Yoshi',
    'avatar-initial':         'J',
    'nav-home':               'Home',
    'nav-about':              'About',
    'nav-hobbies':            'Hobbies',
    'nav-contact':            'Contact',
    'skip-link':              'Skip to main content',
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
    'contact-lead':           'For inquiries, please email the address below.',
    'contact-required-title': '* Required information',
    'contact-required-name':  'Your name',
    'contact-required-email': 'Your email address',
    'contact-required-message': 'Details of your inquiry',
    'snow-on':                'Snow effect: ON (press to turn off)',
    'snow-off':               'Snow effect: OFF (press to turn on)',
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
  themeToggle.setAttribute('aria-pressed', dark);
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
  themeToggle.setAttribute('aria-pressed', isDark);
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
      const delay = entry.target.closest('.hobbies-grid')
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

// ===== 雪エフェクト =====
const snowToggle = document.getElementById('snow-toggle');
const snowState  = snowToggle.querySelector('.snow-state');
const snowCanvas = document.getElementById('snow-canvas');
const snowCtx    = snowCanvas.getContext('2d');

let snowWidth  = 0;
let snowHeight = 0;
let snowflakes = [];
let snowFrame  = null;
let snowLastTime = 0;

function createSnowflake(y) {
  const depth = Math.random(); // 0: 奥（小さく遅い）〜 1: 手前（大きく速い）
  return {
    x: Math.random() * snowWidth,
    y,
    radius:  1.2 + depth * 2.8,
    speed:   30 + depth * 60,          // 落下速度（px/秒）
    sway:    8 + Math.random() * 18,   // 横揺れの幅（px）
    swayHz:  0.4 + Math.random() * 0.8,
    phase:   Math.random() * Math.PI * 2,
    opacity: 0.45 + depth * 0.45,
  };
}

// 画面サイズに合わせてキャンバスと雪の数を調整
function resizeSnow() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const prevWidth = snowWidth;
  snowWidth  = window.innerWidth;
  snowHeight = window.innerHeight;
  snowCanvas.width  = Math.round(snowWidth * ratio);
  snowCanvas.height = Math.round(snowHeight * ratio);
  snowCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

  if (prevWidth > 0) snowflakes.forEach(f => { f.x *= snowWidth / prevWidth; });
  const count = Math.min(140, Math.round(snowWidth * snowHeight / 9000));
  snowflakes.length = Math.min(snowflakes.length, count);
  while (snowflakes.length < count) snowflakes.push(createSnowflake(Math.random() * snowHeight));
}

function drawSnow(time) {
  // 別タブから戻ったときに雪が一気に飛ばないよう、経過時間に上限を設ける
  const delta = Math.min((time - snowLastTime) / 1000, 0.05);
  snowLastTime = time;

  snowCtx.clearRect(0, 0, snowWidth, snowHeight);
  // ライトモードは背景が白いため、見えるように淡い青の雪にする
  snowCtx.fillStyle = document.body.classList.contains('dark') ? '#ffffff' : '#9db4ee';

  snowflakes.forEach((flake, i) => {
    flake.y += flake.speed * delta;
    flake.phase += flake.swayHz * delta;
    if (flake.y - flake.radius > snowHeight) {
      flake = snowflakes[i] = createSnowflake(-5);
    }
    snowCtx.globalAlpha = flake.opacity;
    snowCtx.beginPath();
    snowCtx.arc(flake.x + Math.sin(flake.phase) * flake.sway, flake.y, flake.radius, 0, Math.PI * 2);
    snowCtx.fill();
  });

  snowFrame = requestAnimationFrame(drawSnow);
}

function updateSnowButton(on) {
  snowState.textContent = on ? 'ON' : 'OFF';
  snowToggle.classList.toggle('is-on', on);
  snowToggle.setAttribute('aria-label', translations[currentLang][on ? 'snow-on' : 'snow-off']);
  snowToggle.setAttribute('aria-pressed', on);
}

function applySnow(on) {
  updateSnowButton(on);
  snowCanvas.classList.toggle('is-on', on);
  if (on && snowFrame === null) {
    resizeSnow();
    snowLastTime = performance.now();
    snowFrame = requestAnimationFrame(drawSnow);
  } else if (!on && snowFrame !== null) {
    cancelAnimationFrame(snowFrame);
    snowFrame = null;
  }
}

// 保存された設定を優先し、未設定なら「視差効果を減らす」設定の人だけOFFで始める
const savedSnow = localStorage.getItem('snow');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
applySnow(savedSnow === 'on' || (savedSnow !== 'off' && !reduceMotion));

snowToggle.addEventListener('click', () => {
  const on = snowFrame === null;
  applySnow(on);
  localStorage.setItem('snow', on ? 'on' : 'off');
});

langToggle.addEventListener('click', () => updateSnowButton(snowFrame !== null));

window.addEventListener('resize', () => {
  if (snowFrame !== null) resizeSnow();
});
