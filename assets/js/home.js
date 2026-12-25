(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.matchMedia('(max-width: 980px)').matches;

  // 1. Hero mascot subtle pointer parallax sway
  const stage = document.getElementById('mascotStage');
  const hero = document.querySelector('.hero');
  if (stage && hero && !reduceMotion) {
    let raf = null;
    let tx = 0;
    let ty = 0;
    hero.addEventListener('pointermove', (e) => {
      if (isMobile()) return;
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tx = nx * 14;
      ty = ny * 7;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          stage.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${(tx * 0.12).toFixed(2)}deg)`;
          raf = null;
        });
      }
    });
    hero.addEventListener('pointerleave', () => {
      stage.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
    });
  }

  // 2. Scroll-pinned Devices Rail on desktop
  const rail = document.getElementById('devicesRail');
  const track = document.getElementById('devicesTrack');
  if (rail && track) {
    let ticking = false;
    const updateRail = () => {
      ticking = false;
      if (reduceMotion || isMobile()) {
        track.style.transform = '';
        return;
      }
      const rect = rail.getBoundingClientRect();
      const maxScroll = Math.max(1, rail.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));
      const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 48);
      track.style.transform = `translate3d(${(-progress * maxShift).toFixed(1)}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateRail);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateRail();
  }

  // 3. Draggable Features & Modes Carousel + Prev/Next arrows
  const scroller = document.getElementById('modScroller');
  const prevBtn = document.getElementById('modPrev');
  const nextBtn = document.getElementById('modNext');
  if (scroller) {
    const syncArrows = () => {
      if (!prevBtn || !nextBtn) return;
      prevBtn.disabled = scroller.scrollLeft <= 4;
      nextBtn.disabled = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 4;
    };
    syncArrows();
    scroller.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows, { passive: true });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        scroller.scrollBy({ left: -340, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        scroller.scrollBy({ left: 340, behavior: 'smooth' });
      });
    }

    // Mouse drag scrolling
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    scroller.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      isDown = true;
      startX = e.clientX;
      startScroll = scroller.scrollLeft;
      scroller.classList.add('dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      scroller.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!isDown) return;
      isDown = false;
      scroller.classList.remove('dragging');
    });
  }

  // 4. Interactive Quick Tour (mini player + 4 tabs + sliding highlight)
  const tourTabs = Array.from(document.querySelectorAll('.tour-nav [role="tab"]'));
  const tourHl = document.getElementById('tourHl');
  const tourScreens = Array.from(document.querySelectorAll('.tour-screen'));
  const tourMini = document.getElementById('tourMini');
  const tourPlayBtn = document.getElementById('tourPlayBtn');
  const tourNextBtn = document.getElementById('tourNextBtn');
  const tourProgress = document.getElementById('tourProgress');
  const tourTitle = document.getElementById('tourTitle');
  const tourArtist = document.getElementById('tourArtist');
  const tourArt = document.getElementById('tourArt');

  const demoTracks = [
    { title: 'Starboy', artist: 'The Weeknd', art: 'assets/img/tour-cover-1.png' },
    { title: 'Tum Hi Ho', artist: 'Mithoon, Arijit Singh', art: 'assets/img/tour-cover-2.png' },
  ];
  let trackIdx = 0;
  let playing = true;
  let playerOpen = false;
  let currentTab = 'home';

  const setScreen = (screenName) => {
    tourScreens.forEach((img) => {
      img.classList.toggle('active', img.getAttribute('data-screen') === screenName);
    });
  };

  const selectTab = (tabName, idx) => {
    currentTab = tabName;
    playerOpen = false;
    tourTabs.forEach((btn, i) => {
      btn.setAttribute('aria-selected', String(i === idx));
    });
    if (tourHl) tourHl.style.transform = `translateX(${idx * 100}%)`;
    setScreen(tabName);
  };

  tourTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectTab(btn.getAttribute('data-tab'), idx));
  });

  if (tourMini) {
    tourMini.addEventListener('click', (e) => {
      if (e.target.closest('.tour-mini-btn')) return;
      playerOpen = !playerOpen;
      setScreen(playerOpen ? 'player' : currentTab);
    });
  }

  const pauseIcon =
    '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
  const playIcon =
    '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

  if (tourPlayBtn && tourProgress) {
    tourPlayBtn.addEventListener('click', () => {
      playing = !playing;
      tourProgress.classList.toggle('paused', !playing);
      tourPlayBtn.innerHTML = playing ? pauseIcon : playIcon;
      tourPlayBtn.setAttribute('aria-label', playing ? 'Pause preview' : 'Play preview');
    });
  }

  if (tourNextBtn && tourProgress && tourTitle && tourArtist && tourArt) {
    tourNextBtn.addEventListener('click', () => {
      trackIdx = (trackIdx + 1) % demoTracks.length;
      const t = demoTracks[trackIdx];
      tourTitle.textContent = t.title;
      tourArtist.textContent = t.artist;
      tourArt.src = t.art;
      // Restart progress animation
      tourProgress.style.animation = 'none';
      void tourProgress.offsetWidth;
      tourProgress.style.animation = '';
      if (!playing) {
        playing = true;
        tourProgress.classList.remove('paused');
        if (tourPlayBtn) {
          tourPlayBtn.innerHTML = pauseIcon;
          tourPlayBtn.setAttribute('aria-label', 'Pause preview');
        }
      }
    });
  }

  // 5. FAQ single-open accordion
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.hasAttribute('open');
      faqItems.forEach((other) => {
        other.removeAttribute('open');
        const ob = other.querySelector('.faq-q');
        if (ob) ob.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.setAttribute('open', '');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Ask a Question form -> sends straight to Gmail via FormSubmit AJAX (+ mailto fallback)
  const askForm = document.getElementById('askForm');
  if (askForm) {
    const cfg = window.STELLAR_CONFIG || {};
    const contactEmail = cfg.contactEmail || 'sandeepdatta866@gmail.com';
    const endpoint = cfg.formEndpoint || `https://formsubmit.co/ajax/${contactEmail}`;

    const nameEl = document.getElementById('askName');
    const emailEl = document.getElementById('askEmail');
    const msgEl = document.getElementById('askMessage');
    const countEl = document.getElementById('askCount');
    const submitBtn = document.getElementById('askSubmit');
    const statusEl = document.getElementById('askStatus');
    const mailtoEl = document.getElementById('askMailto');

    const setStatus = (kind, text) => {
      if (!statusEl) return;
      statusEl.className = `ask-status ${kind}`;
      statusEl.textContent = text;
    };

    const syncMailto = () => {
      if (!mailtoEl) return;
      const name = (nameEl?.value || '').trim();
      const body = [name ? `From: ${name}` : '', (msgEl?.value || '').trim()].filter(Boolean).join('\n\n');
      mailtoEl.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
        'Stellar Music Question'
      )}&body=${encodeURIComponent(body)}`;
    };

    if (msgEl && countEl) {
      msgEl.addEventListener('input', () => {
        countEl.textContent = `${msgEl.value.length} / 1000`;
        syncMailto();
      });
    }
    if (nameEl) nameEl.addEventListener('input', syncMailto);
    syncMailto();

    askForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      // Honeypot bot check
      if (askForm.querySelector('input[name="_honey"]')?.value) return;

      const name = (nameEl?.value || '').trim() || 'Anonymous listener';
      const replyEmail = (emailEl?.value || '').trim();
      const question = (msgEl?.value || '').trim();

      if (question.length < 4) {
        setStatus('err', 'Please write a short question before sending.');
        msgEl?.focus();
        return;
      }
      if (replyEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyEmail)) {
        setStatus('err', 'Please enter a valid email address or leave it blank.');
        emailEl?.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending…';
      }
      statusEl.className = 'ask-status';
      statusEl.textContent = '';

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email: replyEmail || 'noreply@get-stellar-music.vercel.app',
            question,
            _subject: `Stellar Music Question from ${name}`,
            _template: 'table',
            _captcha: 'false',
          }),
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Could not deliver message right now.');
        }

        if (typeof window.stellarTrack === 'function') {
          window.stellarTrack('question_submitted', { hasReplyEmail: Boolean(replyEmail) });
        }
        askForm.reset();
        if (countEl) countEl.textContent = '0 / 1000';
        syncMailto();
        setStatus('ok', 'Sent! Your question is on its way to Sandeep’s Gmail.');
        if (typeof window.stellarToast === 'function') window.stellarToast('Question sent!');
      } catch (err) {
        setStatus(
          'err',
          `Couldn't send automatically (${err?.message || 'network issue'}). Tap "Open Email App" to send directly.`
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.querySelector('span').textContent = 'Send to Gmail';
        }
      }
    });
  }
})();
