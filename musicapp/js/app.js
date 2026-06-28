/* ══════════════════════════════════════════════════
   AfroSoul — App Logic
══════════════════════════════════════════════════ */

// ── DATA ──────────────────────────────────────────
const TRACKS = [
  {
    id: 1,
    title: 'Assurance',
    artist: 'Davido',
    genre: 'Afrobeats',
    origin: 'Nigeria',
    image: 'assets/images/Davido.png',
    audio: 'assets/audio/davido.mp3',
    bio: 'David Adedeji Adeleke, dit Davido, est l\'une des plus grandes stars de l\'Afrobeats. Originaire de Lagos, il a conquis le monde avec ses rythmes entraînants et ses collaborations internationales.',
    color: ['#3D0C0C', '#1A0A1A'],
  },
  {
    id: 2,
    title: 'Alliance',
    artist: 'Fally Ipupa',
    genre: 'Ndombolo',
    origin: 'RD Congo',
    image: 'assets/images/Fally_Ipupa.png',
    audio: 'assets/audio/fally.mp3',
    bio: 'Fally Ipupa est la voix incontournable de la rumba congolaise moderne. Ancien membre du groupe Quartier Latin, il a su s\'imposer en solo comme une icône panafricaine.',
    color: ['#001A2E', '#0A0A1A'],
  },
  {
    id: 3,
    title: 'Seya',
    artist: 'Oumou Sangaré',
    genre: 'Wassoulou',
    origin: 'Mali',
    image: 'assets/images/Oumou-Sangare.webp',
    audio: 'assets/audio/oumou.mp3',
    bio: 'Surnommée "l\'Hirondelle du Wassoulou", Oumou Sangaré est une légende de la musique malienne. Ses textes engagés pour les droits des femmes l\'ont rendue icône mondiale.',
    color: ['#2A1800', '#1A0E00'],
  },
  {
    id: 4,
    title: 'Zibote',
    artist: 'Ernesto Djédjé',
    genre: 'Ziglibithy',
    origin: 'Côte d\'Ivoire',
    image: 'assets/images/Ernesto_Djedje.jpg',
    audio: 'assets/audio/ernesto.mp3',
    bio: 'Ernesto Djédjé a créé le Ziglibithy, un genre musical ivoirien unique qu\'il a inventé dans les années 70. Il reste une figure fondatrice de la musique populaire de Côte d\'Ivoire.',
    color: ['#001A0A', '#0A0E00'],
  },
];

// ── STATE ─────────────────────────────────────────
const state = {
  currentIndex: -1,
  isPlaying: false,
  isShuffle: false,
  isRepeat: false,
  playlist: [],          // IDs added by user
  audioCtx: null,
  analyser: null,
  source: null,
  animFrame: null,
};

// ── DOM REFS ──────────────────────────────────────
const audio       = document.getElementById('audioEngine');
const playerEl    = document.getElementById('player');
const playerThumb = document.getElementById('playerThumb');
const playerTitle = document.getElementById('playerTitle');
const playerArtist= document.getElementById('playerArtist');
const btnPlay     = document.getElementById('btnPlay');
const iconPlay    = document.getElementById('iconPlay');
const iconPause   = document.getElementById('iconPause');
const btnPrev     = document.getElementById('btnPrev');
const btnNext     = document.getElementById('btnNext');
const btnShuffle  = document.getElementById('btnShuffle');
const btnRepeat   = document.getElementById('btnRepeat');
const btnLike     = document.getElementById('btnLike');
const progressBar = document.getElementById('progressBar');
const progressFill= document.getElementById('progressFill');
const progressThumb=document.getElementById('progressThumb');
const timeCurrent = document.getElementById('timeCurrent');
const timeTotal   = document.getElementById('timeTotal');
const volumeSlider= document.getElementById('volumeSlider');
const tracksGrid  = document.getElementById('tracksGrid');
const artistsGrid = document.getElementById('artistsGrid');
const playlistList= document.getElementById('playlistList');
const playlistEmpty=document.getElementById('playlistEmpty');
const queueList   = document.getElementById('queueList');
const trackCount  = document.getElementById('trackCount');
const featuredCard= document.getElementById('featuredCard');
const featuredBg  = document.getElementById('featuredBg');
const featuredImg = document.getElementById('featuredImg');
const featuredTitle=document.getElementById('featuredTitle');
const featuredArtist=document.getElementById('featuredArtist');
const featuredGenre=document.getElementById('featuredGenre');
const featuredPlayBtn=document.getElementById('featuredPlayBtn');
const toast       = document.getElementById('toast');
const sidebar     = document.getElementById('sidebar');
const hamburger   = document.getElementById('hamburger');
const sidebarToggle=document.getElementById('sidebarToggle');
const visualizerCanvas=document.getElementById('playerVisualizer');
const heroWaveCanvas=document.getElementById('heroWave');

