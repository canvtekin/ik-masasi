(function () {
  // Stylized Three.js 3D Isometric / Follow-Cam Live Office Engine
  // Fixes: DPR resize thrashing, WebGL context loss recovery, GPU disposal, pooled DOM labels
  const ROLE_COLORS = {
    'Senior Yazılımcı': 0x0ea5e9,
    'Performans Pazarlama': 0x8b5cf6,
    'Sosyal Medya & Kurgu': 0xec4899,
    'B2B Satış Temsilcisi': 0x10b981,
    'UI/UX Tasarımcı': 0xf97316,
    'Müşteri İlişkileri': 0x14b8a6,
    'Operasyon Uzmanı': 0x6366f1
  };
  const SKIN_TONES = [0xf7d2b4, 0xedc09a, 0xdca57c, 0xf3c9a6];
  const HAIR_COLORS = [0x1e293b, 0x451a03, 0x78350f, 0x334155, 0x92400e];

  let initialized = false;
  let webglOk = false;
  let contextLost = false;
  let renderer = null;
  let scene = null;
  let camera = null;
  let raycaster = null;
  let floorPlane = null;
  let deskGroup = null;
  let upgradeGroup = null;
  let npcGroup = null;
  let playerMesh = null;
  let selectRing = null;
  let rugMesh = null;
  let wallTrimMesh = null;
  let serverLedMeshes = [];

  let deskWorldSpots = [];
  let empMeshes = new Map();
  let lastBuiltCap = -1;
  let lastUpgKey = '';
  let lastLook = '';
  let wallMat = null;
  let decorGroup = null;
  let pet = null;
  let lastCssW = 0;
  let lastCssH = 0;
  let lastDpr = 0;
  let camMode = 'iso'; // 'iso' | 'follow'
  let camCurrentPos = null;
  let camCurrentLook = null;
  let isoZoom = 0; // 0 = needs measuring

  // Pooled DOM overlay nodes (no innerHTML thrashing per frame!)
  let playerTagEl = null;
  const empTagPool = new Map();
  const fxTagPool = [];

  function disposeObject3D(obj) {
    if (!obj) return;
    obj.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
  }

  function clearGroup(group) {
    if (!group) return;
    while (group.children.length) {
      const child = group.children[0];
      group.remove(child);
      disposeObject3D(child);
    }
  }

  function toWorld(px, py) {
    return {
      x: ((px - 200) / 180) * 5.2,
      z: ((py - 200) / 145) * 4.2
    };
  }
  function toLogical(wx, wz) {
    return {
      x: Math.max(22, Math.min(378, 200 + (wx / 5.2) * 180)),
      y: Math.max(62, Math.min(340, 200 + (wz / 4.2) * 145))
    };
  }

  // The player's own character and decoration (profile.js); looks only
  const profile = () => (window.Profile ? window.Profile.get() : null);
  const decor = (slot) => (window.Profile ? window.Profile.item(slot) : { id: '' });
  const hex = (css) => parseInt(css.slice(1), 16);
  const std = (color, o) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...(o || {}) });
  function part(group, geo, mat, x, y, z) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.castShadow = true;
    group.add(m);
    return m;
  }

  function makeOakFloorTexture(lv) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    const own = decor('floor').colors;
    const a = own ? own[0] : lv >= 5 ? '#f5efe6' : lv >= 3 ? '#f6ebd9' : '#f7e9d3';
    const b = own ? own[1] : lv >= 5 ? '#eae1d3' : lv >= 3 ? '#eddec7' : '#eedbc0';
    for (let y = 0; y < 256; y += 32) {
      for (let x = 0; x < 256; x += 64) {
        g.fillStyle = ((x / 64 + y / 32) % 2 === 0) ? a : b;
        g.fillRect(x, y, 64, 32);
        g.strokeStyle = 'rgba(120, 88, 52, 0.08)';
        g.strokeRect(x + 0.5, y + 0.5, 63, 31);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildCharacterMesh(shirtColor, isPlayer, seed, look) {
    const group = new THREE.Group();
    const L = look && window.Profile.LOOKS;
    const hairKind = L ? L.hair[look.hair] : 'short', extra = L ? L.extra[look.extra] : 'none';
    const s = Math.abs(Math.floor(seed || 1));

    const shMat = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true, opacity: 0.18, depthWrite: false });
    const sh = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), shMat);
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.015;
    group.add(sh);

    const pantsMat = new THREE.MeshStandardMaterial({ color: isPlayer ? 0x1e293b : 0x334155, roughness: 0.8 });
    const legGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.36, 10);
    const legL = new THREE.Mesh(legGeo, pantsMat);
    legL.position.set(-0.13, 0.18, 0); legL.castShadow = true;
    const legR = new THREE.Mesh(legGeo, pantsMat);
    legR.position.set(0.13, 0.18, 0); legR.castShadow = true;
    group.add(legL, legR);

    const body = new THREE.Group();
    const torsoMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.55, metalness: 0.05 });
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.56, 14), torsoMat);
    torso.position.y = 0.62;
    torso.castShadow = true;
    body.add(torso);

    if (isPlayer) {
      const tie = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.28, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.4 })
      );
      tie.position.set(0, 0.68, 0.24);
      body.add(tie);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.44, 0.54, 24),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.03;
      group.add(halo);
    }

    const armGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.40, 8);
    const armL = new THREE.Mesh(armGeo, torsoMat);
    armL.position.set(-0.32, 0.64, 0.04); armL.rotation.z = 0.16; armL.castShadow = true;
    const armR = new THREE.Mesh(armGeo, torsoMat);
    armR.position.set(0.32, 0.64, 0.04); armR.rotation.z = -0.16; armR.castShadow = true;
    body.add(armL, armR);

    const phone = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.16, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x38bdf8, emissiveIntensity: 0.9 })
    );
    phone.position.set(0.26, 0.72, 0.28);
    phone.visible = false;
    body.add(phone);

    const skinMat = new THREE.MeshStandardMaterial({ color: L ? hex(L.skin[look.skin]) : SKIN_TONES[s % SKIN_TONES.length], roughness: 0.65 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 14), skinMat);
    head.position.y = 1.12;
    head.castShadow = true;
    body.add(head);

    const hairMat = new THREE.MeshStandardMaterial({ color: L ? hex(L.hairColor[look.hairColor]) : HAIR_COLORS[s % HAIR_COLORS.length], roughness: 0.75 });
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.265, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
    hair.position.set(0, 1.14, -0.02);
    body.add(hair);
    if (L) {
      hair.visible = hairKind !== 'bald';
      if (hairKind === 'long') part(body, new THREE.CapsuleGeometry(0.19, 0.22, 4, 12), hairMat, 0, 0.98, -0.13).scale.set(1.2, 1, 0.6);
      if (hairKind === 'bun') part(body, new THREE.SphereGeometry(0.12, 12, 10), hairMat, 0, 1.44, -0.06);
      if (hairKind === 'curly') [[-0.2, 1.24, 0], [0.2, 1.24, 0], [0, 1.36, 0.04], [-0.12, 1.32, -0.14], [0.12, 1.32, -0.14], [-0.22, 1.08, -0.1], [0.22, 1.08, -0.1]]
        .forEach(([x, y, z]) => part(body, new THREE.SphereGeometry(0.12, 10, 8), hairMat, x, y, z));
      if (hairKind === 'scarf') {
        part(body, new THREE.SphereGeometry(0.285, 16, 14), hairMat, 0, 1.13, -0.06);
        part(body, new THREE.CylinderGeometry(0.17, 0.27, 0.2, 14), hairMat, 0, 0.9, 0);
      }
      if (extra === 'beard' || extra === 'both') {
        const beardMat = hairKind === 'bald' || hairKind === 'scarf' ? std(0x4b3424) : hairMat;
        part(body, new THREE.SphereGeometry(0.2, 14, 10), beardMat, 0, 1.0, 0.09).scale.set(1, 0.62, 0.85);
      }
      if (extra === 'glasses' || extra === 'both') [-0.09, 0.09].forEach(x =>
        part(body, new THREE.TorusGeometry(0.07, 0.014, 6, 16), std(0x16243d), x, 1.13, 0.25));
    }

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x16243d });
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eyeL.position.set(-0.09, 1.13, 0.22);
    const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eyeR.position.set(0.09, 1.13, 0.22);
    body.add(eyeL, eyeR);

    group.add(body);

    const hit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 1.6, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.8;
    group.add(hit);

    group.userData = { body, armL, armR, phone, hit };
    return group;
  }

  function buildDesks(cap, upg) {
    clearGroup(deskGroup);
    deskWorldSpots = [];
    const spots = window.getDeskSpots ? window.getDeskSpots(cap) : [];

    spots.forEach((spot, idx) => {
      const w = toWorld(spot.x, spot.y);
      const compact = spot.compact;
      const dw = compact ? 1.25 : 1.75;
      const dd = compact ? 0.68 : 0.85;

      const woodMat = new THREE.MeshStandardMaterial({ color: decor('desk').color || 0xfffbf4, roughness: 0.55 });
      const legMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.25 });
      const chairMat = new THREE.MeshStandardMaterial({ color: upg.chairs ? 0x0ea5e9 : 0x64748b, roughness: 0.6 });
      const monitorFrameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 });

      const d = new THREE.Group();
      d.position.set(w.x, 0, w.z);

      const top = new THREE.Mesh(new THREE.BoxGeometry(dw, 0.08, dd), woodMat);
      top.position.y = 0.64;
      top.castShadow = true;
      top.receiveShadow = true;
      d.add(top);

      const legGeo = new THREE.BoxGeometry(0.06, 0.62, 0.06);
      [[-dw / 2 + 0.08, -dd / 2 + 0.08], [dw / 2 - 0.08, -dd / 2 + 0.08],
       [-dw / 2 + 0.08, dd / 2 - 0.08], [dw / 2 - 0.08, dd / 2 - 0.08]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(lx, 0.31, lz);
        leg.castShadow = true;
        d.add(leg);
      });

      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.08), monitorFrameMat);
      stand.position.set(0, 0.74, -dd * 0.22);
      d.add(stand);

      const frame = new THREE.Mesh(new THREE.BoxGeometry(compact ? 0.46 : 0.58, 0.34, 0.04), monitorFrameMat);
      frame.position.set(0, 0.92, -dd * 0.22);
      frame.castShadow = true;
      d.add(frame);

      const screenMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x94a3b8, emissiveIntensity: 0.25, roughness: 0.3 });
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(compact ? 0.40 : 0.52, 0.27), screenMat);
      screen.position.set(0, 0.92, -dd * 0.22 + 0.025);
      d.add(screen);

      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.42), chairMat);
      seat.position.set(0, 0.38, dd * 0.72);
      seat.castShadow = true;
      d.add(seat);

      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, upg.chairs ? 0.56 : 0.34, 0.07), chairMat);
      back.position.set(0, upg.chairs ? 0.68 : 0.56, dd * 0.72 + 0.18);
      back.castShadow = true;
      d.add(back);

      deskGroup.add(d);
      deskWorldSpots.push({ idx, x: w.x, z: w.z, screenMat });
    });
  }

  function buildUpgrades(upg) {
    clearGroup(upgradeGroup);
    serverLedMeshes = [];

    if (upg.espresso) {
      const g = new THREE.Group();
      g.position.set(-4.6, 0, -4.4);
      const counter = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.82, 0.7), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 }));
      counter.position.y = 0.41; counter.castShadow = true; counter.receiveShadow = true;
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.08, 0.76), new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.35 }));
      top.position.y = 0.85;
      const mach = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.36), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.3 }));
      mach.position.set(-0.22, 1.08, 0); mach.castShadow = true;
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.14, 10), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      mug.position.set(0.32, 0.96, 0.1);
      g.add(counter, top, mach, mug);
      upgradeGroup.add(g);
    }

    if (upg.canteen) {
      const g = new THREE.Group();
      g.position.set(0, 0, -4.4);
      const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.78, 0.72), new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.55 }));
      tbl.position.y = 0.39; tbl.castShadow = true;
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.08, 0.78), new THREE.MeshStandardMaterial({ color: 0xecfdf5, roughness: 0.35 }));
      top.position.y = 0.81;
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
      bowl.position.set(0, 0.95, 0);
      g.add(tbl, top, bowl);
      upgradeGroup.add(g);
    }

    if (upg.whiteboard) {
      const g = new THREE.Group();
      g.position.set(-5.96, 1.95, -2.6);
      g.rotation.y = Math.PI / 2;
      const board = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.05, 0.07), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }));
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.15, 0.05), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 }));
      frame.position.z = -0.02;
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.10, 0.09), new THREE.MeshStandardMaterial({ color: 0x0ea5e9 }));
      b1.position.set(-0.52, 0.18, 0.01);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.10, 0.09), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
      b2.position.set(-0.32, -0.02, 0.01);
      const b3 = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.10, 0.09), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
      b3.position.set(-0.17, -0.22, 0.01);
      g.add(frame, board, b1, b2, b3);
      upgradeGroup.add(g);
    }

    if (upg.ps5) {
      const g = new THREE.Group();
      g.position.set(4.5, 0, -4.35);
      const sofa = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.72), new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.7 }));
      sofa.position.y = 0.24; sofa.castShadow = true;
      const sBack = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 0.18), new THREE.MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.7 }));
      sBack.position.set(0, 0.55, -0.27); sBack.castShadow = true;
      const tv = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.06), new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x6366f1, emissiveIntensity: 0.45 }));
      tv.position.set(0, 1.55, -0.82);
      g.add(sofa, sBack, tv);
      upgradeGroup.add(g);
    }

    if (upg.pod) {
      const g = new THREE.Group();
      g.position.set(5.15, 0, -0.4);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 1.45), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
      base.position.y = 0.05;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 1.45), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
      roof.position.y = 2.0; roof.castShadow = true;
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(1.22, 1.88, 1.38),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.38, roughness: 0.15 })
      );
      glass.position.y = 1.02;
      g.add(base, roof, glass);
      upgradeGroup.add(g);
    }

    if (upg.aicrm) {
      const g = new THREE.Group();
      g.position.set(-5.35, 0, -0.4);
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.0, 0.95), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.4 }));
      rack.position.y = 1.0; rack.castShadow = true;
      g.add(rack);
      [0.6, 1.0, 1.4].forEach((ly, i) => {
        const ledMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x10b981 : 0x38bdf8 });
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.56), ledMat);
        led.position.set(0.43, ly, 0);
        g.add(led);
        serverLedMeshes.push(ledMat);
      });
      upgradeGroup.add(g);
    }

    if (upg.terrace) {
      [[-5.1, 4.1], [5.1, 4.1]].forEach(([px, pz]) => {
        const g = new THREE.Group();
        g.position.set(px, 0, pz);
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.45, 0.65), new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.7 }));
        box.position.y = 0.22; box.castShadow = true;
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 0), new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 }));
        bush.position.y = 0.68; bush.castShadow = true;
        g.add(box, bush);
        upgradeGroup.add(g);
      });
    }
  }

  // Wall sign, corner piece and pet
  function buildDecor() {
    clearGroup(decorGroup);
    pet = null;
    const sign = decor('sign').id, corner = decor('corner').id, petId = decor('pet').id;
    if (sign === 'neon') {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 96;
      const g = c.getContext('2d'), name = profile().name || (window.I18N && I18N.getLang() === 'en' ? 'HR DESK' : 'İK MASASI');
      g.fillStyle = '#1e1b4b'; g.fillRect(0, 0, 512, 96);
      g.font = '900 64px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = '#f472b6'; g.shadowBlur = 22; g.fillStyle = '#fbcfe8';
      g.fillText(name.toLocaleUpperCase(window.I18N ? I18N.getLang() : 'tr'), 256, 52, 480);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      part(decorGroup, new THREE.BoxGeometry(3.5, 0.66, 0.08), std(0x1e1b4b), 0, 2.94, -5.12);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.6), new THREE.MeshBasicMaterial({ map: tex }));
      face.position.set(0, 2.94, -5.07);
      decorGroup.add(face);
    }
    if (sign === 'flag') {
      const colors = [0xf43f5e, 0xfbbf24, 0x10b981, 0x0ea5e9, 0x8b5cf6];
      for (let i = 0; i < 17; i++) {
        const f = part(decorGroup, new THREE.ConeGeometry(0.17, 0.34, 3), std(colors[i % 5]), -5.6 + i * 0.7, 2.86 - Math.abs(Math.sin(i * 0.78)) * 0.14, -5.12);
        f.rotation.x = Math.PI; f.scale.z = 0.2;
      }
    }
    if (corner !== 'none') {
      const g = new THREE.Group();
      g.position.set(5.25, 0, 2.3);
      if (corner === 'palm') {
        part(g, new THREE.CylinderGeometry(0.3, 0.22, 0.42, 12), std(0xe2e8f0), 0, 0.21, 0);
        part(g, new THREE.CylinderGeometry(0.06, 0.1, 1.5, 8), std(0x92642f), 0, 1.1, 0);
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2, leaf = part(g, new THREE.SphereGeometry(0.5, 8, 6), std(i % 2 ? 0x16a34a : 0x22c55e), Math.cos(a) * 0.42, 1.84, Math.sin(a) * 0.42);
          leaf.scale.set(1, 0.14, 0.3); leaf.rotation.set(0, -a, -0.35);
        }
      } else if (corner === 'aquarium') {
        part(g, new THREE.BoxGeometry(0.75, 0.7, 1.7), std(0x334155), 0, 0.35, 0);
        part(g, new THREE.BoxGeometry(0.68, 0.72, 1.6), std(0x38bdf8, { transparent: true, opacity: 0.45, roughness: 0.1 }), 0, 1.06, 0);
        [[0xf97316, 1.1, -0.45], [0xfacc15, 0.95, 0.1], [0xf43f5e, 1.2, 0.5]].forEach(([col, y, z]) => part(g, new THREE.SphereGeometry(0.1, 10, 8), std(col, { emissive: col, emissiveIntensity: 0.35 }), 0.05, y, z).scale.set(0.5, 0.8, 1.4));
      } else {
        part(g, new THREE.BoxGeometry(0.95, 0.22, 1.7), std(0x7c4a21), 0, 0.78, 0);
        part(g, new THREE.BoxGeometry(0.8, 0.03, 1.5), std(0x16a34a), 0, 0.9, 0);
        [[-0.36, -0.7], [0.36, -0.7], [-0.36, 0.7], [0.36, 0.7]].forEach(([x, z]) => part(g, new THREE.BoxGeometry(0.1, 0.68, 0.1), std(0x3f2a14), x, 0.34, z));
        [-0.5, -0.17, 0.17, 0.5].forEach((z, i) => {
          part(g, new THREE.CylinderGeometry(0.025, 0.025, 1.4, 6), std(0xcbd5e1), 0, 1.02, z).rotation.z = Math.PI / 2;
          [-0.2, 0.2].forEach(x => part(g, new THREE.BoxGeometry(0.08, 0.2, 0.06), std(i % 2 ? 0xe11d48 : 0x2563eb), x, 1.0, z));
        });
      }
      decorGroup.add(g);
    }
    if (petId !== 'none') {
      const cat = petId === 'cat', fur = std(cat ? 0xf59e0b : 0xa16207), light = std(0xfff7ed), dark = std(0x1e293b), k = cat ? 0.85 : 1.1;
      pet = new THREE.Group();
      part(pet, new THREE.CapsuleGeometry(0.15, 0.34, 4, 10), fur, 0, 0.3, 0).rotation.x = Math.PI / 2;
      part(pet, new THREE.SphereGeometry(0.17, 12, 10), fur, 0, 0.47, 0.32);
      part(pet, new THREE.SphereGeometry(0.08, 10, 8), light, 0, 0.42, 0.46);
      [-0.07, 0.07].forEach(x => part(pet, new THREE.SphereGeometry(0.022, 6, 6), dark, x, 0.51, 0.47));
      [-0.1, 0.1].forEach(x => {
        if (cat) part(pet, new THREE.ConeGeometry(0.06, 0.13, 4), fur, x, 0.65, 0.3);
        else part(pet, new THREE.SphereGeometry(0.08, 8, 6), dark, x * 1.6, 0.48, 0.3).scale.set(0.5, 1.3, 0.8);
      });
      [[-0.09, -0.16], [0.09, -0.16], [-0.09, 0.16], [0.09, 0.16]].forEach(([x, z]) => part(pet, new THREE.CylinderGeometry(0.035, 0.035, 0.22, 6), light, x, 0.11, z));
      const tail = part(pet, new THREE.CylinderGeometry(0.03, 0.03, cat ? 0.42 : 0.24, 6), fur, 0, 0.5, -0.36);
      tail.rotation.x = -0.5;
      pet.scale.setScalar(k);
      pet.position.set(2.2, 0, 3.6);
      pet.userData = { tail, tx: 2.2, tz: 3.6, wait: 2 };
      decorGroup.add(pet);
    }
  }

  // The pet strolls along the front of the office and stops now and then
  function movePet(dt, tick) {
    if (!pet) return;
    const u = pet.userData, dx = u.tx - pet.position.x, dz = u.tz - pet.position.z, d = Math.hypot(dx, dz);
    u.tail.rotation.z = Math.sin(tick * 0.12) * 0.45;
    if (d > 0.06) {
      const step = Math.min(d, dt * 0.9);
      pet.position.x += (dx / d) * step; pet.position.z += (dz / d) * step;
      pet.position.y = Math.abs(Math.sin(tick * 0.3)) * 0.04;
      pet.rotation.y = Math.atan2(dx, dz);
    } else {
      pet.position.y = 0;
      u.wait -= dt;
      if (u.wait <= 0) { u.wait = 2 + Math.random() * 5; u.tx = -4.2 + Math.random() * 8.2; u.tz = 3.5 + Math.random() * 0.9; }
    }
  }

  function applyProfile(lv) {
    const wall = decor('wall').color || 0xffffff, rug = decor('rug');
    wallMat.color.setHex(wall);
    if (floorPlane.material.map) floorPlane.material.map.dispose();
    floorPlane.material.map = makeOakFloorTexture(lv);
    floorPlane.material.needsUpdate = true;
    rugMesh.visible = rug.id !== 'none';
    rugMesh.material.color.setHex(rug.color || (lv >= 4 ? 0xe0f2fe : 0xfef3c7));
    wallTrimMesh.material.color.setHex(lv >= 4 ? 0xf59e0b : 0xcbd5e1);
    const old = playerMesh.position.clone();
    scene.remove(playerMesh); disposeObject3D(playerMesh);
    const p = profile();
    playerMesh = p && p.made ? buildCharacterMesh(hex(window.Profile.LOOKS.outfit[p.look.outfit]), true, 7, p.look) : buildCharacterMesh(0xf59e0b, true, 7);
    playerMesh.position.copy(old);
    scene.add(playerMesh);
    buildDecor();
  }

  function addPlant(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.36, 10), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.75 }));
    pot.position.y = 0.18; pot.castShadow = true;
    const leaf1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.65 }));
    leaf1.position.y = 0.56; leaf1.castShadow = true;
    const leaf2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65 }));
    leaf2.position.set(0.14, 0.76, 0.06);
    g.add(pot, leaf1, leaf2);
    scene.add(g);
  }

  function bindContextListeners(canvas) {
    if (canvas._ctxBound) return;
    canvas._ctxBound = true;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      contextLost = true;
    }, false);
    canvas.addEventListener('webglcontextrestored', () => {
      contextLost = false;
      if (renderer) {
        try { renderer.dispose(); } catch {}
        renderer = null;
      }
      initialized = false;
      webglOk = false;
      lastBuiltCap = -1;
      lastUpgKey = '';
      lastLook = '';
      lastCssW = 0;
      empMeshes.clear();
      initThree(canvas);
    }, false);
  }

  function initThree(canvas) {
    if (initialized) return webglOk && !contextLost;
    initialized = true;
    if (!window.THREE) return false;
    bindContextListeners(canvas);
    try {
      const w = canvas.clientWidth || 400;
      const h = canvas.clientHeight || 360;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      lastCssW = w; lastCssH = h; lastDpr = dpr;

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0xf6ede0);

      camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 80);
      camCurrentPos = new THREE.Vector3(0, 12.2, 13.0);
      camCurrentLook = new THREE.Vector3(0, 0.2, 0.2);
      camera.position.copy(camCurrentPos);
      camera.lookAt(camCurrentLook);

      const hemi = new THREE.HemisphereLight(0xe0f2fe, 0xfde68a, 0.95);
      scene.add(hemi);

      const sun = new THREE.DirectionalLight(0xfffbeb, 1.15);
      sun.position.set(6, 13, 8);
      sun.castShadow = true;
      sun.shadow.mapSize.width = 1024;
      sun.shadow.mapSize.height = 1024;
      sun.shadow.camera.near = 2;
      sun.shadow.camera.far = 32;
      sun.shadow.camera.left = -9;
      sun.shadow.camera.right = 9;
      sun.shadow.camera.top = 9;
      sun.shadow.camera.bottom = -9;
      sun.shadow.bias = -0.0005;
      scene.add(sun);

      const fill = new THREE.DirectionalLight(0xbae6fd, 0.35);
      fill.position.set(-8, 6, -5);
      scene.add(fill);

      const floorGeo = new THREE.PlaneGeometry(12.2, 10.6);
      const floorMat = new THREE.MeshStandardMaterial({ map: makeOakFloorTexture(1), roughness: 0.78 });
      floorPlane = new THREE.Mesh(floorGeo, floorMat);
      floorPlane.rotation.x = -Math.PI / 2;
      floorPlane.receiveShadow = true;
      scene.add(floorPlane);

      rugMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, 4.4),
        new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.95 })
      );
      rugMesh.rotation.x = -Math.PI / 2;
      rugMesh.position.set(0, 0.01, 0.3);
      rugMesh.receiveShadow = true;
      scene.add(rugMesh);

      wallMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 });
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(12.4, 3.1, 0.24), wallMat);
      backWall.position.set(0, 1.55, -5.35);
      backWall.receiveShadow = true;
      scene.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.1, 10.7), wallMat);
      leftWall.position.set(-6.12, 1.55, -0.05);
      leftWall.receiveShadow = true;
      scene.add(leftWall);

      wallTrimMesh = new THREE.Mesh(
        new THREE.BoxGeometry(12.2, 0.14, 0.28),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.5 })
      );
      wallTrimMesh.position.set(0, 0.08, -5.32);
      scene.add(wallTrimMesh);

      [-3.5, 0, 3.5].forEach((wx) => {
        const winFrame = new THREE.Mesh(
          new THREE.BoxGeometry(2.1, 1.35, 0.10),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 })
        );
        winFrame.position.set(wx, 1.95, -5.23);
        const glass = new THREE.Mesh(
          new THREE.PlaneGeometry(1.9, 1.15),
          new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
        );
        glass.position.set(wx, 1.95, -5.17);
        const glare = new THREE.Mesh(
          new THREE.PlaneGeometry(0.65, 0.22),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
        );
        glare.position.set(wx - 0.35, 2.2, -5.16);
        scene.add(winFrame, glass, glare);
      });

      addPlant(-5.45, 4.45);
      addPlant(5.45, 4.45);

      deskGroup = new THREE.Group();
      upgradeGroup = new THREE.Group();
      npcGroup = new THREE.Group();
      decorGroup = new THREE.Group();
      scene.add(deskGroup, upgradeGroup, npcGroup, decorGroup);

      selectRing = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.72, 28),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
      );
      selectRing.rotation.x = -Math.PI / 2;
      selectRing.position.y = 0.03;
      selectRing.visible = false;
      scene.add(selectRing);

      playerMesh = buildCharacterMesh(0xf59e0b, true, 7);
      scene.add(playerMesh);

      raycaster = new THREE.Raycaster();
      webglOk = true;
      return true;
    } catch (e) {
      console.warn('WebGL 3D init fallback:', e);
      webglOk = false;
      return false;
    }
  }

  function syncEmployeeMeshes(employees) {
    const alive = new Set(employees.map(e => String(e.id)));
    for (const [id, mesh] of empMeshes.entries()) {
      if (!alive.has(id)) {
        npcGroup.remove(mesh);
        disposeObject3D(mesh);
        empMeshes.delete(id);
      }
    }
    employees.forEach((e, idx) => {
      const id = String(e.id);
      if (!empMeshes.has(id)) {
        const col = ROLE_COLORS[e.role] || 0x0ea5e9;
        const m = buildCharacterMesh(col, false, idx + (e.name ? e.name.charCodeAt(0) : 1));
        m.userData.empIdx = idx;
        npcGroup.add(m);
        empMeshes.set(id, m);
      } else {
        empMeshes.get(id).userData.empIdx = idx;
      }
    });
  }

  const _projVec = new THREE.Vector3();
  const _camTargetPos = new THREE.Vector3();
  const _camTargetLook = new THREE.Vector3();
  function projectToOverlay(x, y, z, width, height) {
    _projVec.set(x, y, z).project(camera);
    return {
      x: (_projVec.x * 0.5 + 0.5) * width,
      y: (-_projVec.y * 0.5 + 0.5) * height,
      visible: _projVec.z < 1
    };
  }

  function updateOverlayDOM(overlay, state, npcStates, selectedNpcIdx, floatFx, w, h) {
    if (!overlay) return;

    // 1. Player tag (reused single node)
    if (!playerTagEl || playerTagEl.parentNode !== overlay) {
      playerTagEl = document.createElement('div');
      playerTagEl.className = 'o3d-tag o3d-tag-player';
      overlay.appendChild(playerTagEl);
    }
    const pTag = projectToOverlay(playerMesh.position.x, 1.72, playerMesh.position.z, w, h);
    if (pTag.visible) {
      const p = profile(), lbl = (p && p.name) || (window.I18N ? window.I18N.t('playerTag') : 'SEN (İK)');
      if (playerTagEl.textContent !== lbl) playerTagEl.textContent = lbl;
      playerTagEl.style.display = 'inline-flex';
      playerTagEl.style.left = `${pTag.x.toFixed(1)}px`;
      playerTagEl.style.top = `${pTag.y.toFixed(1)}px`;
    } else {
      playerTagEl.style.display = 'none';
    }

    // 2. Employee tags (keyed pool)
    const aliveIds = new Set();
    state.employees.forEach((emp, i) => {
      const id = String(emp.id);
      aliveIds.add(id);
      const mesh = empMeshes.get(id);
      const n = npcStates[emp.id];
      let el = empTagPool.get(id);
      if (!el || el.parentNode !== overlay) {
        el = document.createElement('div');
        el.className = 'o3d-tag';
        const pill = document.createElement('span');
        pill.className = 'o3d-pill';
        const nameSpan = document.createElement('span');
        el.appendChild(pill);
        el.appendChild(nameSpan);
        overlay.appendChild(el);
        empTagPool.set(id, el);
      }
      if (!mesh || !n || n.mode === 'leave') { el.style.display = 'none'; return; }
      const head = projectToOverlay(mesh.position.x, 1.78, mesh.position.z, w, h);
      if (!head.visible) { el.style.display = 'none'; return; }

      el.style.display = 'inline-flex';
      el.style.left = `${head.x.toFixed(1)}px`;
      el.style.top = `${head.y.toFixed(1)}px`;
      el.classList.toggle('sel', selectedNpcIdx === i);

      const pill = el.firstChild;
      const nameSpan = el.lastChild;
      const first = emp.name.split(' ')[0];
      if (nameSpan.textContent !== first) nameSpan.textContent = first;

      const modeKey = n.mode;
      if (el.dataset.mode !== modeKey) {
        el.dataset.mode = modeKey;
        if (modeKey === 'slack') { pill.style.display = 'inline-block'; pill.className = 'o3d-pill warn'; pill.textContent = '📱 !'; }
        else if (modeKey === 'coffee') { pill.style.display = 'inline-block'; pill.className = 'o3d-pill blue'; pill.textContent = '☕'; }
        else if (modeKey === 'canteen') { pill.style.display = 'inline-block'; pill.className = 'o3d-pill blue'; pill.textContent = '🍽️'; }
        else if (modeKey === 'pod') { pill.style.display = 'inline-block'; pill.className = 'o3d-pill good'; pill.textContent = '🎧'; }
        else { pill.style.display = 'none'; }
      }
    });
    for (const [id, el] of empTagPool.entries()) {
      if (!aliveIds.has(id)) {
        if (el.parentNode) el.parentNode.removeChild(el);
        empTagPool.delete(id);
      }
    }

    // 3. Floating FX tags (fixed pool)
    while (fxTagPool.length < floatFx.length) {
      const fxEl = document.createElement('div');
      fxEl.className = 'o3d-fx';
      overlay.appendChild(fxEl);
      fxTagPool.push(fxEl);
    }
    fxTagPool.forEach((el, idx) => {
      const f = floatFx[idx];
      if (!f) { el.style.display = 'none'; return; }
      if (el.parentNode !== overlay) overlay.appendChild(el);
      const fw = toWorld(f.x, f.y);
      const fp = projectToOverlay(fw.x, 1.95 + (1 - f.life) * 0.9, fw.z, w, h);
      if (!fp.visible) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      el.style.left = `${fp.x.toFixed(1)}px`;
      el.style.top = `${fp.y.toFixed(1)}px`;
      el.style.color = f.color;
      el.style.opacity = Math.min(1, f.life * 2.2).toFixed(2);
      if (el.textContent !== f.text) el.textContent = f.text;
    });
  }

  // Smallest pull-back that keeps every desk (and whoever sits there) inside a portrait canvas
  function fitIsoZoom(aspect) {
    const cam = new THREE.PerspectiveCamera(camera.fov, aspect, 0.1, 80);
    const p = new THREE.Vector3();
    for (let k = 1; k < 1.8; k += 0.03) {
      cam.position.set(0, 0.2 + 12 * k, 0.2 + 12.8 * k);
      cam.lookAt(0, 0.2, 0.2);
      cam.updateMatrixWorld();
      const fits = deskWorldSpots.every(d => [-0.9, 0.9].every(dx => Math.abs(p.set(d.x + dx, 0.6, d.z + 0.6).project(cam).x) < 0.96));
      if (fits) return k;
    }
    return 1.8;
  }

  function render3D(ctx) {
    const { canvas, overlay, state, off, playerPos, npcStates, selectedNpcIdx, floatFx, dt, now, walkTick, trauma } = ctx;
    if (!initThree(canvas)) return false;

    const w = canvas.clientWidth || 400;
    const h = canvas.clientHeight || 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w !== lastCssW || h !== lastCssH || dpr !== lastDpr) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      lastCssW = w; lastCssH = h; lastDpr = dpr;
      isoZoom = 0;
    }

    const upg = state.upgrades || {};
    const upgKey = Object.keys(upg).filter(k => upg[k]).sort().join(',');
    const prof = profile(), lv = state.officeLv || 1;
    const desk = decor('desk').id;
    if (lastBuiltCap !== off.cap || lastUpgKey !== upgKey + desk) {
      buildDesks(off.cap, upg);
      buildUpgrades(upg);
      lastBuiltCap = off.cap;
      lastUpgKey = upgKey + desk;
      isoZoom = 0;
    }
    const look = JSON.stringify([lv, prof && prof.look, prof && prof.name, prof && prof.made, prof && prof.use, window.I18N && I18N.getLang()]);
    if (lastLook !== look) { lastLook = look; applyProfile(lv); }
    movePet(dt, walkTick);

    serverLedMeshes.forEach((m, i) => {
      const on = (Math.floor(walkTick / 18) + i) % 2 === 0;
      m.color.setHex(on ? 0x10b981 : 0x38bdf8);
    });

    const pw = toWorld(playerPos.x, playerPos.y);
    const pdx = pw.x - playerMesh.position.x;
    const pdz = pw.z - playerMesh.position.z;
    const pMoving = Math.hypot(pdx, pdz) > 0.008;
    playerMesh.position.set(pw.x, 0, pw.z);
    if (pMoving) {
      playerMesh.rotation.y = Math.atan2(pdx, pdz);
      playerMesh.userData.body.position.y = Math.abs(Math.sin(walkTick * 0.25)) * 0.09;
      playerMesh.userData.armL.rotation.x = Math.sin(walkTick * 0.25) * 0.45;
      playerMesh.userData.armR.rotation.x = -Math.sin(walkTick * 0.25) * 0.45;
    } else {
      playerMesh.userData.body.position.y = Math.sin(walkTick * 0.07) * 0.02;
      playerMesh.userData.armL.rotation.x = 0;
      playerMesh.userData.armR.rotation.x = 0;
    }

    syncEmployeeMeshes(state.employees);
    let selPos = null;
    deskWorldSpots.forEach((ds, i) => {
      const emp = state.employees[i];
      if (!emp) {
        ds.screenMat.color.setHex(0xe2e8f0);
        ds.screenMat.emissive.setHex(0x94a3b8);
        ds.screenMat.emissiveIntensity = 0.15;
        return;
      }
      const n = npcStates[emp.id];
      if (!n) return;
      if (n.mode === 'work') {
        ds.screenMat.color.setHex(0x34d399); ds.screenMat.emissive.setHex(0x10b981); ds.screenMat.emissiveIntensity = 0.65;
      } else if (n.mode === 'slack') {
        ds.screenMat.color.setHex(0xfb7185); ds.screenMat.emissive.setHex(0xf43f5e); ds.screenMat.emissiveIntensity = 0.75;
      } else {
        ds.screenMat.color.setHex(0x7dd3fc); ds.screenMat.emissive.setHex(0x0ea5e9); ds.screenMat.emissiveIntensity = 0.4;
      }

      const mesh = empMeshes.get(String(emp.id));
      if (!mesh) return;
      mesh.visible = n.mode !== 'leave'; // empty desk while on leave
      const ew = toWorld(n.x, n.y);
      const edx = ew.x - mesh.position.x;
      const edz = ew.z - mesh.position.z;
      const eMoving = Math.hypot(edx, edz) > 0.01;
      mesh.position.set(ew.x, 0, ew.z);
      if (eMoving) {
        mesh.rotation.y = Math.atan2(edx, edz);
      } else {
        mesh.rotation.y = n.mode === 'slack' ? 0.25 : Math.PI;
      }
      mesh.userData.phone.visible = n.mode === 'slack';
      const bob = Math.sin(walkTick * 0.16 + n.bob) * (n.mode === 'work' ? 0.045 : 0.025);
      mesh.userData.body.position.y = Math.max(0, bob);
      if (n.mode === 'work') {
        mesh.userData.armL.rotation.x = -0.65 + Math.sin(walkTick * 0.35 + n.bob) * 0.18;
        mesh.userData.armR.rotation.x = -0.65 - Math.sin(walkTick * 0.35 + n.bob) * 0.18;
      } else if (n.mode === 'slack') {
        mesh.userData.armL.rotation.x = -0.15;
        mesh.userData.armR.rotation.x = -0.85;
      } else {
        mesh.userData.armL.rotation.x = Math.sin(walkTick * 0.2 + n.bob) * 0.3;
        mesh.userData.armR.rotation.x = -Math.sin(walkTick * 0.2 + n.bob) * 0.3;
      }
      if (selectedNpcIdx === i) selPos = mesh.position;
    });

    if (selPos) {
      selectRing.visible = true;
      selectRing.position.set(selPos.x, 0.035, selPos.z);
      const pulse = 1 + Math.sin(walkTick * 0.14) * 0.08;
      selectRing.scale.set(pulse, pulse, 1);
    } else {
      selectRing.visible = false;
    }

    if (camMode === 'follow') {
      _camTargetPos.set(playerMesh.position.x * 0.65, 6.8, playerMesh.position.z + 6.4);
      _camTargetLook.set(playerMesh.position.x, 0.5, playerMesh.position.z - 0.3);
    } else {
      if (!isoZoom) isoZoom = fitIsoZoom(w / h);
      _camTargetPos.set(0, 0.2 + 12 * isoZoom, 0.2 + 12.8 * isoZoom);
      _camTargetLook.set(0, 0.2, 0.2);
    }

    const camLerp = 1 - Math.exp(-5.5 * dt);
    camCurrentPos.lerp(_camTargetPos, camLerp);
    camCurrentLook.lerp(_camTargetLook, camLerp);

    let sx = 0, sy = 0;
    if (trauma > 0 && !state.reduceMotion) {
      const mag = trauma * trauma * 0.28;
      sx = Math.sin(now * 0.055) * mag;
      sy = Math.cos(now * 0.068) * mag;
    }
    camera.position.set(camCurrentPos.x + sx, camCurrentPos.y + sy, camCurrentPos.z);
    camera.lookAt(camCurrentLook);

    renderer.render(scene, camera);
    updateOverlayDOM(overlay, state, npcStates, selectedNpcIdx, floatFx, w, h);
    return true;
  }

  function handlePointer(ev, canvas, employees) {
    if (!webglOk || contextLost || !camera || !raycaster) return null;
    const rect = canvas.getBoundingClientRect();
    const ndcX = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);

    const hitMeshes = [];
    empMeshes.forEach(m => { if (m.visible && m.userData && m.userData.hit) hitMeshes.push(m.userData.hit); });
    const empHits = raycaster.intersectObjects(hitMeshes, false);
    if (empHits.length > 0) {
      const grp = empHits[0].object.parent;
      const idx = grp && typeof grp.userData.empIdx === 'number' ? grp.userData.empIdx : null;
      if (idx !== null && employees[idx]) {
        const l = toLogical(grp.position.x, grp.position.z);
        return { empIdx: idx, tx: l.x, ty: l.y };
      }
    }

    const floorHits = raycaster.intersectObject(floorPlane, false);
    if (floorHits.length > 0) {
      const pt = floorHits[0].point;
      const l = toLogical(pt.x, pt.z);
      return { empIdx: null, tx: l.x, ty: l.y };
    }
    return null;
  }

  function toggleCam() {
    camMode = camMode === 'iso' ? 'follow' : 'iso';
    return camMode;
  }

  function getCamMode() { return camMode; }

  window.Office3D = {
    render3D,
    handlePointer,
    toggleCam,
    getCamMode,
    isWebGL: () => webglOk && !contextLost
  };
})();
