// ============ DETEKSI MOBILE & PERFORMANCE ============
const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
                 window.matchMedia('(max-width: 768px)').matches;
const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;

// Kurangi jumlah partikel di mobile untuk performa
const BALLOON_INTERVAL = isMobile ? 1200 : 600;
const CONFETTI_INTERVAL = isMobile ? 400 : 200;
const STAR_INTERVAL = isMobile ? 900 : 500;
const MAX_PARTICLES = isMobile ? 40 : 100;

let particleCount = 0;

function canAddParticle() {
  return particleCount < MAX_PARTICLES;
}

// ============ EFEK BALON ============
const balloonEmojis = ['🎈', '🎈', '🎈', '💖', '🌸', '⭐', '🎀', '🍰', '🧸', '🌈', '💝'];

function createBalloon() {
  if (!canAddParticle()) return;
  particleCount++;

  const balloon = document.createElement('div');
  balloon.className = 'balloon';
  balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
  balloon.style.left = Math.random() * 100 + 'vw';
  balloon.style.fontSize = (Math.random() * 2 + 2) + 'rem';
  balloon.style.animationDuration = (Math.random() * 6 + 8) + 's';
  balloon.style.animationDelay = Math.random() * 2 + 's';
  document.body.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
    particleCount--;
  }, 16000);
}

setInterval(createBalloon, BALLOON_INTERVAL);
for (let i = 0; i < 6; i++) setTimeout(createBalloon, i * 300);

// ============ EFEK CONFETTI ============
const confettiColors = ['#ff69b4', '#ff1493', '#ffb6d9', '#ffe066', '#a0e7e5', '#b4a7d6', '#ffd1e8', '#c1e7ff', '#d9c1ff'];

function createConfetti(x, y) {
  if (!canAddParticle()) return;
  particleCount++;

  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.style.left = (x !== undefined ? x : Math.random() * 100) + (x !== undefined ? 'px' : 'vw');
  if (y !== undefined) confetti.style.top = y + 'px';
  confetti.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
  confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
  confetti.style.width = (Math.random() * 8 + 6) + 'px';
  confetti.style.height = (Math.random() * 8 + 6) + 'px';
  if (Math.random() > 0.5) confetti.style.borderRadius = '50%';
  document.body.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
    particleCount--;
  }, 4500);
}

setInterval(() => createConfetti(), CONFETTI_INTERVAL);

// ============ BINTANG BERKELIP ============
const starEmojis = ['✨', '⭐', '🌟', '💫'];

function createStar() {
  if (!canAddParticle()) return;
  particleCount++;

  const star = document.createElement('div');
  star.className = 'star';
  star.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
  star.style.left = Math.random() * 100 + 'vw';
  star.style.top = Math.random() * 100 + 'vh';
  star.style.animationDelay = Math.random() * 2 + 's';
  star.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
  document.body.appendChild(star);

  setTimeout(() => {
    star.remove();
    particleCount--;
  }, 4000);
}

setInterval(createStar, STAR_INTERVAL);
for (let i = 0; i < 8; i++) setTimeout(createStar, i * 200);

// ============ EFEK TAP/KLIK ============
const clickEmojis = ['💖', '💕', '✨', '🌸', '💗', '🌟', '🎀'];

function spawnClickEffect(x, y) {
  const heart = document.createElement('div');
  heart.className = 'click-heart';
  heart.textContent = clickEmojis[Math.floor(Math.random() * clickEmojis.length)];
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1000);
}

// Support click (desktop) & touch (mobile)
document.addEventListener('click', (e) => {
  spawnClickEffect(e.clientX, e.clientY);
});

// Touch effect dengan multi-touch support
let touchStartTime = 0;
document.addEventListener('touchstart', (e) => {
  touchStartTime = Date.now();
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const touchDuration = Date.now() - touchStartTime;
  // Hanya spawn efek jika tap singkat (bukan scroll)
  if (touchDuration < 300) {
    const touches = e.changedTouches;
    for (let i = 0; i < touches.length; i++) {
      spawnClickEffect(touches[i].clientX, touches[i].clientY);
    }
  }
}, { passive: true });

// ============ EFEK KLIK KUE ============
const cake = document.getElementById('cake');

