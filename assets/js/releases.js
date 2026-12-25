(() => {
  'use strict';

  const cfg = window.STELLAR_CONFIG || {};
  const owner = cfg.githubOwner || 'sandeep-datta-research';
  const repo = cfg.githubRepo || 'stellar-web';
  const CACHE_KEY = `stellar-gh-cache-${owner}-${repo}`;
  const CACHE_TTL = 60 * 60 * 1000; // 1 hour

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
    }

    // Hydrate direct asset links if GitHub Releases provides them
    if (data.assets) {
      const setup = document.querySelector('[data-asset="setup-exe"]');
      const portable = document.querySelector('[data-asset="portable-exe"]');
      if (setup && data.assets.setupExe) setup.href = data.assets.setupExe;
      if (portable && data.assets.portableExe) portable.href = data.assets.portableExe;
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
      const relRes = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/releases?per_page=20`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (relRes.ok) {
        const releases = await relRes.json();
        if (Array.isArray(releases) && releases.length) {
          result.latestVersion = releases[0].tag_name || releases[0].name || null;
          releases.forEach((rel) => {
            if (!Array.isArray(rel.assets)) return;
            rel.assets.forEach((asset) => {
              result.totalDownloads += asset.download_count || 0;
              if (!result.assets.setupExe && /Stellar-Setup\.exe$/i.test(asset.name)) {
                result.assets.setupExe = asset.browser_download_url;
              }
              if (!result.assets.portableExe && /Stellar-Portable\.exe$/i.test(asset.name)) {
                result.assets.portableExe = asset.browser_download_url;
              }
            });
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
