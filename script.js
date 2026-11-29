document.addEventListener('DOMContentLoaded', () => {
  /* ================= 0. SMOOTH ROYAL PRELOADER ================= */
  const preloader = document.getElementById('royalPreloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('hidden');
    }, 350);
  });
  setTimeout(() => {
    if (preloader) preloader.classList.add('hidden');
  }, 1400);

  /* ================= 1. BACKGROUND WEDDING SONG (song.mp3 — STARTS AT 20s & CONTINUOUS PLAY) ================= */
  const SONG_START_OFFSET = 20; // Skip first 20 seconds (intro without lyrics)

  const bgMusic = document.createElement('audio');
  bgMusic.loop = true;
  bgMusic.volume = 0.75;
  bgMusic.preload = 'auto';

  // Prioritizes universal song.mp3 with #t=20 for all Android & iPhone browsers
  [`song.mp3#t=${SONG_START_OFFSET}`, `song.mpeg#t=${SONG_START_OFFSET}`, `song.mp4#t=${SONG_START_OFFSET}`, `song.m4a#t=${SONG_START_OFFSET}`].forEach((src) => {
    const source = document.createElement('source');
    source.src = src;
    bgMusic.appendChild(source);
  });

  let isPlaying = false;
  let userPaused = false;

  const musicToggle = document.getElementById('musicToggle');
  const vinylDisc = document.getElementById('vinylDisc');

  function seekToLyrics() {
    if (bgMusic.readyState >= 1) {
      try {
        if (bgMusic.duration && bgMusic.duration > SONG_START_OFFSET && bgMusic.currentTime < SONG_START_OFFSET - 0.5) {
          bgMusic.currentTime = SONG_START_OFFSET;
        }
      } catch (e) {}
    }
  }

  bgMusic.addEventListener('loadedmetadata', seekToLyrics);
  bgMusic.addEventListener('canplay', seekToLyrics);
  bgMusic.addEventListener('playing', seekToLyrics);

  // Double-check on every device so it never starts from 0:00
  bgMusic.addEventListener('timeupdate', () => {
    if (isPlaying && !userPaused && bgMusic.currentTime < SONG_START_OFFSET - 0.5) {
      seekToLyrics();
    }
  });

  // Fallback continuous loop from 20s until the user closes the card
  bgMusic.addEventListener('ended', () => {
    if (!userPaused) {
      bgMusic.currentTime = SONG_START_OFFSET;
      bgMusic.play().catch(() => {});
    }
  });

  function startWeddingMusic() {
    userPaused = false;
    if (isPlaying && !bgMusic.paused) return;
    seekToLyrics();
    bgMusic.play().then(() => {
      seekToLyrics();
      isPlaying = true;
      vinylDisc.classList.add('spinning');
    }).catch((err) => {
      console.warn('Audio waiting for user gesture:', err);
    });
  }

  function stopWeddingMusic() {
    userPaused = true;
    isPlaying = false;
    vinylDisc.classList.remove('spinning');
    bgMusic.pause();
  }

  musicToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) stopWeddingMusic();
    else startWeddingMusic();
  });

  // Keep playing seamlessly if user switches back to the card before closing
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isPlaying && !userPaused && bgMusic.paused) {
      bgMusic.play().catch(() => {});
    }
  });

  /* ================= 2. FLOATING ROSE PETALS & GOLD SPARKLES ================= */
  const petalLayer = document.getElementById('petalLayer');
  const petalColors = ['#f4acb7', '#ffccd5', '#e5c37b', '#f8ad9d'];

  for (let i = 0; i < 16; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    const size = Math.random() * 8 + 7;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.75}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.background = petalColors[i % petalColors.length];
    petal.style.animationDuration = `${Math.random() * 7 + 8}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petalLayer.appendChild(petal);
  }

  /* ================= 3. GATE OPENING & SKIP ================= */
  const gateOverlay = document.getElementById('gateOverlay');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const skipBtn = document.getElementById('skipBtn');

  function openRoyalGate() {
    startWeddingMusic();
    if (!gateOverlay.classList.contains('opening')) {
      gateOverlay.classList.add('opening');
      setTimeout(() => {
        gateOverlay.classList.add('opened');
      }, 1550);
    }
  }

  waxSealBtn.addEventListener('click', openRoyalGate);
  gateOverlay.addEventListener('click', openRoyalGate);

  skipBtn.addEventListener('click', () => {
    startWeddingMusic();
    document.getElementById('formalInvite').scrollIntoView({ behavior: 'smooth' });
  });

  /* ================= 4. INTERACTIVE HEART SCRATCH CARD + CONFETTI BURST ================= */
  const scratchBox = document.getElementById('scratchBox');
  const canvas = document.getElementById('scratchCanvas');
  const ctx = canvas.getContext('2d');
  const scratchPrompt = document.getElementById('scratchPrompt');
  let isDrawing = false;
  let revealed = false;

  function triggerScratchConfetti() {
    const colors = ['#f4acb7', '#e5c37b', '#ffccd5', '#d4a13b', '#9e1c2b'];
    for (let i = 0; i < 34; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() * 0.25);
      const dist = 85 + Math.random() * 95;
      piece.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      piece.style.setProperty('--ty', `${Math.sin(angle) * dist - 15}px`);
      piece.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
      piece.style.background = colors[i % colors.length];
      scratchBox.appendChild(piece);
      setTimeout(() => piece.remove(), 1650);
    }
  }

  function drawGoldHeartFoil() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(130, 222);
    ctx.bezierCurveTo(130, 222, 18, 148, 18, 76);
    ctx.bezierCurveTo(18, 38, 48, 14, 82, 14);
    ctx.bezierCurveTo(106, 14, 122, 28, 130, 42);
    ctx.bezierCurveTo(138, 28, 154, 14, 178, 14);
    ctx.bezierCurveTo(212, 14, 242, 38, 242, 76);
    ctx.bezierCurveTo(242, 148, 130, 222, 130, 222);
    ctx.closePath();

    const grad = ctx.createLinearGradient(20, 15, 240, 220);
    grad.addColorStop(0, '#f3d57a');
    grad.addColorStop(0.45, '#d4a13b');
    grad.addColorStop(1, '#b68122');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(88, 65, 24, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fill();
    ctx.restore();
  }

  drawGoldHeartFoil();

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function scratchAt(pos) {
    if (revealed) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
    ctx.fill();
    checkScratchCompletion();
  }

  function checkScratchCompletion() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentCount = 0;
    for (let i = 3; i < pixels.length; i += 32) {
      if (pixels[i] === 0) transparentCount++;
    }
    const totalSampled = pixels.length / 32;
    if (transparentCount / totalSampled > 0.62) {
      revealed = true;
      canvas.style.opacity = '0';
      scratchPrompt.innerHTML = 'SAVE THE DATE &bull; 17 FEB 2027 ✨';
      triggerScratchConfetti();
      setTimeout(() => { canvas.style.pointerEvents = 'none'; }, 600);
    }
  }

  canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratchAt(getPointerPos(e)); });
  canvas.addEventListener('mousemove', (e) => { if (isDrawing) scratchAt(getPointerPos(e)); });
  window.addEventListener('mouseup', () => { isDrawing = false; });

  canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratchAt(getPointerPos(e)); }, { passive: true });
  canvas.addEventListener('touchmove', (e) => { if (isDrawing) scratchAt(getPointerPos(e)); }, { passive: true });
  window.addEventListener('touchend', () => { isDrawing = false; });

  /* ================= 5. LIVE WEDDING COUNTDOWN ================= */
  const weddingTarget = new Date('2027-02-17T19:30:00+05:30').getTime();

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, weddingTarget - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ================= 6. AUTO-SLIDING COUPLE CAROUSEL ================= */
  const carouselWrapper = document.getElementById('carouselWrapper');
  const dots = document.querySelectorAll('#carouselDots .dot');
  let slideIdx = 0;

  setInterval(() => {
    slideIdx = (slideIdx + 1) % 3;
    carouselWrapper.scrollTo({ left: slideIdx * 249, behavior: 'smooth' });
    dots.forEach((d, idx) => d.classList.toggle('active', idx === slideIdx));
  }, 3500);

  /* ================= 7. BOARDING PASS RSVP (HIDDEN NUMBER WHATSAPP) ================= */
  let attendance = 'Joyfully Yes';
  let guests = 1;

  document.querySelectorAll('.toggle-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      attendance = btn.dataset.val;
    });
  });

  document.getElementById('decGuest').addEventListener('click', () => {
    if (guests > 1) {
      guests--;
      document.getElementById('guestCount').textContent = guests;
    }
  });

  document.getElementById('incGuest').addEventListener('click', () => {
    if (guests < 15) {
      guests++;
      document.getElementById('guestCount').textContent = guests;
    }
  });

  document.getElementById('rsvpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const phone = document.getElementById('guestPhone').value.trim();
    const msg = document.getElementById('guestMsg').value.trim();

    const text =
      `*Royal Wedding RSVP — Aman & Pooja (17 Feb 2027)*%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Response: ${encodeURIComponent(attendance)}%0A` +
      `Guests: ${guests}%0A` +
      `Wishes: ${encodeURIComponent(msg || 'Heartiest Congratulations!')}`;

    window.open(`https://wa.me/918858606910?text=${text}`, '_blank');
  });

  /* ================= 8. SMOOTH SCROLL REVEAL ================= */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
});