function explodeCake() {
  const rect = cake.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const count = isMobile ? 20 : 40;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const angle = (Math.PI * 2 * i) / count;
      const distance = Math.random() * 150 + 50;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;

      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = x + 'px';
      confetti.style.top = y + 'px';
      confetti.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      confetti.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
      confetti.style.width = (Math.random() * 10 + 6) + 'px';
      confetti.style.height = (Math.random() * 10 + 6) + 'px';
      if (Math.random() > 0.5) confetti.style.borderRadius = '50%';
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }, i * 25);
  }

  // Vibrasi di HP (jika didukung)
  if (navigator.vibrate) navigator.vibrate([50, 30, 50]);
}

cake.addEventListener('click', explodeCake);
cake.addEventListener('touchend', (e) => {
  e.preventDefault();
  explodeCake();
});

// ============ TOMBOL BUKA KEJUTAN ============
const openBtn = document.getElementById('openBtn');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');
const hint = document.getElementById('hint');

function openSurprise() {
  // Ledakan confetti
  const count = isMobile ? 40 : 80;
  for (let i = 0; i < count; i++) {
    setTimeout(() => createConfetti(), i * 20);
  }

  // Vibrasi
  if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 200]);

  // Sembunyikan hint
  hint.style.display = 'none';

  // Tampilkan overlay
  setTimeout(() => {
    overlay.classList.add('show');
  }, 400);
}

openBtn.addEventListener('click', openSurprise);
openBtn.addEventListener('touchend', (e) => {
  e.preventDefault();
  openSurprise();
});

function closeOverlay() {
  overlay.classList.remove('show');
}

closeBtn.addEventListener('click', closeOverlay);
closeBtn.addEventListener('touchend', (e) => {
  e.preventDefault();
  closeOverlay();
});

// Tap overlay untuk close (di luar tombol)
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeOverlay();
});

// ============ MUSIK LATAR (Web Audio API) ============
let audioCtx = null;
let isMusicPlaying = false;
let musicTimer = null;
const musicBtn = document.getElementById('musicBtn');

// Melodi Happy Birthday sederhana
const melody = [
  { note: 392, dur: 0.4 }, // G
  { note: 392, dur: 0.2 },
  { note: 440, dur: 0.6 }, // A
  { note: 392, dur: 0.6 }, // G
  { note: 523, dur: 0.6 }, // C
  { note: 494, dur: 1.0 }, // B
  { note: 392, dur: 0.4 }, // G
  { note: 392, dur: 0.2 },
  { note: 440, dur: 0.6 }, // A
  { note: 392, dur: 0.6 }, // G
  { note: 587, dur: 0.6 }, // D
  { note: 523, dur: 1.0 }, // C
  { note: 392, dur: 0.4 }, // G
  { note: 392, dur: 0.2 },
  { note: 784, dur: 0.6 }, // G (high)
  { note: 659, dur: 0.6 }, // E
  { note: 523, dur: 0.6 }, // C
  { note: 494, dur: 0.6 }, // B
  { note: 440, dur: 1.0 }, // A
  { note: 698, dur: 0.4 }, // F
  { note: 698, dur: 0.2 },
  { note: 659, dur: 0.6 }, // E
  { note: 523, dur: 0.6 }, // C
  { note: 587, dur: 0.6 }, // D
  { note: 523, dur: 1.2 }  // C
];

function playNote(freq, duration) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.start(now);
  osc.stop(now + duration);
}

function playMelody() {
  let time = 0;
  melody.forEach((note) => {
    setTimeout(() => {
      if (isMusicPlaying) playNote(note.note, note.dur);
    }, time * 1000);
    time += note.dur;
  });

  // Loop melodi
  const totalTime = melody.reduce((sum, n) => sum + n.dur, 0);
  musicTimer = setTimeout(() => {
    if (isMusicPlaying) playMelody();
  }, totalTime * 1000 + 500);
}

function toggleMusic() {
  // Inisialisasi audio context pada user gesture (wajib untuk mobile)
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.log('Audio tidak didukung');
      return;
    }
  }

  // Resume audio context (syarat mobile)
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  if (isMusicPlaying) {
    isMusicPlaying = false;
    clearTimeout(musicTimer);
    musicBtn.textContent = '🎵';
    musicBtn.classList.remove('playing');
  } else {
    isMusicPlaying = true;
    musicBtn.textContent = '🔊';
    musicBtn.classList.add('playing');
    playMelody();
  }
}

