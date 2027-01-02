(function () {
  // All 39 official Istanbul Districts grouped into 6 Tiers (6+7+7+7+6+6 = 39)
  // Plus 5-Gate Hard Tier Progression & 4 Rough Starter Districts

  const TIERS = {
    1: { tier: 1, cap: 4,  baseRev: 900,  revCap: 12500, revBoost: 1.05, cost: 0,       tokens: 0,  minStaff: 0,  minRep: 0,  minMorale: 0,  minProfit: 0,    labelTr: 'T1 · Başlangıç', labelEn: 'T1 · Starter' },
    2: { tier: 2, cap: 6,  baseRev: 1600, revCap: 22000, revBoost: 1.2, cost: 75000,   tokens: 10, minStaff: 3,  minRep: 52, minMorale: 55, minProfit: 600,  labelTr: 'T2 · Çevre',     labelEn: 'T2 · Outer Belt' },
    3: { tier: 3, cap: 9,  baseRev: 2400, revCap: 38000, revBoost: 1.14, cost: 100000,  tokens: 20, minStaff: 5,  minRep: 58, minMorale: 60, minProfit: 1500, labelTr: 'T3 · Gelişen',   labelEn: 'T3 · Growing' },
    4: { tier: 4, cap: 12, baseRev: 3500, revCap: 62000, revBoost: 1.12, cost: 220000,  tokens: 30, minStaff: 7,  minRep: 64, minMorale: 62, minProfit: 2800, labelTr: 'T4 · Güçlü',     labelEn: 'T4 · Established' },
    5: { tier: 5, cap: 16, baseRev: 4900, revCap: 98000, revBoost: 1.12, cost: 370000,  tokens: 42, minStaff: 10, minRep: 70, minMorale: 65, minProfit: 4500, labelTr: 'T5 · Prestij',   labelEn: 'T5 · Prestige' },
    6: { tier: 6, cap: 22, baseRev: 6800, revCap: 0,     revBoost: 1.1, cost: 620000, tokens: 60, minStaff: 13, minRep: 77, minMorale: 68, minProfit: 7000, labelTr: 'T6 · Zirve',     labelEn: 'T6 · Summit' }
  };

  const STARTER_PROFILES = {
    esenyurt: {
      icon: '🏗️', startRep: 45,
      proTr: 'Kira -%25 · "Dengeli" aday +%10',
      conTr: 'Yol çilesi: İstifa +%6 · Fiyat maks. Piyasa',
      proEn: 'Rent -25% · +10% Solid candidates',
      conEn: 'Brutal commute: Quit +6% · Pricing capped at 2',
      flavorTr: 'Yüksek bloklar, ucuz kira, bitmeyen metrobüs kuyruğu.',
      flavorEn: 'Cheap rent, crowded towers, endless metrobus commute.'
    },
    bagcilar: {
      icon: '🧵', startRep: 48,
      proTr: 'Satış rolleri +%15 gelir · 5g’de +5K esnaf işi',
      conTr: 'Ödeme gecikmesi ×1.3 · Torpil +%5',
      proEn: 'Sales roles +15% rev · +5K local deal every 5d',
      conEn: 'Payment delays ×1.3 · Nepotism +5%',
      flavorTr: 'Hızlı ticaret, hareketli sokaklar, nakit akışı sert.',
      flavorEn: 'Fast local hustle, tight cash collections, tough crowd.'
    },
    sultangazi: {
      icon: '🏭', startRep: 46,
      proTr: 'Maaşlar -%10 · İstifa riski -%5',
      conTr: 'Taban gelir -%15 · Pazarlama gideri +%30',
      proEn: 'Salaries -10% · Quit risk -5%',
      conEn: 'Base rev -15% · Marketing cost +30%',
      flavorTr: 'Sadık ama mütevazı bütçeli çevre, marka büyütmek zor.',
      flavorEn: 'Loyal low-cost talent, but hard to build a flashy brand.'
    },
    sultanbeyli: {
      icon: '🧱', startRep: 44,
      proTr: 'Eğitim gideri -%50 · Her 3g’de +1🪙',
      conTr: 'Pasif itibar -%50 · Yıldız aday -%3',
      proEn: 'Training cost -50% · +1🪙 every 3 days',
      conEn: 'Passive rep -50% · Star candidate -3%',
      flavorTr: 'Anadolu’nun ucunda teşvikli ofis; yıldız çekmek emek ister.',
      flavorEn: 'Far-east Anatolian edge; cheap growth, tough to attract stars.'
    }
  };

  // Exact 39 official districts of Istanbul (25 European, 14 Anatolian)
  const DISTRICTS = [
    // --- TIER 1 (6: 4 Rough Starters + 2) ---
    { id: 'esenyurt',    name: 'Esenyurt',      en: 'Esenyurt',      side: 'eu', tier: 1, starter: true, x: 10.3, y: 50.8, officeTr: 'Esenyurt Bodrum Ofisi',      officeEn: 'Esenyurt Basement Office' },
    { id: 'bagcilar',    name: 'Bağcılar',      en: 'Bagcilar',      side: 'eu', tier: 1, starter: true, x: 21.9, y: 53.4, officeTr: 'Bağcılar Çarşı Katı',        officeEn: 'Bagcilar Bazaar Floor' },
    { id: 'sultangazi',  name: 'Sultangazi',    en: 'Sultangazi',    side: 'eu', tier: 1, starter: true, x: 27.7, y: 35.8, officeTr: 'Sultangazi Sanayi Ofisi',    officeEn: 'Sultangazi Industrial Office' },
    { id: 'sultanbeyli', name: 'Sultanbeyli',   en: 'Sultanbeyli',   side: 'as', tier: 1, starter: true, x: 89, y: 69, officeTr: 'Sultanbeyli Giriş Katı',     officeEn: 'Sultanbeyli Ground Floor' },
    { id: 'esenler',     name: 'Esenler',       en: 'Esenler',       side: 'eu', tier: 1, x: 22.5, y: 46.1, officeTr: 'Esenler Otogar Yakını',      officeEn: 'Esenler Transit Office' },
    { id: 'arnavutkoy',  name: 'Arnavutköy',    en: 'Arnavutkoy',    side: 'eu', tier: 1, x: 20, y: 18, officeTr: 'Arnavutköy Lojistik Ofis',   officeEn: 'Arnavutkoy Logistics Office' },

    // --- TIER 2 (7) ---
    { id: 'gop',         name: 'Gaziosmanpaşa', en: 'Gaziosmanpasa', side: 'eu', tier: 2, x: 30.7, y: 42.8, officeTr: 'GOP Merkez Ofisi',           officeEn: 'Gaziosmanpasa Center Office' },
    { id: 'gungoren',    name: 'Güngören',      en: 'Gungoren',      side: 'eu', tier: 2, x: 30, y: 56.8, officeTr: 'Güngören Tekstil Katı',      officeEn: 'Gungoren Textile Floor' },
    { id: 'bayrampasa',  name: 'Bayrampaşa',    en: 'Bayrampasa',    side: 'eu', tier: 2, x: 33.6, y: 49.8, officeTr: 'Bayrampaşa İş Hanı',         officeEn: 'Bayrampasa Business Block' },
    { id: 'avcilar',     name: 'Avcılar',       en: 'Avcilar',       side: 'eu', tier: 2, x: 11.2, y: 64.5, officeTr: 'Avcılar Metrobüs Ofisi',     officeEn: 'Avcilar Metrobus Office' },
    { id: 'sancaktepe',  name: 'Sancaktepe',    en: 'Sancaktepe',    side: 'as', tier: 2, x: 83.9, y: 58.6, officeTr: 'Sancaktepe Ticaret Katı',    officeEn: 'Sancaktepe Trade Floor' },
    { id: 'catalca',     name: 'Çatalca',       en: 'Catalca',       side: 'eu', tier: 2, x: 7,  y: 26, officeTr: 'Çatalca Teknoloji Atölyesi', officeEn: 'Catalca Tech Workshop' },
    { id: 'silivri',     name: 'Silivri',       en: 'Silivri',       side: 'eu', tier: 2, x: 5,  y: 42, officeTr: 'Silivri Sahil Ofisi',        officeEn: 'Silivri Coast Office' },

    // --- TIER 3 (7) ---
    { id: 'kucukcekmece',name: 'Küçükçekmece',  en: 'Kucukcekmece',  side: 'eu', tier: 3, x: 14.2, y: 57.5, officeTr: 'Küçükçekmece Göl Ofisi',     officeEn: 'Kucukcekmece Lake Office' },
    { id: 'bahcelievler',name: 'Bahçelievler',  en: 'Bahcelievler',  side: 'eu', tier: 3, x: 22.3, y: 60.8, officeTr: 'Bahçelievler Plaza',         officeEn: 'Bahcelievler Plaza' },
    { id: 'pendik',      name: 'Pendik',        en: 'Pendik',        side: 'as', tier: 3, x: 88.4, y: 80.3, officeTr: 'Pendik Marina Ofisi',        officeEn: 'Pendik Marina Office' },
    { id: 'tuzla',       name: 'Tuzla',         en: 'Tuzla',         side: 'as', tier: 3, x: 93, y: 88, officeTr: 'Tuzla Teknopark Katı',       officeEn: 'Tuzla Technopark Floor' },
    { id: 'cekmekoy',    name: 'Çekmeköy',      en: 'Cekmekoy',      side: 'as', tier: 3, x: 81, y: 45, officeTr: 'Çekmeköy Orman Ofisi',       officeEn: 'Cekmekoy Forest Office' },
    { id: 'buyukcekmece',name: 'Büyükçekmece',  en: 'Buyukcekmece',  side: 'eu', tier: 3, x: 5.3,  y: 58.9, officeTr: 'Büyükçekmece Körfez Ofisi',  officeEn: 'Buyukcekmece Bay Office' },
    { id: 'sile',        name: 'Şile',          en: 'Sile',          side: 'as', tier: 3, x: 92, y: 20, officeTr: 'Şile Doğa Stüdyosu',         officeEn: 'Sile Nature Studio' },

    // --- TIER 4 (7) ---
    { id: 'beylikduzu',  name: 'Beylikdüzü',    en: 'Beylikduzu',    side: 'eu', tier: 4, x: 6.9, y: 71, officeTr: 'Beylikdüzü Modern Plaza',    officeEn: 'Beylikduzu Modern Plaza' },
    { id: 'basaksehir',  name: 'Başakşehir',    en: 'Basaksehir',    side: 'eu', tier: 4, x: 19, y: 38, officeTr: 'Başakşehir Teknokent',       officeEn: 'Basaksehir Technopolis' },
    { id: 'kartal',      name: 'Kartal',        en: 'Kartal',        side: 'as', tier: 4, x: 79.6, y: 78.5, officeTr: 'Kartal Adliye Plazası',      officeEn: 'Kartal Business Tower' },
    { id: 'maltepe',     name: 'Maltepe',       en: 'Maltepe',       side: 'as', tier: 4, x: 73.1, y: 73.3, officeTr: 'Maltepe Sahil Plaza',        officeEn: 'Maltepe Coastal Plaza' },
    { id: 'umraniye',    name: 'Ümraniye',      en: 'Umraniye',      side: 'as', tier: 4, x: 74, y: 50, officeTr: 'Ümraniye Finans Kampüsü',    officeEn: 'Umraniye Finance Campus' },
    { id: 'eyupsultan',  name: 'Eyüpsultan',    en: 'Eyupsultan',    side: 'eu', tier: 4, x: 36.6, y: 37.2, officeTr: 'Eyüpsultan Haliç Stüdyosu',  officeEn: 'Eyupsultan Golden Horn Studio' },
    { id: 'zeytinburnu', name: 'Zeytinburnu',   en: 'Zeytinburnu',   side: 'eu', tier: 4, x: 29.4, y: 65.7, officeTr: 'Zeytinburnu Fişekhane Ofis', officeEn: 'Zeytinburnu Heritage Office' },

    // --- TIER 5 (6) ---
    { id: 'fatih',       name: 'Fatih',         en: 'Fatih',         side: 'eu', tier: 5, x: 37, y: 61.6, officeTr: 'Fatih Tarihi Yarımada Ofis', officeEn: 'Fatih Historic Peninsula Office' },
    { id: 'kagithane',   name: 'Kağıthane',     en: 'Kagithane',     side: 'eu', tier: 5, x: 41.2, y: 30.8, officeTr: 'Kağıthane Vadisi Plaza',     officeEn: 'Kagithane Valley Plaza' },
    { id: 'bakirkoy',    name: 'Bakırköy',      en: 'Bakirkoy',      side: 'eu', tier: 5, x: 19.3, y: 67.8, officeTr: 'Bakırköy Sahil Ajansı',      officeEn: 'Bakirkoy Coastal Agency' },
    { id: 'uskudar',     name: 'Üsküdar',       en: 'Uskudar',       side: 'as', tier: 5, x: 65, y: 56, officeTr: 'Üsküdar Boğaz Katı',         officeEn: 'Uskudar Bosphorus Floor' },
    { id: 'atasehir',    name: 'Ataşehir',      en: 'Atasehir',      side: 'as', tier: 5, x: 76.1, y: 62.4, officeTr: 'Ataşehir Finans Kulesi',     officeEn: 'Atasehir Finance Tower' },
    { id: 'beykoz',      name: 'Beykoz',        en: 'Beykoz',        side: 'as', tier: 5, x: 75, y: 26, officeTr: 'Beykoz Boğaz Villası',       officeEn: 'Beykoz Bosphorus Villa' },

    // --- TIER 6 — SUMMIT (6) ---
    { id: 'kadikoy',     name: 'Kadıköy',       en: 'Kadikoy',       side: 'as', tier: 6, x: 66, y: 68, officeTr: 'Kadıköy Moda Yaratıcı Hub',  officeEn: 'Kadikoy Moda Creative Hub' },
    { id: 'beyoglu',     name: 'Beyoğlu',       en: 'Beyoglu',       side: 'eu', tier: 6, x: 42, y: 52.8, officeTr: 'Beyoğlu Galata Tasarım Evi', officeEn: 'Beyoglu Galata Design House' },
    { id: 'sisli',       name: 'Şişli',         en: 'Sisli',         side: 'eu', tier: 6, x: 41.8, y: 45.4, officeTr: 'Şişli Nişantaşı Merkezi',    officeEn: 'Sisli Nisantasi HQ' },
    { id: 'besiktas',    name: 'Beşiktaş',      en: 'Besiktas',      side: 'eu', tier: 6, x: 45.5, y: 38.6, officeTr: 'Beşiktaş Levent Holding',    officeEn: 'Besiktas Levent Holding' },
    { id: 'sariyer',     name: 'Sarıyer',       en: 'Sariyer',       side: 'eu', tier: 6, x: 47, y: 17, officeTr: 'Sarıyer Maslak Zirve Kule',  officeEn: 'Sariyer Maslak Summit Tower' },
    { id: 'adalar',      name: 'Adalar',        en: 'Princes Isl.',  side: 'as', tier: 6, x: 52, y: 86, officeTr: 'Adalar VIP Köşk Ofisi',      officeEn: 'Princes Islands VIP Retreat' }
  ];

  function getDistrictById(id) {
    return DISTRICTS.find(d => d.id === id) || DISTRICTS[0];
  }

  function getTierCfg(tier) {
    return TIERS[Math.max(1, Math.min(6, tier || 1))];
  }

  function getStarters() {
    return DISTRICTS.filter(d => d.starter);
  }

  function buildOfficeObj(districtId, lang) {
    const d = getDistrictById(districtId);
    const tc = getTierCfg(d.tier);
    const en = lang === 'en';
    const revCapTxt = tc.revCap
      ? (en ? `Cap ${(tc.revCap / 1000).toFixed(tc.revCap % 1000 ? 1 : 0)}K/day` : `Tavan ${(tc.revCap / 1000).toFixed(tc.revCap % 1000 ? 1 : 0)}K/gün`)
      : (en ? 'No rev cap' : 'Gelir tavanı yok');
    return {
      id: d.id,
      lv: d.tier,
      tier: d.tier,
      side: d.side,
      starter: !!d.starter,
      name: en ? d.officeEn : d.officeTr,
      short: en ? d.en : d.name,
      cap: tc.cap,
      baseRev: tc.baseRev,
      revCap: tc.revCap,
      cost: tc.cost,
      tokens: tc.tokens,
      minStaff: tc.minStaff,
      minRep: tc.minRep,
      minMorale: tc.minMorale,
      minProfit: tc.minProfit,
      x: d.x,
      y: d.y,
      desc: en
        ? `Tier ${d.tier} · Max ${tc.cap} staff · Base ~${Math.round((tc.baseRev * 30) / 1000)}K ₺/mo · ${revCapTxt}`
        : `Kademe ${d.tier} · Maks. ${tc.cap} kişi · Taban ~${Math.round((tc.baseRev * 30) / 1000)}K ₺/ay · ${revCapTxt}`
    };
  }

  window.ISTANBUL = {
    TIERS,
    STARTER_PROFILES,
    DISTRICTS,
    getDistrictById,
    getTierCfg,
    getStarters,
    buildOfficeObj
  };
})();
