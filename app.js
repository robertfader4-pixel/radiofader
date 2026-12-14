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
  },
  {
    file: 'audio/abrazos-nocturnos-2.mp3',
    title: 'Abrazos nocturnos II',
    lang: 'ES',
    desc: {
      ru: 'Вторая глава ночных объятий, длящихся до рассвета.',
      es: 'Un segundo volumen de abrazos que se alargan hasta el alba.',
      en: 'A second volume of embraces that stretch until dawn.',
      it: 'Un secondo capitolo di abbracci che durano fino all\''
    },
    duration: '3:06'
  },
  {
    file: 'audio/amor-con-notas-musicales.mp3',
    title: 'Amor con notas musicales',
    lang: 'ES',
    desc: {
      ru: 'Любовь, записанная нотами: звучит раньше, чем её произносят.',
      es: 'Un amor escrito en pentagramas: suena antes de decirse.',
      en: 'A love written in staffs — it sounds before it is spoken.',
      it: 'Un amore scritto in pentagramma: suona prima di essere detto.'
    },
    duration: '3:32'
  },
  {
    file: 'audio/amor-silencioso.mp3',
    title: 'Amor silencioso',
    lang: 'ES',
    desc: {
      ru: 'Любовь, которая не кричит: говорит шёпотом и остаётся навсегда.',
      es: 'El amor que no grita: se dice bajito y se queda para siempre.',
      en: 'The love that never shouts: whispered, and it stays forever.',
      it: 'L\'amore che non urla: lo si dice piano e resta per sempre.'
    },
    duration: '3:11'
  },
  {
    file: 'audio/conexion.mp3',
    title: 'Conexión',
    lang: 'ES',
    desc: {
      ru: 'Две антенны, нашедшие друг друга в ночи: точная настройка.',
      es: 'Dos antenas que se encuentran en la noche: sintonía exacta.',
      en: 'Two antennas meeting in the night: a perfect signal.',
      it: 'Due antenne che si incontrano di notte: sintonia perfetta.'
    },
    duration: '2:21'
  },
  {
    file: 'audio/eterno.mp3',
    title: 'Eterno',
    lang: 'ES',
    desc: {
      ru: 'То, что не проходит и не гаснет: вечное, простое и целое.',
      es: 'Lo que no pasa no se apaga: eterno, simple y entero.',
      en: 'What never passes never goes out: eternal, simple, whole.',
      it: 'Ciò che non passa non si spegne: eterno, semplice e intero.'
    },
    duration: '3:09'
  },
  {
    file: 'audio/incomprension-de-amor.mp3',
    title: 'Incomprensión de amor',
    lang: 'ES',
    desc: {
      ru: 'Когда любовь становится языком, который никто не переводит.',
      es: 'Cuando amar se vuelve un idioma que nadie traduce.',
      en: 'When love becomes a language no one translates.',
      it: 'Quando l\'amore diventa una lingua che nessuno traduce.'
    },
    duration: '2:03'
  },
  {
    file: 'audio/la-provocadora.mp3',
    title: 'La provocadora',
    lang: 'ES',
    desc: {
      ru: 'Острая улыбка и вызывающий взгляд: ночь ей подчиняется.',
      es: 'Sonrisa afilada y mirada que desafía: la noche le obedece.',
      en: 'A sharp smile, a defiant gaze — the night obeys her.',
      it: 'Sorriso affilato e sguardo che sfida: la notte le obbedisce.'
    },
    duration: '2:37'
  },
  {
    file: 'audio/las-zemlianikas.mp3',
    title: 'Las Zemlianikas',
    lang: 'ES',
    desc: {
      ru: 'Земляника из воспоминаний: сладость, что пришла издалека.',
      es: 'Las fresas del recuerdo: una dulzura que viene de lejos.',
      en: 'Wild strawberries of memory: a sweetness from far away.',
      it: 'Le fragole del ricordo: una dolcezza che viene da lontano.'
    },
    duration: '2:11'
  },
  {
    file: 'audio/las-manos-y-las-cartas.mp3',
    title: 'Las manos y las cartas',
    lang: 'ES',
    desc: {
      ru: 'Руки, которые пишут письма, подписанные сердцем ещё раньше.',
      es: 'Manos que escriben cartas que el corazón firmó antes.',
      en: 'Hands writing letters the heart already signed.',
      it: 'Mani che scrivono lettere già firmate dal cuore.'
    },
    duration: '3:12'
  },
  {
    file: 'audio/latidos-del-violin.mp3',
    title: 'Latidos del violín',
    lang: 'ES',
    desc: {
      ru: 'Скрипка, которая бьётся, как влюблённая грудь.',
      es: 'Un violín que late como un pecho enamorado.',
      en: 'A violin beating like a loving chest.',
      it: 'Un violino che batte come un petto innamorato.'
    },
    duration: '4:00'
  },
  {
    file: 'audio/locos-de-amor-2.mp3',
    title: 'Locos de amor (2)',
    lang: 'ES',
    desc: {
      ru: 'Двое безумцев снова: рассудок такой танец не выдержит.',
      es: 'Dos locos otra vez: la cordura no da este baile.',
      en: 'Two mad ones again — sanity can\'t dance this.',
      it: 'Due folli ancora: la ragione non balla così.'
    },
    duration: '2:46'
  },
  {
    file: 'audio/nombre-magico.mp3',
    title: 'Nombre mágico',
    lang: 'ES',
    desc: {
      ru: 'Твоё имя, произнесённое шёпотом, открывает любые двери.',
      es: 'Tu nombre, dicho bajito, abre cualquier puerta.',
      en: 'Your name, whispered low, opens every door.',
      it: 'Il tuo nome, detto piano, apre tutte le porte.'
    },
    duration: '3:08'
  },
  {
    file: 'audio/palpitos.mp3',
    title: 'Pálpitos',
    lang: 'ES',
    desc: {
      ru: 'Пульс, отсчитанный в ритме вальса.',
      es: 'Palpitaciones contadas en tiempo de vals.',
      en: 'Heartbeats counted in waltz time.',
      it: 'Palpitazioni contate a tempo di valzer.'
    },
    duration: '2:41'
  },
  {
    file: 'audio/te-amare.mp3',
    title: 'Te amaré',
    lang: 'ES',
    desc: {
      ru: 'Простое будущее время: обещание, которое не спрашивает разрешения.',
      es: 'Futuro simple: una promesa que no pide permiso.',
      en: 'Simple future tense: a promise that asks no permission.',
      it: 'Futuro semplice: una promessa che non chiede permesso.'
    },
    duration: '4:48'
  },
  {
    file: 'audio/tiernos-sentimientos.mp3',
    title: 'Tiernos sentimientos',
    lang: 'ES',
    desc: {
      ru: 'У нежности тоже есть громкость на полную.',
      es: 'Lo delicado también sabe ponerse fuerte.',
      en: 'Tenderness, too, knows how to be loud.',
      it: 'Anche la tenerezza sa essere forte.'
    },
    duration: '3:37'
  },
  {
    file: 'audio/nebo-v-tvoih-obyatiyah.mp3',
    title: 'Небо в твоих объятиях',
    lang: 'RU',
    desc: {
      ru: 'Небо помещается в объятиях — если объятия эти твои.',
      es: 'El cielo cabe en un abrazo, si el abrazo es tuyo.',
      en: 'The sky fits in an embrace, if the embrace is yours.',
      it: 'Il cielo sta in un abbraccio, se l\'abbraccio è tuo.'
    },
    duration: '4:00'
  },
  {
    file: 'audio/revnost.mp3',
    title: 'Ревность',
    lang: 'RU',
    desc: {
      ru: 'Ревность — это любовь, которая не умеет молчать.',
      es: 'Los celos son amor que no sabe callar.',
      en: 'Jealousy is love that can\'t keep quiet.',
      it: 'La gelosia è un amore che non sa tacere.'
    },
    duration: '3:15'
  },
  {
    file: 'audio/ryadom-s-toboy.mp3',
    title: 'Рядом с тобой',
    lang: 'RU',
    desc: {
      ru: 'Рядом с тобой даже тишина звучит музыкой.',
      es: 'A tu lado, hasta el silencio suena a música.',
      en: 'By your side, even silence sounds like music.',
      it: 'Accanto a te, anche il silenzio suona musica.'
    },
    duration: '3:28'
  },
  {
    file: 'audio/spyashaya-krasavitsa.mp3',
    title: 'Спящая красавица',
    lang: 'RU',
    desc: {
      ru: 'Спящая красавица ждёт не поцелуя — а музыки.',
      es: 'La bella durmiente no espera un beso: espera música.',
      en: 'The sleeping beauty waits not for a kiss, but for music.',
      it: 'La bella addormentata non aspetta un bacio: aspetta musica.'
    },
    duration: '3:30'
  }
];