musicBtn.addEventListener('click', toggleMusic);
musicBtn.addEventListener('touchend', (e) => {
  e.preventDefault();
  toggleMusic();
});

// ============ SHAKE DETECTION (HP) ============
let lastX = null, lastY = null, lastZ = null;
let lastShakeTime = 0;
const SHAKE_THRESHOLD = 25;
const SHAKE_COOLDOWN = 1000;

function handleMotion(e) {
  const acc = e.accelerationIncludingGravity;
  if (!acc) return;

  const now = Date.now();
  if (now - lastShakeTime < SHAKE_COOLDOWN) return;

  if (lastX !== null) {
    const deltaX = Math.abs(acc.x - lastX);
    const deltaY = Math.abs(acc.y - lastY);
    const deltaZ = Math.abs(acc.z - lastZ);

    if (deltaX + deltaY + deltaZ > SHAKE_THRESHOLD) {
      lastShakeTime = now;
      onShake();
    }
  }

  lastX = acc.x;
  lastY = acc.y;
  lastZ = acc.z;
}

function onShake() {
  // Ledakan confetti
  for (let i = 0; i < 20; i++) {
    setTimeout(() => createConfetti(), i * 30);
  }
  // Spawn emoji di tengah
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      spawnClickEffect(
        window.innerWidth / 2 + (Math.random() - 0.5) * 200,
        window.innerHeight / 2 + (Math.random() - 0.5) * 200
      );
    }, i * 100);
  }
  if (navigator.vibrate) navigator.vibrate([50, 30, 50]);
}

// Request permission iOS 13+ (butuh user gesture)
function requestMotionPermission() {
  if (typeof DeviceMotionEvent !== 'undefined' &&
      typeof DeviceMotionEvent.requestPermission === 'function') {
    DeviceMotionEvent.requestPermission()
      .then((response) => {
        if (response === 'granted') {
          window.addEventListener('devicemotion', handleMotion);
        }
      })
      .catch(console.error);
  } else {
    // Android dan iOS lama - langsung pasang listener
    window.addEventListener('devicemotion', handleMotion);
  }
}

// Coba pasang motion listener setelah user interaction pertama
let motionInitialized = false;
function initMotion() {
  if (motionInitialized) return;
  motionInitialized = true;
  requestMotionPermission();
}

document.addEventListener('touchstart', initMotion, { once: true, passive: true });
document.addEventListener('click', initMotion, { once: true });

// ============ SHARE BUTTON ============
const shareBtn = document.getElementById('shareBtn');

async function shareWebsite() {
  const shareData = {
    title: '🎉 Happy Birthday!',
    text: 'Ada kejutan ulang tahun untukmu! 🎂💖',
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      if (err.name !== 'AbortError') {
        fallbackShare();
      }
    }
  } else {
    fallbackShare();
  }
}

function fallbackShare() {
  // Copy URL ke clipboard
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('✅ Link sudah dicopy!');
    }).catch(() => {
      showToast('📋 Copy manual: ' + window.location.href);
    });
  } else {
    showToast('📋 Copy URL dari address bar ya!');
  }
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

shareBtn.addEventListener('click', shareWebsite);
shareBtn.addEventListener('touchend', (e) => {
  e.preventDefault();
  shareWebsite();
});

// ============ EFEK MOUSE (desktop saja) ============
if (!isMobile) {
  let mouseThrottle = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - mouseThrottle < 100) return;
    mouseThrottle = now;

    if (Math.random() > 0.7) {
      const sparkle = document.createElement('div');
      sparkle.textContent = '✨';
      sparkle.style.position = 'fixed';
      sparkle.style.left = e.clientX + 'px';
      sparkle.style.top = e.clientY + 'px';
      sparkle.style.fontSize = '1rem';
      sparkle.style.pointerEvents = 'none';
      sparkle.style.zIndex = '5';
      sparkle.style.animation = 'heartUp 0.8s ease-out forwards';
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 800);
    }
  });
}

// ============ PREVENT ZOOM & SCROLL ============
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

// Cegah double-tap zoom di iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) e.preventDefault();
  lastTouchEnd = now;
}, { passive: false });

//