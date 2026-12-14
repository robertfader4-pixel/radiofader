const TRACKS = [
  {
    file: 'audio/ya-vizhu-tebya-vo-sne.mp3',
    title: 'Я вижу тебя во сне',
    lang: 'RU',
    desc: {
      ru: 'Уснула на последнем перроне, догоняя сон по дорожке из жёлтых огней.',
      es: 'Dormida en el último andén, persiguiendo un sueño por la senda de luces amarillas.',
      en: 'Asleep on the last platform, chasing a dream down the path of yellow lights.',
      it: 'Addormentata sull\'ultimo binario, inseguendo un sogno lungo la via di luci gialle.'
    },
    duration: '3:18'
  },
  {
    file: 'audio/i-tuoi-occhi.mp3',
    title: 'I tuoi occhi',
    lang: 'IT',
    desc: {
      ru: 'Ночная Венеция: золотые маски, лагуна шепчет под мостом.',
      es: 'Una Venecia nocturna: máscaras de oro, la laguna susurra bajo el puente.',
      en: 'A nocturnal Venice: golden masks, the lagoon whispers under the bridge.',
      it: 'Una Venezia notturna: maschere d\'oro, la laguna sussurra sotto il ponte.'
    },
    duration: '3:11'
  },
  {
    file: 'audio/amor-doloroso.mp3',
    title: 'Amor Doloroso',
    lang: 'ES',
    desc: {
      ru: 'Огонь, что тает во льду: баллада о любви, которая кровоточит медленно.',
      es: 'Un fuego que se apaga en hielo: una balada de amor que sangra lento.',
      en: 'A fire turning into ice: a ballad of love that bleeds slowly.',
      it: 'Un fuoco che diventa ghiaccio: una ballata d\'amore che sanguina lentamente.'
    },
    duration: '2:27'
  },
  {
    file: 'audio/amanecer-de-invierno.mp3',
    title: 'Amanecer de invierno',
    lang: 'ES',
    desc: {
      ru: 'Рассвет в Буэнос-Айресе: туман, танго и объятие, которое укрощает холод.',
      es: 'Un amanecer de Buenos Aires: niebla, tango y un abrazo que rinde al frío.',
      en: 'A Buenos Aires dawn: mist, tango and an embrace that tames the cold.',
      it: 'Un\'alba di Buenos Aires: nebbia, tango e un abbraccio che doma il freddo.'
    },
    duration: '5:08'
  },
  {
    file: 'audio/lineas-finas.mp3',
    title: 'Líneas finas',
    lang: 'ES',
    desc: {
      ru: 'Тонкие линии: рисую нашу историю — строчка за строчкой, без тебя нет моих стихов.',
      es: 'Dibujar nuestra historia línea a línea: sin vos no hay versos míos.',
      en: 'Drawing our story line by line — without you, no verses of mine.',
      it: 'Disegnare la nostra storia riga per riga: senza di te non ci sono i miei versi.'
    },
    duration: '2:26'
  },
  {
    file: 'audio/tu-silencio.mp3',
    title: 'Tu Silencio',
    lang: 'ES',
    desc: {
      ru: 'Твоё молчание рядом с моим: идти по снегу — без страха, без спешки.',
      es: 'Tu silencio junto al mío: caminar sobre nieve, sin miedo y sin apuro.',
      en: 'Your silence next to mine: walking on snow, unafraid and unhurried.',
      it: 'Il tuo silenzio accanto al mio: camminare sulla neve, senza paura e senza fretta.'
    },
    duration: '2:58'
  }
];

