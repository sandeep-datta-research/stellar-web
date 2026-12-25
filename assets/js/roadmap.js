(() => {
  'use strict';

  const section = document.getElementById('roadmap');
  if (!section) return;

  const cfg = window.STELLAR_CONFIG || {};
  const SUPABASE_URL = (cfg.supabaseUrl || '').replace(/\/$/, '');
  const SUPABASE_KEY = cfg.supabasePublishableKey || '';
  if (!SUPABASE_URL || !SUPABASE_KEY) return;

  const HEADERS = {
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
  };

  // Persistent anonymous browser voter ID (1 like per browser per feature)
  const VOTER_KEY = 'stellar-feature-voter-id';
  const getVoterId = () => {
    try {
      let id = localStorage.getItem(VOTER_KEY);
      if (!id || id.length < 8) {
        id =
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `v-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
        localStorage.setItem(VOTER_KEY, id);
      }
      return id;
    } catch {
      return `v-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    }
  };
  const voterId = getVoterId();

  // DOM refs
  const form = document.getElementById('featureForm');
  const titleEl = document.getElementById('featTitle');
  const catEl = document.getElementById('featCategory');
  const descEl = document.getElementById('featDesc');
  const descCountEl = document.getElementById('featDescCount');
  const authorEl = document.getElementById('featAuthor');
  const submitBtn = document.getElementById('featSubmit');
  const statusEl = document.getElementById('featStatus');
  const listEl = document.getElementById('featList');
  const statTotalEl = document.getElementById('statTotalIdeas');
  const statLikesEl = document.getElementById('statTotalLikes');
  const statPlannedEl = document.getElementById('statPlannedIdeas');
  const sortBtns = Array.from(document.querySelectorAll('[data-feat-sort]'));
  const filterBtns = Array.from(document.querySelectorAll('[data-feat-filter]'));

  let items = [];
  let myVotes = new Set();
  let sortMode = 'likes';
  let activeCategory = 'All';
  let busyVote = new Set();

  const setStatus = (kind, text) => {
    if (!statusEl) return;
    statusEl.className = kind ? `ask-status ${kind}` : 'ask-status';
    statusEl.textContent = text || '';
  };

  const formatTimeAgo = (iso) => {
    if (!iso) return '';
    const diff = Math.max(0, Date.now() - new Date(iso).getTime());
    const min = Math.floor(diff / 60000);
    if (min < 1) return 'Just now';
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const days = Math.floor(hr / 24);
    if (days < 30) return `${days}d ago`;
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  const updateStats = () => {
    if (statTotalEl) statTotalEl.textContent = String(items.length);
    if (statLikesEl) {
      const sum = items.reduce((acc, r) => acc + (Number(r.likes_count) || 0), 0);
      statLikesEl.textContent = String(sum);
    }
    if (statPlannedEl) {
      const planned = items.filter((r) => r.status === 'planned' || r.status === 'shipped').length;
      statPlannedEl.textContent = String(planned);
    }
  };

  const render = () => {
    if (!listEl) return;
    listEl.textContent = '';

    const filtered = items
      .filter((r) => activeCategory === 'All' || r.category === activeCategory)
      .slice()
      .sort((a, b) => {
        if (sortMode === 'new') {
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        }
        const diff = (Number(b.likes_count) || 0) - (Number(a.likes_count) || 0);
        return diff !== 0 ? diff : new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'feat-empty';
      empty.textContent =
        activeCategory === 'All'
          ? 'No feature requests yet — be the first to pitch one!'
          : `No ${activeCategory} requests yet — submit one on the left.`;
      listEl.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((item) => {
      const liked = myVotes.has(item.id);
      const card = document.createElement('article');
      card.className = 'feat-item';

      const body = document.createElement('div');
      body.className = 'feat-item-body';

      const badges = document.createElement('div');
      badges.className = 'feat-badges';

      const catBadge = document.createElement('span');
      catBadge.className = 'feat-badge';
      catBadge.textContent = item.category || 'App';
      badges.appendChild(catBadge);

      const stBadge = document.createElement('span');
      stBadge.className = `feat-badge status-${item.status || 'open'}`;
      stBadge.textContent =
        item.status === 'planned' ? 'Planned' : item.status === 'shipped' ? 'Shipped' : 'Open';
      badges.appendChild(stBadge);

      const h3 = document.createElement('h3');
      h3.className = 'feat-item-title';
      h3.textContent = item.title;

      body.appendChild(badges);
      body.appendChild(h3);

      if (item.description) {
        const p = document.createElement('p');
        p.className = 'feat-item-desc';
        p.textContent = item.description;
        body.appendChild(p);
      }

      const meta = document.createElement('div');
      meta.className = 'feat-item-meta';
      const who = item.author_name ? String(item.author_name) : 'Anonymous';
      meta.textContent = `${who} · ${formatTimeAgo(item.created_at)}`;
      body.appendChild(meta);

      const voteBtn = document.createElement('button');
      voteBtn.type = 'button';
      voteBtn.className = `feat-vote press${liked ? ' liked' : ''}`;
      voteBtn.setAttribute('aria-pressed', String(liked));
      voteBtn.setAttribute('aria-label', `${liked ? 'Unlike' : 'Like'} ${item.title}`);
      voteBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20.4s-7.2-4.35-9.2-8.75C1.35 8.45 3.3 5 6.85 5c2.02 0 3.55 1.15 5.15 2.95C13.6 6.15 15.13 5 17.15 5 20.7 5 22.65 8.45 21.2 11.65 19.2 16.05 12 20.4 12 20.4Z"/></svg>';
      const countSpan = document.createElement('span');
      countSpan.className = 'feat-vote-count';
      countSpan.textContent = String(Number(item.likes_count) || 0);
      voteBtn.appendChild(countSpan);

      voteBtn.addEventListener('click', () => handleVote(item, voteBtn));

      card.appendChild(body);
      card.appendChild(voteBtn);
      frag.appendChild(card);
    });

    listEl.appendChild(frag);
  };

  const loadData = async () => {
    try {
      const [reqRes, voteRes] = await Promise.all([
        fetch(
          `${SUPABASE_URL}/rest/v1/feature_requests?select=id,title,description,category,status,author_name,likes_count,created_at&order=likes_count.desc,created_at.desc&limit=100`,
          { headers: HEADERS }
        ),
        fetch(`${SUPABASE_URL}/rest/v1/rpc/get_my_feature_votes`, {
          method: 'POST',
          headers: HEADERS,
          body: JSON.stringify({ p_voter_id: voterId }),
        }),
      ]);

      if (!reqRes.ok) throw new Error('Could not load feature board');
      const reqJson = await reqRes.json();
      items = Array.isArray(reqJson) ? reqJson : [];

      if (voteRes.ok) {
        const voteJson = await voteRes.json();
        myVotes = new Set(Array.isArray(voteJson) ? voteJson : []);
      }

      updateStats();
      render();
    } catch {
      if (listEl) {
        listEl.textContent = '';
        const empty = document.createElement('div');
        empty.className = 'feat-empty';
        empty.textContent = 'Could not load feature requests right now. Refresh in a moment.';
        listEl.appendChild(empty);
      }
    }
  };

  const handleVote = async (item, btn) => {
    if (busyVote.has(item.id)) return;
    busyVote.add(item.id);

    const wasLiked = myVotes.has(item.id);
    const prevLikes = Number(item.likes_count) || 0;

    // Optimistic update
    if (wasLiked) {
      myVotes.delete(item.id);
      item.likes_count = Math.max(0, prevLikes - 1);
    } else {
      myVotes.add(item.id);
      item.likes_count = prevLikes + 1;
    }
    btn.classList.toggle('liked', !wasLiked);
    updateStats();
    render();

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/toggle_feature_vote`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ p_request_id: item.id, p_voter_id: voterId }),
      });
      if (!res.ok) throw new Error('Vote failed');
      const rows = await res.json();
      const row = Array.isArray(rows) ? rows[0] : rows;
      if (row && typeof row.likes_count === 'number') {
        item.likes_count = row.likes_count;
        if (row.liked) myVotes.add(item.id);
        else myVotes.delete(item.id);
      }
      if (typeof window.stellarTrack === 'function') {
        window.stellarTrack('feature_liked', { category: item.category, liked: !wasLiked });
      }
      updateStats();
      render();
    } catch {
      // Roll back optimistic state
      if (wasLiked) myVotes.add(item.id);
      else myVotes.delete(item.id);
      item.likes_count = prevLikes;
      updateStats();
      render();
      if (typeof window.stellarToast === 'function') {
        window.stellarToast('Could not save like — try again.');
      }
    } finally {
      busyVote.delete(item.id);
    }
  };

  if (descEl && descCountEl) {
    descEl.addEventListener('input', () => {
      descCountEl.textContent = `${descEl.value.length} / 400`;
    });
  }

  sortBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sortMode = btn.getAttribute('data-feat-sort') || 'likes';
      sortBtns.forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-feat-filter') || 'All';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.querySelector('input[name="_honey"]')?.value) return;

      const title = (titleEl?.value || '').trim();
      const description = (descEl?.value || '').trim();
      const category = catEl?.value || 'App';
      const author_name = (authorEl?.value || '').trim() || 'Anonymous';

      if (title.length < 4) {
        setStatus('err', 'Give your feature idea a short title (at least 4 characters).');
        titleEl?.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Posting…';
      }
      setStatus('', '');

      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/feature_requests`, {
          method: 'POST',
          headers: {
            ...HEADERS,
            Prefer: 'return=representation',
          },
          body: JSON.stringify({
            title,
            description,
            category,
            author_name,
            status: 'open',
            likes_count: 0,
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.message || 'Could not post feature request.');
        }

        const created = await res.json();
        const row = Array.isArray(created) ? created[0] : created;
        if (row && row.id) {
          items.unshift(row);
          // Auto-like the creator's own feature request
          try {
            const vRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/toggle_feature_vote`, {
              method: 'POST',
              headers: HEADERS,
              body: JSON.stringify({ p_request_id: row.id, p_voter_id: voterId }),
            });
            if (vRes.ok) {
              const vRows = await vRes.json();
              const vRow = Array.isArray(vRows) ? vRows[0] : vRows;
              if (vRow && typeof vRow.likes_count === 'number') {
                row.likes_count = vRow.likes_count;
                myVotes.add(row.id);
              }
            }
          } catch {
            // non-fatal
          }
        }

        if (typeof window.stellarTrack === 'function') {
          window.stellarTrack('feature_submitted', { category });
        }

        form.reset();
        if (descCountEl) descCountEl.textContent = '0 / 400';
        activeCategory = 'All';
        filterBtns.forEach((b) =>
          b.classList.toggle('active', b.getAttribute('data-feat-filter') === 'All')
        );
        sortMode = 'new';
        sortBtns.forEach((b) =>
          b.classList.toggle('active', b.getAttribute('data-feat-sort') === 'new')
        );
        updateStats();
        render();
        setStatus('ok', 'Added to the board! People can now upvote your idea.');
        if (typeof window.stellarToast === 'function') window.stellarToast('Feature idea posted!');
      } catch (err) {
        setStatus('err', err?.message || 'Could not post right now. Please try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.querySelector('span').textContent = 'Post Feature Idea';
        }
      }
    });
  }

  loadData();
})();