// ── INIT ──────────────────────────────────────────
function init() {
  renderTracksGrid();
  renderArtistsGrid();
  renderQueue();
  trackCount.textContent = `${TRACKS.length} titres`;
  setFeatured(0);
  setupNav();
  setupPlayerControls();
  setupAudioEvents();
  setupSidebar();
  drawHeroWave();
  resizeVisualizer();
  window.addEventListener('resize', resizeVisualizer);
}

// ── FEATURED ──────────────────────────────────────
function setFeatured(idx) {
  const t = TRACKS[idx];
  featuredBg.style.background = `linear-gradient(135deg, ${t.color[0]}, ${t.color[1]})`;
  featuredImg.src = t.image;
  featuredImg.alt = t.artist;
  featuredTitle.textContent = t.title;
  featuredArtist.textContent = t.artist;
  featuredGenre.textContent = `${t.genre} · ${t.origin}`;
  featuredPlayBtn.onclick = () => loadAndPlay(idx);
  featuredCard.onclick = (e) => { if (e.target === featuredCard || featuredCard.contains(e.target)) loadAndPlay(idx); };
}

// ── TRACKS GRID ───────────────────────────────────
function renderTracksGrid() {
  tracksGrid.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'track-card';
    card.id = `track-card-${t.id}`;
    card.innerHTML = `
      <div class="track-img-wrap">
        <img src="${t.image}" alt="${t.title}" loading="lazy" />
        <div class="track-play-overlay">
          <button class="track-play-btn" aria-label="Lire ${t.title}">
            <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
          </button>
        </div>
      </div>
      <div class="track-body">
        <div class="track-title">${t.title}</div>
        <div class="track-artist">${t.artist}</div>
        <div class="track-meta">
          <span class="track-genre">${t.genre}</span>
          <button class="track-add-btn" title="Ajouter à la playlist" data-id="${t.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>`;
    card.querySelector('.track-play-overlay').addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.currentIndex === i && state.isPlaying) pauseTrack();
      else loadAndPlay(i);
    });
    card.querySelector('.track-add-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      addToPlaylist(t.id);
    });
    card.addEventListener('click', () => {
      if (state.currentIndex !== i) loadAndPlay(i);
    });
    tracksGrid.appendChild(card);
  });
}

// ── ARTISTS GRID ──────────────────────────────────
function renderArtistsGrid() {
  artistsGrid.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'artist-card';
    card.innerHTML = `
      <div class="artist-img-wrap">
        <img src="${t.image}" alt="${t.artist}" loading="lazy" />
        <div class="artist-img-overlay"></div>
      </div>
      <div class="artist-body">
        <div class="artist-name">${t.artist}</div>
        <div class="artist-origin">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px"><circle cx="12" cy="10" r="3"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
          ${t.origin}
        </div>
        <p class="artist-bio">${t.bio}</p>
        <button class="artist-tracks-btn" data-idx="${i}">
          <svg viewBox="0 0 24 24" fill="currentColor" style="width:13px;height:13px"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Écouter ${t.title}
        </button>
      </div>`;
    card.querySelector('.artist-tracks-btn').addEventListener('click', () => loadAndPlay(i));
    artistsGrid.appendChild(card);
  });
}