const I18N = {
  ru: {
    tagline: 'музыка для долгой ночи',
    now_label: 'СЕЙЧАС ИГРАЕТ',
    prompt: 'Выбери трек из списка',
    playlist_title: 'Список треков',
    playlist_note: 'Список растёт понемногу — возвращайтесь.',
    voice_title: 'Голос Radio Fader',
    voice_bio: 'Оксана, 32 года — певица и автор песен. Сильная, эмоциональная, увлечённая: её голос — сердце Radio Fader.',
    title: 'Radio Fader — музыка для долгой ночи',
    aria: { prev: 'Предыдущий', play: 'Воспроизвести', next: 'Следующий', progress: 'Прогресс' },
    themes: { nocturno: 'Ночной', romantico: 'Романтический', invierno: 'Зимний рассвет', turquesa: 'Бирюзовый' },
    desc_alt: 'Выбери трек из списка'
  },
  es: {
    tagline: 'música para cruzar la noche',
    now_label: 'SONANDO AHORA',
    prompt: 'Elige un track de la lista',
    playlist_title: 'Lista de tracks',
    playlist_note: 'La lista crece poco a poco — vuelve pronto.',
    voice_title: 'La voz de Radio Fader',
    voice_bio: 'Oxana, 32 años: cantante y autora de sus propias canciones. Fuerte, emocional y apasionada — su voz es el corazón de Radio Fader.',
    title: 'Radio Fader — música para cruzar la noche',
    aria: { prev: 'Anterior', play: 'Reproducir', next: 'Siguiente', progress: 'Progreso' },
    themes: { nocturno: 'Nocturno', romantico: 'Romántico', invierno: 'Amanecer de invierno', turquesa: 'Turquesa' },
    desc_alt: 'Elige un track de la lista'
  },
  en: {
    tagline: 'music for crossing the night',
    now_label: 'NOW PLAYING',
    prompt: 'Pick a track from the list',
    playlist_title: 'Track list',
    playlist_note: 'The list grows little by little — come back soon.',
    voice_title: 'The voice of Radio Fader',
    voice_bio: 'Oxana, 32 — a singer and songwriter. Strong, emotional and passionate: her voice is the heart of Radio Fader.',
    title: 'Radio Fader — music for crossing the night',
    aria: { prev: 'Previous', play: 'Play', next: 'Next', progress: 'Progress' },
    themes: { nocturno: 'Night', romantico: 'Romantic', invierno: 'Winter dawn', turquesa: 'Turquoise' },
    desc_alt: 'Pick a track from the list'
  },
  it: {
    tagline: 'musica per attraversare la notte',
    now_label: 'IN ONDA ADESSO',
    prompt: 'Scegli un brano dalla lista',
    playlist_title: 'Lista dei brani',
    playlist_note: 'La lista cresce poco a poco — torna presto.',
    voice_title: 'La voce di Radio Fader',
    voice_bio: 'Oxana, 32 anni — cantante e autrice delle sue canzoni. Forte, emotiva e appassionata: la sua voce è il cuore di Radio Fader.',
    title: 'Radio Fader — musica per attraversare la notte',
    aria: { prev: 'Precedente', play: 'Riproduci', next: 'Successivo', progress: 'Avanzamento' },
    themes: { nocturno: 'Notturno', romantico: 'Romantico', invierno: 'Alba d\'inverno', turquesa: 'Turchese' },
    desc_alt: 'Scegli un brano dalla lista'
  }
};

