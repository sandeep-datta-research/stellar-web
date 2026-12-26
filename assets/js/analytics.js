(() => {
  'use strict';

  const section = document.getElementById('analytics');
  if (!section) return;

  const cfg = window.STELLAR_CONFIG || {};
  const SUPABASE_URL = (cfg.supabaseUrl || '').replace(/\/$/, '');
  const SUPABASE_KEY = cfg.supabasePublishableKey || '';
  if (!SUPABASE_URL || !SUPABASE_KEY) return;

  const HEADERS = {
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
  };

  const DOWNLOAD_TRACKS = new Set([
    'android_apk',
    'tv_apk',
    'windows_setup',
    'windows_portable',
    'ios_ipa',
    'ios_modal_ipa',
    'ios_pwa_guide',
  ]);

  const mapPlatform = (track) => {
    if (!track) return null;
    if (track.includes('android') || track === 'tv_apk') return 'android';
    if (track.includes('windows')) return 'desktop';
    if (track.includes('ios')) return 'ios';
    if (track.includes('tv') || track.includes('webapp')) return 'tv_web';
    if (track.includes('github')) return 'github';
    return null;
  };

  const elVisits = document.getElementById('anTotalVisits');
  const elDownloads = document.getElementById('anTotalDownloads');
  const elClicks = document.getElementById('anTotalClicks');
  const elChart = document.getElementById('anSvgChart');
  const elTooltip = document.getElementById('anTooltip');
  const elPlatforms = document.getElementById('anPlatforms');
  const metricBtns = Array.from(document.querySelectorAll('[data-an-metric]'));

  let dailySeries = [];
  let platformTotals = { android: 0, desktop: 0, ios: 0, tv_web: 0, github: 0 };
  let ghDownloads = 0;
  let activeMetric = 'all';

  const fmt = (n) => {
    const num = Number(n) || 0;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
    if (num >= 10000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return num.toLocaleString();
  };

  const pad14Days = (rows) => {
    const byDay = new Map();
    (rows || []).forEach((r) => {
      if (r && r.day) byDay.set(String(r.day).slice(0, 10), r);
    });
    const out = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
      const key = d.toISOString().slice(0, 10);
      const found = byDay.get(key);
      out.push({
        day: key,
        label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' }),
        page_views: found ? Number(found.page_views) || 0 : 0,
        downloads: found ? Number(found.downloads) || 0 : 0,
        clicks: found ? Number(found.clicks) || 0 : 0,
      });
    }
    return out;
  };

  const renderSummary = () => {
    const sumViews = dailySeries.reduce((a, r) => a + r.page_views, 0);
    const sumDl = dailySeries.reduce((a, r) => a + r.downloads, 0) + ghDownloads;
    const sumClicks = dailySeries.reduce((a, r) => a + r.clicks, 0);
    if (elVisits) elVisits.textContent = fmt(sumViews);
    if (elDownloads) elDownloads.textContent = fmt(sumDl);
    if (elClicks) elClicks.textContent = fmt(sumClicks);
  };

  const renderChart = () => {
    if (!elChart || !dailySeries.length) return;

    const W = 680;
    const H = 230;
    const padL = 36;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const getVal = (d) => {
      if (activeMetric === 'views') return d.page_views;
      if (activeMetric === 'downloads') return d.downloads;
      if (activeMetric === 'clicks') return d.clicks;
      return d.page_views + d.clicks;
    };

    const vals = dailySeries.map(getVal);
    const maxVal = Math.max(4, ...vals);
    const stepX = dailySeries.length > 1 ? plotW / (dailySeries.length - 1) : plotW;

    const pts = dailySeries.map((d, i) => {
      const v = vals[i];
      const x = padL + i * stepX;
      const y = padT + plotH - (v / maxVal) * plotH;
      return { x, y, d, v };
    });

    const strokeColor =
      activeMetric === 'downloads'
        ? '#30d158'
        : activeMetric === 'clicks'
          ? '#b8c4ff'
          : '#f5e27a';

    const ns = 'http://www.w3.org/2000/svg';
    elChart.textContent = '';

    // Defs gradient
    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', 'anAreaGrad');
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '0');
    grad.setAttribute('y2', '1');
    const s1 = document.createElementNS(ns, 'stop');
    s1.setAttribute('offset', '0%');
    s1.setAttribute('stop-color', strokeColor);
    s1.setAttribute('stop-opacity', '0.32');
    const s2 = document.createElementNS(ns, 'stop');
    s2.setAttribute('offset', '100%');
    s2.setAttribute('stop-color', strokeColor);
    s2.setAttribute('stop-opacity', '0');
    grad.appendChild(s1);
    grad.appendChild(s2);
    defs.appendChild(grad);
    elChart.appendChild(defs);

    // Horizontal gridlines + Y labels (3 lines)
    [0, 0.5, 1].forEach((ratio) => {
      const y = padT + plotH - ratio * plotH;
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', String(padL));
      line.setAttribute('x2', String(W - padR));
      line.setAttribute('y1', y.toFixed(1));
      line.setAttribute('y2', y.toFixed(1));
      line.setAttribute('stroke', 'rgba(255,255,255,0.07)');
      line.setAttribute('stroke-dasharray', ratio === 0 ? '' : '4 4');
      elChart.appendChild(line);

      const lbl = document.createElementNS(ns, 'text');
      lbl.setAttribute('x', String(padL - 8));
      lbl.setAttribute('y', (y + 4).toFixed(1));
      lbl.setAttribute('text-anchor', 'end');
      lbl.setAttribute('fill', 'rgba(255,255,255,0.42)');
      lbl.setAttribute('font-size', '11');
      lbl.setAttribute('font-weight', '600');
      lbl.textContent = String(Math.round(maxVal * ratio));
      elChart.appendChild(lbl);
    });

    // Download mini bars in background when viewing 'all'
    if (activeMetric === 'all') {
      pts.forEach((p) => {
        if (!p.d.downloads) return;
        const bh = (p.d.downloads / maxVal) * plotH;
        const bar = document.createElementNS(ns, 'rect');
        bar.setAttribute('x', (p.x - 5).toFixed(1));
        bar.setAttribute('y', (padT + plotH - bh).toFixed(1));
        bar.setAttribute('width', '10');
        bar.setAttribute('height', Math.max(2, bh).toFixed(1));
        bar.setAttribute('rx', '3');
        bar.setAttribute('fill', 'rgba(48, 209, 88, 0.48)');
        elChart.appendChild(bar);
      });
    }

    // Smooth path
    const lineD = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    const area = document.createElementNS(ns, 'path');
    area.setAttribute('d', areaD);
    area.setAttribute('fill', 'url(#anAreaGrad)');
    elChart.appendChild(area);

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', lineD);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', strokeColor);
    path.setAttribute('stroke-width', '2.6');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    elChart.appendChild(path);

    // X-axis date ticks (first, middle, last)
    [0, 6, 13].forEach((idx) => {
      const p = pts[idx];
      if (!p) return;
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', p.x.toFixed(1));
      t.setAttribute('y', String(H - 10));
      t.setAttribute('text-anchor', idx === 0 ? 'start' : idx === 13 ? 'end' : 'middle');
      t.setAttribute('fill', 'rgba(255,255,255,0.45)');
      t.setAttribute('font-size', '11');
      t.setAttribute('font-weight', '600');
      t.textContent = p.d.label;
      elChart.appendChild(t);
    });

    // Interactive points
    pts.forEach((p) => {
      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', p.x.toFixed(1));
      dot.setAttribute('cy', p.y.toFixed(1));
      dot.setAttribute('r', p.v > 0 ? '4' : '2.5');
      dot.setAttribute('fill', strokeColor);
      dot.setAttribute('stroke', '#18181b');
      dot.setAttribute('stroke-width', '1.5');
      elChart.appendChild(dot);

      const hit = document.createElementNS(ns, 'rect');
      hit.setAttribute('x', (p.x - stepX / 2).toFixed(1));
      hit.setAttribute('y', String(padT));
      hit.setAttribute('width', stepX.toFixed(1));
      hit.setAttribute('height', String(plotH));
      hit.setAttribute('fill', 'transparent');
      hit.style.cursor = 'pointer';

      const showTip = () => {
        if (!elTooltip) return;
        elTooltip.textContent = `${p.d.label} · ${p.d.page_views} visits · ${p.d.downloads} downloads · ${p.d.clicks} clicks`;
      };
      hit.addEventListener('mouseenter', showTip);
      hit.addEventListener('click', showTip);
      elChart.appendChild(hit);
    });

    // Default summary tooltip to latest day
    const last = pts[pts.length - 1];
    if (elTooltip && last) {
      elTooltip.textContent = `Today (${last.d.label}) · ${last.d.page_views} visits · ${last.d.downloads} downloads · ${last.d.clicks} clicks`;
    }
  };

  const renderPlatforms = () => {
    if (!elPlatforms) return;
    const rows = [
      { key: 'android', label: 'Android & TV (.apk)', color: '#30d158', count: platformTotals.android || 0 },
      { key: 'desktop', label: 'Windows Desktop (.exe)', color: '#60a5fa', count: platformTotals.desktop || 0 },
      { key: 'ios', label: 'iOS App / .ipa', color: '#f5e27a', count: platformTotals.ios || 0 },
      { key: 'tv_web', label: 'Web App & TV Mode', color: '#c084fc', count: platformTotals.tv_web || 0 },
      { key: 'github', label: 'GitHub Repo Clicks', color: '#e2e2e7', count: platformTotals.github || 0 },
    ];
    const total = rows.reduce((a, r) => a + r.count, 0);
    const max = Math.max(1, ...rows.map((r) => r.count));

    elPlatforms.textContent = '';
    rows.forEach((r) => {
      const pct = total > 0 ? Math.round((r.count / total) * 100) : 0;
      const barPct = total > 0 ? Math.max(r.count > 0 ? 6 : 0, Math.round((r.count / max) * 100)) : 0;

      const wrap = document.createElement('div');
      wrap.className = 'an-plat-row';

      const top = document.createElement('div');
      top.className = 'an-plat-top';

      const name = document.createElement('span');
      name.className = 'an-plat-name';
      name.textContent = r.label;

      const val = document.createElement('span');
      val.className = 'an-plat-val';
      val.textContent = `${fmt(r.count)} (${pct}%)`;

      top.appendChild(name);
      top.appendChild(val);

      const track = document.createElement('div');
      track.className = 'an-plat-track';
      const fill = document.createElement('div');
      fill.className = 'an-plat-fill';
      fill.style.width = `${barPct}%`;
      fill.style.background = r.color;
      track.appendChild(fill);

      wrap.appendChild(top);
      wrap.appendChild(track);
      elPlatforms.appendChild(wrap);
    });
  };

  const loadAnalytics = async () => {
    try {
      const [dailyRes, platRes] = await Promise.all([
        fetch(
          `${SUPABASE_URL}/rest/v1/site_daily_stats?select=day,page_views,downloads,clicks&order=day.desc&limit=14`,
          { headers: HEADERS }
        ),
        fetch(`${SUPABASE_URL}/rest/v1/site_platform_totals?select=platform,clicks`, {
          headers: HEADERS,
        }),
      ]);

      if (dailyRes.ok) {
        const rows = await dailyRes.json();
        dailySeries = pad14Days(rows);
      }
      if (platRes.ok) {
        const pRows = await platRes.json();
        if (Array.isArray(pRows)) {
          pRows.forEach((r) => {
            if (r && r.platform) platformTotals[r.platform] = Number(r.clicks) || 0;
          });
        }
      }

      renderSummary();
      renderChart();
      renderPlatforms();
    } catch {
      // ignore network error
    }
  };

  const recordMetric = async (kind, platform) => {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_site_metric`, {
        method: 'POST',
        headers: HEADERS,
        keepalive: true,
        body: JSON.stringify({
          p_kind: kind,
          p_platform: platform || null,
        }),
      });
    } catch {
      // ignore offline
    }
  };

  // Expose hook for site.js click tracking & releases.js GitHub download totals
  window.stellarRecordClick = (trackName) => {
    const isDl = DOWNLOAD_TRACKS.has(trackName);
    const plat = mapPlatform(trackName);
    const today = dailySeries[dailySeries.length - 1];
    if (today) {
      today.clicks += 1;
      if (isDl) today.downloads += 1;
    }
    if (plat && typeof platformTotals[plat] === 'number') {
      platformTotals[plat] += 1;
    }
    renderSummary();
    renderChart();
    renderPlatforms();
    void recordMetric(isDl ? 'download' : 'click', plat);
  };

  window.addEventListener('stellar:gh-stats', (ev) => {
    const total = ev?.detail?.totalDownloads;
    if (typeof total === 'number' && total > 0) {
      ghDownloads = total;
      renderSummary();
    }
  });

  metricBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMetric = btn.getAttribute('data-an-metric') || 'all';
      metricBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderChart();
    });
  });

  // Record 1 visit per browser session, then load live metrics
  const init = async () => {
    let logged = false;
    try {
      logged = sessionStorage.getItem('stellar-visit-logged') === '1';
      if (!logged) sessionStorage.setItem('stellar-visit-logged', '1');
    } catch {
      // ignore storage errors
    }
    if (!logged) {
      await recordMetric('view', null);
    }
    await loadAnalytics();
  };

  void init();
})();
