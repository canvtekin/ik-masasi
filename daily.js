(function () {
  // "Günün Adayı" / Daily Seeded Challenge + Wordle-Style Emoji Share Card
  const DAILY_KEY = 'ik_masasi_daily_v1';

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function hashDate(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function loadDailyHistory() {
    try {
      const raw = localStorage.getItem(DAILY_KEY);
      const h = raw ? window.NativeBridge.parseSave(raw) : null;
      if (h && typeof h === 'object' && !Array.isArray(h)) {
        if (!h.results || typeof h.results !== 'object') h.results = {};
        const ok = (r) => r && typeof r === 'object' && Array.isArray(r.grid) && typeof r.score === 'number';
        Object.keys(h.results).forEach(k => { if (!ok(h.results[k])) delete h.results[k]; });
        if (!ok(h.inProgress)) h.inProgress = null;
        return h;
      }
    } catch {}
    return { lastDate: '', streak: 0, results: {}, inProgress: null };
  }

  function saveDailyHistory(data) {
    if (window.NativeBridge) window.NativeBridge.savePref(DAILY_KEY, JSON.stringify(data));
    else { try { localStorage.setItem(DAILY_KEY, JSON.stringify(data)); } catch {} }
  }

  let session = null;

  function buildDailyDeck(dateStr) {
    const rng = mulberry32(hashDate(dateStr));
    const pickR = (arr) => arr[Math.floor(rng() * arr.length)];
    const deck = [];
    const kinds = ['star', 'toxic', 'solid', 'nepotism', 'wildcard'];
    // Deterministic shuffle of 5 distinct archetypes so every daily run has full variety
    for (let i = kinds.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
    }
    const FIRST = window.FIRST_NAMES || ['Berkay', 'Elif', 'Kaan', 'Zeynep', 'Selin'];
    const LAST = window.LAST_NAMES || ['Demir', 'Yıldız', 'Kaya', 'Arslan', 'Çelik'];
    const ROLES = window.ROLES || [{ role: 'Senior Yazılımcı', avatar: '🧑‍💻', baseSal: 55000 }];
    const CITIES = window.CITIES || ['Kadıköy', 'Beşiktaş', 'Levent'];
    const PROFILES = window.PROFILES || [];

    kinds.forEach((k) => {
      const prof = PROFILES.find(p => p.kind === k) || PROFILES[0];
      const r = pickR(ROLES);
      const pickedClues = {};
      ['q1', 'q2', 'ref', 'social'].forEach((ck) => {
        const src = prof.clues[ck];
        pickedClues[ck] = Array.isArray(src) ? pickR(src) : src;
      });
      const sal = Math.round((r.baseSal * (0.9 + rng() * 0.22)) / 1000) * 1000;
      deck.push({
        name: `${pickR(FIRST)} ${pickR(LAST)}`,
        avatar: r.avatar,
        role: r.role,
        city: pickR(CITIES),
        exp: 1 + Math.floor(rng() * 8),
        salary: sal,
        kind: k,
        summary: pickR(prof.summaries),
        quote: pickR(prof.quotes),
        clues: pickedClues,
        revealed: {}
      });
    });
    return deck;
  }

  function scoreDecision(kind, decision) {
    // Max possible across 5 distinct archetypes: 25 + 20 + 20 + 20 + 15 = 100/100!
    if (decision === 'hire') {
      if (kind === 'star') return { pts: 25, icon: '🟩', noteTr: 'Mükemmel yıldız yakaladın!', noteEn: 'Nailed a star hire!' };
      if (kind === 'solid') return { pts: 20, icon: '🟩', noteTr: 'Sağlam ve güvenilir alım.', noteEn: 'Solid, reliable hire.' };
      if (kind === 'wildcard') return { pts: 15, icon: '🟨', noteTr: 'Cesur hamle — yüksek ciro, yüksek risk.', noteEn: 'Bold hire — high reward, high drama.' };
      return { pts: 0, icon: '🟥', noteTr: 'Tuzak adayı işe aldın!', noteEn: 'Fell for a trap candidate!' };
    } else {
      if (kind === 'toxic' || kind === 'nepotism') return { pts: 20, icon: '🟩', noteTr: 'Doğru eleme! Krizi önledin.', noteEn: 'Great dodge! Crisis avoided.' };
      if (kind === 'wildcard') return { pts: 15, icon: '🟨', noteTr: 'Güvenli eleme, risk almadın.', noteEn: 'Safe pass on a wildcard.' };
      if (kind === 'solid') return { pts: 8, icon: '🟨', noteTr: 'İyi bir adayı kaçırdın.', noteEn: 'Passed on a solid candidate.' };
      return { pts: 0, icon: '🟥', noteTr: 'Yıldız adayı elinden kaçırdın!', noteEn: 'Let a star slip away!' };
    }
  }

  function persistInProgress() {
    if (!session || session.done) return;
    const hist = loadDailyHistory();
    hist.inProgress = {
      dateStr: session.dateStr,
      idx: session.idx,
      ap: session.ap,
      grid: session.grid,
      score: session.score,
      notes: session.notes,
      revealedPerIdx: session.deck.map(c => c.revealed || {})
    };
    saveDailyHistory(hist);
  }

  function openDailyModal() {
    const dateStr = todayStr();
    const hist = loadDailyHistory();
    if (hist.results && hist.results[dateStr]) {
      session = { dateStr, done: true, ...hist.results[dateStr], streak: hist.streak };
    } else if (hist.inProgress && hist.inProgress.dateStr === dateStr) {
      const deck = buildDailyDeck(dateStr);
      (hist.inProgress.revealedPerIdx || []).forEach((rev, i) => {
        if (deck[i] && rev) deck[i].revealed = rev;
      });
      session = {
        dateStr,
        idx: hist.inProgress.idx || 0,
        ap: typeof hist.inProgress.ap === 'number' ? hist.inProgress.ap : 2,
        deck,
        grid: hist.inProgress.grid || [],
        score: hist.inProgress.score || 0,
        notes: hist.inProgress.notes || [],
        done: false,
        streak: hist.streak || 0
      };
    } else {
      session = {
        dateStr,
        idx: 0,
        ap: 2,
        deck: buildDailyDeck(dateStr),
        grid: [],
        score: 0,
        notes: [],
        done: false,
        streak: hist.streak || 0
      };
      persistInProgress();
    }
    renderDailyModal();
    document.getElementById('daily-overlay').classList.add('show');
  }

  function closeDailyModal() {
    document.getElementById('daily-overlay').classList.remove('show');
  }

  function dailyInvestigate(key) {
    if (!session || session.done || session.ap <= 0) return;
    const c = session.deck[session.idx];
    if (!c || c.revealed[key]) return;
    c.revealed[key] = true;
    session.ap -= 1;
    persistInProgress();
    if (window.playSfx) window.playSfx(c.clues[key].type === 'warn' ? 'warn' : 'praise');
    renderDailyModal();
  }

  function dailyDecide(decision) {
    if (!session || session.done) return;
    const c = session.deck[session.idx];
    const res = scoreDecision(c.kind, decision);
    session.grid.push(res.icon);
    session.score = Math.min(100, session.score + res.pts);
    session.notes.push({ name: c.name, icon: res.icon, tr: res.noteTr, en: res.noteEn });
    if (window.NativeBridge) window.NativeBridge.haptic(res.icon === '🟩' ? 'light' : 'medium');
    if (window.playSfx) window.playSfx(res.icon === '🟩' ? 'hire' : res.icon === '🟥' ? 'warn' : 'click');

    session.idx += 1;
    session.ap = 2;
    if (session.idx >= session.deck.length) {
      session.done = true;
      const hist = loadDailyHistory();
      const yStr = yesterdayStr();
      hist.streak = hist.lastDate === yStr ? (hist.streak || 0) + 1 : 1;
      hist.lastDate = session.dateStr;
      hist.inProgress = null;
      hist.results[session.dateStr] = { grid: session.grid, score: session.score, notes: session.notes };
      session.streak = hist.streak;
      saveDailyHistory(hist);
      if (window.unlockAchievement) window.unlockAchievement('daily_champ');
      if (window.spawnConfetti && session.score >= 70) window.spawnConfetti(28);
    } else {
      persistInProgress();
    }
    renderDailyModal();
  }

  function getShareText() {
    if (!session) return '';
    const en = window.I18N && I18N.getLang() === 'en';
    const title = en ? `HR Desk: Istanbul · Daily #${session.dateStr}` : `İK Masası · Günün Adayı #${session.dateStr}`;
    const line2 = `${session.grid.join('')}  ${session.score}/100`;
    const line3 = en ? `🔥 Streak: ${session.streak || 1}d` : `🔥 Seri: ${session.streak || 1} gün`;
    return `${title}\n${line2}\n${line3}`;
  }

  function copyDailyShare() {
    const txt = getShareText();
    const en = window.I18N && I18N.getLang() === 'en';
    const fallback = () => { if (window.showToast) window.showToast(txt); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (window.showToast) window.showToast(en ? '📋 Daily report copied! Share it!' : '📋 Günlük karne kopyalandı! Paylaşabilirsin!');
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  function renderDailyModal() {
    const body = document.getElementById('daily-body');
    if (!body || !session) return;
    const en = window.I18N && I18N.getLang() === 'en';
    document.getElementById('daily-title').textContent = en
      ? `📅 Daily Challenge · ${session.dateStr}`
      : `📅 Günün Adayı · ${session.dateStr}`;

    if (session.done) {
      const shareTxt = getShareText();
      const rows = (session.notes || []).map(n =>
        `<div style="display:flex;justify-content:space-between;gap:8px;font-size:11.5px;padding:5px 8px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;">
          <span>${n.icon} <b>${window.NativeBridge.esc(n.name)}</b></span>
          <span style="color:#475569;">${window.NativeBridge.esc(en ? n.en : n.tr)}</span>
        </div>`
      ).join('');
      body.innerHTML = `
        <div style="text-align:center;padding:8px 0;">
          <div style="font-size:28px;letter-spacing:4px;">${session.grid.join('')}</div>
          <div style="font-size:24px;font-weight:900;color:#16243d;margin-top:4px;">${session.score} / 100</div>
          <div style="font-size:11.5px;color:#059669;font-weight:800;">🔥 ${en ? `Daily Streak: ${session.streak || 1} day(s)` : `Günlük Seri: ${session.streak || 1} gün`}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">${rows}</div>
        <pre style="background:#f1f5f9;border-radius:12px;padding:8px 10px;font-size:11px;text-align:center;font-family:inherit;font-weight:700;color:#16243d;white-space:pre-wrap;">${shareTxt}</pre>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-green" style="flex:1;" onclick="DailyChallenge.copyShare()">📋 ${en ? 'Copy Share Card' : 'Karneyi Kopyala'}</button>
          <button class="btn btn-amber" onclick="DailyChallenge.close()">${en ? 'Close' : 'Kapat'}</button>
        </div>`;
      return;
    }

    const c = session.deck[session.idx];
    const bp = (window.state && window.state.bossProfile) ? window.state.bossProfile : { name: 'Haluk Bey', gender: 'm' };
    const bFirst = bp.name.split(' ')[0];
    const bKin = bp.gender === 'f' ? 'Teyze' : 'Amca';
    const roleTxt = window.I18N ? I18N.trRole(c.role) : c.role;
    const sumTxt = window.I18N ? I18N.trPhrase(c.summary, bFirst, bp.gender) : c.summary;
    const rawQ = c.quote.replace(/Haluk Amca/g, `${bFirst} ${bKin}`).replace(/Haluk/g, bFirst);
    const qTxt = window.I18N ? I18N.trPhrase(rawQ, bFirst, bp.gender) : rawQ;
    const cluesHtml = ['q1', 'q2', 'ref', 'social'].filter(k => c.revealed[k]).map(k => {
      const cl = c.clues[k];
      return `<div class="clue-item ${cl.type}">${window.I18N ? I18N.trPhrase(cl.text, bFirst, bp.gender) : cl.text}</div>`;
    }).join('');

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:800;color:#64748b;">
        <span>${en ? `Candidate ${session.idx + 1}/5` : `Aday ${session.idx + 1}/5`} · ${session.grid.join('') || '⬜⬜⬜⬜⬜'}</span>
        <span>${en ? `Intel: ${session.ap}` : `İstihbarat: ${session.ap}`}</span>
      </div>
      <div class="card" style="padding:11px;gap:7px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="avatar" style="width:46px;height:46px;font-size:24px;">${c.avatar}</div>
          <div>
            <div style="font-size:15px;font-weight:900;color:#16243d;">${c.name}</div>
            <div style="font-size:11.5px;font-weight:800;color:#0284c7;">${roleTxt} · ${c.exp} ${en ? 'yrs' : 'yıl'}</div>
          </div>
        </div>
        <div class="cv-box" style="padding:8px 10px;font-size:11.5px;">
          <div style="font-weight:700;">${sumTxt}</div>
          <div class="cv-quote" style="margin-top:5px;">“${qTxt}”</div>
        </div>
      </div>
      <div class="actions-2">
        <button class="btn btn-blue btn-sm" ${c.revealed.q1 || session.ap <= 0 ? 'disabled' : ''} onclick="DailyChallenge.investigate('q1')">${en ? '💬 Why leave?' : '💬 Neden ayrıldın?'}</button>
        <button class="btn btn-blue btn-sm" ${c.revealed.q2 || session.ap <= 0 ? 'disabled' : ''} onclick="DailyChallenge.investigate('q2')">${en ? '🧠 Case Q' : '🧠 Teknik Soru'}</button>
        <button class="btn btn-purple btn-sm" ${c.revealed.ref || session.ap <= 0 ? 'disabled' : ''} onclick="DailyChallenge.investigate('ref')">${en ? '☎️ Ex-Boss' : '☎️ Eski Müdür'}</button>
        <button class="btn btn-amber btn-sm" ${c.revealed.social || session.ap <= 0 ? 'disabled' : ''} onclick="DailyChallenge.investigate('social')">${en ? '🔍 Socials' : '🔍 LinkedIn / X'}</button>
      </div>
      <div class="clues">${cluesHtml}</div>
      <div class="actions-2">
        <button class="btn btn-red" onclick="DailyChallenge.decide('reject')">${en ? '❌ Reject' : '❌ Reddet'}</button>
        <button class="btn btn-green" onclick="DailyChallenge.decide('hire')">${en ? '✅ Hire' : '✅ İşe Al'}</button>
      </div>`;
  }

  window.DailyChallenge = {
    open: openDailyModal,
    close: closeDailyModal,
    investigate: dailyInvestigate,
    decide: dailyDecide,
    copyShare: copyDailyShare,
    render: renderDailyModal,
    todayStr
  };
})();