// ── QUEUE ─────────────────────────────────────────
function renderQueue() {
  queueList.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = `queue-item${state.currentIndex === i ? ' active' : ''}`;
    li.id = `queue-${i}`;
    li.innerHTML = `
      <img src="${t.image}" alt="${t.title}" />
      <div class="queue-item-info">
        <div class="queue-item-title">${t.title}</div>
        <div class="queue-item-artist">${t.artist}</div>
      </div>`;
    li.addEventListener('click', () => loadAndPlay(i));
    queueList.appendChild(li);
  });
}

function updateQueueActive() {
  document.querySelectorAll('.queue-item').forEach((el, i) => {
    el.classList.toggle('active', i === state.currentIndex);
  });
}

// ── PLAYLIST ──────────────────────────────────────
function addToPlaylist(id) {
  if (state.playlist.includes(id)) {
    showToast('Déjà dans la playlist');
    return;
  }
  state.playlist.push(id);
  renderPlaylistView();
  showToast('Ajouté à la playlist ✓');
}

function removeFromPlaylist(id) {
  state.playlist = state.playlist.filter(x => x !== id);
  renderPlaylistView();
}

function renderPlaylistView() {
  playlistList.innerHTML = '';
  if (state.playlist.length === 0) {
    playlistEmpty.style.display = 'block';
    return;
  }
  playlistEmpty.style.display = 'none';
  state.playlist.forEach((id, num) => {
    const t = TRACKS.find(x => x.id === id);
    if (!t) return;
    const idx = TRACKS.indexOf(t);
    const li = document.createElement('li');
    li.className = `playlist-row${state.currentIndex === idx ? ' playing' : ''}`;
    li.innerHTML = `
      <span class="playlist-row-num">${num + 1}</span>
      <img src="${t.image}" alt="${t.title}" />
      <div class="playlist-row-info">
        <div class="playlist-row-title">${t.title}</div>
        <div class="playlist-row-artist">${t.artist}</div>
      </div>
      <span class="playlist-row-genre">${t.genre}</span>
      <button class="playlist-row-remove" title="Retirer" data-id="${t.id}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
      </button>`;
    li.addEventListener('click', (e) => {
      if (!e.target.closest('.playlist-row-remove')) loadAndPlay(idx);
    });
    li.querySelector('.playlist-row-remove').addEventListener('click', (e) => {
      e.stopPropagation();
      removeFromPlaylist(t.id);
    });
    playlistList.appendChild(li);
  });
}

// ── AUDIO PLAYBACK ────────────────────────────────
function loadAndPlay(idx) {
  const t = TRACKS[idx];
  state.currentIndex = idx;
  audio.src = t.audio;
  audio.volume = volumeSlider.value / 100;

  // Setup Web Audio API for visualizer
  setupAudioContext();

  audio.play().then(() => {
    state.isPlaying = true;
    updatePlayerUI(t);
    updateTrackCards();
    updateQueueActive();
    renderPlaylistView();
    setFeatured(idx);
    animateVisualizer();
  }).catch(err => {
    console.warn('Playback error:', err);
    showToast('Erreur de lecture');
  });
}

function pauseTrack() {
  audio.pause();
  state.isPlaying = false;
  iconPlay.style.display = '';
  iconPause.style.display = 'none';
  cancelAnimationFrame(state.animFrame);
}

function togglePlay() {
  if (state.currentIndex < 0) { loadAndPlay(0); return; }
  if (state.isPlaying) pauseTrack();
  else {
    audio.play().then(() => {
      state.isPlaying = true;
      iconPlay.style.display = 'none';
      iconPause.style.display = '';
      animateVisualizer();
    });
  }
}

