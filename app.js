/* =========================================================================
   PRIYANSHI BIRTHDAY EXPERIENCE — MAIN INTERACTIVE ENGINE
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const SFX = window.SFX;

  // ==================== DATA & STATE ====================
  const CHAPTER_ORDER = ['intro', 'cake', 'letter', 'photos', 'music'];

  const PHOTO_MEMORIES = [
    {
      src: 'assets/media/photo-1.jpg',
      alt: 'Priyanshi smiling brightly showing mehendi hands in yellow outfit',
      badge: 'Memory 01 • Celebration',
      title: 'Khushiyon Wale Rang',
      caption: 'Mehendi wale haath aur woh sabse pyari muskaan ✨',
      glow: 'radial-gradient(circle at 50% 42%, rgba(243, 200, 146, 0.22), transparent 60%)'
    },
    {
      src: 'assets/media/photo-2.jpg',
      alt: 'Priyanshi portrait smiling with a white and yellow flower in hair',
      badge: 'Memory 02 • Rajkumari',
      title: 'Phoolon Jaisi Muskaan',
      caption: 'Meri pyari si rajkumari — hamesha aise hi khilkhilati rehna 🌸',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.22), transparent 60%)'
    },
    {
      src: 'assets/media/photo-3.jpg',
      alt: 'Portrait of Sukhvinder in turban wishing his sister happy birthday',
      badge: 'Memory 03 • Forever Bond',
      title: 'Hamesha Tere Saath',
      caption: 'Tere bhai ki dua aur pyaar hamesha tere saath hai 👑',
      glow: 'radial-gradient(circle at 50% 42%, rgba(253, 232, 200, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-4.jpg',
      alt: 'Black and white school classroom hug over desk between Priyanshi and best friend',
      badge: 'Memory 04 • School Days',
      title: 'Bench Wali Yaari',
      caption: 'School desk par baithkar bina wajah ki hasi aur pakki dosti 🤍',
      glow: 'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.16), transparent 60%)'
    },
    {
      src: 'assets/media/photo-5.jpg',
      alt: 'Two school friends resting chins on palms over a classroom desk',
      badge: 'Memory 05 • School Days',
      title: 'Classroom Masti',
      caption: 'Padhai se zyada photo aur gaalon pe haath rakhne wala pose 📸',
      glow: 'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.16), transparent 60%)'
    },
    {
      src: 'assets/media/photo-6.jpg',
      alt: 'Priyanshi and friend smiling leaning together on school desk',
      badge: 'Memory 06 • School Days',
      title: 'Double Dose Smile',
      caption: 'Chhoti si Chutki aur uski bestie wala iconic school pose ✨',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-7.jpg',
      alt: 'Three school friends in checked uniform with braided hair smiling',
      badge: 'Memory 07 • Bestie Trio',
      title: 'Trio Goals',
      caption: 'Do choti, checked uniform aur saath me teenon ki khilkhilahat 🎀',
      glow: 'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.16), transparent 60%)'
    },
    {
      src: 'assets/media/photo-8.jpg',
      alt: 'Priyanshi and friend showing victory signs in school uniform',
      badge: 'Memory 08 • Peace & Joy',
      title: 'Victory Wali Hasi',
      caption: 'ID card gale me aur chehre par pure din ki befikri ✌️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-9.jpg',
      alt: 'Festive family selfie in orange saree and yellow kurtas',
      badge: 'Memory 09 • Ghar Ka Maza',
      title: 'Peela & Kesariya Rang',
      caption: 'Ghar ke poore gang ke saath tyohaar aur khushiyon bhari selfie 💛',
      glow: 'radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.22), transparent 60%)'
    },
    {
      src: 'assets/media/photo-10.jpg',
      alt: 'Group selfie with family smiling and waving in bright festive clothes',
      badge: 'Memory 10 • Ghar Ka Maza',
      title: 'Sabki Laadli',
      caption: 'Masti bhari posebaazi aur ek hi frame me sabka pyaar 🥰',
      glow: 'radial-gradient(circle at 50% 42%, rgba(251, 191, 36, 0.2), transparent 60%)'
    },
    {
      src: 'assets/media/photo-11.jpg',
      alt: 'Playful festive group selfie with wink and victory signs',
      badge: 'Memory 11 • Festive Vibe',
      title: 'Wink & Victory',
      caption: 'Tyohaar wali chhoti si shaitani aur sabki pyari smile 😉✌️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(243, 200, 146, 0.22), transparent 60%)'
    },
    {
      src: 'assets/media/photo-12.jpg',
      alt: 'Priyanshi seated in blue and maroon traditional lehenga in front of floral backdrop',
      badge: 'Memory 12 • Royal Look',
      title: 'Desi Grace',
      caption: 'Neela aur laal lehenga, choodiyan aur woh shaant ada ✨',
      glow: 'radial-gradient(circle at 50% 42%, rgba(190, 59, 96, 0.24), transparent 60%)'
    },
    {
      src: 'assets/media/photo-13.jpg',
      alt: 'Priyanshi looking sideways gracefully on floral event stage in lehenga',
      badge: 'Memory 13 • Royal Look',
      title: 'Saj-Dhaj Ke Shaam',
      caption: 'Phoolon ki sajawat ke beech meri Laado Rani ka graceful look 💐',
      glow: 'radial-gradient(circle at 50% 42%, rgba(243, 200, 146, 0.22), transparent 60%)'
    },
    {
      src: 'assets/media/photo-14.jpg',
      alt: 'Three girls on decorated stage making half-heart hand poses together',
      badge: 'Memory 14 • Wedding Glam',
      title: 'Heart Hands Gang',
      caption: 'Stage par teenon ke heart poses aur pink-royal outfits 💖',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.24), transparent 60%)'
    },
    {
      src: 'assets/media/photo-15.jpg',
      alt: 'Silver anklet payal unwrapped next to newspaper piece on stone step',
      badge: 'Memory 15 • Gift Keepsake',
      title: 'Chhota Sa Tohfa',
      caption: 'Akhbaar me lipta hua pyaar aur chandi ki payal — dil se diya gift 🎁',
      glow: 'radial-gradient(circle at 50% 42%, rgba(203, 213, 225, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-16.jpg',
      alt: 'Close up of silver payal anklet with blue evil eye bead',
      badge: 'Memory 16 • Nazar Battu',
      title: 'Nazar Na Lage',
      caption: 'Neeli nazar battu wali payal, taaki kisi ki buri nazar na lage 🧿',
      glow: 'radial-gradient(circle at 50% 42%, rgba(96, 165, 250, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-17.jpg',
      alt: 'Priyanshi with mehendi hand holding little boy Harshu with kaala tika',
      badge: 'Memory 17 • Rakhi Morning',
      title: 'Harshu Aur Chutki',
      caption: 'Chhote Harshu ke saath mehendi wale haath aur subah ki masti ✌️🌸',
      glow: 'radial-gradient(circle at 50% 42%, rgba(243, 200, 146, 0.2), transparent 60%)'
    },
    {
      src: 'assets/media/photo-18.jpg',
      alt: 'Outdoor morning selfie of two sisters with Harshu dated August 9 2025',
      badge: 'Memory 18 • Family Frame',
      title: '9 August Wali Yaad',
      caption: 'Aangan ki dhoop, tika, aur teenon ki pyaari si yaadgaar selfie ☀️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(250, 204, 21, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-19.jpg',
      alt: 'Priyanshi seated on rooftop at night in blue saree holding a glowing diya',
      badge: 'Memory 19 • Night Glow',
      title: 'Chhat Par Diya',
      caption: 'Neeli saree aur haath me jalta diya — shant raat ki sabse sundar tasveer 🪔✨',
      glow: 'radial-gradient(circle at 50% 42%, rgba(251, 146, 60, 0.25), transparent 60%)'
    },
    {
      src: 'assets/media/photo-20.jpg',
      alt: 'Monochrome photo of Priyanshi and friend standing in school uniform casting long shadows',
      badge: 'Memory 20 • Vintage Walk',
      title: 'Dhoop Aur Saaye',
      caption: 'School uniform me khadi muskaan aur zameen par bante lambe saaye 🌤️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.16), transparent 60%)'
    },
    {
      src: 'assets/media/photo-21.jpg',
      alt: 'Black and white candid photo of Priyanshi resting chin on hands beside smiling friend',
      badge: 'Memory 21 • Candid Duo',
      title: 'Chhoti Si Shaitani',
      caption: 'Haath thoodi par aur aankhon me woh masti bhari chamak 🤍',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-22.jpg',
      alt: 'Close up school selfie with Priyanshi smiling in background',
      badge: 'Memory 22 • Close Up',
      title: 'Dil Wali Selfie',
      caption: 'Ek frame me do best friends aur woh saaf dil wali hasi ❤️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-23.jpg',
      alt: 'Three school friends standing together near classroom window',
      badge: 'Memory 23 • School Squad',
      title: 'Hamesha Saath',
      caption: 'Khidki ke paas khade hokar li gayi school time ki pyari yaad ✌️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.16), transparent 60%)'
    },
    {
      src: 'assets/media/photo-24.jpg',
      alt: 'Priyanshi peeking from behind friend making double peace signs',
      badge: 'Memory 24 • Peekaboo',
      title: 'Peeche Se Victory',
      caption: 'Dost ke peeche se victory sign banati Chutki ki shararat 😄',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-25.jpg',
      alt: 'Three school friends smiling upright showing peace signs together',
      badge: 'Memory 25 • Trio Victory',
      title: 'Teenon Ki Masti',
      caption: 'Choti bandh kar teenon ka ek saath victory pose — full positivity ✌️🖤',
      glow: 'radial-gradient(circle at 50% 42%, rgba(243, 200, 146, 0.18), transparent 60%)'
    },
    {
      src: 'assets/media/photo-26.jpg',
      alt: 'Three school friends laughing together with heart crown filter',
      badge: 'Memory 26 • Heart Crown',
      title: 'School Memories',
      caption: 'Chhote-chhote pal jo aage chalkar zindagi bhar yaad rehte hain ✨',
      glow: 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.2), transparent 60%)'
    },
    {
      src: 'assets/media/photo-27.jpg',
      alt: 'Classroom bench shot with friend seated and Priyanshi smiling behind',
      badge: 'Memory 27 • Desk Time',
      title: 'Bench Par Baatein',
      caption: 'Khali classroom aur peeche se jhaankti pyari si muskaan 🏫',
      glow: 'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.16), transparent 60%)'
    },
    {
      src: 'assets/media/photo-28.jpg',
      alt: 'Wooden heart plaque engraved with Priyaanshi and a red rose resting on it',
      badge: 'Memory 28 • Finale Keepsake',
      title: 'Priyaanshi Forever',
      caption: 'Lakdi ke dil par likha tera naam aur laal gulaab — Happy Birthday Laado Rani 🌹❤️',
      glow: 'radial-gradient(circle at 50% 42%, rgba(190, 59, 96, 0.26), transparent 60%)'
    }
  ];

  const TRACK_LABELS = ['Basic (free)', 'Pro (50$)', 'Premium (MY FEELINGS)'];

  let currentChapter = 'intro';
  let hasEntered = false;
  let starWishCount = 0;

  // ==================== DOM REFERENCES ====================
  const welcomeCurtain = document.getElementById('welcome-curtain');
  const enterBtn = document.getElementById('enter-experience-btn');
  const ambientGlow = document.getElementById('ambient-glow');
  const sfxToggleBtn = document.getElementById('sfx-toggle-btn');
  const sfxStatusText = document.getElementById('sfx-status-text');
  const hudHomeBtn = document.getElementById('hud-home-btn');
  const navPills = document.querySelectorAll('.nav-pill');
  const chapterEls = document.querySelectorAll('.chapter');

  // ==================== 1. STARLIGHT SKY CANVAS ====================
  const starCanvas = document.getElementById('starlight-canvas');
  const starCtx = starCanvas.getContext('2d');
  let sw = 0, sh = 0;
  let stars = [];
  let cursorSparks = [];

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sw = window.innerWidth;
    sh = window.innerHeight;
    starCanvas.width = Math.floor(sw * dpr);
    starCanvas.height = Math.floor(sh * dpr);
    starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    celCanvas.width = Math.floor(sw * dpr);
    celCanvas.height = Math.floor(sh * dpr);
    celCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initStars() {
    const count = sw < 640 ? 46 : 85;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * sw,
      y: Math.random() * sh,
      r: Math.random() * 1.6 + 0.5,
      vy: Math.random() * 0.28 + 0.08,
      vx: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.65 + 0.25,
      hue: Math.random() > 0.45 ? '253, 232, 200' : '244, 143, 177'
    }));
  }

  function spawnCursorSparks(x, y, count = 4) {
    for (let i = 0; i < count; i++) {
      cursorSparks.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 1.6,
        vy: -Math.random() * 1.6 - 0.4,
        r: Math.random() * 2.2 + 1,
        life: 1,
        decay: 0.02 + Math.random() * 0.015,
        gold: Math.random() > 0.4
      });
    }
    if (cursorSparks.length > 90) cursorSparks.splice(0, cursorSparks.length - 90);
  }

  function renderStarlight() {
    starCtx.clearRect(0, 0, sw, sh);

    for (let i = 0; i < stars.length; i++) {
      const p = stars[i];
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y < -8) {
        p.y = sh + 8;
        p.x = Math.random() * sw;
      }
      if (p.x < -8) p.x = sw + 8;
      if (p.x > sw + 8) p.x = -8;

      starCtx.beginPath();
      starCtx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      starCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      starCtx.fill();
    }

    for (let i = cursorSparks.length - 1; i >= 0; i--) {
      const sp = cursorSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= sp.decay;
      if (sp.life <= 0) {
        cursorSparks.splice(i, 1);
        continue;
      }
      starCtx.beginPath();
      starCtx.fillStyle = sp.gold
        ? `rgba(253, 232, 200, ${sp.life})`
        : `rgba(244, 143, 177, ${sp.life})`;
      starCtx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
      starCtx.fill();
    }

    requestAnimationFrame(renderStarlight);
  }

  // ==================== 2. CELEBRATION FIREWORKS & CONFETTI CANVAS ====================
  const celCanvas = document.getElementById('celebration-canvas');
  const celCtx = celCanvas.getContext('2d');
  let celParticles = [];
  let celRunning = false;

  const PALETTE = ['#fde8c8', '#f3c892', '#f48fb1', '#fb7185', '#ffffff', '#fda4af'];

  function launchFireworkBurst(cx, cy, count = 46) {
    const x = cx ?? (sw * (0.22 + Math.random() * 0.56));
    const y = cy ?? (sh * (0.18 + Math.random() * 0.3));
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 1.6 + Math.random() * 4.4;
      celParticles.push({
        type: 'spark',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.065,
        drag: 0.97,
        size: 1.8 + Math.random() * 2.2,
        color: Math.random() > 0.35 ? color : PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 1,
        decay: 0.013 + Math.random() * 0.012
      });
    }
    ensureCelebrationLoop();
  }

  function launchConfettiShower(count = 55) {
    const total = sw < 640 ? Math.min(count, 40) : count;
    for (let i = 0; i < total; i++) {
      celParticles.push({
        type: 'confetti',
        x: Math.random() * sw,
        y: -12 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 1.8 + Math.random() * 2.6,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.95,
        decay: 0.004 + Math.random() * 0.003
      });
    }
    ensureCelebrationLoop();
  }

  function triggerFullCelebration() {
    launchConfettiShower(65);
    launchFireworkBurst(sw * 0.32, sh * 0.28, 42);
    setTimeout(() => launchFireworkBurst(sw * 0.68, sh * 0.25, 42), 260);
    setTimeout(() => launchFireworkBurst(sw * 0.5, sh * 0.2, 52), 540);
  }

  function ensureCelebrationLoop() {
    if (celRunning) return;
    celRunning = true;
    requestAnimationFrame(stepCelebration);
  }

  function stepCelebration() {
    celCtx.clearRect(0, 0, sw, sh);
    for (let i = celParticles.length - 1; i >= 0; i--) {
      const p = celParticles[i];
      if (p.type === 'spark') {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          celParticles.splice(i, 1);
          continue;
        }
        celCtx.save();
        celCtx.globalAlpha = Math.max(0, p.alpha);
        celCtx.fillStyle = p.color;
        celCtx.beginPath();
        celCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        celCtx.fill();
        celCtx.restore();
      } else {
        p.x += p.vx + Math.sin(p.y * 0.025) * 0.6;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.alpha -= p.decay;
        if (p.alpha <= 0 || p.y > sh + 30) {
          celParticles.splice(i, 1);
          continue;
        }
        celCtx.save();
        celCtx.globalAlpha = Math.max(0, p.alpha);
        celCtx.translate(p.x, p.y);
        celCtx.rotate((p.rot * Math.PI) / 180);
        celCtx.fillStyle = p.color;
        celCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        celCtx.restore();
      }
    }

    if (celParticles.length > 0) {
      requestAnimationFrame(stepCelebration);
    } else {
      celRunning = false;
      celCtx.clearRect(0, 0, sw, sh);
    }
  }

  resizeCanvases();
  initStars();
  renderStarlight();
  window.addEventListener('resize', () => {
    resizeCanvases();
    initStars();
  });

  // ==================== 3. WELCOME CURTAIN & CHAPTER ROUTING ====================
  function updateAmbientForChapter(chapterId) {
    if (chapterId === 'photos') {
      ambientGlow.style.background = PHOTO_MEMORIES[galleryIdx].glow;
    } else if (chapterId === 'letter') {
      ambientGlow.style.background = 'radial-gradient(circle at 50% 42%, rgba(158, 36, 61, 0.2), transparent 60%)';
    } else if (chapterId === 'music') {
      ambientGlow.style.background = 'radial-gradient(circle at 50% 42%, rgba(243, 200, 146, 0.16), transparent 60%)';
    } else {
      ambientGlow.style.background = 'radial-gradient(circle at 50% 42%, rgba(244, 143, 177, 0.15), transparent 60%)';
    }
  }

  function goToChapter(targetId, options = {}) {
    if (!CHAPTER_ORDER.includes(targetId)) targetId = 'intro';
    const prevId = currentChapter;
    currentChapter = targetId;

    if (!options.skipHash && window.location.hash !== `#${targetId}`) {
      history.replaceState(null, '', `#${targetId}`);
    }

    chapterEls.forEach((sec) => {
      const match = sec.dataset.chapter === targetId;
      if (match) {
        sec.removeAttribute('hidden');
        sec.classList.add('is-active');
      } else {
        sec.setAttribute('hidden', '');
        sec.classList.remove('is-active');
      }
    });

    navPills.forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.chapter === targetId);
    });

    updateAmbientForChapter(targetId);

    // Stop gallery autoplay when leaving photos
    if (prevId === 'photos' && targetId !== 'photos' && galleryAutoTimer) {
      toggleGalleryAuto(false);
    }

    // Smoothly manage background music per chapter
    if (hasEntered) {
      if (targetId === 'intro' || targetId === 'cake') {
        pauseAllTracks();
        SFX.playBgm('romantic');
      } else if (targetId === 'letter' || targetId === 'photos') {
        pauseAllTracks();
        SFX.playBgm('music');
      } else if (targetId === 'music') {
        SFX.playBgm(null);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    animateChapterEntrance(targetId);
  }

  function animateChapterEntrance(chapterId) {
    if (typeof window.gsap === 'undefined') return;
    if (chapterId === 'intro') {
      window.gsap.fromTo(
        ['.intro-line-1', '.intro-line-2', '.name-spotlight', '.blessing-card', '.intro-actions'],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.78, stagger: 0.14, ease: 'power3.out', clearProps: 'transform' }
      );
    } else {
      const target = document.querySelector(`#chapter-${chapterId} .chapter-inner`);
      if (target) {
        window.gsap.fromTo(
          target,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    }
  }

  function enterExperience() {
    if (hasEntered) return;
    hasEntered = true;
    SFX.unlock();
    SFX.chimeReveal();
    welcomeCurtain.classList.add('is-dismissed');

    const requestedHash = window.location.hash.replace('#', '');
    const startChapter = CHAPTER_ORDER.includes(requestedHash) ? requestedHash : 'intro';
    goToChapter(startChapter, { skipHash: true });
  }

  enterBtn.addEventListener('click', enterExperience);

  // Navigation listeners
  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      SFX.tap();
      goToChapter(pill.dataset.chapter);
    });
  });

  hudHomeBtn.addEventListener('click', () => {
    SFX.tap();
    goToChapter('intro');
  });

  sfxToggleBtn.addEventListener('click', () => {
    const isMuted = SFX.toggleMute();
    sfxToggleBtn.classList.toggle('is-muted', isMuted);
    sfxStatusText.textContent = isMuted ? 'Muted' : 'Sound On';
    if (!isMuted) {
      SFX.tap();
      if (currentChapter === 'intro' || currentChapter === 'cake') SFX.playBgm('romantic');
      else if (currentChapter === 'letter' || currentChapter === 'photos') SFX.playBgm('music');
    }
  });

  // ==================== 4. CHAPTER 1: INTRO INTERACTIVITY ====================
  const startCakeBtn = document.getElementById('start-cake-btn');
  const starWishBtn = document.getElementById('send-star-wish-btn');
  const starWishCountEl = document.getElementById('star-wish-count');
  const heroNameEl = document.getElementById('hero-name');

  let lastSparkTime = 0;
  document.getElementById('chapter-intro').addEventListener('pointermove', (e) => {
    if (!hasEntered) return;
    const now = performance.now();
    if (now - lastSparkTime > 32) {
      lastSparkTime = now;
      spawnCursorSparks(e.clientX, e.clientY, 2);
    }
  });

  document.getElementById('chapter-intro').addEventListener('pointerdown', (e) => {
    if (!hasEntered || e.target.closest('button')) return;
    spawnCursorSparks(e.clientX, e.clientY, 8);
    SFX.sparkle();
  });

  heroNameEl.addEventListener('click', () => {
    const rect = heroNameEl.getBoundingClientRect();
    launchFireworkBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    SFX.chimeReveal();
  });

  starWishBtn.addEventListener('click', () => {
    starWishCount++;
    starWishCountEl.textContent = String(starWishCount);
    const rect = starWishBtn.getBoundingClientRect();
    spawnCursorSparks(rect.left + rect.width / 2, rect.top, 16);
    launchFireworkBurst(rect.left + rect.width / 2, rect.top - 40, 22);
    SFX.sparkle(starWishCount);
  });

  startCakeBtn.addEventListener('click', () => {
    SFX.tap();
    goToChapter('cake');
  });

  // ==================== 5. CHAPTER 2: 3-STEP CAKE CEREMONY ====================
  const cakeStage = document.getElementById('cake-stage');
  const cakeRig = document.getElementById('cake-rig');
  const cakePrompt = document.getElementById('cake-prompt');
  const cakeActionBtn = document.getElementById('cake-action-btn');
  const toLetterBtn = document.getElementById('to-letter-btn');
  const knifeGuide = document.getElementById('cake-knife-guide');
  const knifeProp = document.getElementById('knife-prop');
  const cakeLeft = document.getElementById('cake-left');
  const cakeRight = document.getElementById('cake-right');
  const cakeRevealCard = document.getElementById('cake-reveal-card');
  const candleUnits = Array.from(document.querySelectorAll('.candle-unit'));
  const stepPills = [
    document.getElementById('step-pill-1'),
    document.getElementById('step-pill-2'),
    document.getElementById('step-pill-3')
  ];

  let cakePhase = 'unlit'; // unlit -> lit -> blown -> cut
  const candlesLitState = [false, false, false];

  function updateCakePills() {
    stepPills.forEach((p) => p.classList.remove('is-current', 'is-done'));
    if (cakePhase === 'unlit') {
      stepPills[0].classList.add('is-current');
    } else if (cakePhase === 'lit') {
      stepPills[0].classList.add('is-done');
      stepPills[1].classList.add('is-current');
    } else if (cakePhase === 'blown') {
      stepPills[0].classList.add('is-done');
      stepPills[1].classList.add('is-done');
      stepPills[2].classList.add('is-current');
    } else {
      stepPills.forEach((p) => p.classList.add('is-done'));
    }
  }

  function lightSingleCandle(idx) {
    if (cakePhase !== 'unlit' || candlesLitState[idx]) return;
    candlesLitState[idx] = true;
    candleUnits[idx].classList.add('is-lit');
    SFX.candleLight(idx);

    const rect = candleUnits[idx].getBoundingClientRect();
    spawnCursorSparks(rect.left + rect.width / 2, rect.top, 8);

    if (candlesLitState.every(Boolean)) {
      enterLitPhase();
    }
  }

  function lightAllCandles() {
    if (cakePhase !== 'unlit') return;
    candlesLitState.forEach((lit, idx) => {
      if (!lit) {
        setTimeout(() => lightSingleCandle(idx), idx * 170);
      }
    });
  }

  function enterLitPhase() {
    cakePhase = 'lit';
    updateCakePills();
    cakePrompt.textContent = 'Step 2 of 3: Close your eyes, make a wish & blow the candles! 🌬️';
    cakeActionBtn.innerHTML = '<span>🌬️ Make a Wish &amp; Blow</span>';
  }

  function blowOutCandles() {
    if (cakePhase !== 'lit') return;
    cakePhase = 'blowing';
    SFX.blowWind();

    candleUnits.forEach((c) => c.classList.add('is-blowing'));
    setTimeout(() => {
      candleUnits.forEach((c) => {
        c.classList.remove('is-lit', 'is-blowing');
        c.classList.add('is-blown');
      });
      cakePhase = 'blown';
      updateCakePills();
      cakePrompt.textContent = 'Step 3 of 3: Swipe across the cake (or tap Cut) to slice it! 🔪';
      cakeActionBtn.innerHTML = '<span>🔪 Slice the Cake</span>';
      knifeGuide.classList.add('is-visible');
      cakeStage.classList.add('is-slice-ready');
    }, 520);
  }

  function cutTheCake() {
    if (cakePhase !== 'blown') return;
    cakePhase = 'cut';
    updateCakePills();
    cakeStage.classList.remove('is-slice-ready');
    knifeGuide.classList.remove('is-visible');

    SFX.cakeSlice();
    cakeLeft.classList.add('is-split-left');
    cakeRight.classList.add('is-split-right');

    setTimeout(() => {
      SFX.celebrationBurst();
      triggerFullCelebration();
      cakePrompt.textContent = 'Happy Birthday, Priyanshi! Time to celebrate 🎉💖';
      cakeRevealCard.classList.add('is-visible');
      cakeActionBtn.classList.add('is-hidden');
      toLetterBtn.classList.remove('is-hidden');
    }, 320);
  }

  function resetCakeCeremony() {
    cakePhase = 'unlit';
    candlesLitState.fill(false);
    candleUnits.forEach((c) => c.classList.remove('is-lit', 'is-blowing', 'is-blown'));
    cakeLeft.classList.remove('is-split-left');
    cakeRight.classList.remove('is-split-right');
    cakeRevealCard.classList.remove('is-visible');
    knifeGuide.classList.remove('is-visible');
    cakeStage.classList.remove('is-slice-ready');
    cakeActionBtn.classList.remove('is-hidden');
    cakeActionBtn.innerHTML = '<span>🔥 Light All Candles</span>';
    toLetterBtn.classList.add('is-hidden');
    cakePrompt.textContent = 'Step 1 of 3: Tap the candles (or click below) to light them up ✨';
    updateCakePills();
  }

  candleUnits.forEach((btn, idx) => {
    btn.addEventListener('click', () => lightSingleCandle(idx));
  });

  cakeActionBtn.addEventListener('click', () => {
    if (cakePhase === 'unlit') lightAllCandles();
    else if (cakePhase === 'lit') blowOutCandles();
    else if (cakePhase === 'blown') cutTheCake();
  });

  // Swipe-to-cut gesture on cakeStage during Step 3
  let sliceDragStart = null;
  cakeStage.addEventListener('pointerdown', (e) => {
    if (cakePhase !== 'blown') return;
    sliceDragStart = { x: e.clientX, y: e.clientY };
  });

  cakeStage.addEventListener('pointermove', (e) => {
    if (cakePhase !== 'blown' || !sliceDragStart) return;
    const dx = e.clientX - sliceDragStart.x;
    const dy = e.clientY - sliceDragStart.y;
    knifeProp.style.transform = `translate(calc(-50% + ${dx * 0.35}px), ${Math.min(70, Math.max(-15, dy * 0.45))}px) rotate(-8deg)`;
    if (Math.hypot(dx, dy) > 42) {
      sliceDragStart = null;
      knifeProp.style.transform = '';
      cutTheCake();
    }
  });

  window.addEventListener('pointerup', () => {
    sliceDragStart = null;
    if (knifeProp) knifeProp.style.transform = '';
  });

  cakeRig.addEventListener('click', () => {
    if (cakePhase === 'blown') cutTheCake();
  });

  toLetterBtn.addEventListener('click', () => {
    SFX.tap();
    goToChapter('letter');
  });

  // ==================== 6. CHAPTER 3: WAX-SEALED LETTER ====================
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const luxuryEnvelope = document.getElementById('luxury-envelope');
  const openLetterBtn = document.getElementById('open-letter-btn');
  const stationerySheet = document.getElementById('stationery-sheet');
  const forgiveHugBtn = document.getElementById('forgive-hug-btn');
  const hugBtnIcon = document.getElementById('hug-btn-icon');
  const hugBtnText = document.getElementById('hug-btn-text');
  const hugToast = document.getElementById('hug-toast');
  const letterPolaroidBtn = document.getElementById('letter-polaroid-btn');
  const toPhotosBtn = document.getElementById('to-photos-btn');

  let letterOpened = false;

  function openRoyalLetter() {
    if (letterOpened) return;
    letterOpened = true;
    SFX.waxCrack();
    luxuryEnvelope.classList.add('is-opening');
    launchConfettiShower(38);

    setTimeout(() => {
      envelopeWrapper.classList.add('is-hidden');
      stationerySheet.classList.add('is-open');
      stationerySheet.setAttribute('aria-hidden', 'false');
    }, 620);
  }

  function resetLetterScene() {
    letterOpened = false;
    luxuryEnvelope.classList.remove('is-opening');
    envelopeWrapper.classList.remove('is-hidden');
    stationerySheet.classList.remove('is-open');
    stationerySheet.setAttribute('aria-hidden', 'true');
    forgiveHugBtn.classList.remove('is-hugged');
    hugBtnIcon.textContent = '🫂';
    hugBtnText.textContent = 'Maaf Kiya & Hug Back';
    hugToast.textContent = '';
  }

  luxuryEnvelope.addEventListener('click', openRoyalLetter);
  luxuryEnvelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openRoyalLetter();
    }
  });
  openLetterBtn.addEventListener('click', openRoyalLetter);

  forgiveHugBtn.addEventListener('click', () => {
    SFX.hugWarmth();
    forgiveHugBtn.classList.add('is-hugged');
    hugBtnIcon.textContent = '💖';
    hugBtnText.textContent = 'Hug & Blessings Sent!';
    hugToast.textContent = 'Dil khush ho gaya! Hamesha muskurati rehna ✨';
    const r = forgiveHugBtn.getBoundingClientRect();
    launchFireworkBurst(r.left + r.width / 2, r.top - 30, 26);
    launchConfettiShower(28);
  });

  letterPolaroidBtn.addEventListener('click', () => {
    openLightbox(1);
  });

  toPhotosBtn.addEventListener('click', () => {
    SFX.tap();
    goToChapter('photos');
  });

  // ==================== 7. CHAPTER 4: PHOTO MEMORIES STUDIO ====================
  const deckStage = document.getElementById('deck-stage');
  const deckViewport = document.getElementById('deck-viewport');
  const deckPrevBtn = document.getElementById('deck-prev-btn');
  const deckNextBtn = document.getElementById('deck-next-btn');
  const storyBar = document.getElementById('memory-story-bar');
  const storyIndexEl = document.getElementById('story-index');
  const storyTitleEl = document.getElementById('story-title');
  const storyCaptionEl = document.getElementById('story-caption');
  const storyDotsEl = document.getElementById('story-dots');
  const polaroidWall = document.getElementById('polaroid-wall');
  const modeDeckBtn = document.getElementById('mode-deck-btn');
  const modeGridBtn = document.getElementById('mode-grid-btn');
  const galleryAutoBtn = document.getElementById('gallery-auto-btn');
  const galleryAutoLabel = document.getElementById('gallery-auto-label');
  const toMusicBtn = document.getElementById('to-music-btn');

  let galleryIdx = 0;
  let galleryAutoTimer = null;
  let deckCards = [];

  function buildPhotoGallery() {
    deckViewport.innerHTML = '';
    storyDotsEl.innerHTML = '';
    polaroidWall.innerHTML = '';
    deckCards = [];

    PHOTO_MEMORIES.forEach((item, idx) => {
      // 3D Stack Card
      const card = document.createElement('div');
      card.className = 'deck-card';
      card.dataset.idx = String(idx);
      const eagerAttr = idx < 4 || idx >= PHOTO_MEMORIES.length - 2 ? 'eager' : 'lazy';
      card.innerHTML = `
        <img src="${item.src}" alt="${item.alt}" loading="${eagerAttr}" decoding="async" />
        <div class="card-sheen"></div>
        <div class="deck-card-overlay">
          <span class="deck-badge">${item.badge}</span>
          <span class="deck-zoom-hint">Tap to Zoom</span>
        </div>
      `;

      // Specular sheen tracking
      card.addEventListener('pointermove', (e) => {
        if (card.dataset.pos !== '0') return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      });

      attachDeckDrag(card, idx);
      deckViewport.appendChild(card);
      deckCards.push(card);

      // Thumbnail Filmstrip Button
      const thumbBtn = document.createElement('button');
      thumbBtn.className = 'story-thumb';
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-label', `Show memory ${idx + 1}: ${item.title}`);
      thumbBtn.innerHTML = `<img src="${item.src}" alt="" loading="lazy" decoding="async" />`;
      thumbBtn.addEventListener('click', () => {
        SFX.photoWhoosh();
        setGalleryIndex(idx);
      });
      storyDotsEl.appendChild(thumbBtn);

      // Polaroid Wall Card
      const wallCard = document.createElement('button');
      wallCard.className = 'wall-card';
      wallCard.type = 'button';
      wallCard.innerHTML = `
        <div class="wall-media">
          <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
        </div>
        <p class="deck-badge">${item.badge}</p>
        <h3 class="wall-title">${item.title}</h3>
        <p class="wall-caption">${item.caption}</p>
      `;

      wallCard.addEventListener('pointermove', (e) => {
        if (sw < 720) return;
        const r = wallCard.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
        wallCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      wallCard.addEventListener('pointerleave', () => {
        wallCard.style.transform = '';
      });
      wallCard.addEventListener('click', () => openLightbox(idx));
      polaroidWall.appendChild(wallCard);
    });

    updateDeckPositions();
  }

  function attachDeckDrag(card, idx) {
    let startX = 0;
    let deltaX = 0;
    let dragging = false;

    card.addEventListener('pointerdown', (e) => {
      if (card.dataset.pos !== '0') return;
      dragging = true;
      startX = e.clientX;
      deltaX = 0;
      card.classList.add('is-dragging');
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      deltaX = e.clientX - startX;
      const rot = deltaX * 0.05;
      card.style.transform = `translate3d(${deltaX}px, ${Math.abs(deltaX) * 0.08}px, 0) rotate(${rot}deg)`;
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('is-dragging');
      card.style.transform = '';
      try { card.releasePointerCapture(e.pointerId); } catch (_) {}

      if (Math.abs(deltaX) < 10) {
        openLightbox(idx);
      } else if (deltaX < -55) {
        nextMemory();
      } else if (deltaX > 55) {
        prevMemory();
      }
    };

    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);
  }

  function updateDeckPositions() {
    const total = PHOTO_MEMORIES.length;
    deckCards.forEach((card, i) => {
      const diff = (i - galleryIdx + total) % total;
      if (diff === 0) card.dataset.pos = '0';
      else if (diff === 1) card.dataset.pos = '1';
      else if (diff === total - 1) card.dataset.pos = '-1';
      else if (diff === 2) card.dataset.pos = '2';
      else if (diff === total - 2) card.dataset.pos = '-2';
      else card.dataset.pos = 'hidden';
    });

    const current = PHOTO_MEMORIES[galleryIdx];
    storyIndexEl.textContent = `${String(galleryIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    storyTitleEl.textContent = current.title;
    storyCaptionEl.textContent = current.caption;

    const thumbs = Array.from(storyDotsEl.children);
    thumbs.forEach((t, i) => {
      t.classList.toggle('is-active', i === galleryIdx);
    });
    const activeThumb = thumbs[galleryIdx];
    if (activeThumb && storyDotsEl.clientWidth > 0) {
      const targetLeft = activeThumb.offsetLeft - storyDotsEl.clientWidth / 2 + activeThumb.clientWidth / 2;
      storyDotsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    if (currentChapter === 'photos') {
      updateAmbientForChapter('photos');
    }
  }

  function setGalleryIndex(idx) {
    const total = PHOTO_MEMORIES.length;
    galleryIdx = (idx + total) % total;
    updateDeckPositions();
  }

  function nextMemory() {
    SFX.photoWhoosh();
    setGalleryIndex(galleryIdx + 1);
  }

  function prevMemory() {
    SFX.photoWhoosh();
    setGalleryIndex(galleryIdx - 1);
  }

  function toggleGalleryAuto(forceState) {
    const shouldEnable = typeof forceState === 'boolean' ? forceState : !galleryAutoTimer;
    if (!shouldEnable && galleryAutoTimer) {
      clearInterval(galleryAutoTimer);
      galleryAutoTimer = null;
      galleryAutoBtn.classList.remove('is-active');
      galleryAutoLabel.textContent = '▶ Auto Showcase';
    } else if (shouldEnable && !galleryAutoTimer) {
      SFX.tap();
      galleryAutoBtn.classList.add('is-active');
      galleryAutoLabel.textContent = '⏸ Pause Showcase';
      galleryAutoTimer = setInterval(nextMemory, 3800);
    }
  }

  deckPrevBtn.addEventListener('click', prevMemory);
  deckNextBtn.addEventListener('click', nextMemory);
  galleryAutoBtn.addEventListener('click', () => toggleGalleryAuto());

  modeDeckBtn.addEventListener('click', () => {
    SFX.tap();
    modeDeckBtn.classList.add('is-active');
    modeDeckBtn.setAttribute('aria-selected', 'true');
    modeGridBtn.classList.remove('is-active');
    modeGridBtn.setAttribute('aria-selected', 'false');
    deckStage.removeAttribute('hidden');
    storyBar.removeAttribute('hidden');
    polaroidWall.setAttribute('hidden', '');
    galleryAutoBtn.style.display = '';
  });

  modeGridBtn.addEventListener('click', () => {
    SFX.tap();
    toggleGalleryAuto(false);
    modeGridBtn.classList.add('is-active');
    modeGridBtn.setAttribute('aria-selected', 'true');
    modeDeckBtn.classList.remove('is-active');
    modeDeckBtn.setAttribute('aria-selected', 'false');
    deckStage.setAttribute('hidden', '');
    storyBar.setAttribute('hidden', '');
    polaroidWall.removeAttribute('hidden');
    galleryAutoBtn.style.display = 'none';
  });

  toMusicBtn.addEventListener('click', () => {
    SFX.tap();
    goToChapter('music');
  });

  buildPhotoGallery();

  // ==================== 8. CINEMA LIGHTBOX ====================
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxIndexEl = document.getElementById('lightbox-index');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxFrame = document.getElementById('lightbox-frame');
  const lightboxZoomBtn = document.getElementById('lightbox-zoom-btn');

  let lightboxIdx = 0;

  function openLightbox(idx) {
    lightboxIdx = (idx + PHOTO_MEMORIES.length) % PHOTO_MEMORIES.length;
    SFX.shutterClick();
    renderLightbox();
    lightbox.removeAttribute('hidden');
  }

  function renderLightbox() {
    const item = PHOTO_MEMORIES[lightboxIdx];
    lightboxFrame.classList.remove('is-zoomed');
    lightboxZoomBtn.textContent = '🔍 Zoom In';
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    if (lightboxIndexEl) {
      lightboxIndexEl.textContent = `${String(lightboxIdx + 1).padStart(2, '0')} / ${String(PHOTO_MEMORIES.length).padStart(2, '0')}`;
    }
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
  }

  function closeLightbox() {
    SFX.tap();
    lightbox.setAttribute('hidden', '');
    lightboxFrame.classList.remove('is-zoomed');
  }

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxPrevBtn.addEventListener('click', () => {
    SFX.photoWhoosh();
    lightboxIdx = (lightboxIdx - 1 + PHOTO_MEMORIES.length) % PHOTO_MEMORIES.length;
    renderLightbox();
  });
  lightboxNextBtn.addEventListener('click', () => {
    SFX.photoWhoosh();
    lightboxIdx = (lightboxIdx + 1) % PHOTO_MEMORIES.length;
    renderLightbox();
  });
  lightboxZoomBtn.addEventListener('click', () => {
    SFX.tap();
    const zoomed = lightboxFrame.classList.toggle('is-zoomed');
    lightboxZoomBtn.textContent = zoomed ? '🔍 Reset Zoom' : '🔍 Zoom In';
  });

  // Mobile swipe navigation inside Lightbox
  let lbSwipeX = 0;
  lightboxFrame.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) lbSwipeX = e.touches[0].clientX;
  }, { passive: true });
  lightboxFrame.addEventListener('touchend', (e) => {
    if (!lbSwipeX || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - lbSwipeX;
    lbSwipeX = 0;
    if (dx < -45) lightboxNextBtn.click();
    else if (dx > 45) lightboxPrevBtn.click();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrevBtn.click();
      if (e.key === 'ArrowRight') lightboxNextBtn.click();
      return;
    }
    if (currentChapter === 'photos') {
      if (e.key === 'ArrowLeft') prevMemory();
      if (e.key === 'ArrowRight') nextMemory();
    }
  });

  // ==================== 9. CHAPTER 5: 3-SONG TURNTABLE LOUNGE ====================
  const tracks = SFX.tracks;
  const deckCardsEl = [0, 1, 2].map((i) => document.getElementById(`deck-card-${i}`));
  const playBtns = [0, 1, 2].map((i) => document.getElementById(`play-${i}`));
  const seekSliders = [0, 1, 2].map((i) => document.getElementById(`seek-${i}`));
  const timeCurEls = [0, 1, 2].map((i) => document.getElementById(`time-cur-${i}`));
  const timeDurEls = [0, 1, 2].map((i) => document.getElementById(`time-dur-${i}`));
  const eqGroups = [0, 1, 2].map((i) => Array.from(document.querySelectorAll(`#eq-${i} span`)));
  const favBtns = [0, 1, 2].map((i) => document.getElementById(`fav-btn-${i}`));
  const favFeedback = document.getElementById('fav-feedback');
  const finaleFireworksBtn = document.getElementById('finale-fireworks-btn');
  const replayJourneyBtn = document.getElementById('replay-journey-btn');

  let activeTrackIdx = -1;
  let trackRafId = null;
  const freqData = new Uint8Array(32);

  function formatDuration(sec) {
    if (!isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function pauseAllTracks(exceptIdx = -1) {
    tracks.forEach((audio, i) => {
      if (!audio || i === exceptIdx) return;
      if (!audio.paused) audio.pause();
      deckCardsEl[i].classList.remove('is-playing');
      playBtns[i].textContent = '▶';
      eqGroups[i].forEach((bar) => { bar.style.height = '5px'; });
    });
    if (exceptIdx === -1) {
      activeTrackIdx = -1;
      cancelAnimationFrame(trackRafId);
      trackRafId = null;
    }
  }

  function updateTrackVisuals() {
    if (activeTrackIdx < 0) return;
    const i = activeTrackIdx;
    const audio = tracks[i];
    if (!audio || audio.paused) {
      trackRafId = null;
      return;
    }

    if (audio.duration > 0) {
      seekSliders[i].value = String((audio.currentTime / audio.duration) * 100);
      timeCurEls[i].textContent = formatDuration(audio.currentTime);
    }

    const analyser = SFX.trackAnalysers[i];
    let usedRealAnalyser = false;
    if (analyser) {
      analyser.getByteFrequencyData(freqData);
      const sum = freqData.reduce((acc, v) => acc + v, 0);
      if (sum > 8) {
        usedRealAnalyser = true;
        eqGroups[i].forEach((bar, bIdx) => {
          const val = freqData[(bIdx * 2) % freqData.length] / 255;
          bar.style.height = `${Math.max(4, Math.round(val * 24))}px`;
        });
      }
    }

    if (!usedRealAnalyser) {
      const t = performance.now() * 0.008;
      eqGroups[i].forEach((bar, bIdx) => {
        const wave = 0.45 + 0.55 * Math.abs(Math.sin(t + bIdx * 0.65));
        bar.style.height = `${Math.round(5 + wave * 18)}px`;
      });
    }

    trackRafId = requestAnimationFrame(updateTrackVisuals);
  }

  function toggleTrack(idx) {
    const audio = tracks[idx];
    if (!audio) return;

    if (audio.paused) {
      pauseAllTracks(idx);
      SFX.playBgm(null);
      SFX.vinylDrop();
      SFX.bindTrackAnalyser(idx);
      audio.muted = SFX.muted;
      audio.play().catch(() => {});
      activeTrackIdx = idx;
      deckCardsEl[idx].classList.add('is-playing');
      playBtns[idx].textContent = '⏸';
      cancelAnimationFrame(trackRafId);
      trackRafId = requestAnimationFrame(updateTrackVisuals);
    } else {
      SFX.tap();
      audio.pause();
      deckCardsEl[idx].classList.remove('is-playing');
      playBtns[idx].textContent = '▶';
      eqGroups[idx].forEach((bar) => { bar.style.height = '5px'; });
      activeTrackIdx = -1;
    }
  }

  playBtns.forEach((btn, i) => btn.addEventListener('click', () => toggleTrack(i)));

  document.querySelectorAll('.skip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.track);
      const dir = Number(btn.dataset.dir);
      const audio = tracks[idx];
      if (!audio) return;
      SFX.tap();
      audio.currentTime = Math.max(0, Math.min(audio.duration || 0, audio.currentTime + dir));
      if (audio.duration > 0) {
        seekSliders[idx].value = String((audio.currentTime / audio.duration) * 100);
        timeCurEls[idx].textContent = formatDuration(audio.currentTime);
      }
    });
  });

  seekSliders.forEach((slider, idx) => {
    slider.addEventListener('input', () => {
      const audio = tracks[idx];
      if (audio && audio.duration > 0) {
        audio.currentTime = (Number(slider.value) / 100) * audio.duration;
        timeCurEls[idx].textContent = formatDuration(audio.currentTime);
      }
    });
  });

  tracks.forEach((audio, idx) => {
    if (!audio) return;
    const syncDur = () => {
      if (isFinite(audio.duration) && audio.duration > 0) {
        timeDurEls[idx].textContent = formatDuration(audio.duration);
      }
    };
    if (audio.readyState >= 1) syncDur();
    audio.addEventListener('loadedmetadata', syncDur);
    audio.addEventListener('durationchange', syncDur);
    audio.addEventListener('ended', () => {
      deckCardsEl[idx].classList.remove('is-playing');
      playBtns[idx].textContent = '▶';
      seekSliders[idx].value = '0';
      timeCurEls[idx].textContent = '0:00';
      eqGroups[idx].forEach((bar) => { bar.style.height = '5px'; });
      activeTrackIdx = -1;
    });
  });

  favBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      favBtns.forEach((b) => {
        b.classList.remove('is-picked');
        b.textContent = '♡ Pick Fav';
      });
      btn.classList.add('is-picked');
      btn.textContent = '♥ Favorite!';
      favFeedback.textContent = `"${TRACK_LABELS[idx]}" pasand aaya! Batana zaroor kaisa laga 💖`;
      SFX.celebrationBurst();
      const r = btn.getBoundingClientRect();
      launchFireworkBurst(r.left + r.width / 2, r.top - 20, 28);
    });
  });

  finaleFireworksBtn.addEventListener('click', () => {
    SFX.celebrationBurst();
    triggerFullCelebration();
  });

  replayJourneyBtn.addEventListener('click', () => {
    SFX.tap();
    pauseAllTracks();
    resetCakeCeremony();
    resetLetterScene();
    goToChapter('intro');
  });

  // Handle initial hash if page opened directly at a section
  const initHash = window.location.hash.replace('#', '');
  if (CHAPTER_ORDER.includes(initHash) && initHash !== 'intro') {
    goToChapter(initHash, { skipHash: true });
  }
});