let lang = localStorage.getItem('rf-lang') ||
  ((navigator.language || 'es').toLowerCase().startsWith('ru') ? 'ru' :
   (navigator.language || 'es').toLowerCase().startsWith('it') ? 'it' :
   (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es');
if (!I18N[lang]) lang = 'es';

const audio = document.getElementById('audio');
const nowTitle = document.getElementById('now-title');
const nowDesc = document.getElementById('now-desc');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const progressFill = document.getElementById('progress-fill');
const tCur = document.getElementById('t-cur');
const tDur = document.getElementById('t-dur');
const listEl = document.getElementById('tracklist');
const disc = document.getElementById('disc');
const langSwitch = document.getElementById('lang-switch');

const THEMES = ['nocturno', 'romantico', 'invierno', 'turquesa'];
let theme = localStorage.getItem('rf-theme') || 'nocturno';
if (!THEMES.includes(theme)) theme = 'nocturno';
const themeSwitch = document.getElementById('theme-switch');

function applyTheme() {
  document.body.dataset.theme = theme;
  localStorage.setItem('rf-theme', theme);
  const names = I18N[lang].themes;
  document.querySelectorAll('.theme-dot').forEach(b => {
    b.classList.toggle('active', b.dataset.theme === theme);
    const name = names[b.dataset.theme] || b.dataset.theme;
    b.setAttribute('aria-label', name);
    b.title = name;
  });
}

themeSwitch.addEventListener('click', e => {
  const btn = e.target.closest('.theme-dot');
  if (!btn) return;
  theme = btn.dataset.theme;
  applyTheme();
});

const ICON_PLAY = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M8 5v14l11-7z\"/></svg>";
const ICON_PAUSE = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M6 5h4v14H6zM14 5h4v14h-4z\"/></svg>";

let current = -1;

function fmt(s) {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return m + ':' + String(sec).padStart(2, '0');
}

function applyLang() {
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.title = dict.title;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict.aria[key] !== undefined) el.setAttribute('aria-label', dict.aria[key]);
  });
  progress.setAttribute('aria-label', dict.aria.progress);
  applyTheme();
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang));
  renderList();
  if (current >= 0) {
    nowTitle.textContent = TRACKS[current].title;
    nowDesc.textContent = TRACKS[current].desc[lang];
  } else {
    nowTitle.textContent = '—';
    nowDesc.textContent = dict.desc_alt;
  }
}

langSwitch.addEventListener('click', e => {
  const btn = e.target.closest('.lang-btn');
  if (!btn) return;
  lang = btn.dataset.lang;
  localStorage.setItem('rf-lang', lang);
  applyLang();
});

function renderList() {
  listEl.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'track' + (i === current ? ' active' : '');
    li.innerHTML =
      '<div class="track-num">' + String(i + 1).padStart(2, '0') + '</div>' +
      '<div class="track-info">' +
        '<div class="track-title"></div>' +
        '<div class="track-desc"></div>' +
      '</div>' +
      '<div class="track-meta">' +
        '<span class="chip"></span>' +
        '<span class="track-dur"></span>' +
      '</div>';
    li.querySelector('.track-title').textContent = t.title;
    li.querySelector('.track-desc').textContent = t.desc[lang];
    li.querySelector('.chip').textContent = t.lang;
    li.querySelector('.track-dur').textContent = t.duration;
    li.addEventListener('click', () => select(i, true));
    listEl.appendChild(li);
  });
}

function select(i, autoplay) {
  current = i;
  const t = TRACKS[i];
  audio.src = t.file;
  nowTitle.textContent = t.title;
  nowDesc.textContent = t.desc[lang];
  renderList();
  if (autoplay) play();
}

function play() {
  if (current < 0) { select(0, false); }
  audio.play().then(() => {
    playBtn.innerHTML = ICON_PAUSE;
    disc.classList.add('spin');
    document.body.classList.add('playing');
  }).catch(() => {});
}

function pause() {
  audio.pause();
  playBtn.innerHTML = ICON_PLAY;
  disc.classList.remove('spin');
  document.body.classList.remove('playing');
}

playBtn.addEventListener('click', () => {
  if (audio.paused) play(); else pause();
});
prevBtn.addEventListener('click', () => select(current <= 0 ? TRACKS.length - 1 : current - 1, true));
nextBtn.addEventListener('click', () => select((current + 1) % TRACKS.length, true));

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progressFill.style.width = (audio.currentTime / audio.duration * 100) + '%';
    tCur.textContent = fmt(audio.currentTime);
  }
});
audio.addEventListener('loadedmetadata', () => { tDur.textContent = fmt(audio.duration); });
audio.addEventListener('ended', () => nextBtn.click());

function seek(e) {
  const rect = progress.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  if (audio.duration) audio.currentTime = x / rect.width * audio.duration;
}
progress.addEventListener('click', seek);
progress.addEventListener('touchmove', e => seek(e));

applyLang();
select(0, false);