function playNext() {
  let next;
  if (state.isShuffle) {
    do { next = Math.floor(Math.random() * TRACKS.length); }
    while (next === state.currentIndex && TRACKS.length > 1);
  } else {
    next = (state.currentIndex + 1) % TRACKS.length;
  }
  loadAndPlay(next);
}

function playPrev() {
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  const prev = (state.currentIndex - 1 + TRACKS.length) % TRACKS.length;
  loadAndPlay(prev);
}

// ── PLAYER UI ─────────────────────────────────────
function updatePlayerUI(t) {
  playerThumb.src = t.image;
  playerThumb.alt = t.artist;
  playerTitle.textContent = t.title;
  playerArtist.textContent = t.artist;
  iconPlay.style.display = 'none';
  iconPause.style.display = '';
  playerEl.classList.add('active');
  btnLike.classList.toggle('liked', state.playlist.includes(t.id));
}

function updateTrackCards() {
  TRACKS.forEach((t, i) => {
    const card = document.getElementById(`track-card-${t.id}`);
    if (!card) return;
    card.classList.toggle('playing', i === state.currentIndex && state.isPlaying);
  });
}

function formatTime(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

// ── AUDIO EVENTS ──────────────────────────────────
function setupAudioEvents() {
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = pct + '%';
    progressThumb.style.left = pct + '%';
    timeCurrent.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener('loadedmetadata', () => {
    timeTotal.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('ended', () => {
    if (state.isRepeat) { audio.currentTime = 0; audio.play(); }
    else playNext();
  });

  audio.addEventListener('play', () => {
    state.isPlaying = true;
    iconPlay.style.display = 'none';
    iconPause.style.display = '';
    updateTrackCards();
    animateVisualizer();
  });

  audio.addEventListener('pause', () => {
    state.isPlaying = false;
    iconPlay.style.display = '';
    iconPause.style.display = 'none';
    updateTrackCards();
  });

  // Progress bar click/drag
  let isDragging = false;
  progressBar.addEventListener('mousedown', (e) => {
    isDragging = true;
    seekTo(e);
  });
  document.addEventListener('mousemove', (e) => { if (isDragging) seekTo(e); });
  document.addEventListener('mouseup', () => { isDragging = false; });
  progressBar.addEventListener('touchstart', (e) => seekTo(e.touches[0]), { passive: true });
  progressBar.addEventListener('touchmove', (e) => seekTo(e.touches[0]), { passive: true });

  function seekTo(e) {
    const rect = progressBar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (audio.duration) audio.currentTime = pct * audio.duration;
  }

  volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value / 100;
  });
}

// ── PLAYER CONTROLS ───────────────────────────────
function setupPlayerControls() {
  btnPlay.addEventListener('click', togglePlay);
  btnNext.addEventListener('click', playNext);
  btnPrev.addEventListener('click', playPrev);
  btnShuffle.addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    btnShuffle.classList.toggle('active', state.isShuffle);
    showToast(state.isShuffle ? 'Aléatoire activé' : 'Aléatoire désactivé');
  });
  btnRepeat.addEventListener('click', () => {
    state.isRepeat = !state.isRepeat;
    btnRepeat.classList.toggle('active', state.isRepeat);
    showToast(state.isRepeat ? 'Répétition activée' : 'Répétition désactivée');
  });
  btnLike.addEventListener('click', () => {
    if (state.currentIndex < 0) return;
    const t = TRACKS[state.currentIndex];
    if (state.playlist.includes(t.id)) {
      removeFromPlaylist(t.id);
      btnLike.classList.remove('liked');
      showToast('Retiré de la playlist');
    } else {
      addToPlaylist(t.id);
      btnLike.classList.add('liked');
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    if (e.code === 'ArrowRight') playNext();
    if (e.code === 'ArrowLeft') playPrev();
  });
}

