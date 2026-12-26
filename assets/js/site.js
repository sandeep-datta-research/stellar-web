(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Analytics helper (Vercel Web Analytics)
  window.stellarTrack = (eventName, props) => {
    try {
      if (typeof window.va === 'function') {
        window.va('event', { name: eventName, ...props });
      }
    } catch {
      // ignore blocked analytics
    }
  };

  // Track download & CTA clicks cleanly (Vercel Analytics + Supabase live stats)
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (!el) return;
    const platform = el.getAttribute('data-track') || 'unknown';
    window.stellarTrack('download_click', { platform });
    if (typeof window.stellarRecordClick === 'function') {
      window.stellarRecordClick(platform);
    }
  });

  // Top nav scroll progress (--nav-p)
  const updateNav = () => {
    const p = Math.min(1, Math.max(0, window.scrollY / 110));
    document.documentElement.style.setProperty('--nav-p', p.toFixed(3));
  };
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  // Mobile drawer menu
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  if (toggle && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
    document.addEventListener('click', (e) => {
      if (!drawer.contains(e.target) && !toggle.contains(e.target)) closeDrawer();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  // Spring press bounce feedback on pointerdown
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.press');
    if (el) el.classList.add('down');
  });
  const clearDown = () => {
    document.querySelectorAll('.press.down').forEach((el) => el.classList.remove('down'));
  };
  document.addEventListener('pointerup', clearDown);
  document.addEventListener('pointercancel', clearDown);
  document.addEventListener('pointerleave', clearDown);

  // Pause offscreen watermark animations to save GPU/battery
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('paused', !entry.isIntersecting);
        });
      },
      { rootMargin: '120px' }
    );
    document.querySelectorAll('[data-wm-host]').forEach((el) => io.observe(el));
  }

  // Toast helper
  let toastTimer = null;
  window.stellarToast = (msg) => {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  };

  // Modal helpers
  const openModal = (id) => {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    const closeBtn = m.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  };
  const closeModal = (m) => {
    if (!m) return;
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-open-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
    m.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(m));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach(closeModal);
    }
  });

  // Copy UPI button
  const copyUpi = document.getElementById('copyUpiBtn');
  if (copyUpi) {
    copyUpi.addEventListener('click', async () => {
      const id = (window.STELLAR_CONFIG && window.STELLAR_CONFIG.upiId) || 'satousandeep@fam';
      try {
        await navigator.clipboard.writeText(id);
        copyUpi.textContent = 'Copied!';
        window.stellarToast(`Copied ${id}`);
        setTimeout(() => (copyUpi.textContent = 'Copy'), 1800);
      } catch {
        window.stellarToast(`UPI ID: ${id}`);
      }
    });
  }
})();
