(function () {
  const LANG_KEY = 'ik_masasi_lang_v1';

  const UI = {
    tr: {
      appTitle: 'İK Masası · İstanbul',
      brandHtml: 'İK <span>Masası</span>',
      brandMapHtml: 'İK <span>Masası</span> · İstanbul',
      brandBossHtml: 'İK <span>Masası</span> · Patronunu Seç',
      mapSub: 'Ofis aç, token topla, şehri yönet',
      bossSelectSub: '10 farklı patron, 39 İstanbul ilçesi, her birinin tarzı ve torpil baskısı farklı!',
      btnMap: '🗺️ Harita',
      btnDaily: '📅 Günlük',
      btnBoss: '👔 Patron',
      ariaSfx: 'Ses Aç veya Kapat',
      ariaMotion: 'Sarsıntıyı Aç veya Kapat',
      btnResetConfirm: '⚠️ Emin misin? Tekrar tıkla',
      btnConsultant: '🎁 Danışman Ara (+1 Hak · Ücretsiz)',
      lieDetected: '🚨 YALAN YAKALANDI! (+1🪙)',
      swipeHint: '← Reddet için sola · İşe al için sağa kaydır →',
      secAchievements: '🏆 Başarımlar',
      careerReportTitle: '🏆 Kariyer Raporu · Zirve',
      btnContinueEndless: 'Sonsuz Modda Devam Et →',
      btnCopyCareer: '📋 Kariyer Kartını Kopyala',
      btnCareerRestart: 'Yeni Kariyer Başlat 🔁',
      btnBossBack: '✕ Geri',
      splashTitle: 'İK <span>Masası</span>',
      splashSub: 'İSTANBUL · YÖNETİM & 3D OFİS',
      splashTagline: 'İstanbul\'un zorlu bir semtinde küçük bir ofisle başla, doğru insanları seç ve şehrin zirvesine çık.',
      close: 'Kapat', ok: 'Anladım',
      evLater: 'Sonra karar vereceğim',
      soonDay: '{d} gün sonra {name}',
      jobNew: 'Yeni iş:', jobActive: 'Süren işler', jobLeft: '{d} gün kaldı', jobDays: '{d} gün sürer', jobOdds: '%{c} şans',
      jobText: 'Müşteri bu iş için birini istiyor. Kimi verirsin? Verimi yüksek olan ve bu işin mesleğinden gelen daha şanslı. Masasındaki işi de sürer ama biraz yorulur. Olmazsa 2 itibar gider.',
      jobFull: 'Şu an yeni iş alamazsın, önce süren iş bitsin.', jobNobody: 'Şu an verebileceğin kimse yok. Yeni gelenler 3. günden sonra iş alabilir.',
      jobGiven: '📋 {name} işe başladı, {d} gün sürecek.', jobPass: 'Bu işi alma',
      jobOnJob: '{name} şu an bir müşteri işinde, bitince izne çıkabilir.',
      gate_cash: 'Taşınma ücreti', gate_reserve: 'Kasada kalacak', gate_tokens: 'Token', gate_staff: '{s}+ gün çalışan', gate_rep: 'İtibar', gate_morale: 'Takım %{m} üstü', gate_profit: 'Günlük kâr',
      gateDays: '{n} / 5 gün', gateHelp: 'Bunlar ne?', gateCount: '{n}/7 şart tamam · Listeyi gör', gateTitle: 'T{t} ofisin şartları',
      gateWhy_cash: 'Yeni ofise geçerken bir kez ödersin.',
      gateWhy_reserve: 'Ücreti ve birikmiş maaşları ödedikten sonra kasanda kalması gereken en az para. Taşındığın gün batmayasın diye.',
      gateWhy_tokens: 'Taşınırken harcanır. Görev, müşteri işi, eğitim ve yıldız çalışanlardan gelir.',
      gateWhy_staff: 'En az {n} kişi {s} gün veya daha uzun süredir yanında çalışıyor olmalı.',
      gateWhy_rep: 'Şirketin itibarı. Reklam, iyi kararlar ve özel günler yükseltir.',
      gateWhy_morale: 'Takım göstergesi 5 gün üst üste %{m} veya üstünde kalmalı. Altına düşerse sayaç sıfırlanır.',
      gateWhy_profit: 'Son 7 günün ortalama kârı, maaşlar düşülmüş halde.',
      infoTitle_budget: '💰 Bütçen', infoTitle_boss: '👔 Patron', infoTitle_team: '⚡ Takım', infoTitle_tokens: '🪙 Token',
      infoBudget: 'Şirketin kasasındaki bütün para. Sıfıra inerse oyun biter.',
      infoReserveTitle: 'Rezerv ne demek?',
      infoReserve: 'Ayrı bir kasa değil, bütçenin taşınırken <b>dokunamadığın</b> kısmı. Sıradaki ofis için: ücret {cost} + birikmiş maaş {owed} + rezerv {res} = <b>{sum}</b>. Sende {have} var.',
      infoBoss: 'Patronun sana güveni. Sıfıra inerse kovulursun. Bu gidişle yarın <b>{v}</b>. Patron sekmesindeki cevaplar, biten müşteri işleri ve acil pozisyonu doldurmak yükseltir; boş masa varken üst üste gün geçmek düşürür.',
      infoTeam: 'Ekibin morali. Sıfıra inerse herkes istifa eder. Bu gidişle yarın <b>{v}</b>. Yorulanı izne göndermek, sırası geleni terfi ettirmek ve özel günleri kutlamak yükseltir.',
      infoTeamGate: 'Sıradaki ofis için 5 gün üst üste %{m} veya üstü gerekiyor: <b>{n}/5 gün</b> oldu.',
      infoTokens: 'Terfi vermek, ofis yükseltmek ve taşınmak için harcanır. Hedefler, müşteri işleri, yakaladığın yalanlar, eğitim ve yıldız çalışanlar kazandırır.',
      infoTokensGate: 'Sıradaki ofis <b>{n} token</b> istiyor. Hepsini terfiye harcama.',
      hrTitle: 'Karakterini yarat', hrName: 'Adın', hrYou: 'Sen', hrEdit: 'Düzenle', hrRandom: '🎲 Rastgele', hrSave: 'Kaydet', hrGo: 'Devam →',
      hrSkin: 'Ten', hrHair: 'Saç', hrHairColor: 'Saç rengi', hrOutfit: 'Kıyafet', hrExtra: 'Aksesuar',
      hr_short: 'Kısa', hr_long: 'Uzun', hr_bun: 'Topuz', hr_curly: 'Kıvırcık', hr_scarf: 'Başörtüsü', hr_bald: 'Saçsız',
      hr_none: 'Yok', hr_glasses: 'Gözlük', hr_beard: 'Sakal', hr_both: 'Gözlük + sakal',
      secDecor: '🎨 Dekorasyon', decorNote: 'Sadece görünüş, oyunu etkilemez. Aldıkların yeni kariyerde de senin.',
      decor_wall: 'Duvar', decor_floor: 'Zemin', decor_rug: 'Halı', decor_desk: 'Masa', decor_sign: 'Tabela', decor_corner: 'Köşe', decor_pet: 'Hayvan',
      decorOn: '✓ Kullanılıyor', decorUse: 'Senin, kullan', decorAsk: '{c} · Almak için tekrar dokun', decorBought: '🎨 {name} alındı, 3D Ofis\'te görebilirsin.',
      splashStart: '🚀 Kariyere Başla →',
      splashContinue: '▶️ Devam Et · Gün {d} ({short})',
      splashDaily: '📅 Günün Adayı',
      splashNewCareer: '🆕 Yeni Kariyer',
      splashPill1: '🗺️ 39 İstanbul İlçesi',
      splashPill2: '🎛️ 14 Yönetim Ayarı',
      splashPill3: '🧊 3D Canlı Ofis',
      splashPill4: '🕵️ Yalan Dedektörü',
      starterTitle: 'İK <span>Masası</span> · Başlangıç Semti',
      starterSub: 'İlk ofisin İstanbul\'un 4 zorlu semtinden birinde açılacak. Her birinin ayrı çilesi ve avantajı var!',
      btnStarterStart: 'Bu Semtte Ofis Aç →',
      btnBossLoan: '🏦 Acil Kredi (+50K / -10 Patron)',
      polCatAll: 'Tümü (14)',
      polCatTeam: 'Ekip',
      polCatFin: 'Finans',
      polCatHR: 'İK',
      mapAll: '39 İlçe',
      lateralMove: 'Buraya Taşın ({cost})',
      reserveFail: 'Kasa rezervi yetersiz',
      unlockTierAction: 'Kademe {t} Aç & Taşın',
      statBudget: '💰 Bütçe',
      statBoss: '👔 Patron',
      statTeam: '⚡ Takım',
      statTokens: '🪙 Token',
      tabHire: 'Mülakat',
      tabTeam: 'Ekip',
      tabWalk: '3D Ofis',
      tabPolicy: 'Ayar',
      tabBoss: 'Patron',
      tabOffice: 'Ofis',
      radPerf: '⚡ Verim',
      radFit: '🤝 Uyum',
      radRisk: '🚨 Risk',
      secInterview: 'Adaya Sor',
      apPill: 'Hak: {n}',
      btnQ1: 'Neden ayrıldın?',
      btnQ2: 'Teknik soru',
      btnRef: 'Eski müdür -3K ₺',
      btnSocial: 'LinkedIn / X',
      secOffer: 'Maaş Teklifi',
      offLowBtn: '📉 %85',
      offFairBtn: '🤝 %100',
      offHighBtn: '🔥 %115',
      offLowLbl: 'Sert (%85)',
      offFairLbl: 'Piyasa (%100)',
      offHighLbl: 'Cömert (%115)',
      monTitle: 'Aylık Para Tablosu',
      monIncome: 'Gelir',
      monOffice: 'Kira ve ofis',
      monPolicy: 'Ayar giderleri',
      monPay: 'Maaşlar',
      monTax: 'Vergi',
      monNet: 'Aylık net',
      monPaydayOk: '💸 Maaş gününe <b>{d} gün</b> var: <b>{sum}</b> çıkacak. Bu gidişle sonrasında <b class="pos">yaklaşık {left} kalır.</b>',
      monPaydayShort: '💸 Maaş gününe <b>{d} gün</b> var: <b>{sum}</b> çıkacak. Bu gidişle <b class="neg">yaklaşık {left} açık verirsin.</b>',
      monCapped: 'Gelirin bu kademenin tavanında; daha fazlası için üst kademeye taşın.',
      monRent: 'İlk 14 gün kira %40 indirimli, sonra artacak.',
      walkHint: 'Yürümek için zemine dokun · Çalışana dokun',
      secWalkInspect: 'Canlı 3D Ofis Denetimi',
      walkInfoDefault: 'İK karakterini 3D ofiste yürüt. <b>Kaytaranları</b> (kırmızı ünlem) yakalarsan verim artar!',
      btnWalkWarn: '⚡ Uyar / İşe Dön',
      btnWalkPraise: '👏 Takdir Et (+Moral)',
      btnCamIso: '🎥 İzometrik',
      btnCamFollow: '🎥 Yakın Takip',
      secForecast: 'Canlı Tahmin',
      fcNet: 'Net/ay',
      fcMorale: 'Moral/gün',
      fcFight: 'Kavga %',
      fcQuit: 'İstifa %',
      secBossReply: 'Yanıtın / Hamlen',
      secBossDaily: 'Patronla Günlük Görüşme',
      btnBossBudget: '💼 Ek Bütçe İste',
      btnBossParty: '🍕 Takıma Yemek Al (-8K)',
      secCurOffice: 'Mevcut Ofis',
      secUpgrades: '🪑 Ofis Yükseltmeleri (3D)',
      secRecords: 'Şirket Kayıtları',
      recDays: 'Toplam Gün',
      recHF: 'Alınan / Kovulan',
      recRep: 'Şirket İtibarı',
      recMax: 'Rekor Bütçe',
      btnReset: 'Kaydı Sıfırla',
      btnReject: '❌ Reddet',
      btnRejectSub: 'Adayı geç',
      btnSkip: '⏭️ Gün Geç',
      fullTag: '👥 Kadro dolu · istersen değiştir',
      btnBench: '📋 Yedeğe Al',
      btnBenchSub: '7 gün bekler',
      btnSwap: '🔁 Değiştir',
      stampBench: 'YEDEKTE',
      benchTitle: 'Yedek listesi',
      benchLeft: '{d} gün daha bekler',
      benchCall: 'Çağır',
      benchUnknown: 'Henüz soru sorulmadı',
      benchGone: '📋 {name} beklemekten vazgeçti, başka iş buldu.',
      benchReady: '📋 Masa boşaldı. Yedek listende {n} aday var.',
      swapTitle: '{name} için kim gitsin?',
      swapCancel: 'Vazgeç',
      swapOut: 'Çıkar',
      swapTeam: 'Takım',
      swapRep: 'İtibar',
      swapBoss: 'Patron',
      tsTitle: 'T{t} ofis: {n}/7 şart',
      tsNext: 'Sıradaki:',
      tsReady: 'Hazır, taşınabilirsin!',
      tsStaff: 'kişi ({d}+ gün)',
      tsRep: 'İtibar',
      tsReserve: 'Yedek para',
      tsMorale: '{n}/5 gün %{m}+ moral',
      tsProfit: 'Günlük kâr',
      tabDay: '{d}. gün',
      tabLockedMsg: '🔒 {d}. günde açılır: {what}',
      tabOpened: '🔓 Yeni sekme: {what}',
      open_boss: 'Patron. Mesajlarını cevapla, arayı iyi tut.',
      open_walk: '3D Ofis. Gez, kaytaranı yakala.',
      open_policy: 'Ayar. Tempo, izin, maaş senin elinde.',
      open_office: 'Ofis. Yükseltme al, ekibi güçlendir.',
      liesBegin: '🕵️ Dikkat: bazı adaylar sana yalan söyler. "Eski müdür" bile arkadaşı çıkabilir. Cevapları karşılaştır.',
      lieMark: 'YALAN: ',
      verdict_star: '⭐ {name} yıldız çıktı!',
      verdict_solid: '✅ {name} sağlam çıktı.',
      verdict_wildcard: '🎲 {name} çok iyi ama zor biri çıktı.',
      verdict_toxic: '☠️ {name} toksik çıktı! İlk 5 gün tazminatsız çıkarabilirsin.',
      verdict_nepotism: '👑 {name} torpilli çıktı!',
      verdictScore: '(İsabet {h}/{n})',
      bsFirst: 'İlk oyun için ideal',
      btnSkipSub: 'Alım yok',
      btnSkipSubFull: 'Kadro dolu · cezasız',
      btnSkipSubWarn: '⚠️ Patron kızacak',
      goWhy: 'Son 10 günde seni ne düşürdü?',
      tourNext: 'İleri →',
      tourSkip: 'Turu geç',
      tourDone: 'Başlayalım! 🚀',
      tour1Title: 'Bu, bugünkü adayın',
      tour1Text: 'Verim, uyum ve riski gizli. CV ve ilk söz yanıltabilir; hemen güvenme.',
      tour2Title: 'Önce sorgula',
      tour2Text: 'Düğmedeki işaret neyi ölçtüğünü gösterir: ⚡ verim, 🤝 uyum, 🚨 risk. Aday yalan söyleyebilir; çelişkiyi yakala, 🪙 kazan.',
      tour3Title: 'Sonra karar ver',
      tour3Text: 'Her karar bir gün geçirir. Boş masan varken üst üste gün geçersen patron kızar.',
      tour4Title: 'Bu göstergeleri koru',
      tour4Text: 'Bütçe, patron veya takım 0 olursa oyun biter. Maaşlar 30 günde bir ödenir. Bir göstergeye dokununca ne olduğu açılır.',
      tour5Title: 'Hedef: daha iyi bir semt',
      tour5Text: 'Haritada bir semte dokun, taşınma şartlarını gör. Yeşil olanlar tamam demek.',
      btnHire: '✅ İşe Al',
      sideEu: 'AVRUPA YAKASI',
      sideAs: 'ANADOLU YAKASI',
      bosphorus: 'BOĞAZ',
      marmara: 'MARMARA DENİZİ',
      diffEasy: '🟢 Kolay',
      diffNormal: '🟡 Gerçekçi',
      diffHard: '🔴 Acımasız',
      btnStartBoss: 'Bu Patronla Başla →',
      bsPatience: 'Sabır',
      bsNepo: 'Torpil',
      bsCash: 'Kasa',
      gameOverTitle: 'Şirket Kapandı',
      btnRestart: 'Yeni Dönem Başlat 🔁',
      dayPill: 'Maaşa {d} gün',
      capPill: '{cur} / {cap} Kişi',
      tokensWord: 'Token',
      openLabel: '● Açık',
      activeLabel: 'Aktif',
      unlockedLabel: 'Açık',
      lockedLabel: 'Kilitli',
      enterOffice: 'Ofise Gir →',
      unlockPrev: 'Önce Lv.{lv} açılmalı',
      unlockAction: 'Kilidi Aç & Taşın ({t}🪙)',
      reqInsufficient: 'Şartlar Yetersiz',
      allOpened: 'Tüm İstanbul Açıldı 🏆',
      installed: 'Kurulu ✓',
      lvNeeded: 'Lv.{lv} Gerekli',
      noTeamYet: 'Henüz çalışan yok. Mülakat sekmesinden ilk ekibini kur!',
      empRaise: '+%15 Zam',
      empWarn: 'Uyar',
      empFire: 'Kov',
      empPromote: '🏅 Terfi ({c}🪙)',
      empLeave: '🏖️ {d} Gün İzin',
      restBtn: '🏖️ En yorgun {n} kişiyi izne gönder ({d} gün)',
      restDone: '🏖️ {n} kişi {d} gün izinde.',
      empBurn: 'Tükenme {n}%',
      empOnLeave: 'İzinde ({d} gün)',
      empPromoteIn: '🏅 Terfi: {d} gün sonra',
      empLeaveIn: '🏖️ İzin: {d} gün sonra',
      empTop: '🏅 En üst seviye',
      fcWhy: 'Morali düşüren:',
      fcBurn: 'Tükenme {n}',
      fcWait: 'Bekleyen terfi {n}',
      fcSettle: 'Rehavet {n}',
      empNext: 'Terfi sırası onda',
      empWaiting: 'Terfi bekliyor',
      lvl1: 'Kıdemli',
      lvl2: 'Takım Lideri',
      empMorale: 'Moral {n}%',
      empSub: '{role} · Maaş {sal} · +{rev}/ay',
      badgeStar: 'Yıldız',
      badgeToxic: 'Toksik',
      badgeNepo: 'Torpil',
      badgeWild: 'Riskli',
      badgeSolid: 'Dengeli',
      badgeWatch: 'İzleniyor…',
      candMeta: '{exp} yıl · {city} · Beklenti: {sal} ₺',
      expTag: '{exp} yıl',
      urgentTag: '🎯 Acil İhtiyaç (+12K · +2🪙)',
      seekingTag: '📌 Aranan: {role}',
      bossMoodHigh: 'Memnun · Sana güveniyor',
      bossMoodMid: 'Temkinli · Beklentisi yüksek',
      bossMoodLow: 'Gergin · Sonuç bekliyor',
      bossRepMeta: 'İtibar: {rep}% · Unvan: {title}{arc}',
      passiveTitle: '⚡ Aktif Patron Pasifi:',
      patLow: 'Düşük Sabır (ceza +%35)',
      patHigh: 'Yüksek Sabır (ceza -%25)',
      patNorm: 'Normal Sabır',
      conflictHeader: '🚨 Ofiste Tartışma Çıktı!',
      tierPetty: '😅 Saçma Kriz',
      tierHeavy: '🔥 Büyük Kavga',
      tierMed: '⚠️ İş Gerilimi',
      btnMediate: '🤝 Ara Bul',
      btnWarnConf: '📢 Uyar',
      btnWarnConfSub: 'Sert tutum',
      btnIgnore: '🙈 Boşver',
      btnIgnoreSub: 'Müdahale yok',
      contractPrefix: '📜 <b>Hedef:</b> {label} ({left} gün kaldı)',
      walkHeader: '{short} · Lv.{lv} 3D Ofis',
      walkAllWorking: '✅ Herkes çalışıyor',
      walkSlackers: '🚨 {n} kişi kaytarıyor!',
      walkOpsTag: 'Denetim: {n}/3',
      walkOpsLeft: ' · Kalan hak: <b>{n}/3</b>',
      walkSlacking: 'KAYTARIYOR!',
      walkSlackingDesc: 'Telefonuna bakıyor, işler durmuş! Uyararak masasına döndür.',
      walkCoffee: 'Kahve Molası',
      walkCoffeeDesc: 'Espresso barında mola veriyor. Moral: <b>{m}%</b>',
      walkCanteen: 'Yemekhane',
      walkCanteenDesc: 'Özel yemekhanede enerji topluyor. Moral: <b>{m}%</b>',
      walkPod: 'Toplantı Kabini',
      walkPodDesc: 'Akustik kabinde müşteri görüşmesi yapıyor. Moral: <b>{m}%</b>',
      walkWorking: 'Çalışıyor',
      walkWorkingDesc: 'Odaklanmış çalışıyor (+{rev}/gün). Moral: <b>{m}%</b>',
      playerTag: 'SEN (İK)',
      mapCardSub: 'Maks. {cap} çalışan · +{rev}/ay taban gelir',
      bsSummary: '{ava} {name} · Kasa {cash} · {tok}🪙 · Moral {team}% (Kaydır: 10 Patron)',
      stampHire: 'İŞE ALINDI',
      stampReject: 'REDDEDİLDİ',
      stampSkip: 'GÜN GEÇİLDİ',
      stampDeclined: 'KABUL ETMEDİ',
      promoTitle: '🏆 {name} Seni Çağırdı!',
      promoBody: 'İstanbul\'un T6 Zirve ofisine ulaştık! {ava} {name}: "Harika iş çıkardın. Sana İK Direktörlüğü veririm… ama bu katta bazen ekibi değil kasayı seçmen gerekecek. Ne diyorsun?"',
      promoOpt1: '⚡ Terfiyi Kabul Et (İK Direktörü)',
      promoOpt1Sub: '+180K ₺ · +20🪙 · +20% Patron · Ama -24% Takım (ekip küser!)',
      promoOpt2: '🤝 Şartlı Kabul Et (Kıdemli İK Müdürü)',
      promoOpt2Sub: '+90K ₺ · +12🪙 · +10% İtibar · +8% Takım (dengeli lider)',
      promoOpt3: '❤️ Reddet & Ekibin Yanında Dur',
      promoOpt3Sub: '+24% Takım · +20% İtibar · -12% Patron (Efsane İK Lideri)',
      perMonth: '/ay',
      dayUnit: 'Gün {d}',
      recMaxBadge: 'Rekor {m}',
      goBudget: 'Bütçe sıfırlandı. {d}. güne kadar dayandın.',
      goBoss: '{name} görevine son verdi. {d}. güne kadar dayandın.',
      goTeam: 'Ekip toplu istifa etti. {d}. güne kadar dayandın.'
    },
    en: {
      close: 'Close', ok: 'Got it',
      evLater: 'I will decide later',
      soonDay: '{name} in {d} days',
      jobNew: 'New job:', jobActive: 'Running jobs', jobLeft: '{d} days left', jobDays: 'takes {d} days', jobOdds: '{c}% chance',
      jobText: 'A client needs someone for this job. Who do you send? High output and the right profession raise the odds. They keep up their desk work but get a little tired. If it fails you lose 2 rep.',
      jobFull: 'You cannot take a new job until the running one is done.', jobNobody: 'Nobody is free right now. New hires can take jobs after day 3.',
      jobGiven: '📋 {name} started the job. It takes {d} days.', jobPass: 'Skip this job',
      jobOnJob: '{name} is on a client job and can go on leave when it is done.',
      gate_cash: 'Moving cost', gate_reserve: 'Left in the till', gate_tokens: 'Tokens', gate_staff: 'Staff {s}+ days', gate_rep: 'Reputation', gate_morale: 'Team over {m}%', gate_profit: 'Daily profit',
      gateDays: '{n} / 5 days', gateHelp: 'What are these?', gateCount: '{n}/7 done · See the list', gateTitle: 'T{t} office: conditions',
      gateWhy_cash: 'Paid once when you move.',
      gateWhy_reserve: 'The least money that must remain after the moving cost and the wages earned so far, so the move does not ruin you.',
      gateWhy_tokens: 'Spent when you move. Goals, client jobs, training and star employees bring them in.',
      gateWhy_staff: 'At least {n} people must have worked for you for {s} days or more.',
      gateWhy_rep: 'The name of your company. Advertising, good choices and special days raise it.',
      gateWhy_morale: 'The Team bar must stay at {m}% or more for 5 days in a row. One day below resets the count.',
      gateWhy_profit: 'Average profit of the last 7 days, wages already taken off.',
      infoTitle_budget: '💰 Your budget', infoTitle_boss: '👔 Boss', infoTitle_team: '⚡ Team', infoTitle_tokens: '🪙 Tokens',
      infoBudget: 'All the money in the company till. If it hits zero, the game ends.',
      infoReserveTitle: 'What is the reserve?',
      infoReserve: 'Not a second till: it is the part of the budget you <b>cannot touch</b> when you move. For the next office: cost {cost} + wages owed {owed} + reserve {res} = <b>{sum}</b>. You have {have}.',
      infoBoss: 'How much the boss trusts you. At zero you are fired. At this pace tomorrow: <b>{v}</b>. Replies in the Boss tab, finished client jobs and filling the urgent role raise it; skipping days with empty desks lowers it.',
      infoTeam: 'The mood of your team. At zero everybody quits. At this pace tomorrow: <b>{v}</b>. Sending tired people on leave, promoting whoever is next and celebrating special days raise it.',
      infoTeamGate: 'The next office needs {m}% or more for 5 days in a row: <b>{n}/5 days</b> so far.',
      infoTokens: 'Spent on promotions, office upgrades and moving. Goals, client jobs, caught lies, training and star employees bring them in.',
      infoTokensGate: 'The next office costs <b>{n} tokens</b>. Do not spend them all on promotions.',
      hrTitle: 'Create your character', hrName: 'Your name', hrYou: 'You', hrEdit: 'Edit', hrRandom: '🎲 Random', hrSave: 'Save', hrGo: 'Continue →',
      hrSkin: 'Skin', hrHair: 'Hair', hrHairColor: 'Hair colour', hrOutfit: 'Outfit', hrExtra: 'Extras',
      hr_short: 'Short', hr_long: 'Long', hr_bun: 'Bun', hr_curly: 'Curly', hr_scarf: 'Headscarf', hr_bald: 'No hair',
      hr_none: 'None', hr_glasses: 'Glasses', hr_beard: 'Beard', hr_both: 'Glasses + beard',
      secDecor: '🎨 Decoration', decorNote: 'Looks only, it does not change the game. What you buy stays yours in new careers.',
      decor_wall: 'Walls', decor_floor: 'Floor', decor_rug: 'Rug', decor_desk: 'Desks', decor_sign: 'Sign', decor_corner: 'Corner', decor_pet: 'Pet',
      decorOn: '✓ In use', decorUse: 'Yours, use it', decorAsk: '{c} · Tap again to buy', decorBought: '🎨 Bought: {name}. See it in the 3D Office.',
      appTitle: 'HR Desk · Istanbul',
      brandHtml: 'HR <span>Desk</span>',
      brandMapHtml: 'HR <span>Desk</span> · Istanbul',
      brandBossHtml: 'HR <span>Desk</span> · Pick Your Boss',
      mapSub: 'Unlock offices, earn tokens, conquer the city',
      bossSelectSub: '10 distinct bosses, 39 Istanbul districts — each with unique perks & nepotism pressure!',
      btnMap: '🗺️ Map',
      btnDaily: '📅 Daily',
      btnBoss: '👔 Boss',
      ariaSfx: 'Toggle Sound Effects',
      ariaMotion: 'Toggle Screen Shake',
      btnResetConfirm: '⚠️ Sure? Tap again to reset',
      btnConsultant: '🎁 Call Consultant (+1 Action · Free)',
      lieDetected: '🚨 LIE DETECTED! (+1🪙)',
      swipeHint: '← Swipe left to Reject · Swipe right to Hire →',
      secAchievements: '🏆 Achievements',
      careerReportTitle: '🏆 Career Report · Peak',
      btnContinueEndless: 'Keep Playing (Endless) →',
      btnCopyCareer: '📋 Copy Career Card',
      btnCareerRestart: 'Start New Career 🔁',
      btnBossBack: '✕ Back',
      splashTitle: 'HR <span>Desk</span>',
      splashSub: 'ISTANBUL · 3D OFFICE TYCOON',
      splashTagline: 'Start with a tiny office in a tough Istanbul district, pick the right people and climb to the top of the city.',
      splashStart: '🚀 Start Career →',
      splashContinue: '▶️ Continue · Day {d} ({short})',
      splashDaily: '📅 Daily Challenge',
      splashNewCareer: '🆕 New Career',
      splashPill1: '🗺️ All 39 Districts',
      splashPill2: '🎛️ 14 HR Parameters',
      splashPill3: '🧊 3D Live Office',
      splashPill4: '🕵️ Lie Detector',
      starterTitle: 'HR <span>Desk</span> · Starting District',
      starterSub: 'Your first office opens in 1 of 4 rough Istanbul districts. Pick your struggle!',
      btnStarterStart: 'Open Office Here →',
      btnBossLoan: '🏦 Emergency Loan (+50K / -10 Boss)',
      polCatAll: 'All (14)',
      polCatTeam: 'Team',
      polCatFin: 'Finance',
      polCatHR: 'HR',
      mapAll: 'All 39',
      lateralMove: 'Move Here ({cost})',
      reserveFail: 'Low cash reserve',
      unlockTierAction: 'Unlock Tier {t} & Move',
      statBudget: '💰 Budget',
      statBoss: '👔 Boss',
      statTeam: '⚡ Team',
      statTokens: '🪙 Tokens',
      tabHire: 'Hire',
      tabTeam: 'Team',
      tabWalk: '3D Office',
      tabPolicy: 'Policy',
      tabBoss: 'Boss',
      tabOffice: 'Office',
      radPerf: '⚡ Output',
      radFit: '🤝 Fit',
      radRisk: '🚨 Risk',
      secInterview: 'Ask the Candidate',
      apPill: 'Actions: {n}',
      btnQ1: 'Why did you leave?',
      btnQ2: 'Skill question',
      btnRef: 'Call ex-boss -3K ₺',
      btnSocial: 'LinkedIn / X',
      secOffer: 'Salary Offer',
      offLowBtn: '📉 85%',
      offFairBtn: '🤝 100%',
      offHighBtn: '🔥 115%',
      offLowLbl: 'Lowball (85%)',
      offFairLbl: 'Market (100%)',
      offHighLbl: 'Generous (115%)',
      monTitle: 'Monthly Money',
      monIncome: 'Revenue',
      monOffice: 'Rent & office',
      monPolicy: 'Settings costs',
      monPay: 'Salaries',
      monTax: 'Tax',
      monNet: 'Monthly net',
      monPaydayOk: '💸 <b>{d} days</b> to payday: <b>{sum}</b> will go out. At this pace <b class="pos">about {left} is left after.</b>',
      monPaydayShort: '💸 <b>{d} days</b> to payday: <b>{sum}</b> will go out. At this pace <b class="neg">you fall about {left} short.</b>',
      monCapped: 'Revenue is at this tier\'s cap; move up a tier to earn more.',
      monRent: 'Rent is 40% off for the first 14 days, then it goes up.',
      walkHint: 'Tap the floor to walk · Tap staff to inspect',
      secWalkInspect: 'Live 3D Office Inspection',
      walkInfoDefault: 'Walk your HR manager around the 3D office. Catch <b>slackers</b> (red badge) to boost output!',
      btnWalkWarn: '⚡ Warn / Back to Work',
      btnWalkPraise: '👏 Praise (+Morale)',
      btnCamIso: '🎥 Isometric',
      btnCamFollow: '🎥 Follow Cam',
      secForecast: 'Live Forecast',
      fcNet: 'Net/mo',
      fcMorale: 'Morale/day',
      fcFight: 'Drama %',
      fcQuit: 'Quit %',
      secBossReply: 'Your Response',
      secBossDaily: 'Daily Boss Check-in',
      btnBossBudget: '💼 Request Budget',
      btnBossParty: '🍕 Buy Team Lunch (-8K)',
      secCurOffice: 'Current Office',
      secUpgrades: '🪑 Office Upgrades (3D)',
      secRecords: 'Company Records',
      recDays: 'Total Days',
      recHF: 'Hired / Fired',
      recRep: 'Reputation',
      recMax: 'Peak Budget',
      btnReset: 'Reset Save',
      btnReject: '❌ Reject',
      btnRejectSub: 'Pass candidate',
      btnSkip: '⏭️ Next Day',
      fullTag: '👥 Team full · swap if you like',
      btnBench: '📋 Waitlist',
      btnBenchSub: 'Waits 7 days',
      btnSwap: '🔁 Swap',
      stampBench: 'WAITLISTED',
      benchTitle: 'Waitlist',
      benchLeft: 'waits {d} more days',
      benchCall: 'Call in',
      benchUnknown: 'No questions asked yet',
      benchGone: '📋 {name} got tired of waiting and took another job.',
      benchReady: '📋 A desk is free. {n} on your waitlist.',
      swapTitle: 'Who makes room for {name}?',
      swapCancel: 'Cancel',
      swapOut: 'Let go',
      swapTeam: 'Team',
      swapRep: 'Rep',
      swapBoss: 'Boss',
      tsTitle: 'T{t} office: {n}/7 done',
      tsNext: 'Next:',
      tsReady: 'Ready to move!',
      tsStaff: 'staff ({d}+ days)',
      tsRep: 'Rep',
      tsReserve: 'Cash reserve',
      tsMorale: '{n}/5 days at {m}%+ morale',
      tsProfit: 'Daily profit',
      tabDay: 'Day {d}',
      tabLockedMsg: '🔒 Opens on day {d}: {what}',
      tabOpened: '🔓 New tab: {what}',
      open_boss: 'Boss. Answer messages and stay on good terms.',
      open_walk: '3D Office. Walk around and catch slackers.',
      open_policy: 'Policy. Pace, leave and pay are yours to set.',
      open_office: 'Office. Buy upgrades, strengthen the team.',
      liesBegin: '🕵️ Careful: some candidates lie to you. Even the "ex-manager" may be a friend. Compare the answers.',
      lieMark: 'LIE: ',
      verdict_star: '⭐ {name} turned out to be a star!',
      verdict_solid: '✅ {name} turned out solid.',
      verdict_wildcard: '🎲 {name} is brilliant but difficult.',
      verdict_toxic: '☠️ {name} is toxic! No severance in the first 5 days.',
      verdict_nepotism: '👑 {name} is a nepotism hire!',
      verdictScore: '(Hits {h}/{n})',
      bsFirst: 'Best for a first game',
      btnSkipSub: 'No hire',
      btnSkipSubFull: 'Team full · no penalty',
      btnSkipSubWarn: '⚠️ Boss will be angry',
      goWhy: 'What brought you down in the last 10 days?',
      tourNext: 'Next →',
      tourSkip: 'Skip tour',
      tourDone: "Let's go! 🚀",
      tour1Title: "Today's candidate",
      tour1Text: 'Output, fit and risk are hidden. The CV and first line can mislead you, so stay skeptical.',
      tour2Title: 'Ask first',
      tour2Text: 'The badge shows what a question measures: ⚡ output, 🤝 fit, 🚨 risk. Candidates can lie; catch a contradiction to earn 🪙.',
      tour3Title: 'Then decide',
      tour3Text: 'Every decision passes a day. Skipping days in a row with empty desks makes the boss angry.',
      tour4Title: 'Protect these',
      tour4Text: 'If budget, boss or team hits 0, the game ends. Salaries are paid every 30 days. Tap any of them to see what is behind it.',
      tour5Title: 'Goal: a better district',
      tour5Text: 'Tap a district on the map to see what moving takes. Green means that part is done.',
      btnHire: '✅ Hire',
      sideEu: 'EUROPEAN SIDE',
      sideAs: 'ANATOLIAN SIDE',
      bosphorus: 'BOSPHORUS',
      marmara: 'SEA OF MARMARA',
      diffEasy: '🟢 Easy',
      diffNormal: '🟡 Realistic',
      diffHard: '🔴 Brutal',
      btnStartBoss: 'Start With This Boss →',
      bsPatience: 'Patience',
      bsNepo: 'Nepo',
      bsCash: 'Cash',
      gameOverTitle: 'Company Shut Down',
      btnRestart: 'Start New Career 🔁',
      dayPill: 'Pay in {d} days',
      capPill: '{cur} / {cap} Staff',
      tokensWord: 'Tokens',
      openLabel: '● Open',
      activeLabel: 'Active',
      unlockedLabel: 'Open',
      lockedLabel: 'Locked',
      enterOffice: 'Enter Office →',
      unlockPrev: 'Unlock Lv.{lv} first',
      unlockAction: 'Unlock & Move ({t}🪙)',
      reqInsufficient: 'Requirements Not Met',
      allOpened: 'All of Istanbul Unlocked 🏆',
      installed: 'Installed ✓',
      lvNeeded: 'Lv.{lv} Required',
      noTeamYet: 'No employees yet. Hire your first teammate from the Hire tab!',
      empRaise: '+15% Raise',
      empWarn: 'Warn',
      empFire: 'Fire',
      empPromote: '🏅 Promote ({c}🪙)',
      empLeave: '🏖️ {d} Days Off',
      restBtn: '🏖️ Send the {n} most tired on leave ({d} days)',
      restDone: '🏖️ {n} people are off for {d} days.',
      empBurn: 'Burnout {n}%',
      empOnLeave: 'On leave ({d} days)',
      empPromoteIn: '🏅 Promote in {d} days',
      empLeaveIn: '🏖️ Leave in {d} days',
      empTop: '🏅 Top level',
      fcWhy: 'Pulling morale down:',
      fcBurn: 'Burnout {n}',
      fcWait: 'Overdue promotions {n}',
      fcSettle: 'Complacency {n}',
      empNext: 'Next for promotion',
      empWaiting: 'Awaiting promotion',
      lvl1: 'Senior',
      lvl2: 'Team Lead',
      empMorale: 'Morale {n}%',
      empSub: '{role} · Salary {sal} · +{rev}/mo',
      badgeStar: 'Star',
      badgeToxic: 'Toxic',
      badgeNepo: 'Nepo',
      badgeWild: 'Wildcard',
      badgeSolid: 'Solid',
      badgeWatch: 'Observing…',
      candMeta: '{exp} yrs · {city} · Asking: {sal} ₺',
      expTag: '{exp} yrs',
      urgentTag: '🎯 Urgent Need (+12K · +2🪙)',
      seekingTag: '📌 Seeking: {role}',
      bossMoodHigh: 'Happy · Trusts you',
      bossMoodMid: 'Cautious · High expectations',
      bossMoodLow: 'Tense · Wants results',
      bossRepMeta: 'Reputation: {rep}% · Title: {title}{arc}',
      passiveTitle: '⚡ Active Boss Passive:',
      patLow: 'Low Patience (penalties +35%)',
      patHigh: 'High Patience (penalties -25%)',
      patNorm: 'Normal Patience',
      conflictHeader: '🚨 Office Conflict!',
      tierPetty: '😅 Petty Drama',
      tierHeavy: '🔥 Major Fight',
      tierMed: '⚠️ Work Tension',
      btnMediate: '🤝 Mediate',
      btnWarnConf: '📢 Warn Both',
      btnWarnConfSub: 'Strict stance',
      btnIgnore: '🙈 Ignore',
      btnIgnoreSub: 'Stay out',
      contractPrefix: '📜 <b>Goal:</b> {label} ({left} days left)',
      walkHeader: '{short} · Lv.{lv} 3D Office',
      walkAllWorking: '✅ Everyone is working',
      walkSlackers: '🚨 {n} slacking off!',
      walkOpsTag: 'Checks: {n}/3',
      walkOpsLeft: ' · Checks left: <b>{n}/3</b>',
      walkSlacking: 'SLACKING!',
      walkSlackingDesc: 'Scrolling on their phone! Warn them to get back to work.',
      walkCoffee: 'Coffee Break',
      walkCoffeeDesc: 'Grabbing espresso at the bar. Morale: <b>{m}%</b>',
      walkCanteen: 'Canteen',
      walkCanteenDesc: 'Recharging at the private canteen. Morale: <b>{m}%</b>',
      walkPod: 'Meeting Pod',
      walkPodDesc: 'On a client call in the acoustic pod. Morale: <b>{m}%</b>',
      walkWorking: 'Working',
      walkWorkingDesc: 'Focused on delivery (+{rev}/day). Morale: <b>{m}%</b>',
      playerTag: 'YOU (HR)',
      mapCardSub: 'Max {cap} staff · +{rev}/mo base rev',
      bsSummary: '{ava} {name} · Cash {cash} · {tok}🪙 · Morale {team}% (Scroll: 10 Bosses)',
      stampHire: 'HIRED',
      stampReject: 'REJECTED',
      stampSkip: 'DAY SKIPPED',
      stampDeclined: 'DECLINED',
      promoTitle: '🏆 {name} Called You In!',
      promoBody: 'We reached Istanbul\'s Tier 6 Summit Tower! {ava} {name}: "Outstanding work. I can make you HR Director… but up here you must sometimes pick cash over people. What do you say?"',
      promoOpt1: '⚡ Accept Promotion (HR Director)',
      promoOpt1Sub: '+180K ₺ · +20🪙 · +20% Boss · But -24% Team (staff resents it!)',
      promoOpt2: '🤝 Conditional Accept (Sr. HR Manager)',
      promoOpt2Sub: '+90K ₺ · +12🪙 · +10% Rep · +8% Team (balanced leader)',
      promoOpt3: '❤️ Decline & Stand With Team',
      promoOpt3Sub: '+24% Team · +20% Rep · -12% Boss (Legendary HR Leader)',
      perMonth: '/mo',
      dayUnit: 'Day {d}',
      recMaxBadge: 'Peak {m}',
      goBudget: 'Budget hit zero. You lasted until Day {d}.',
      goBoss: '{name} terminated your contract on Day {d}.',
      goTeam: 'The entire team quit in protest on Day {d}.'
    }
  };

  const ROLE_EN = {
    'Senior Yazılımcı': 'Senior Developer',
    'Performans Pazarlama': 'Performance Marketing',
    'Sosyal Medya & Kurgu': 'Social Media & Video',
    'B2B Satış Temsilcisi': 'B2B Sales Rep',
    'UI/UX Tasarımcı': 'UI/UX Designer',
    'Müşteri İlişkileri': 'Account Manager',
    'Operasyon Uzmanı': 'Operations Specialist'
  };

  const TITLE_EN = {
    'İK Uzmanı': 'HR Specialist',
    'İK Direktörü': 'HR Director',
    'Kıdemli İK Müdürü': 'Senior HR Manager',
    'Efsane İK Lideri': 'Legendary HR Leader'
  };

  const OFFICE_EN = {
    1: { name: 'Kadikoy Apartment Office', short: 'Kadikoy', desc: 'Cozy start. Base revenue ~36K ₺/mo.' },
    2: { name: 'Bakirkoy Coastal Office', short: 'Bakirkoy', desc: 'First step on the European side. Base ~57K ₺/mo.' },
    3: { name: 'Sisli Studio Office', short: 'Sisli', desc: 'Central location. Base ~78K ₺/mo.' },
    4: { name: 'Uskudar Bosphorus Floor', short: 'Uskudar', desc: 'Facing the historic peninsula. Base ~102K ₺/mo.' },
    5: { name: 'Atasehir Finance Office', short: 'Atasehir', desc: 'Anatolian plaza hub. Base ~129K ₺/mo.' },
    6: { name: 'Beyoglu Design Atelier', short: 'Beyoglu', desc: 'Creative spirit, fast pace. Base ~156K ₺/mo.' },
    7: { name: 'Besiktas Bosphorus Agency', short: 'Besiktas', desc: 'Sea-view agency floor. Base ~186K ₺/mo.' },
    8: { name: 'Sariyer Forest Campus', short: 'Sariyer', desc: 'Green campus in nature. Base ~219K ₺/mo.' },
    9: { name: 'Maslak Plaza Floor', short: 'Maslak', desc: 'High floor, high tempo. Base ~252K ₺/mo.' },
    10: { name: 'Levent Holding Tower', short: 'Levent', desc: 'Peak tower! Your promotion dilemma awaits.' }
  };

  const BOSS_EN = {
    haluk: { title: 'Classic Holding Boss', perk: 'Balanced · +1 bonus Token on payday.' },
    melis: { title: 'Startup Founder', perk: '+8% rev in Intense/Crunch · Low patience, -1 Boss on Relaxed.' },
    ertugrul: { title: 'Family Firm Patriarch', perk: 'High patience · Hiring nepo gives +6 Boss & +5K, rejecting -4 extra.' },
    selin: { title: 'Global CEO', perk: 'Rejecting nepo gives +4 Boss & +3 Rep · Hiring nepo brings heavy penalty!' },
    baris: { title: 'Growth Guru', perk: '+10% team revenue · -2 Boss if daily net profit turns negative.' },
    nazan: { title: 'Luxury Agency Owner', perk: 'At 75%+ Rep: +12% rev & +1 Boss · Basic office perks give -2 Boss.' },
    kenan: { title: 'Industrial Veteran', perk: '-18% daily office costs, high patience · Premium perks give -2 Boss.' },
    defne: { title: 'Creative Director', perk: '-10% drama risk, +2% daily morale · Crunch gives -3 Boss.' },
    tuncay: { title: 'Golf Club Owner', perk: '+8K VIP client bonus every 4 days · Heavy nepotism traffic.' },
    gizem: { title: 'Academic Visionary', perk: 'Training active: +8% rev & +1 Rep/day · Very patient.' }
  };

  const UPGRADE_EN = {
    espresso: { name: '☕ Barista & Espresso Bar', desc: 'Daily morale +1%' },
    whiteboard: { name: '📊 Strategy Whiteboard', desc: 'Team revenue +7%' },
    chairs: { name: '🪑 Ergonomic Chair Set', desc: 'Team revenue +10%, morale +1%' },
    pod: { name: '🎧 Acoustic Meeting Pod', desc: 'Drama risk -8%, revenue +5%' },
    ps5: { name: '🎮 Game Console Lounge', desc: 'Drama risk -12%, morale +2%' },
    canteen: { name: '🍽️ Private Canteen & Chef', desc: 'Morale +2%, quit risk -8%' },
    aicrm: { name: '🧠 Enterprise AI & CRM', desc: 'Team revenue +16%, +1🪙/day' },
    terrace: { name: '🌿 Bosphorus Terrace Lounge', desc: 'Rep +2/day, morale +2%, +1🪙' }
  };

  const POLICY_EN = {
    tempo: {
      name: '⏱️ Work Tempo',
      labels: { 1: 'Relaxed', 2: 'Normal', 3: 'Intense', 4: 'Crunch' },
      desc: (v) => v === 1 ? '<b class="pos">Morale +3%</b> · <b class="neg">Revenue -12%</b> · Low drama'
        : v === 2 ? 'Balanced tempo · Standard revenue · Steady morale'
        : v === 3 ? '<b class="pos">Revenue +12%</b> · <b class="neg">Morale -3%, Drama +12%</b>'
        : '<b class="pos">Revenue +25%, Boss +2</b> · <b class="neg">Morale -7%, High drama/quit!</b>'
    },
    remote: {
      name: '🏠 Remote Work',
      labels: { 0: '0 days', 1: '1 day', 2: '2 days', 3: '3 days', 4: '4 days', 5: 'Full Remote' },
      desc: (v) => v === 0 ? '<b class="pos">Boss +2, Revenue +6%</b> · <b class="neg">Morale -4%</b>'
        : v <= 2 ? '<b class="pos">Balanced output</b> · Standard office costs'
        : v <= 4 ? '<b class="pos">Morale +2%, Costs -350 ₺/day</b> · <b class="neg">Boss -1</b>'
        : '<b class="pos">Morale +4%, Costs -900 ₺/day</b> · <b class="neg">Revenue -12%, Boss -3</b>'
    },
    perks: {
      name: '☕ Food & Office Perks',
      labels: { 1: 'Basic', 2: 'Standard', 3: 'Premium' },
      desc: (v) => v === 1 ? '<b class="pos">Cost 0 ₺</b> · <b class="neg">Morale -3%, Rep -1</b>'
        : v === 2 ? '<b class="pos">Morale +1%</b> · <b class="neg">-120 ₺ × staff × tier/day</b>'
        : '<b class="pos">Morale +4%, Rep +1</b> · <b class="neg">-350 ₺ × staff × tier/day</b>'
    },
    dressCode: {
      name: '👔 Culture & Dress Code',
      labels: { 1: 'Casual', 2: 'Smart Casual', 3: 'Formal' },
      desc: (v) => v === 1 ? '<b class="pos">Morale +2%</b> · <b class="neg">Rep -1</b>'
        : v === 2 ? 'Balanced agency culture · Neutral effects'
        : '<b class="pos">Rep +1, shields Premium pricing</b> · <b class="neg">Morale -3%</b>'
    },
    salaryPol: {
      name: '💰 Salary Band',
      labels: { 1: 'Tight (85%)', 2: 'Market (100%)', 3: 'Generous (120%)' },
      desc: (v) => v === 1 ? '<b class="pos">Salaries -15%</b> · <b class="neg">Quit risk ↑, Stars rare</b>'
        : v === 2 ? 'Standard salaries · Normal candidate pool'
        : '<b class="pos">More Stars, Low quits</b> · <b class="neg">Salaries +20%</b>'
    },
    bonusPol: {
      name: '🎯 Profit Share Bonus',
      labels: { 0: '0%', 1: '5%', 2: '10%', 3: '15%' },
      desc: (v) => v === 0 ? 'No profit sharing · Standard retention'
        : v === 1 ? '<b class="pos">Quit -4%, Morale +1</b> · <b class="neg">5% of monthly profit</b>'
        : v === 2 ? '<b class="pos">Quit -8%, Morale +2</b> · <b class="neg">10% of monthly profit</b>'
        : '<b class="pos">Quit -12%, Morale +3</b> · <b class="neg">15% of monthly profit</b>'
    },
    pricing: {
      name: '🏷️ Client Pricing Tier',
      labels: { 1: 'Budget', 2: 'Market', 3: 'High', 4: 'Luxury' },
      desc: (v) => v === 1 ? '<b class="pos">Client churn -5%</b> · <b class="neg">Revenue -10%</b>'
        : v === 2 ? 'Standard market rates · Balanced churn'
        : v === 3 ? '<b class="pos">Revenue +15%</b> · <b class="neg">Churn +6% (needs Rep 65+ & Mkt)</b>'
        : '<b class="pos">Revenue +28%</b> · <b class="neg">Churn +14% (needs Rep 75+ & Mkt)</b>'
    },
    marketing: {
      name: '📣 Employer Brand & Ads',
      labels: { 0: 'Off', 1: 'Local', 2: 'Digital', 3: 'Aggressive' },
      desc: (v) => v === 0 ? '<b class="pos">Cost 0 ₺</b> · <b class="neg">High pricing halved</b>'
        : v === 1 ? '<b class="pos">Rep +0.5/day, Stars +1%</b> · <b class="neg">Scaled ad spend</b>'
        : v === 2 ? '<b class="pos">Rep +1/day, Stars +2%</b> · <b class="neg">Medium ad spend</b>'
        : '<b class="pos">Rep +1.5/day, Stars +3%</b> · <b class="neg">Heavy ad spend</b>'
    },
    training: {
      name: '📚 Learning & Training',
      labels: { 0: 'Off', 1: 'Basic', 2: 'High' },
      desc: (v) => v === 0 ? '<b class="pos">Cost 0 ₺</b> · No extra Tokens'
        : v === 1 ? '<b class="pos">+1 🪙/2 days (2+ staff)</b> · <b class="neg">-600 ₺ × tier/day</b>'
        : '<b class="pos">+1 🪙/day (2+ staff), Rep +1</b> · <b class="neg">-1.6K ₺ × tier/day</b>'
    },
    screening: {
      name: '🔍 Hiring Screening',
      labels: { 1: 'Fast (1 Act)', 2: 'Balanced (2)', 3: 'Strict (3)' },
      desc: (v) => v === 1 ? '<b class="pos">Cost 0 ₺</b> · <b class="neg">Only 1 intel action per interview</b>'
        : v === 2 ? '2 intel actions · <b class="neg">-400 ₺ × tier/day</b>'
        : '<b class="pos">3 intel actions!</b> · <b class="neg">-1.2K ₺ × tier/day</b>'
    },
    micromanage: {
      name: '👁️ Management Style',
      labels: { 1: 'Autonomous', 2: 'Balanced', 3: 'Micromanage' },
      desc: (v) => v === 1 ? '<b class="pos">Morale +2%</b> · <b class="neg">Revenue -5%, Boss -1</b>'
        : v === 2 ? 'Balanced oversight · Neutral effects'
        : '<b class="pos">Revenue +6%, Boss +2</b> · <b class="neg">Morale -4%, Drama +8% (harsh on Crunch!)</b>'
    },
    severancePol: {
      name: '🛡️ Job Security Contract',
      labels: { 1: 'At-Will (20%)', 2: 'Standard (35%)', 3: 'Protected (60%)' },
      desc: (v) => v === 1 ? '<b class="pos">Severance 20%</b> · <b class="neg">Firing hits -8 Morale, -3 Rep</b>'
        : v === 2 ? 'Standard 35% severance · -5 Morale on fire'
        : '<b class="pos">Firing only -1 Morale, +1 Rep, Quit -4%</b> · <b class="neg">Severance 60%</b>'
    },
    leave: {
      name: '🏖️ Leave Policy',
      labels: { 0: 'No leave', 1: 'Statutory', 2: 'Generous', 3: 'Unlimited' },
      desc: (v) => v === 0 ? '<b class="pos">Revenue +3%</b> · <b class="neg">Burnout +2/day, no days off allowed</b>'
        : v === 1 ? 'Statutory leave · No effect on burnout'
        : v === 2 ? '<b class="pos">Burnout -1/day</b> · <b class="neg">Revenue -4%</b>'
        : '<b class="pos">Burnout -3/day</b> · <b class="neg">Revenue -10%, Boss -1</b>'
    },
    promo: {
      name: '🏅 Promotion System',
      labels: { 1: 'Seniority', 2: 'Performance', 3: "Boss's Favorite" },
      desc: (v) => v === 1 ? 'Longest-serving goes first · <b class="pos">Quit -3%</b>'
        : v === 2 ? 'Best performer goes first · <b class="pos">Revenue +3%</b> · <b class="neg">Fights +5%</b>'
        : "Boss's favorite goes first · <b class=\"pos\">Boss +1/day, +4 per promotion</b> · <b class=\"neg\">Morale -2%, Team -4 per promotion</b>"
    }
  };

  // Exact string lookup for dynamic TR candidate summaries, quotes, clues, boss chats, contracts
  const PHRASE_EN = {
    '😰 Elleri titredi, cevabın yarısında soruyu unuttu.': '😰 Hands shaking, forgot the question halfway through.',
    '😳 Heyecandan kızardı, "bir daha sorar mısınız" dedi.': '😳 Blushed with nerves and asked to hear it again.',
    '📵 Eski müdür telefonu açmadı. Hakkın ve paran sende kaldı.': '📵 The ex-manager did not pick up. You keep the question and the money.',
    '🔒 Profilleri gizli, bir şey çıkmadı. Hakkın sende kaldı.': '🔒 Private profiles, nothing found. You keep the question.',
    // Summaries
    'Net CV · 3 canlı ciro projesi': 'Clean CV · 3 live revenue projects',
    'Sade profil · 7 yönetici referansı': 'Minimalist CV · 7 manager references',
    'Tutarlı rakamlar · Çalışan portföy': 'Consistent metrics · Live portfolio',
    '3 yılda terfi · Sıfır abartı': 'Promoted in 3 yrs · Zero fluff',
    'İstikrarlı geçmiş · Sürpriz yok': 'Steady track record · No surprises',
    '2.5 yıl tek firma · Düzenli': '2.5 yrs at one firm · Reliable',
    'Sade CV · Öğrenmeye açık': 'Simple CV · Eager to learn',
    'Standart ama güven veren profil': 'Standard but trustworthy profile',
    '18 ayda 4 şirket · Bol unvan': '4 companies in 18 mos · Heavy titles',
    '14 sertifika · 6 aydan uzun iş yok': '14 certificates · No tenure over 6 mos',
    'AI kokan CV · Sıfır somut rakam': 'AI-written CV · Zero concrete metrics',
    'Harika tasarım, içi biraz boş': 'Flashy layout, thin substance',
    'Yarım sayfa CV · Padel & Miami': 'Half-page CV · Padel & Miami',
    "Başvuru patron WhatsApp'ından geldi": 'CV forwarded from Boss WhatsApp',
    '3 ay deneyim · Müdür beklentisi': '3 mos experience · Expects Manager role',
    "Referans: 'Aile dostumuz'": "Reference: 'Family friend'",
    'Satış rekortmeni · 2 disiplin notu': 'Record closer · 2 HR warnings',
    'Ya şirketi sırtlar ya olay çıkarır': 'Will either carry the firm or blow it up',
    "Yüksek özgüven · 'Sonuç yoksa yarısı'": "Bold ego · 'Half pay if I miss target'",
    '1 büyük başarı, 1 büyük patlama': '1 huge win, 1 huge blowup',

    // Shared + extended intro lines (see candidateIntro)
    'Referans listesi hazır · Rakamlar açık': 'References ready · Numbers on the table',
    'Az iş değiştirmiş · Hep büyüterek çıkmış': 'Few job changes · Left each one bigger',
    'Geçen yılki hatamı da anlatayım mı?': 'Shall I walk you through last year\'s mistake too?',
    'Hedefi söyleyin, ölçmeyi ben kurarım.': 'Give me the goal, I\'ll set up the tracking.',
    '4 yıl aynı masa · Sıfır devamsızlık': '4 years, same desk · Zero absences',
    'Mütevazı CV · Eksiksiz evrak': 'Modest CV · Paperwork complete',
    'Servis var mı, ona göre plan yapayım.': 'Is there a shuttle? I\'ll plan around it.',
    'Abartmayayım, işimi bilirim.': 'I won\'t oversell it. I know my job.',
    'Her işte \'kurucu ekip\' · Hep ayrılmış': '\'Founding team\' everywhere · Always left',
    'LinkedIn\'de \'lider\', CV\'de stajyer': '\'Leader\' on LinkedIn, intern on the CV',
    'Benimle çalışmak bir ayrıcalık diyorlar.': 'People say working with me is a privilege.',
    'Eski ekibim bana yetişemedi, üzücü.': 'My old team couldn\'t keep up with me. Sad.',
    'CV yok · \'Babam anlatmıştır size\'': 'No CV · \'My dad must have told you\'',
    'Hobiler 2 sayfa · İş geçmişi 2 satır': '2 pages of hobbies · 2 lines of work',
    'Unvanım kartvizitte nasıl yazacak?': 'How will my title look on the business card?',
    'Bayramda patronla aynı masadaydık.': 'We sat at the boss\'s table over the holidays.',
    '3 ayda rekor · 4. ayda istifa': 'Record in 3 months · Quit in the 4th',
    'Müşteri bayılmış · Ekip bayılmamış': 'Clients loved them · The team did not',
    'Bana alan açın, gerisini izleyin.': 'Give me room and watch.',
    'Kural güzel de satış daha güzel.': 'Rules are nice. Sales are nicer.',
    'Tek sayfa CV · Fotoğraf vesikalık': 'One-page CV · Passport photo',
    '3 iş yeri · Tarihler tutuyor': '3 employers · Dates add up',
    'Excel \'ileri seviye\' · Herkes gibi': 'Excel \'advanced\' · Like everyone\'s',
    'İngilizce \'orta-iyi\' · Deneyip göreceğiz': 'English \'upper-intermediate\' · We\'ll see',
    'Kariyer molası var · Sebebi yazmıyor': 'Career break · No reason given',
    'CV düzgün · Ön yazı kopyala yapıştır': 'Tidy CV · Copy-paste cover letter',
    'İki referans · Biri telefonu açmıyor': 'Two references · One won\'t pick up',
    'Hobi: kamp, kahve, kişisel gelişim': 'Hobbies: camping, coffee, self-improvement',
    'Takım çalışmasına yatkın · Klasik cümle': '\'Team player\' · The classic line',
    'Son işi 1 yıl · Öncesi düzenli': 'Last job 1 year · Steady before that',
    'En zayıf yönüm? Fazla mükemmeliyetçiyim.': 'My weakness? I\'m too much of a perfectionist.',
    'Trafik vardı, kusura bakmayın.': 'Sorry, there was traffic.',
    'Beş yıl sonra kendimi burada görüyorum.': 'In five years I see myself right here.',
    'Uzaktan çalışma günü var mı acaba?': 'Any chance of remote days?',
    'Maaş konusunu sona bırakalım isterseniz.': 'Shall we leave salary for the end?',
    'Şirketinizi uzun zamandır takip ediyorum.': 'I\'ve followed your company for a long time.',
    'Çayınız güzelmiş, bu iyiye işaret.': 'Your tea is good. That\'s a good sign.',
    'Baskı altında çalışabilirim, İstanbul\'dayım.': 'I can work under pressure. I live in Istanbul.',
    'Hemen başlayabilirim, ihbar sürem yok.': 'I can start right away, no notice period.',
    'Eski iş yerimden ayrılmam karşılıklıydı.': 'Leaving my last job was mutual.',
    'Ekip nasıl, öğle yemeğine birlikte mi çıkılıyor?': 'What\'s the team like? Do you lunch together?',
    'Sorunuz var mı deyince hep takılıyorum.': 'I always freeze at \'any questions for us?\'',

    // Quotes
    'Süslü cümle sevmem, tabloya bakalım.': "Skip the buzzwords, let's check the numbers.",
    'Beklentiyi yazın, işi zamanında kapatırım.': 'Write down the scope, I deliver on time.',
    'Egoyla değil, sonuçla konuşurum.': 'Results talk, not ego.',
    'Sürecinizi önceden not ettim bile.': 'I already mapped out your funnel before coming.',
    'Mesaimde işimi temiz yaparım.': 'I do clean work during business hours.',
    'Sistemi gösterin, gerisini hallederim.': 'Show me the workflow, I got it from there.',
    'Büyük vaat vermem, iş bırakmam.': "I don't overpromise, I never drop the ball.",
    'Düzenli maaş, huzurlu ofis yeter.': 'Fair pay and a calm office are all I need.',
    'Vizyon koyarım, detay ekibin işi.': 'I set the vision; details are for juniors.',
    "10.30'dan önce toplantı koymayın.": 'No meetings before 10:30 AM, please.',
    'Eski yerler hızıma yetişemedi.': "My previous firms couldn't match my speed.",
    '6 ay kalıp kendi ajansımı kurarım.': "I'll stay 6 months then launch my own agency.",
    'Mülakat formalite diye biliyorum?': 'I heard this interview is just a formality?',
    'Sabah erken mesaj atılmasa süper.': 'Great as long as there are no early texts.',
    'Cam kenarı masa + otopark isterim.': "I'll need a window desk plus VIP parking.",
    'Hedefi yazın, kural dayatmayın.': 'Give me the target, not micro-rules.',
    'Yavaş biriyle aynı masada tartışırım.': "I'll clash with anyone working slow.",
    '15 günde görürsünüz, yoksa giderim.': "Give me 15 days; if I don't crush it, I leave.",
    'Büyümek için benim gibi biri lazım.': 'If you want growth, you need someone like me.',

    // Clues
    '🤝 Sorunsuz ayrılmış (şirket küçülmeye gitmiş).': '🤝 Left cleanly (company downsizing).',
    '📈 Daha büyük sorumluluk aradığı için veda etmiş.': '📈 Left seeking bigger ownership.',
    '⚖️ Eski yöneticisiyle ürün yönünde fikir ayrılığı yaşamış.': '⚖️ Disagreed with former manager on product direction.',
    '⚡ Rakam + gerçek vaka vererek soruyu net çözdü.': '⚡ Solved the case crisply with real numbers.',
    '🎯 Eksik veriyle bile mantıklı tahmin modeli kurdu.': '🎯 Built a sharp estimate even with partial data.',
    '🛠️ Geçmiş hatasını ve nasıl düzelttiğini açıkça anlattı.': '🛠️ Shared a past mistake and exact fix transparently.',
    "⭐ Müdür: 'Kaçırma, bütçemiz yetmediği için gitti.'": "⭐ Ex-Boss: 'Hire them; we only lost them on budget.'",
    "🌟 Müdür: 'Tek başına 2 kişilik kriz çözerdi.'": "🌟 Ex-Boss: 'Handled 2 people’s crisis workload solo.'",
    "📞 Müdür: 'Çok iyi ama vasat ekibe sabrı azdır.'": "📞 Ex-Boss: 'Brilliant, but low patience for mediocrity.'",
    '✅ Sektörde sessiz ama işiyle çok sağlam biliniyor.': '✅ Quiet online, respected across the industry.',
    '🏅 Eski ekip arkadaşlarından 6 organik tavsiye notu var.': '🏅 6 genuine recommendations from past teammates.',
    '🔍 Neredeyse hiç paylaşım yapmamış, sade profil.': '🔍 Barely posts online — very low-key profile.',
    '🚌 Sadece yol (metrobüs + aktarma) çok yormuş.': '🚌 Only left due to a brutal 2-hour commute.',
    '🧭 Eski şirket şehir dışına taşınınca ayrılmış.': '🧭 Left when previous firm relocated.',
    '⚖️ Zam dönemi anlaşamayıp sessizce çıkmış.': '⚖️ Left quietly after a salary review impasse.',
    '👌 Temel sağlam, işi hatasız ve zamanında çıkarır.': '👌 Solid fundamentals; delivers clean work on time.',
    '📋 Standart çözüm verdi; parlak değil ama güvenilir.': '📋 Textbook answer — not flashy, but dependable.',
    '🧩 Takım içi teslim akışını çok iyi tarif etti.': '🧩 Described team handoff workflows clearly.',
    "😊 Müdür: 'Kafanı hiç ağrıtmaz, sözünde durur.'": "😊 Ex-Boss: 'Zero headaches, always keeps commitments.'",
    "👍 Müdür: 'Sürpriz yapmaz, ne verirsen bitirir.'": "👍 Ex-Boss: 'No drama; finishes everything assigned.'",
    "📞 Müdür: 'İnisiyatiften çok net görev sever.'": "📞 Ex-Boss: 'Prefers clear tasks over ambiguity.'",
    '✅ Sakin, dramadan uzak, düzenli profil.': '✅ Calm, drama-free, consistent online presence.',
    '🔎 Sadece sektör yazılarını beğeniyor, sıfır polemik.': '🔎 Only likes industry posts, zero online arguments.',
    '🤝 Eski iş yerinden hâlâ güzel yorumlar alıyor.': '🤝 Still gets warm comments from old coworkers.',
    "🚩 'Eski müdür fikirlerimi kıskanıyordu!'": "🚩 'My old boss was jealous of my ideas!'",
    "🚩 'Ekibin tamamı çok amatördü, dayanamadım.'": "🚩 'Everyone there was an amateur, I couldn't take it.'",
    "⚖️ 'Kültür uyuşmadı' dedi ama detay vermekten kaçındı.": "⚖️ Said 'culture mismatch' but dodged details.",
    '👀 Soruyu geçiştirip 6 tane İngilizce moda kelime attı.': '👀 Dodged the question using 6 trendy buzzwords.',
    '🎭 Sunumu iyi ama uygulama sorusunda bocaladı.': '🎭 Polished pitch, stumbled on hands-on execution.',
    '⚡ Teknik soruyu doğru bildi, fakat üslubu epey kibirli.': '⚡ Nailed the technical case, though very arrogant.',
    "🔥 Müdür: '3 haftada ofisi ikiye böldü.'": "🔥 Ex-Boss: 'Split the office in two within 3 weeks.'",
    "🚫 Müdür: 'İşi başkasına yıkıp sunuma kendi çıkardı.'": "🚫 Ex-Boss: 'Dumped work on others and took all credit.'",
    "⚠️ Müdür: 'İyi başlar ama 1 ayda tüm ekibi gerer.'": "⚠️ Ex-Boss: 'Starts strong, stresses everyone out in a month.'",
    "⚠️ X'te eski iş yerlerini isim vermeden sürekli gömüyor.": '⚠️ Constantly subtweets past employers on X.',
    "🚩 LinkedIn'de 'toksik patronlar' temalı uzun linç serisi var.": "🚩 Has a long 'toxic bosses' rant thread on LinkedIn.",
    '📱 Profil çok parlak ama eski ekip arkadaşları takip etmiyor.': '📱 Flashy profile, yet none of their old peers follow them.',
    "🚩 'Günlük iş verince sıkıldım, strateji bekliyordum.'": "🚩 'Routine tasks bored me; I expected strategy.'",
    "🏖️ 'Yazın Bodrum'dan çalışmama izin vermediler.'": "🏖️ 'They wouldn't let me work from Bodrum all summer.'",
    "⚖️ 'Aile işinde biraz takıldım, şimdi piyasa göreyim.'": "⚖️ 'Helped the family business, now trying the market.'",
    "😅 'Bunu stajyere veya ChatGPT'ye yaptırırız ya.'": "😅 'We can just have an intern or AI do that.'",
    '🤷 Temel kavramı karıştırdı, gülüp konuyu değiştirdi.': '🤷 Mixed up a basic concept and laughed it off.',
    '💬 Ezber bir cevap verdi ama hiç saha tecrübesi yok.': '💬 Recited a textbook line with zero real experience.',
    "🔇 Eski müdür 5 sn sustu: 'Sana kolay gelsin.'": "🔇 Former boss paused 5 seconds: 'Good luck to you.'",
    "😬 'İyi çocuk da saat 11'den önce hiç görmedik.'": "😬 'Nice kid, never showed up before 11 AM.'",
    '📞 Referans numarası doğrudan ailenin aile dostu çıktı.': '📞 Reference number turned out to be a family friend.',
    '🤝 Çevresi gerçekten geniş, VIP masalarda tanınıyor.': '🤝 Huge VIP network — knows major clients.',
    '📸 Story\'ler full tatil ve kulüp; iş paylaşımı yok.': '📸 Pure vacation & club stories; zero work content.',
    "⚠️ Geçen ay 'ofis hayatı bana göre değil' yazmış.": "⚠️ Posted 'office life isn't for me' last month.",
    "⚠️ 'Hızlı söz verdim, muhasebe gerildi.'": "⚠️ 'I made fast promises and finance panicked.'",
    "⚖️ 'Bürokrasi beni boğdu, kendi kararımı aldım.'": "⚖️ 'Red tape choked me, so I went rogue.'",
    "🔥 'Toplantıda üstümle sert tartışınca ayrıldım.'": "🔥 'Left after a heated argument with my director.'",
    '🔥 Canlı vakada şimdiye kadarki en hızlı çözüm!': '🔥 Fastest live-case solution you have ever seen!',
    '⚡ Agresif ama doğrudan ciro getiren fikir üretti.': '⚡ Aggressive pitch that directly drives revenue.',
    '🎲 Riskli kısa yol önerdi; tutarsa büyük kazandırır.': '🎲 Proposed a risky shortcut — huge upside if it lands.',
    "😬 'Para kazandırır ama ekibe çok sert çıkabiliyor.'": "😬 'Brings in cash, but snaps harshly at teammates.'",
    "⚖️ 'Doğru yönetirsen yıldız, boş bırakırsan bomba.'": "⚖️ 'Manage tightly and they shine; leave loose and they explode.'",
    "💥 'Tek başına çeyrek hedefini kapattı, sonra kavga etti.'": "💥 'Hit quarterly target solo, then started a huge fight.'",
    '⭐ Sektörde sonuçlarıyla biliniyor, takipçisi yüksek.': '⭐ Famous in the industry for raw results.',
    '⚠️ Yorumlarda sert tartışmalara girmekten çekinmiyor.': '⚠️ Frequently gets into heated debates in comments.',
    '🚀 Eski müşterileri seviyor, eski iş arkadaşları bölünmüş.': '🚀 Former clients love them; ex-coworkers are split.',

    // Contracts
    '1 yeni çalışan işe al': 'Hire 1 new employee',
    'Takım moralini %78 yap': 'Reach 78% team morale',
    'Patron memnuniyetini %78 yap': 'Reach 78% boss approval',
    'Şirket itibarını %72 yap': 'Reach 72% company reputation',
    'Takım moralini yüksek tut (3g · 2+ kişi)': 'Keep team morale high (3 days · 2+ staff)',
    'Takım moralini yüksek tut (3 gün · 2+ kişi)': 'Keep team morale high (3 days · 2+ staff)',
    'Patron memnuniyetini %76 tut (3g · 2+ kişi)': 'Keep boss approval at 76% (3 days · 2+ staff)',
    'Patron memnuniyetini %76 tut (3 gün · 2+ kişi)': 'Keep boss approval at 76% (3 days · 2+ staff)',
    'Şirket itibarını yükselt (3g · 2+ kişi)': 'Raise company reputation (3 days · 2+ staff)',
    'Şirket itibarını yükselt (3 gün · 2+ kişi)': 'Raise company reputation (3 days · 2+ staff)'
  };

  const BOSS_CHAT_EN = {
    budget_cut: {
      tag: 'Budget',
      msg: 'Let me be blunt: finance just showed me red numbers. If cash does not grow, we cannot keep this floor. Where do we cut?',
      replies: [
        { text: 'Trim wasted office subscriptions, protect the core team.', sub: '+12K / +Boss', react: 'Smart. Let us audit subscriptions.' },
        { text: 'We do not need cuts — sales needs fresh blood.', sub: '+16K Advance / Risk', react: 'Fine, I expect a return on this advance.' },
        { text: 'Give me one week to turn the pipeline around.', sub: '+Team / -Boss', react: 'One week — it is on my calendar.' }
      ]
    },
    late_night: {
      tag: 'Tempo',
      msg: 'I stopped by at 11 PM last night and the office was empty. Our rivals work weekends, you know.',
      replies: [
        { text: 'Output is measured by results, not late hours, {BOSS}.', sub: '+Team / -Boss', react: 'Alright, let the scoreboard speak then.' },
        { text: 'Fair point — we will push tempo harder this week.', sub: '+Boss / -Team', react: 'Now we are talking! Report back next week.' },
        { text: 'Sure, let us back it with bonuses and dinner (-10K).', sub: '+Boss / +Team', react: 'Deal, pizza and bonus are on me.' }
      ]
    },
    nephew_kaan: {
      tag: 'Nepotism · Family',
      msg: 'My nephew Kaan texted me saying HR is stalling him. Give me a straight answer so I am not embarrassed at family dinner.',
      replies: [
        { text: 'We hire on merit — nepotism hurts our reputation.', sub: '+Rep / -Boss', react: 'Fine… I will explain it at dinner tonight.' },
        { text: 'Give him a trial week so you can see for yourself.', sub: '+Boss / -Team', react: 'Great! He will drop by Monday around 11.' },
        { text: 'Put him on a part-time external retainer (-12K).', sub: '+Boss / Balanced', react: 'Clever move — keeps peace at home and work.' }
      ]
    },
    eniste_serkan: {
      tag: 'Nepotism · Family',
      msg: 'My brother-in-law Serkan says he has 30K Reels followers and knows social media inside out. Should we give him a desk?',
      replies: [
        { text: 'Ask for his portfolio and run our standard test.', sub: '+Rep / +Team', react: 'Hope he passes, or my sister will never let it go.' },
        { text: 'Offer a 1-month freelance project (-9K).', sub: '+Boss / Balanced', react: 'Smart — low risk and keeps family happy.' },
        { text: 'This is an agency, not a family group. Hard pass.', sub: '+Team / -Boss', react: 'Ouch, tonight’s dinner is going to be rough…' }
      ]
    },
    dunur_ilayda: {
      tag: 'Nepotism · VIP',
      msg: 'My in-law’s daughter Ilayda just returned from London. She wants to start as "Head of Vibes", not junior. Thoughts?',
      replies: [
        { text: 'The team will revolt at that title — intern only.', sub: '+Rep / -Boss', react: 'Hard to break to them, but you are right.' },
        { text: 'Invent a small title near the exec desk (-11K).', sub: '+Boss / -Team', react: 'You just saved my skin!' },
        { text: 'List her as an external advisor (-7K / +1🪙).', sub: '-7K / +1🪙', react: 'Clever — at least the floor stays calm.' }
      ]
    },
    golf_cousin: {
      tag: 'Nepotism · Club',
      msg: 'At golf this weekend the club president kept praising his cousin. Asked if HR could invite him for coffee.',
      replies: [
        { text: 'Invite him for coffee, but decide strictly on merit.', sub: '+Rep / +Boss', react: 'Top-notch diplomacy.' },
        { text: 'Politely decline — no open roles right now.', sub: '+Team / -Boss', react: 'Awkward at the club, but understood.' },
        { text: 'Fast-track him as a VIP candidate (-8K).', sub: '+Boss / +1🪙', react: 'Worth it if they bring us a flagship client.' }
      ]
    },
    site_manager_son: {
      tag: 'Nepotism · Local',
      msg: 'Our building manager brought his son with no CV. Says "we take care of your building, help the kid out."',
      replies: [
        { text: 'Ops internship under strict rules (-6K).', sub: '+Boss / +1🪙', react: 'Maybe our parking issue finally gets fixed.' },
        { text: 'Do a short coaching chat and refer him elsewhere.', sub: '+Rep / +Team', react: 'Cleanest way to handle it.' },
        { text: 'No open spots — turn them away politely.', sub: '+Team / -Boss', react: 'Okay, do not blame me if parking cards break.' }
      ]
    },
    linkedin_leak: {
      tag: 'PR Crisis',
      msg: 'An ex-employee posted on LinkedIn claiming "salaries are late and the coffee machine is broken." How do we respond?',
      replies: [
        { text: 'Publish a transparent response & team perks (-8K).', sub: '+Rep / +Team', react: 'Bold and honest. Let us see how it lands.' },
        { text: 'Send a legal takedown notice immediately.', sub: '+Boss / -Rep', react: 'Emailing legal right now.' },
        { text: 'Fix internal issues first; reputation follows.', sub: '+1🪙 / +Team', react: 'Right call. I will get the coffee machine fixed.' }
      ]
    },
    maslak_client: {
      tag: 'Big Pitch',
      msg: 'A major Maslak client wants an in-person pitch. Is the team ready or will they beg for Zoom again?',
      replies: [
        { text: 'I will bring our top 2 performers myself.', sub: '+14K / +Boss', react: 'Love the initiative! Keep me posted.' },
        { text: 'Fund a pro pitch deck first (-10K).', sub: '+Rep / +1🪙', react: 'Approved — make it sharp.' },
        { text: 'Do not overload staff; finish current deliverables.', sub: '+Team / -Boss', react: 'Might miss the deal, your call.' }
      ]
    },
    remote_war: {
      tag: 'Culture',
      msg: 'A manager emailed saying remote workers nap at noon and wants 5 days in-office. What do we do before chaos hits?',
      replies: [
        { text: 'Keep hybrid and measure real deliverables.', sub: '+Team / +Rep', react: 'Smart — fire extinguished.' },
        { text: 'Mandate 4 days in-office; discipline matters.', sub: '+Boss / -Team', react: 'That gives me peace of mind.' },
        { text: 'Run a transparent team pulse survey (+1🪙).', sub: '+Rep / +1🪙', react: 'That is how a modern company operates.' }
      ]
    },
    coffee_crisis: {
      tag: 'Office Comedy',
      msg: 'Accounting nearly fainted at the coffee bean invoice. "Are they drinking espresso or liquid gold?"',
      replies: [
        { text: 'Do not touch the coffee — it fuels the agency!', sub: '+Team / -5K', react: 'Fine, fine, we cannot risk a dev mutiny.' },
        { text: 'Switch to a cheaper brand and pocket savings.', sub: '+7K / -Team', react: 'Accounting will weep tears of joy.' },
        { text: 'Negotiate a wholesale bean deal (+1🪙).', sub: '+1🪙 / +Boss', react: 'Solution-oriented HR right there!' }
      ]
    },
    poach_alert: {
      tag: 'Competitor',
      msg: 'The rival agency across the plaza mass-messaged our team on LinkedIn! Several people look distracted.',
      replies: [
        { text: 'Roll out a quick retention bonus & lunch (-11K).', sub: '+Team / +Rep', react: 'Timely intervention.' },
        { text: 'Hold 1-on-1 career path talks (+2🪙).', sub: '+2🪙 / +Team', react: 'Selling a future beats just cash.' },
        { text: 'Whoever wants to leave can go.', sub: '+Boss / -Team', react: 'Tough stance, crystal clear.' }
      ]
    },
    boss_mood_party: {
      tag: 'Team',
      msg: 'I am in a great mood today! Want a Friday team outing or should we stash the cash?',
      replies: [
        { text: 'Bosphorus breakfast for everyone (-9K).', sub: '+Team / +Rep', react: 'Awesome — simit for the seagulls too!' },
        { text: 'Keep the cash for expansion.', sub: '+10K / +Boss', react: 'Wise move — we celebrate after scaling.' },
        { text: 'Host a skill workshop (+2🪙).', sub: '+2🪙 / -6K', react: 'Fun and productive.' }
      ]
    },
    salary_rumor: {
      tag: 'Internal Crisis',
      msg: 'Someone accidentally uploaded payroll sheets to shared Drive. Everyone saw everyone else’s salary!',
      replies: [
        { text: 'Address it transparently and fix unfair gaps (-12K).', sub: '+Team / +Rep', react: 'Masterful crisis management.' },
        { text: 'Lock the folder quietly and say nothing.', sub: '+Boss / -Team', react: 'Pray nobody took screenshots.' },
        { text: 'Publish clear salary bands today (+1🪙).', sub: '+Rep / +1🪙', react: 'Super professional reflex.' }
      ]
    },
    fu_kaan_trial: {
      tag: 'Follow-up · Family',
      msg: 'Kaan’s trial week ended. Be honest: I heard he made interns fetch coffee and left early… what now?',
      replies: [
        { text: 'Part ways professionally; team peace comes first.', sub: '+Team / +Rep', react: 'You are right… I will find him another gig.' },
        { text: 'Give him light tasks near you (-12K).', sub: '+Boss / -Team', react: 'Thanks, my home life stays peaceful.' },
        { text: 'Put him in a training track (-8K).', sub: 'Balanced / +1🪙', react: 'Not bad — one more shot.' }
      ]
    },
    fu_kaan_refused: {
      tag: 'Follow-up · Family',
      msg: 'My spouse is still grumbling about Kaan… yet honestly, the team respects your backbone.',
      replies: [
        { text: 'Fair hiring always grows the company.', sub: '+Boss / +Rep', react: 'Sometimes tough calls are the right ones.' },
        { text: 'Arrange external career coaching for him (-5K).', sub: '-5K / +Boss', react: 'Classy gesture — makes dinner easier.' },
        { text: 'Close the chapter and focus on revenue.', sub: '+15K Focus', react: 'Agreed, back to business.' }
      ]
    },
    fu_maslak_pitch: {
      tag: 'Follow-up · Big Pitch',
      msg: 'The big Maslak client just called! They loved the pitch, but want extra speed in month one.',
      replies: [
        { text: 'Sign the contract right now! (+48K)', sub: '+48K / +3🪙', react: 'That is my HR team! Huge win!' },
        { text: 'Sign only with a realistic timeline (+28K).', sub: '+28K / +Team', react: 'Clean, sustainable deal.' },
        { text: 'Team is tired — quote high to filter.', sub: '+Rep / +Team', react: 'Saying no can pay off too.' }
      ]
    },
    fu_linkedin_pr: {
      tag: 'Follow-up · PR',
      msg: 'Your transparent LinkedIn post hit 85K views! Top talent across the industry is messaging us.',
      replies: [
        { text: 'Double down on employer branding (-10K).', sub: '+Rep / +4🪙', react: 'Smart move — everyone knows our name now.' },
        { text: 'Fast-track interviews with inbound leads (+15K).', sub: '+15K / +2🪙', react: 'Practical and profitable.' },
        { text: 'Celebrate with the team (-6K).', sub: '+Team / +Boss', react: 'Well deserved!' }
      ]
    },
    fu_crunch_promise: {
      tag: 'Follow-up · Tempo',
      msg: 'Numbers improved after the tempo push, but the team looks drained. How do we proceed?',
      replies: [
        { text: 'Return to normal pace and reward them (-10K).', sub: '+Team / +Rep', react: 'Good call, let us stay sustainable.' },
        { text: 'Push one more week to lock target.', sub: '+32K / -Team', react: 'Cash looks great, watch for burnout.' },
        { text: 'Hire part-time freelance help (-14K).', sub: 'Balanced / +Boss', react: 'Smart way to split the load.' }
      ]
    },
    fu_sales_bet: {
      tag: 'Follow-up · Budget',
      msg: 'Your sales advance bet paid off! Two new clients paid invoices early.',
      replies: [
        { text: 'Bank the profit and grow carefully.', sub: '+35K / +Boss', react: 'Took a risk and nailed it.' },
        { text: 'Share a bonus with the team (-8K).', sub: '+Team / +Rep', react: 'Loyalty is the best investment.' },
        { text: 'Reinvest to expand across Istanbul!', sub: '+20K / +3🪙', react: 'Love the ambition.' }
      ]
    }
  };

  let curLang = 'tr';
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'tr') curLang = saved;
  } catch {}
  document.documentElement.lang = curLang;

  function getLang() { return curLang; }
  function setLang(lang) {
    curLang = lang === 'en' ? 'en' : 'tr';
    try { localStorage.setItem(LANG_KEY, curLang); } catch {}
    document.documentElement.lang = curLang;
  }

  function t(key, vars) {
    const dict = UI[curLang] || UI.tr;
    let s = dict[key] !== undefined ? dict[key] : (UI.tr[key] || key);
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        s = s.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      });
    }
    return s;
  }

  function trRole(role, lang = curLang) {
    return lang === 'en' ? (ROLE_EN[role] || role) : role;
  }

  function trTitle(title) {
    return curLang === 'en' ? (TITLE_EN[title] || title) : title;
  }

  function trPhrase(text, bossFirstName, bossGender) {
    if (curLang !== 'en' || !text) return text;
    if (PHRASE_EN[text]) return PHRASE_EN[text];
    if (text.includes('Amca ile dün konuştuk bile.') || text.includes('Teyze ile dün konuştuk bile.')) {
      const kin = bossGender === 'f' ? 'Aunt' : 'Uncle';
      return `I already chatted with ${kin} ${bossFirstName || 'Haluk'} yesterday.`;
    }
    return text;
  }

  function trOffice(o) {
    if (o && o.id && window.ISTANBUL) {
      return window.ISTANBUL.buildOfficeObj(o.id, curLang);
    }
    if (curLang !== 'en') return o;
    const ov = OFFICE_EN[o.lv];
    return ov ? { ...o, name: ov.name, short: ov.short || o.short, desc: ov.desc } : o;
  }

  function trBoss(b) {
    if (curLang !== 'en') return b;
    const ov = BOSS_EN[b.id];
    return ov ? { ...b, title: ov.title, perk: ov.perk } : b;
  }

  function trUpgrade(u) {
    if (curLang !== 'en') return u;
    const ov = UPGRADE_EN[u.id];
    return ov ? { ...u, name: ov.name, desc: ov.desc } : u;
  }

  function trPolicy(def) {
    if (curLang !== 'en') return def;
    const ov = POLICY_EN[def.key];
    return ov ? { ...def, name: ov.name, labels: ov.labels, desc: ov.desc } : def;
  }

  function trBossChat(chat) {
    if (curLang !== 'en' || !chat) return chat;
    const ov = BOSS_CHAT_EN[chat.id];
    if (!ov) return chat;
    return {
      ...chat,
      tag: ov.tag,
      msg: ov.msg,
      replies: chat.replies.map((r, i) => ov.replies[i] ? { ...r, ...ov.replies[i] } : r)
    };
  }

  function applyStaticDOM() {
    document.title = t('appTitle');
    const setHtml = (id, key) => { const el = document.getElementById(id); if (el) el.innerHTML = t(key); };
    const setTxt = (id, key) => { const el = document.getElementById(id); if (el) el.textContent = t(key); };
    setHtml('brand-main', 'brandHtml');
    setHtml('brand-map', 'brandMapHtml');
    setHtml('brand-boss', 'brandBossHtml');
    setTxt('map-sub', 'mapSub');
    setTxt('boss-select-sub', 'bossSelectSub');
    setTxt('btn-map-top', 'btnMap');
    setTxt('btn-map-daily', 'btnDaily');
    setTxt('btn-map-boss', 'btnBoss');
    const sfxEl = document.getElementById('btn-sfx');
    if (sfxEl) { sfxEl.title = t('ariaSfx'); sfxEl.setAttribute('aria-label', t('ariaSfx')); }
    const motEl = document.getElementById('btn-motion');
    if (motEl) { motEl.title = t('ariaMotion'); motEl.setAttribute('aria-label', t('ariaMotion')); }
    setTxt('lbl-swipe-hint', 'swipeHint');
    setTxt('btn-consultant', 'btnConsultant');
    setTxt('lbl-sec-ach', 'secAchievements');
    setTxt('career-title', 'careerReportTitle');
    setTxt('btn-continue-endless', 'btnContinueEndless');
    setTxt('btn-copy-career', 'btnCopyCareer');
    setTxt('btn-career-restart', 'btnCareerRestart');
    setTxt('btn-boss-back', 'btnBossBack');
    setHtml('splash-logo', 'splashTitle');
    setTxt('splash-sub', 'splashSub');
    setTxt('splash-tagline', 'splashTagline');
    setTxt('splash-daily-btn', 'splashDaily');
    setTxt('splash-new-btn', 'splashNewCareer');
    setTxt('sp-pill-1', 'splashPill1');
    setTxt('sp-pill-2', 'splashPill2');
    setTxt('sp-pill-3', 'splashPill3');
    setTxt('sp-pill-4', 'splashPill4');
    setHtml('brand-starter', 'starterTitle');
    setTxt('starter-sub', 'starterSub');
    setTxt('btn-starter-start', 'btnStarterStart');
    setTxt('btn-boss-loan', 'btnBossLoan');
    setTxt('pcat-all', 'polCatAll');
    setTxt('pcat-team', 'polCatTeam');
    setTxt('pcat-fin', 'polCatFin');
    setTxt('pcat-hr', 'polCatHR');
    setTxt('mtab-0', 'mapAll');
    setTxt('lbl-stat-budget', 'statBudget');
    setTxt('lbl-stat-boss', 'statBoss');
    setTxt('lbl-stat-team', 'statTeam');
    setTxt('lbl-stat-tokens', 'statTokens');
    setTxt('lbl-tab-hire', 'tabHire');
    setTxt('lbl-tab-team-word', 'tabTeam');
    setTxt('lbl-tab-walk', 'tabWalk');
    setTxt('lbl-tab-policy', 'tabPolicy');
    setTxt('lbl-tab-boss', 'tabBoss');
    setTxt('lbl-tab-office', 'tabOffice');
    setTxt('lbl-rad-perf', 'radPerf');
    setTxt('lbl-rad-fit', 'radFit');
    setTxt('lbl-rad-risk', 'radRisk');
    setTxt('lbl-sec-interview', 'secInterview');
    setTxt('lbl-q1', 'btnQ1');
    setTxt('lbl-q2', 'btnQ2');
    setTxt('lbl-ref', 'btnRef');
    setTxt('lbl-social', 'btnSocial');
    setTxt('lbl-sec-offer', 'secOffer');
    setTxt('off-low', 'offLowBtn');
    setTxt('off-fair', 'offFairBtn');
    setTxt('off-high', 'offHighBtn');
    setTxt('o3d-hint', 'walkHint');
    setTxt('lbl-sec-walk', 'secWalkInspect');
    setTxt('btn-walk-warn', 'btnWalkWarn');
    setTxt('btn-walk-praise', 'btnWalkPraise');
    setTxt('lbl-sec-forecast', 'secForecast');
    setTxt('lbl-fc-net', 'fcNet');
    setTxt('lbl-fc-morale', 'fcMorale');
    setTxt('lbl-fc-fight', 'fcFight');
    setTxt('lbl-fc-quit', 'fcQuit');
    setTxt('lbl-sec-boss-reply', 'secBossReply');
    setTxt('lbl-sec-boss-daily', 'secBossDaily');
    setTxt('btn-boss-budget', 'btnBossBudget');
    setTxt('btn-boss-party', 'btnBossParty');
    setTxt('lbl-sec-cur-office', 'secCurOffice');
    setTxt('lbl-sec-upgrades', 'secUpgrades');
    setTxt('lbl-sec-decor', 'secDecor');
    setTxt('lbl-sec-records', 'secRecords');
    setTxt('lbl-rec-days', 'recDays');
    setTxt('lbl-rec-hf', 'recHF');
    setTxt('lbl-rec-rep', 'recRep');
    setTxt('lbl-rec-max', 'recMax');
    setTxt('btn-reset-save', 'btnReset');
    setTxt('lbl-btn-reject', 'btnReject');
    setTxt('lbl-btn-reject-sub', 'btnRejectSub');
    setTxt('lbl-btn-skip', 'btnSkip');
    setTxt('lbl-btn-skip-sub', 'btnSkipSub');
    setTxt('lbl-btn-hire', 'btnHire');
    setTxt('lbl-side-eu', 'sideEu');
    setTxt('lbl-side-as', 'sideAs');
    setTxt('svg-lbl-bosphorus', 'bosphorus');
    setTxt('svg-lbl-marmara', 'marmara');
    setTxt('diff-easy', 'diffEasy');
    setTxt('diff-normal', 'diffNormal');
    setTxt('diff-hard', 'diffHard');
    setTxt('btn-start-boss', 'btnStartBoss');
    setTxt('m-title', 'gameOverTitle');
    setTxt('btn-restart-game', 'btnRestart');
    setTxt('promo-opt1', 'promoOpt1');
    setTxt('promo-opt1-sub', 'promoOpt1Sub');
    setTxt('promo-opt2', 'promoOpt2');
    setTxt('promo-opt2-sub', 'promoOpt2Sub');
    setTxt('promo-opt3', 'promoOpt3');
    setTxt('promo-opt3-sub', 'promoOpt3Sub');
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      btn.textContent = curLang === 'tr' ? 'EN' : 'TR';
    });
  }

  window.I18N = {
    getLang, setLang, t,
    trRole, trTitle, trPhrase, trOffice, trBoss, trUpgrade, trPolicy, trBossChat,
    applyStaticDOM
  };
})();
