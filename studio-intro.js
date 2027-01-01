// Swoop studio intro: the two "o"s swoop in and open the wordmark, then the camera
// flies through the second "o" and comes out in the game menu.
// Every frame is a pure function of time (render(ms)), so it can be paused, skipped and tested.
(function () {
  // Outlines of the official wordmark (Manrope 800 "swoop" + 300 "medya"); no web font needed
  const GLYPHS = [
    ['s', 'M28.1 1.5Q17.9 1.5 11.6 -3.1Q5.4 -7.8 4 -16.2L17.9 -18.3Q18.8 -14.5 21.7 -12.4Q24.6 -10.2 29.1 -10.2Q32.8 -10.2 34.8 -11.6Q36.8 -13.1 36.8 -15.6Q36.8 -17.2 36 -18.2Q35.2 -19.2 32.4 -20.1Q29.7 -21.1 23.8 -22.6Q17.2 -24.3 13.2 -26.4Q9.3 -28.5 7.6 -31.4Q5.8 -34.4 5.8 -38.5Q5.8 -43.7 8.5 -47.5Q11.1 -51.4 15.9 -53.4Q20.8 -55.5 27.3 -55.5Q33.6 -55.5 38.5 -53.5Q43.5 -51.6 46.5 -48Q49.5 -44.4 50.2 -39.5L36.3 -37Q36 -40 33.7 -41.8Q31.5 -43.5 27.6 -43.8Q23.9 -44.1 21.6 -42.8Q19.3 -41.6 19.3 -39.2Q19.3 -37.8 20.3 -36.9Q21.2 -35.9 24.3 -34.9Q27.4 -33.9 33.7 -32.3Q39.9 -30.7 43.6 -28.6Q47.3 -26.5 49 -23.5Q50.7 -20.5 50.7 -16.3Q50.7 -8 44.7 -3.2Q38.7 1.5 28.1 1.5Z'],
    ['w', 'M70.7 0 54.2 -54.1 67.5 -54 77.3 -21.8 87.2 -54H98.6L108.5 -21.8L118.3 -54H131.6L115.1 0H104.7L92.9 -35.2L81.1 0Z'],
    ['o', 'M162.4 1.5Q154.3 1.5 148.1 -2.2Q142 -5.8 138.5 -12.2Q135.1 -18.7 135.1 -27Q135.1 -35.5 138.6 -41.9Q142.1 -48.3 148.3 -51.9Q154.4 -55.5 162.4 -55.5Q170.6 -55.5 176.7 -51.9Q182.9 -48.2 186.4 -41.8Q189.8 -35.4 189.8 -27Q189.8 -18.6 186.3 -12.2Q182.9 -5.8 176.7 -2.1Q170.5 1.5 162.4 1.5ZM162.4 -11.2Q169 -11.2 172.2 -15.6Q175.4 -20.1 175.4 -27Q175.4 -34.2 172.1 -38.5Q168.9 -42.8 162.4 -42.8Q158 -42.8 155.1 -40.8Q152.3 -38.8 150.9 -35.2Q149.5 -31.7 149.5 -27Q149.5 -19.8 152.8 -15.5Q156.1 -11.2 162.4 -11.2Z'],
    ['o', 'M222.6 1.5Q214.5 1.5 208.3 -2.2Q202.2 -5.8 198.7 -12.2Q195.3 -18.7 195.3 -27Q195.3 -35.5 198.8 -41.9Q202.3 -48.3 208.5 -51.9Q214.6 -55.5 222.6 -55.5Q230.8 -55.5 236.9 -51.9Q243.1 -48.2 246.6 -41.8Q250 -35.4 250 -27Q250 -18.6 246.5 -12.2Q243.1 -5.8 236.9 -2.1Q230.7 1.5 222.6 1.5ZM222.6 -11.2Q229.2 -11.2 232.4 -15.6Q235.6 -20.1 235.6 -27Q235.6 -34.2 232.3 -38.5Q229.1 -42.8 222.6 -42.8Q218.2 -42.8 215.3 -40.8Q212.5 -38.8 211.1 -35.2Q209.7 -31.7 209.7 -27Q209.7 -19.8 213 -15.5Q216.2 -11.2 222.6 -11.2Z'],
    ['p', 'M285 1.5Q276.9 1.5 271.5 -2.2Q266.1 -6 263.4 -12.5Q260.7 -18.9 260.7 -27Q260.7 -35.1 263.4 -41.5Q266.1 -48 271.4 -51.8Q276.6 -55.5 284.3 -55.5Q292.1 -55.5 297.8 -51.8Q303.6 -48.1 306.7 -41.7Q309.9 -35.2 309.9 -27Q309.9 -18.9 306.8 -12.5Q303.6 -6 298 -2.2Q292.4 1.5 285 1.5ZM258.4 24V-54H270.4V-17H272.1V24ZM282.8 -10.6Q287.2 -10.6 290 -12.8Q292.8 -15 294.1 -18.7Q295.5 -22.5 295.5 -27Q295.5 -31.5 294.1 -35.2Q292.7 -39 289.8 -41.2Q286.9 -43.4 282.3 -43.4Q278.1 -43.4 275.4 -41.4Q272.8 -39.3 271.6 -35.6Q270.4 -31.9 270.4 -27Q270.4 -22.1 271.6 -18.4Q272.8 -14.7 275.5 -12.7Q278.2 -10.6 282.8 -10.6Z'],
    ['m', 'M382.6 0 382.8 -36.3Q382.8 -42.9 379 -46.6Q375.3 -50.3 369.8 -50.3Q366.6 -50.3 363.5 -48.9Q360.4 -47.4 358.4 -44.2Q356.3 -40.9 356.3 -35.4L352.3 -36Q352.1 -41.9 354.5 -46.3Q356.8 -50.7 361.1 -53.1Q365.3 -55.5 370.7 -55.5Q378.6 -55.5 383.6 -50.6Q388.5 -45.7 388.5 -37.1L388.4 0ZM318.4 0V-54H323.6V-41.9H324.1V0ZM350.5 0 350.6 -35.8Q350.6 -42.5 347 -46.4Q343.3 -50.3 337.5 -50.3Q331.5 -50.3 327.8 -46.2Q324.1 -42.2 324.1 -35.4L320.1 -37.4Q320.1 -42.6 322.5 -46.7Q324.9 -50.8 329.1 -53.1Q333.3 -55.5 338.7 -55.5Q343.5 -55.5 347.5 -53.4Q351.5 -51.4 353.9 -47.2Q356.3 -43.1 356.3 -36.9L356.2 0Z'],
    ['e', 'M421.2 1.5Q413.5 1.5 407.9 -2Q402.2 -5.5 399.1 -11.8Q396 -18.2 396 -26.9Q396 -35.8 399.1 -42.2Q402.1 -48.6 407.8 -52Q413.4 -55.5 421.1 -55.5Q429 -55.5 434.6 -51.9Q440.1 -48.4 443.1 -41.6Q446 -34.9 445.9 -25.4H439.9V-27.4Q439.6 -38.5 434.9 -44.2Q430.1 -50.1 421.2 -50.1Q412.1 -50.1 407.1 -44Q402.1 -38 402.1 -27Q402.1 -16.1 407.1 -10.1Q412.1 -4.1 421.1 -4.1Q427.4 -4.1 432.1 -7Q436.8 -10 439.5 -15.4L444.7 -13.1Q441.4 -6.1 435.3 -2.3Q429.1 1.5 421.2 1.5ZM399.9 -25.4V-30.6H442.6V-25.4Z'],
    ['d', 'M475.1 1.5Q467.5 1.5 462.2 -2.3Q456.9 -6.1 454.2 -12.5Q451.4 -19 451.4 -27.1Q451.4 -35.1 454.1 -41.5Q456.9 -48 462.1 -51.8Q467.2 -55.5 474.6 -55.5Q482.1 -55.5 487.3 -51.8Q492.5 -48.1 495.2 -41.7Q497.8 -35.2 497.8 -27.1Q497.8 -19 495.2 -12.6Q492.5 -6.1 487.5 -2.3Q482.4 1.5 475.1 1.5ZM475.5 -4Q481.5 -4 485.6 -7Q489.6 -10.1 491.6 -15.3Q493.5 -20.5 493.5 -27.1Q493.5 -33.8 491.5 -39Q489.5 -44.2 485.5 -47.1Q481.5 -50 475.6 -50Q469.4 -50 465.4 -47Q461.4 -44 459.5 -38.8Q457.5 -33.6 457.5 -27.1Q457.5 -20.6 459.6 -15.3Q461.6 -10.1 465.6 -7.1Q469.5 -4 475.5 -4ZM493.5 0V-41.6H493V-72H498.8V0Z'],
    ['y', 'M518.2 24 528.7 -4.2 528.8 4.2 505.1 -54H511.3L531.6 -3.5H528.4L546.8 -54H552.9L524.2 24Z'],
    ['a', 'M575 1.5Q568.8 1.5 564.7 -0.7Q560.5 -2.9 558.5 -6.5Q556.4 -10.2 556.4 -14.4Q556.4 -19 558.4 -22.1Q560.3 -25.2 563.5 -27.1Q566.7 -29 570.6 -30Q575.1 -31 580.2 -31.7Q585.4 -32.4 590.1 -33Q594.7 -33.5 597.7 -33.9L595.6 -32.6Q595.8 -41.4 592.3 -45.7Q588.8 -50 580.1 -50Q573.9 -50 570 -47.2Q566 -44.4 564.4 -38.6L558.5 -40.2Q560.3 -47.6 565.9 -51.5Q571.5 -55.5 580.3 -55.5Q587.7 -55.5 592.8 -52.6Q597.9 -49.7 599.9 -44.5Q600.7 -42.3 601 -39.4Q601.3 -36.6 601.3 -33.6V0H596.1V-14.2L598 -13.7Q595.6 -6.4 589.5 -2.5Q583.4 1.5 575 1.5ZM575.3 -3.8Q580.8 -3.8 585 -5.8Q589.1 -7.8 591.7 -11.3Q594.3 -14.9 595 -19.8Q595.5 -22.5 595.5 -25.6Q595.6 -28.8 595.6 -30.2L598.1 -28.7Q594.8 -28.2 590.3 -27.8Q585.8 -27.4 581.1 -26.7Q576.4 -26.1 572.6 -25.1Q570.2 -24.4 567.9 -23.2Q565.5 -22 563.9 -19.8Q562.3 -17.7 562.3 -14.4Q562.3 -11.9 563.6 -9.4Q564.8 -7 567.6 -5.4Q570.5 -3.8 575.3 -3.8Z']
  ];
  // Inner outline of the second "o": the window the camera flies through
  const HOLE = 'M222.6 -11.2Q229.2 -11.2 232.4 -15.6Q235.6 -20.1 235.6 -27Q235.6 -34.2 232.3 -38.5Q229.1 -42.8 222.6 -42.8Q218.2 -42.8 215.3 -40.8Q212.5 -38.8 211.1 -35.2Q209.7 -31.7 209.7 -27Q209.7 -19.8 213 -15.5Q216.2 -11.2 222.6 -11.2Z';
  const TOTAL = 2700, DIVE_AT = 1560;
  const O1 = [162.5, -27], O2 = [222.7, -27], LOGO_MID = [303, -24];
  const NS = 'http://www.w3.org/2000/svg';

  const clamp01 = v => Math.max(0, Math.min(1, v));
  const span = (t, from, dur) => clamp01((t - from) / dur);
  const mix = (a, b, u) => a + (b - a) * u;
  const easeOut = u => 1 - Math.pow(1 - u, 3);
  const easeInOut = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const easeBack = u => 1 + 2.4 * Math.pow(u - 1, 3) + 1.4 * Math.pow(u - 1, 2);

  let root, world, plug, menu, letters = [], trails = [];
  let midX = 0, midY = 0, unit = 1, raf = 0, timer = 0, done = false, still = false;

  const node = (tag, parent, attrs) => {
    const n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(k => n.setAttribute(k, attrs[k]));
    parent.appendChild(n);
    return n;
  };

  // Dive from the upper left, dip under the baseline, rise into place
  function flight(u) {
    const v = 1 - u;
    const a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u;
    return [a * -560 + b * -430 + c * -120, a * -760 + b * 190 + c * 260];
  }

  function build() {
    const box = root.getBoundingClientRect();
    midX = box.width / 2; midY = box.height / 2;
    unit = Math.min(box.width * 0.66, 300) / 598;
    const svg = node('svg', root, { viewBox: `0 0 ${box.width} ${box.height}`, 'aria-hidden': 'true' });
    world = node('g', svg);
    node('path', world, { class: 'wall', d: `M-9000 -9000H9000V9000H-9000Z${HOLE}` });
    plug = node('path', world, { class: 'plug', d: HOLE });
    trails = [0, 1].map(() => node('path', world, { class: 'trail' }));
    const plain = node('g', world), os = node('g', world, { class: 'o' });
    letters = GLYPHS.map(([ch, d]) => node('path', ch === 'o' ? os : plain, { d }));
    root.style.background = 'none'; // from here on the navy is the wall with the hole in it
  }

  function put(el, x, y, opacity) {
    el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    el.setAttribute('opacity', opacity.toFixed(3));
  }

  function render(t) {
    [O1, O2].forEach((home, k) => {
      const start = k ? 60 : 170; // the right-hand "o" leads
      const fly = 640;
      const u = still ? 1 : easeInOut(span(t, start, fly));
      const pos = flight(u);
      const after = still ? 0 : Math.max(0, t - start - fly);
      const bounce = after ? -13 * Math.sin(after / 62) * Math.exp(-after / 95) : 0;
      put(letters[2 + k], pos[0], pos[1] + bounce, 1);

      let d = '';
      const tail = Math.max(0, u - 0.30);
      if (u > 0.02 && u < 1) {
        for (let n = 0; n <= 14; n++) {
          const q = flight(tail + (u - tail) * n / 14);
          d += `${n ? 'L' : 'M'}${(home[0] + q[0]).toFixed(1)} ${(home[1] + q[1]).toFixed(1)}`;
        }
      }
      trails[k].setAttribute('d', d);
      trails[k].setAttribute('opacity', (0.38 * (1 - span(u, 0.72, 0.28))).toFixed(3));
    });

    // s, w and p open outwards from the "oo"
    [[0, 110, 800], [1, 62, 770], [4, -70, 770]].forEach(([i, from, at]) => {
      const u = still ? 1 : span(t, at, 380);
      put(letters[i], from * (1 - easeBack(u)), 0, clamp01(u * 3));
    });
    for (let i = 5; i < 10; i++) {
      const u = still ? 1 : easeOut(span(t, 930 + (i - 5) * 48, 340));
      put(letters[i], -20 * (1 - u), 0, u);
    }

    // The dive: a small pull back, then an accelerating zoom centred on the hole
    const u = still ? 0 : span(t, DIVE_AT, 1100);
    const zoom = Math.exp(Math.log(150) * (u < 0.16 ? -0.02 * Math.sin(u / 0.16 * Math.PI) : Math.pow((u - 0.16) / 0.84, 1.7)));
    const aim = still ? 0 : easeInOut(span(t, DIVE_AT, 560));
    world.setAttribute('transform', `translate(${midX} ${midY}) scale(${(unit * zoom).toFixed(5)}) translate(${-mix(LOGO_MID[0], O2[0], aim)} ${-mix(LOGO_MID[1], O2[1], aim)})`);
    plug.setAttribute('opacity', still ? '1' : (1 - span(t, DIVE_AT + 80, 260)).toFixed(3));
    if (menu) menu.style.transform = `scale(${mix(1.28, 1, easeOut(span(t, DIVE_AT + 190, 920))).toFixed(4)})`;
    if (still) root.style.opacity = String(1 - span(t, TOTAL - 400, 400)); // reduced motion: just a fade
  }

  function finish() {
    if (done) return false;
    done = true;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    if (menu) { menu.style.transform = ''; menu.style.transition = ''; }
    if (root) root.remove();
    return true;
  }

  function play() {
    root = document.getElementById('studio-intro');
    if (!root || done) return;
    still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    menu = still ? null : document.getElementById('splash-overlay');
    if (menu) menu.style.transition = 'none';
    build();
    root.addEventListener('pointerdown', e => e.stopPropagation());
    root.addEventListener('click', e => { e.stopPropagation(); finish(); });
    window.addEventListener('resize', () => { if (!done) { root.textContent = ''; build(); } }); // rotated or scaled for a tablet: redraw at the new size
    const end = still ? 1400 : TOTAL;
    const shift = TOTAL - end;
    let t0 = 0;
    render(shift);
    const step = now => {
      if (done) return;
      if (!t0) t0 = now;
      const t = now - t0;
      if (t >= end) { finish(); return; }
      render(t + shift);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // Never leave the player stuck behind the intro if frames stop coming
    timer = setTimeout(finish, end + 1500);
  }

  window.StudioIntro = { play, finish, render, isPlaying: () => !!root && !done, TOTAL };
})();