const I18N = {
  ru: {
    tagline: 'наша музыка — вместе',
    brand: 'Наша любовь',
    brand_alt: 'Nuestro amor',
    made_with: 'сделано с любовью',

    now_label: 'СЕЙЧАС ИГРАЕТ',
    prompt: 'Выбери трек из списка',
    playlist_title: 'Список треков',
    playlist_note: 'Список растёт понемногу — возвращайтесь.',
    title: 'Radio Fader — музыка для долгой ночи',
    aria: { prev: 'Предыдущий', play: 'Воспроизвести', next: 'Следующий', progress: 'Прогресс' },
    themes: { nocturno: 'Ночной', romantico: 'Романтический', invierno: 'Зимний рассвет', turquesa: 'Бирюзовый' },
    desc_alt: 'Выбери трек из списка'
  },
  es: {
    tagline: 'nuestra música, juntos',
    brand: 'Nuestro amor',
    brand_alt: 'Наша любовь',
    made_with: 'hecho con amor',

    now_label: 'SONANDO AHORA',
    prompt: 'Elige un track de la lista',
    playlist_title: 'Lista de tracks',
    playlist_note: 'La lista crece poco a poco — vuelve pronto.',
    title: 'Radio Fader — música para cruzar la noche',
    aria: { prev: 'Anterior', play: 'Reproducir', next: 'Siguiente', progress: 'Progreso' },
    themes: { nocturno: 'Nocturno', romantico: 'Romántico', invierno: 'Amanecer de invierno', turquesa: 'Turquesa' },
    desc_alt: 'Elige un track de la lista'
  },
  en: {
    tagline: 'our music, together',
    brand: 'Our Love',
    brand_alt: 'Наша любовь',
    made_with: 'made with love',

    now_label: 'NOW PLAYING',
    prompt: 'Pick a track from the list',
    playlist_title: 'Track list',
    playlist_note: 'The list grows little by little — come back soon.',
    title: 'Radio Fader — music for crossing the night',
    aria: { prev: 'Previous', play: 'Play', next: 'Next', progress: 'Progress' },
    themes: { nocturno: 'Night', romantico: 'Romantic', invierno: 'Winter dawn', turquesa: 'Turquoise' },
    desc_alt: 'Pick a track from the list'
  },
  it: {
    tagline: 'la nostra musica, insieme',
    brand: 'Il nostro amore',
    brand_alt: 'Наша любовь',
    made_with: 'fatto con amore',

    now_label: 'IN ONDA ADESSO',
    prompt: 'Scegli un brano dalla lista',
    playlist_title: 'Lista dei brani',
    playlist_note: 'La lista cresce poco a poco — torna presto.',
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
let theme = localStorage.getItem('rf-theme') || 'romantico';
if (!THEMES.includes(theme)) theme = 'romantico';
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
  }).catch(() => {});
}

function pause() {
  audio.pause();
  playBtn.innerHTML = ICON_PLAY;
  disc.classList.remove('spin');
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