// ── NAVIGATION ────────────────────────────────────
function setupNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.view;
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      document.getElementById(`view-${view}`).classList.add('active');
      if (view === 'playlist') renderPlaylistView();
      if (window.innerWidth <= 720) closeSidebar();
    });
  });
}

// ── SIDEBAR MOBILE ────────────────────────────────
function setupSidebar() {
  hamburger.addEventListener('click', () => sidebar.classList.add('open'));
  sidebarToggle.addEventListener('click', closeSidebar);
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 720 && sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) && e.target !== hamburger) closeSidebar();
  });
}
function closeSidebar() { sidebar.classList.remove('open'); }

// ── WEB AUDIO VISUALIZER ─────────────────────────
function setupAudioContext() {
  if (!state.audioCtx) {
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    state.analyser = state.audioCtx.createAnalyser();
    state.analyser.fftSize = 256;
    state.source = state.audioCtx.createMediaElementSource(audio);
    state.source.connect(state.analyser);
    state.analyser.connect(state.audioCtx.destination);
  }
  if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
}

function resizeVisualizer() {
  visualizerCanvas.width = visualizerCanvas.offsetWidth * devicePixelRatio;
  visualizerCanvas.height = visualizerCanvas.offsetHeight * devicePixelRatio;
}

function animateVisualizer() {
  if (!state.analyser) {
    // Fake animation if no audio context
    drawFakeVisualizer();
    return;
  }
  const ctx = visualizerCanvas.getContext('2d');
  const W = visualizerCanvas.width;
  const H = visualizerCanvas.height;
  const bufferLen = state.analyser.frequencyBinCount;
  const dataArr = new Uint8Array(bufferLen);

  function draw() {
    if (!state.isPlaying) { ctx.clearRect(0, 0, W, H); return; }
    state.animFrame = requestAnimationFrame(draw);
    state.analyser.getByteFrequencyData(dataArr);
    ctx.clearRect(0, 0, W, H);
    const barW = W / bufferLen * 2;
    let x = 0;
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, '#D4A24C');
    grad.addColorStop(1, '#E8724A');
    ctx.fillStyle = grad;
    for (let i = 0; i < bufferLen; i++) {
      const barH = (dataArr[i] / 255) * H;
      ctx.fillRect(x, H - barH, barW - 1, barH);
      x += barW;
    }
  }
  draw();
}

function drawFakeVisualizer() {
  const ctx = visualizerCanvas.getContext('2d');
  const W = visualizerCanvas.width;
  const H = visualizerCanvas.height;
  let t = 0;
  function draw() {
    if (!state.isPlaying) { ctx.clearRect(0, 0, W, H); return; }
    state.animFrame = requestAnimationFrame(draw);
    ctx.clearRect(0, 0, W, H);
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, '#D4A24C');
    grad.addColorStop(1, '#E8724A');
    ctx.fillStyle = grad;
    const bars = 60;
    const barW = W / bars;
    for (let i = 0; i < bars; i++) {
      const h = (Math.sin(i * 0.4 + t) * 0.5 + 0.5) * H * 0.8 + H * 0.1;
      ctx.fillRect(i * barW, H - h, barW - 1, h);
    }
    t += 0.08;
  }
  draw();
}

// ── HERO WAVE ─────────────────────────────────────
function drawHeroWave() {
  const canvas = heroWaveCanvas;
  const ctx = canvas.getContext('2d');
  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(212,162,76,0.4)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= canvas.width; x++) {
      const y = canvas.height / 2 +
        Math.sin(x * 0.04 + t) * 12 +
        Math.sin(x * 0.02 + t * 0.7) * 8;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = 'rgba(232,114,74,0.25)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= canvas.width; x++) {
      const y = canvas.height / 2 +
        Math.sin(x * 0.03 + t * 1.2 + 1) * 10 +
        Math.sin(x * 0.05 + t * 0.5) * 6;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    t += 0.025;
    requestAnimationFrame(draw);
  }
  draw();
}

// ── TOAST ─────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ── BOOT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
