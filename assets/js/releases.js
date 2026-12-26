(() => {
  'use strict';

  const cfg = window.STELLAR_CONFIG || {};
  const owner = cfg.githubOwner || 'sandeep-datta-research';
  const repo = cfg.githubRepo || 'stellar-web';
  const CACHE_KEY = `stellar-gh-cache-v2-${owner}-${repo}`;
  const CACHE_TTL = 5 * 60 * 1000; // 5 minutes so new releases show up right away

  const fmtCount = (n) => {
    if (typeof n !== 'number' || !Number.isFinite(n)) return '';
    if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return String(n);
  };

  const applyData = (data) => {
    // Update GitHub stars across the site
    const starNodes = document.querySelectorAll('[data-gh-stars]');
    starNodes.forEach((el) => {
      if (typeof data.stars === 'number') {
        el.textContent = fmtCount(data.stars);
        el.setAttribute('title', `${data.stars.toLocaleString()} GitHub stars`);
      } else {
        el.textContent = el.getAttribute('data-fallback') || 'Star';
      }
    });

    // Update latest release version if available
    if (data.latestVersion) {
      document.querySelectorAll('[data-gh-version]').forEach((el) => {
        el.textContent = data.latestVersion;
      });
    }

    // Update total download count across releases
    if (typeof data.totalDownloads === 'number' && data.totalDownloads > 0) {
      document.querySelectorAll('[data-gh-downloads]').forEach((el) => {
        el.textContent = `${fmtCount(data.totalDownloads)} downloads`;
      });
      window.dispatchEvent(
        new CustomEvent('stellar:gh-stats', { detail: { totalDownloads: data.totalDownloads } })
      );
    }

    // Keep direct download buttons pointing at /releases/latest/download/ (never downgrade to stale cached tag)
    if (data.assets) {
      const setup = document.querySelector('[data-asset="setup-exe"]');
      const portable = document.querySelector('[data-asset="portable-exe"]');
      if (setup) setup.href = `https://github.com/${owner}/${repo}/releases/latest/download/Stellar-Setup.exe`;
      if (portable) portable.href = `https://github.com/${owner}/${repo}/releases/latest/download/Stellar-Portable.exe`;
    }
  };

  // Load cached data first for instant render
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw);
      if (cached && cached.data) {
        applyData(cached.data);
        if (Date.now() - cached.ts < CACHE_TTL) return;
      }
    }
  } catch {
    // ignore storage errors
  }

  const loadLive = async () => {
    const result = {
      stars: null,
      latestVersion: null,
      totalDownloads: 0,
      assets: {},
    };

    try {
      const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (repoRes.ok) {
        const repoJson = await repoRes.json();
        if (typeof repoJson.stargazers_count === 'number') {
          result.stars = repoJson.stargazers_count;
        }
      }
    } catch {
      // Repo may not be public yet or offline
    }

    try {
      const latestRes = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/releases/latest`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (latestRes.ok) {
        const latest = await latestRes.json();
        result.latestVersion = latest.tag_name || latest.name || null;
        if (Array.isArray(latest.assets)) {
          latest.assets.forEach((asset) => {
            result.totalDownloads += asset.download_count || 0;
          });
        }
      }
    } catch {
      // Releases optional
    }

    applyData(result);
    if (result.stars !== null || result.latestVersion) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: result }));
      } catch {
        // ignore storage quota errors
      }
    }
  };

  loadLive();
})();
