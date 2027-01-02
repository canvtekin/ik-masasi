(function () {
  // Random office events, special days and client jobs. Data only: index.html runs them.
  // Effects: money is in thousands and grows with the office tier, the rest are plain points.
  // `win`/`lose` with `chance` is a gamble. Labels are built from these numbers, so they never disagree.
  // {e} = the employee in the event; {e:i} {e:in} {e:de} add the Turkish suffix.
  const SCALE = [1, 1, 1.5, 2.2, 3.2, 4.6, 6.5];

  const RANDOM = [
    { id: 'fire', icon: '🔥', alarm: true, tr: ['Ofiste yangın çıktı!', 'Mutfaktaki tost makinesi alev aldı, duman her yerde.'], en: ['Fire in the office!', 'The kitchen toaster went up in flames and there is smoke everywhere.'],
      a: { tr: '🧯 Tüple söndür', en: '🧯 Grab the extinguisher', chance: 70, win: { team: 6, boss: 2 }, lose: { money: -11, team: -3 } },
      b: { tr: '🚒 İtfaiyeyi çağır', en: '🚒 Call the fire brigade', d: { money: -4, rep: 1 } } },
    { id: 'power', icon: '🔌', tr: ['Elektrikler kesildi', 'Bütün mahallede elektrik yok, ne zaman geleceği belli değil.'], en: ['Power cut', 'The whole neighbourhood is dark and nobody knows for how long.'],
      a: { tr: '⚙️ Jeneratör kirala', en: '⚙️ Rent a generator', d: { money: -4, boss: 3 } },
      b: { tr: '🏠 Herkesi eve yolla', en: '🏠 Send everyone home', d: { team: 5, boss: -4 } } },
    { id: 'flood', icon: '💧', alarm: true, tr: ['Tavandan su akıyor!', 'Üst kattaki boru patladı, su bilgisayarlara doğru geliyor.'], en: ['Water from the ceiling!', 'A pipe burst upstairs and the water is heading for the computers.'],
      a: { tr: '🔧 Acil tesisatçı', en: '🔧 Emergency plumber', d: { money: -5, team: 2 } },
      b: { tr: '🪣 Kova koy, bekle', en: '🪣 Put a bucket and wait', chance: 50, win: { money: 0 }, lose: { money: -12 } } },
    { id: 'audit', icon: '🗂️', tr: ['SGK denetimi kapıda', 'Müfettiş geldi, bütün çalışanların evrakını istiyor.'], en: ['Labour inspection', 'An inspector is at the door and wants everybody\'s paperwork.'],
      a: { tr: '📚 Ekiple evrakı topla', en: '📚 Sort the files together', d: { team: -4, rep: 4 } },
      b: { tr: '☕ Çay ikram et, şansını dene', en: '☕ Offer tea and hope', chance: 55, win: { rep: 3, boss: 3 }, lose: { money: -11 } } },
    { id: 'theft', icon: '💻', tr: ['Dizüstü bilgisayar çalındı', 'Sabah geldiniz, {e:in} bilgisayarı yerinde yok.'], en: ['A laptop is gone', 'You came in this morning and {e}\'s laptop was missing.'],
      a: { tr: '🛒 Hemen yenisini al', en: '🛒 Buy a new one now', d: { money: -7, team: 4 } },
      b: { tr: '🧓 Depodaki eskiyle idare et', en: '🧓 Use the old one', d: { team: -5 } } },
    { id: 'viral', icon: '📱', tr: ['Ofis videosu patladı', '{e} ofiste video çekmiş, bir gecede yüz binler izlemiş.'], en: ['The office went viral', '{e} filmed the office and hundreds of thousands watched overnight.'],
      a: { tr: '🚀 Şirketten de paylaş', en: '🚀 Share it officially', chance: 65, win: { rep: 7, token: 1 }, lose: { rep: -4, boss: -3 } },
      b: { tr: '🗑️ Kaldırmasını iste', en: '🗑️ Ask to take it down', d: { team: -4, boss: 3 } } },
    { id: 'cat', icon: '🐈', tr: ['Ofise kedi girdi', 'Sokak kedisi toplantı masasına yerleşti, kalkmaya niyeti yok.'], en: ['A cat moved in', 'A street cat took over the meeting table and will not leave.'],
      a: { tr: '🥣 Mama al, kalsın', en: '🥣 Buy food, let it stay', d: { money: -2, team: 7, boss: -2 } },
      b: { tr: '🏡 Ona yuva bul', en: '🏡 Find it a home', d: { money: -1, rep: 2 } } },
    { id: 'food', icon: '🥴', tr: ['Öğle yemeği dokundu', 'Dünkü lahmacundan sonra yarım ofisin midesi bozuk.'], en: ['Lunch went wrong', 'Half the office feels sick after yesterday\'s lahmacun.'],
      a: { tr: '🩺 Doktor getir, dinlendir', en: '🩺 Get a doctor, let them rest', d: { money: -5, team: 5 } },
      b: { tr: '🍋 Limonlu soda, devam', en: '🍋 Lemon soda, carry on', d: { team: -6, boss: 2 } } },
    { id: 'net', icon: '📡', tr: ['İnternet gitti', 'Kazı ekibi kabloyu koparmış. Ofis bir anda sessizleşti.'], en: ['The internet is down', 'Roadworks cut the cable. The office went silent.'],
      a: { tr: '📶 Mobil internet al', en: '📶 Buy mobile data', d: { money: -3, boss: 2 } },
      b: { tr: '🃏 Okey turnuvası yap', en: '🃏 Play board games', d: { team: 6, boss: -3 } } },
    { id: 'visit', icon: '🤵', tr: ['Müşteri habersiz geldi', 'Büyük bir müşteri kapıda: "Yakındaydım, uğrayayım dedim."'], en: ['Surprise client visit', 'A big client is at the door: "I was nearby, so I dropped in."'],
      a: { tr: '🎤 {e} sunum yapsın', en: '🎤 Let {e} present', chance: 60, win: { money: 12, rep: 3 }, lose: { rep: -4, boss: -2 } },
      b: { tr: '☕ Kahve ve sohbet', en: '☕ Coffee and a chat', d: { money: -1, rep: 2 } } },
    { id: 'wedding', icon: '💍', tr: ['{e} evleniyor', 'Davetiyeler dağıtıldı, bütün ofis düğünü konuşuyor.'], en: ['{e} is getting married', 'The invitations are out and the office talks of nothing else.'],
      a: { tr: '🥇 Şirketten altın tak', en: '🥇 Gift gold from the company', d: { money: -5, team: 8 } },
      b: { tr: '💌 Kart yaz', en: '💌 Write a card', d: { team: 1 } } },
    { id: 'baby', icon: '🍼', tr: ['{e} bebek bekliyor', 'Haber ofise yayıldı, herkes tebrik için sırada.'], en: ['{e} is having a baby', 'The news is out and everyone is lining up to congratulate them.'],
      a: { tr: '🎁 Hediye sepeti gönder', en: '🎁 Send a gift basket', d: { money: -3, team: 5, rep: 1 } },
      b: { tr: '👏 Toplantıda alkışla', en: '👏 Applaud at the meeting', d: { team: 2 } } },
    { id: 'nephew', icon: '🧢', tr: ['Patronun yeğeni staj istiyor', '"Bir iki hafta gelsin, ortam görsün" dedi patron.'], en: ['The boss\'s nephew', '"Let him come for a week or two and see the place," says the boss.'],
      a: { tr: '😬 Tamam, gelsin', en: '😬 Fine, send him', d: { boss: 7, team: -5 } },
      b: { tr: '⚖️ Başvuru yapsın', en: '⚖️ He can apply', d: { boss: -5, team: 4, rep: 2 } } },
    { id: 'scheme', icon: '🔺', tr: ['Ofiste saadet zinciri', '{e} "üç kişi bul, zengin ol" diye para topluyor.'], en: ['A pyramid scheme', '{e} is collecting money: "Find three people and get rich."'],
      a: { tr: '🛑 Hemen durdur', en: '🛑 Stop it now', d: { team: -2, rep: 2 } },
      b: { tr: '🙈 Karışma', en: '🙈 Stay out of it', chance: 45, win: { team: 2 }, lose: { team: -9 } } },
    { id: 'snow', icon: '❄️', months: [12, 1, 2, 3], tr: ['İstanbul\'a kar yağdı', 'Yollar kilit, metrobüs durdu. Ekip ne yapacağını soruyor.'], en: ['Snow in Istanbul', 'The roads are jammed and the metrobus stopped. The team asks what to do.'],
      a: { tr: '🏠 Evden çalışın', en: '🏠 Work from home', d: { money: -3, team: 6 } },
      b: { tr: '🥾 Herkes ofise', en: '🥾 Everyone comes in', d: { boss: 4, team: -6 } } },
    { id: 'heat', icon: '🥵', months: [6, 7, 8], tr: ['Klima bozuldu', 'Dışarısı 38 derece, ofis fırın gibi.'], en: ['The AC broke down', 'It is 38°C outside and the office is an oven.'],
      a: { tr: '🛠️ Acil servis çağır', en: '🛠️ Call emergency service', d: { money: -5, team: 5 } },
      b: { tr: '🍦 Dondurma dağıt', en: '🍦 Hand out ice cream', d: { money: -1, team: -2 } } },
    { id: 'influencer', icon: '🤳', tr: ['Fenomenden teklif', 'Ünlü bir fenomen, ücret karşılığı ofisinizi tanıtmak istiyor.'], en: ['An influencer calls', 'A famous influencer offers to promote your office for a fee.'],
      a: { tr: '🎬 Anlaş', en: '🎬 Make the deal', chance: 60, win: { money: -6, rep: 8, token: 2 }, lose: { money: -6, rep: -2 } },
      b: { tr: '🙅 Gerek yok', en: '🙅 No thanks', d: {} } },
    { id: 'drill', icon: '🔨', tr: ['Yan ofiste tadilat', 'Sabahtan beri matkap çalışıyor, kimse telefonla konuşamıyor.'], en: ['Drilling next door', 'The drill has been running since morning and nobody can take a call.'],
      a: { tr: '🚪 Gidip konuş', en: '🚪 Go and talk', chance: 55, win: { team: 5 }, lose: { team: -3 } },
      b: { tr: '🎧 Herkese kulaklık al', en: '🎧 Buy headphones', d: { money: -4, team: 4 } } },
    { id: 'award', icon: '🏆', tr: ['Ödüle aday oldunuz', '"Yılın İşyeri" töreni bu akşam, masa ücretli.'], en: ['You are nominated', 'The "Workplace of the Year" gala is tonight. Tables cost money.'],
      a: { tr: '🥂 Ekiple katıl', en: '🥂 Go with the team', chance: 50, win: { money: -5, rep: 9, boss: 5 }, lose: { money: -5, team: 2 } },
      b: { tr: '📺 Evden izle', en: '📺 Watch from home', d: { team: -1 } } },
    { id: 'parcel', icon: '📦', tr: ['Ofis kargo deposuna döndü', 'Herkes özel kargosunu ofise söylüyor, kapı açılmıyor.'], en: ['Parcels everywhere', 'Everyone ships their shopping to the office and the door will not open.'],
      a: { tr: '📋 Kural koy', en: '📋 Set a rule', d: { team: -3, boss: 3 } },
      b: { tr: '🗄️ Kargo dolabı al', en: '🗄️ Buy a parcel locker', d: { money: -3, team: 4 } } }
  ];

  // Day 1 of a career is 1 January and every month has 30 days
  const SPECIAL = [
    { id: 'valentine', m: 2, d: 14, icon: '❤️', name: ['Sevgililer Günü', "Valentine's Day"], tr: ['14 Şubat, ofiste aşk var', 'Çiçekler geldi, yarım ofis erken çıkmak istiyor.'], en: ['Love is in the office', 'The flowers arrived and half the office wants to leave early.'],
      a: { tr: '🌹 Erken çıkın, güller benden', en: '🌹 Leave early, roses on me', d: { money: -4, team: 9 } },
      b: { tr: '📊 Kampanya günü, çalışıyoruz', en: '📊 Campaign day, we work', d: { money: 8, team: -6 } } },
    { id: 'iftar', m: 2, d: 24, icon: '🌙', name: ['İftar yemeği', 'Iftar dinner'], tr: ['Ekip iftarı', 'Ramazan geldi, herkes birlikte bir iftar bekliyor.'], en: ['Team iftar', 'It is Ramadan and the team hopes for an iftar together.'],
      a: { tr: '🍲 Ekibi iftara götür', en: '🍲 Take the team to iftar', d: { money: -6, team: 9, rep: 3 } },
      b: { tr: '📦 Erzak kolisi dağıt', en: '📦 Hand out food boxes', d: { money: -3, team: 4 } } },
    { id: 'women', m: 3, d: 8, icon: '💜', name: ['8 Mart Kadınlar Günü', "Women's Day"], tr: ['8 Mart', 'Ekip bu yıl çiçekten fazlasını görmek istiyor.'], en: ['International Women\'s Day', 'This year the team wants more than flowers.'],
      a: { tr: '⚖️ Eşit ücret sözü ver', en: '⚖️ Pledge equal pay', d: { money: -6, rep: 8, team: 6 } },
      b: { tr: '💐 Çiçek dağıt', en: '💐 Hand out flowers', d: { money: -1, team: 1, rep: -1 } } },
    { id: 'children', m: 4, d: 23, icon: '🎈', name: ['23 Nisan', "Children's Day"], tr: ['23 Nisan, çocuklar ofiste', 'Çalışanlar çocuklarını getirmek istiyor. Koltuğuna bir çocuk oturacak.'], en: ['Children\'s Day', 'The staff want to bring their kids. One of them will take your chair.'],
      a: { tr: '🎉 Şenlik yapalım', en: '🎉 Throw a party', d: { money: -5, team: 10, rep: 3 } },
      b: { tr: '🏖️ Resmi tatil, kapalıyız', en: '🏖️ Public holiday, closed', d: { money: -3, team: 4 } } },
    { id: 'labour', m: 5, d: 1, icon: '✊', name: ['1 Mayıs', 'Labour Day'], tr: ['1 Mayıs', 'Emek ve Dayanışma Günü. Ama teslim tarihi de yarın.'], en: ['Labour Day', 'It is Labour Day, but the deadline is tomorrow.'],
      a: { tr: '✊ Herkese tatil', en: '✊ Day off for all', d: { money: -4, team: 8, rep: 2 } },
      b: { tr: '⏰ Çift mesaiyle çalış', en: '⏰ Work for double pay', d: { money: 5, boss: 4, team: -7, rep: -2 } } },
    { id: 'mother', m: 5, d: 10, icon: '🌷', name: ['Anneler Günü', "Mother's Day"], tr: ['Anneler Günü', 'Ekip annelerine bir sürpriz yapmak istiyor.'], en: ['Mother\'s Day', 'The team wants to surprise their mothers.'],
      a: { tr: '🌷 Her anneye çiçek gönder', en: '🌷 Flowers for every mother', d: { money: -3, team: 7 } },
      b: { tr: '📞 Uzun arama molası', en: '📞 A long phone break', d: { team: 3, boss: -2 } } },
    { id: 'youth', m: 5, d: 19, icon: '🏃', name: ['19 Mayıs', 'Youth and Sports Day'], tr: ['19 Mayıs, ofis koşusu', 'Gençlik ve Spor Bayramı\'nda sahilde koşu var.'], en: ['Youth and Sports Day', 'There is a run along the coast today.'],
      a: { tr: '👟 Takım olarak koş', en: '👟 Run as a team', d: { money: -3, team: 6, rep: 4 } },
      b: { tr: '🛋️ Dinlenelim', en: '🛋️ Let\'s rest', d: { team: 3 } } },
    { id: 'victory', m: 8, d: 30, icon: '🎖️', name: ['30 Ağustos', 'Victory Day'], tr: ['30 Ağustos Zafer Bayramı', 'Akşam Boğaz\'da havai fişek var, ekip birlikte izlemek istiyor.'], en: ['Victory Day', 'Fireworks over the Bosphorus tonight. The team wants to watch together.'],
      a: { tr: '⛴️ Tekne kirala', en: '⛴️ Rent a boat', d: { money: -7, team: 10, rep: 2 } },
      b: { tr: '🌉 Sahilde buluşalım', en: '🌉 Meet by the shore', d: { team: 4 } } },
    { id: 'republic', m: 10, d: 29, icon: '🇹🇷', name: ['29 Ekim', 'Republic Day'], tr: ['29 Ekim Cumhuriyet Bayramı', 'Bütün sokak bayraklarla dolu, sıra ofiste.'], en: ['Republic Day', 'The whole street is covered in flags. Now it is your office\'s turn.'],
      a: { tr: '🎆 Büyük kutlama yap', en: '🎆 Celebrate in style', d: { money: -7, team: 9, rep: 5 } },
      b: { tr: '🚩 Ofisi süsle', en: '🚩 Decorate the office', d: { money: -2, team: 4, rep: 1 } } },
    { id: 'sale', m: 11, d: 11, icon: '🛍️', name: ['11.11 İndirimleri', '11.11 Sales'], tr: ['11.11 çılgınlığı', 'Bütün müşteriler aynı gün kampanya istiyor.'], en: ['11.11 madness', 'Every client wants a campaign on the same day.'],
      a: { tr: '🌙 Gece de çalış', en: '🌙 Work through the night', d: { money: 16, team: -8 } },
      b: { tr: '🎯 Sadece büyükleri al', en: '🎯 Big clients only', d: { money: 6, rep: 1 } } },
    { id: 'newyear', m: 12, d: 30, icon: '🎄', name: ['Yılbaşı', "New Year's Eve"], tr: ['Yılbaşı çekilişi', 'Hediye çekilişi yapıldı, gözler ofis partisinde.'], en: ['New Year\'s party', 'Secret Santa is done and everybody waits for the office party.'],
      a: { tr: '🎉 Parti ver', en: '🎉 Throw the party', d: { money: -8, team: 12, rep: 2 } },
      b: { tr: '🎫 Milli Piyango bileti al', en: '🎫 Buy lottery tickets', chance: 20, win: { money: 30, team: 8 }, lose: { money: -1, team: 1 } } }
  ];

  // role: matches the words used in employee roles; need: how much ⚡ the job asks for
  const JOBS = [
    { id: 'cafe', icon: '☕', role: 'Sosyal', need: 48, days: 2, cash: 3, tr: 'Kafe açılışı', en: 'Café opening' },
    { id: 'menu', icon: '🍽️', role: 'Tasarımcı', need: 46, days: 2, cash: 3, tr: 'Lokantaya yeni menü', en: 'Restaurant menu' },
    { id: 'site', icon: '🌐', role: 'Yazılımcı', need: 58, days: 3, cash: 5, tr: 'E-ticaret sitesi', en: 'Online shop' },
    { id: 'fair', icon: '🎪', role: 'Satış', need: 55, days: 2, cash: 4, tr: 'Fuar standı satışı', en: 'Trade fair stand' },
    { id: 'angry', icon: '😤', role: 'Müşteri', need: 52, days: 2, cash: 4, tr: 'Kızgın müşteriyi kazan', en: 'Win back an angry client' },
    { id: 'move', icon: '🚚', role: 'Operasyon', need: 50, days: 2, cash: 4, tr: 'Depo taşıma planı', en: 'Warehouse move' },
    { id: 'ads', icon: '📈', role: 'Pazarlama', need: 60, days: 3, cash: 5, tr: 'Reklam kampanyası', en: 'Ad campaign' },
    { id: 'logo', icon: '🎨', role: 'Tasarımcı', need: 62, days: 3, cash: 5, tr: 'Banka için yeni logo', en: 'New logo for a bank' },
    { id: 'app', icon: '📲', role: 'Yazılımcı', need: 70, days: 4, cash: 8, tr: 'Mobil uygulama', en: 'Mobile app' },
    { id: 'film', icon: '🎬', role: 'Sosyal', need: 66, days: 3, cash: 6, tr: 'Tanıtım filmi', en: 'Promo film' },
    { id: 'export', icon: '🚢', role: 'Satış', need: 72, days: 4, cash: 8, tr: 'İhracat anlaşması', en: 'Export deal' },
    { id: 'gala', icon: '🥂', role: 'Operasyon', need: 68, days: 3, cash: 7, tr: 'Boğaz\'da gala gecesi', en: 'Gala on the Bosphorus' }
  ];

  const MONTHS = {
    tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  const dateOf = (day) => ({ d: (day - 1) % 30 + 1, m: Math.floor((day - 1) / 30) % 12 + 1 });
  function dateText(day, lang) {
    const x = dateOf(day);
    return lang === 'en' ? `${x.d} ${MONTHS.en[x.m - 1]}` : `${x.d} ${MONTHS.tr[x.m - 1]}`;
  }
  const specialOn = (day) => { const x = dateOf(day); return SPECIAL.find(s => s.m === x.m && s.d === x.d) || null; };
  // The next special day within `span` days, today not included
  function nextSpecial(day, span) {
    for (let i = 1; i <= span; i++) { const s = specialOn(day + i); if (s) return { s, left: i }; }
    return null;
  }

  window.OfficeEvents = {
    RANDOM, SPECIAL, JOBS, SCALE, dateOf, dateText, specialOn, nextSpecial,
    find: (id) => RANDOM.concat(SPECIAL).find(e => e.id === id) || null,
    job: (id) => JOBS.find(j => j.id === id) || null
  };
})();
