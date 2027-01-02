(function () {
  // The player's own HR character and office decoration. Kept apart from the career save,
  // so both survive a bankruptcy. Looks only: nothing here changes the numbers of the game.
  const KEY = 'ik_masasi_profile_v1';
  const NAME_MAX = 12;

  const LOOKS = {
    skin: ['#f7d2b4', '#edc09a', '#c98d62', '#8a5a3c'],
    hair: ['short', 'long', 'bun', 'curly', 'scarf', 'bald'],
    hairColor: ['#1e293b', '#5b2c0f', '#b45309', '#e8b84a', '#b91c1c', '#94a3b8'],
    outfit: ['#f59e0b', '#0ea5e9', '#10b981', '#f43f5e', '#8b5cf6', '#1e293b'],
    extra: ['none', 'glasses', 'beard', 'both']
  };

  // cost in ₺ from the company budget; `free` items are always there
  const DECOR = {
    wall: [
      { id: 'white', free: 1, color: 0xffffff, tr: 'Beyaz', en: 'White' }, { id: 'mint', cost: 8000, color: 0xbfe8d4, tr: 'Nane', en: 'Mint' },
      { id: 'peach', cost: 8000, color: 0xffd2b8, tr: 'Şeftali', en: 'Peach' }, { id: 'navy', cost: 14000, color: 0x35507a, tr: 'Lacivert', en: 'Navy' }
    ],
    floor: [
      { id: 'oak', free: 1, tr: 'Açık ahşap', en: 'Light wood' }, { id: 'walnut', cost: 12000, colors: ['#a06a3f', '#8f5c34'], tr: 'Ceviz', en: 'Walnut' },
      { id: 'check', cost: 16000, colors: ['#f8fafc', '#475569'], tr: 'Damalı', en: 'Checkered' }, { id: 'marble', cost: 30000, colors: ['#eef2f7', '#dfe6ee'], tr: 'Mermer', en: 'Marble' }
    ],
    rug: [
      { id: 'cream', free: 1, tr: 'Sade', en: 'Plain' }, { id: 'kilim', cost: 10000, color: 0xb91c1c, tr: 'Kırmızı kilim', en: 'Red kilim' },
      { id: 'sea', cost: 10000, color: 0x0e7490, tr: 'Deniz', en: 'Sea' }, { id: 'none', cost: 3000, tr: 'Halısız', en: 'No rug' }
    ],
    desk: [
      { id: 'light', free: 1, color: 0xfffbf4, tr: 'Beyaz masa', en: 'White desks' }, { id: 'wood', cost: 15000, color: 0x9a5b2b, tr: 'Ahşap masa', en: 'Wooden desks' },
      { id: 'black', cost: 22000, color: 0x27303f, tr: 'Siyah masa', en: 'Black desks' }
    ],
    sign: [
      { id: 'none', free: 1, tr: 'Tabela yok', en: 'No sign' }, { id: 'neon', cost: 25000, tr: 'Adınla neon', en: 'Neon with your name' },
      { id: 'flag', cost: 9000, tr: 'Renkli flamalar', en: 'Bunting' }
    ],
    corner: [
      { id: 'none', free: 1, tr: 'Boş köşe', en: 'Empty corner' }, { id: 'palm', cost: 9000, tr: 'Palmiye', en: 'Palm tree' },
      { id: 'aquarium', cost: 28000, tr: 'Akvaryum', en: 'Aquarium' }, { id: 'foosball', cost: 20000, tr: 'Langırt', en: 'Foosball' }
    ],
    pet: [
      { id: 'none', free: 1, tr: 'Hayvan yok', en: 'No pet' }, { id: 'cat', cost: 18000, tr: 'Ofis kedisi', en: 'Office cat' },
      { id: 'dog', cost: 18000, tr: 'Ofis köpeği', en: 'Office dog' }
    ]
  };
  const SLOTS = Object.keys(DECOR);
  const LOOK_KEYS = Object.keys(LOOKS);

  const cleanName = (v) => Array.from(String(v || '').replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim()).slice(0, NAME_MAX).join('').trim();
  const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);

  function clean(p) {
    p = isObj(p) ? p : {};
    const out = { name: cleanName(p.name), made: p.made === true, look: {}, owned: {}, use: {} };
    const look = isObj(p.look) ? p.look : {}, owned = isObj(p.owned) ? p.owned : {}, use = isObj(p.use) ? p.use : {};
    LOOK_KEYS.forEach(k => { out.look[k] = Number.isInteger(look[k]) && look[k] >= 0 && look[k] < LOOKS[k].length ? look[k] : 0; });
    SLOTS.forEach(s => {
      DECOR[s].forEach(i => { if (owned[`${s}.${i.id}`] === true) out.owned[`${s}.${i.id}`] = true; });
      const it = DECOR[s].find(i => i.id === use[s]);
      out.use[s] = it && (it.free || out.owned[`${s}.${it.id}`]) ? it.id : DECOR[s][0].id;
    });
    return out;
  }

  let data;
  function load() {
    try { data = clean(window.NativeBridge.parseSave(localStorage.getItem(KEY) || '{}')); } catch { data = clean({}); }
    return data;
  }
  function store() { window.NativeBridge.savePref(KEY, JSON.stringify(data)); }

  // A head-and-shoulders portrait, drawn from the chosen parts
  function avatarSvg(look) {
    const L = look || data.look;
    const skin = LOOKS.skin[L.skin], hc = LOOKS.hairColor[L.hairColor], out = LOOKS.outfit[L.outfit], hair = LOOKS.hair[L.hair], ex = LOOKS.extra[L.extra];
    const back = hair === 'long' ? `<path d="M25 46C22 20 78 20 75 46L79 78H21Z" fill="${hc}"/>`
      : hair === 'bun' ? `<circle cx="50" cy="13" r="10" fill="${hc}"/>`
      : hair === 'curly' ? [[28, 34], [26, 47], [72, 34], [74, 47], [37, 22], [50, 18], [63, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${hc}"/>`).join('')
      : hair === 'scarf' ? `<path d="M50 14C25 14 22 40 25 58C26 72 34 80 50 82C66 80 74 72 75 58C78 40 75 14 50 14Z" fill="${hc}"/>` : '';
    const front = hair === 'scarf' ? `<path d="M28 44C25 12 75 12 72 44C66 31 34 31 28 44Z" fill="${hc}"/>`
      : hair === 'bald' ? '' : `<path d="M28 44C24 11 76 11 72 44C68 34 60 31 48 32C40 33 32 35 28 44Z" fill="${hc}"/>`;
    const beard = ex === 'beard' || ex === 'both' ? `<path d="M30 50C30 74 42 76 50 76C58 76 70 74 70 50C67 60 60 60 50 60C40 60 33 60 30 50Z" fill="${hair === 'bald' || hair === 'scarf' ? '#4b3424' : hc}"/>` : '';
    const glasses = ex === 'glasses' || ex === 'both' ? '<g fill="none" stroke="#16243d" stroke-width="2.4"><circle cx="41" cy="48" r="7"/><circle cx="59" cy="48" r="7"/><path d="M48 48h4"/></g>' : '';
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${back}` +
      `<path d="M14 100C16 82 32 78 50 78C68 78 84 82 86 100Z" fill="${out}"/><path d="M43 66h14v13c-4 5-10 5-14 0z" fill="${skin}"/>` +
      `<path d="M40 79l10 8 10-8 3 3-13 14-13-14z" fill="#fff"/>` +
      (hair === 'scarf' ? '' : `<circle cx="27" cy="50" r="5" fill="${skin}"/><circle cx="73" cy="50" r="5" fill="${skin}"/>`) +
      `<ellipse cx="50" cy="47" rx="22" ry="25" fill="${skin}"/>${beard}${front}` +
      `<circle cx="41" cy="48" r="2.7" fill="#16243d"/><circle cx="59" cy="48" r="2.7" fill="#16243d"/>${glasses}` +
      `<path d="M43 63q7 6 14 0" fill="none" stroke="#9f3b2f" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  }

  load();
  window.Profile = {
    KEY, NAME_MAX, LOOKS, DECOR, SLOTS, LOOK_KEYS, cleanName, load, store, avatarSvg,
    get: () => data,
    owns: (slot, id) => { const i = DECOR[slot].find(x => x.id === id); return !!i && (!!i.free || data.owned[`${slot}.${id}`] === true); },
    item: (slot) => DECOR[slot].find(i => i.id === data.use[slot]) || DECOR[slot][0],
    randomLook: () => { const l = {}; LOOK_KEYS.forEach(k => { l[k] = Math.floor(Math.random() * LOOKS[k].length); }); return l; }
  };
})();
