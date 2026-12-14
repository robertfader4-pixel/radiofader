const TRACKS = [
  {
    file: 'audio/ya-vizhu-tebya-vo-sne.mp3',
    title: 'Я вижу тебя во сне',
    lang: 'RU',
    desc: 'Dormida en el último andén, persiguiendo un sueño por la senda de luces amarillas.',
    duration: '3:18'
  },
  {
    file: 'audio/i-tuoi-occhi.mp3',
    title: 'I tuoi occhi',
    lang: 'IT',
    desc: 'Una Venecia nocturna: máscaras de oro, la laguna susurra bajo el puente.',
    duration: '3:11'
  }
];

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

let current = -1;

function fmt(s) {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return m + ':' + String(sec).padStart(2, '0');
}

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
    li.querySelector('.track-desc').textContent = t.desc;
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
  nowDesc.textContent = t.desc;
  renderList();
  if (autoplay) play();
}

function play() {
  if (current < 0) { select(0, false); }
  audio.play().then(() => {
    playBtn.textContent = '⏸';
    disc.classList.add('spin');
  }).catch(() => {});
}

function pause() {
  audio.pause();
  playBtn.textContent = '▶';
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

renderList();
select(0, false);
