// ==== Deteksi perangkat sentuh (HP/tablet) ====
const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

// ==== Floating hearts animation (ringan untuk HP) ====
const heartsContainer = document.getElementById('hearts');
const heartSymbols = ['💕', '💖', '🌸', '✨', '💗', '🌷'];
const heartCount = window.innerWidth < 600 ? 10 : 20; // kurangi jumlah di HP

for (let i = 0; i < heartCount; i++) {
  const span = document.createElement('span');
  span.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  span.style.left = Math.random() * 100 + '%';
  span.style.fontSize = (Math.random() * 20 + 12) + 'px';
  span.style.animationDuration = (Math.random() * 10 + 10) + 's';
  span.style.animationDelay = (Math.random() * 15) + 's';
  heartsContainer.appendChild(span);
}

// ==== Elemen modal ====
const modal = document.getElementById('modal');
const modalPhoto = document.getElementById('modalPhoto');
const modalTitle = document.getElementById('modalTitle');
const modalNote = document.getElementById('modalNote');
const modalDate = document.getElementById('modalDate');
const closeBtn = document.getElementById('closeBtn');

let lastFocusedCard = null;

// ==== Buka modal ====
function openModal(card) {
  const img = card.querySelector('img');
  modalPhoto.src = img.src;
  modalPhoto.alt = img.alt;
  modalTitle.textContent = card.dataset.title || 'Catatan Spesial 💌';
  modalNote.textContent = card.dataset.note || 'Belum ada catatan...';
  modalDate.textContent = card.dataset.date ? '— ' + card.dataset.date : '';

  lastFocusedCard = card;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  // iOS Safari: kunci scroll body
  document.body.style.position = 'fixed';
  document.body.style.width = '100%';

  // Scroll modal ke atas
  const content = modal.querySelector('.modal-content');
  if (content) content.scrollTop = 0;

  closeBtn.focus({ preventScroll: true });
}

// ==== Tutup modal ====
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.width = '';

  if (lastFocusedCard) {
    lastFocusedCard.focus({ preventScroll: true });
    lastFocusedCard = null;
  }
}

// ==== Pasang event ke setiap card ====
document.querySelectorAll('.card').forEach(card => {
  // Supaya bisa di-tap / di-Enter / di-Space
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');

  card.addEventListener('click', () => openModal(card));

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card);
    }
  });
});

// ==== Close: tombol, tap luar, ESC ====
closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
});

// ==== Swipe-down untuk tutup modal (khusus HP) ====
(function enableSwipeClose() {
  const content = modal.querySelector('.modal-content');
  if (!content) return;

  let startY = 0;
  let currentY = 0;
  let isDragging = false;
  const SWIPE_THRESHOLD = 100;

  content.addEventListener('touchstart', (e) => {
    // Hanya swipe kalau modal sedang di-scroll paling atas
    if (content.scrollTop > 0) return;
    startY = e.touches[0].clientY;
    isDragging = true;
  }, { passive: true });

  content.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    currentY = e.touches[0].clientY;
    const diff = currentY - startY;
    if (diff > 0) {
      content.style.transform = `translateY(${diff * 0.6}px)`;
      content.style.transition = 'none';
    }
  }, { passive: true });

  content.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    const diff = currentY - startY;

    content.style.transition = 'transform 0.3s ease';

    if (diff > SWIPE_THRESHOLD) {
      // Tutup modal
      content.style.transform = '';
      closeModal();
    } else {
      // Kembalikan posisi
      content.style.transform = '';
    }
    startY = currentY = 0;
  }, { passive: true });
})();

// ==== Cegah double-tap zoom di iOS (opsional, biar stabil) ====
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) e.preventDefault();
  lastTouchEnd = now;
}, { passive: false });