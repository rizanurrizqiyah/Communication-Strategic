/* =========================================================
   Comm-Plan Live — Studio melingkar dengan 12 zona
   Dipakai di VR (skala 1) & AR (miniatur)
   ========================================================= */
(function () {
  if (!window.AFRAME) return;
  const M = window.SModels, D = window.STRATCOM, el = M.el, O = M.orang;
  const polos = s => s.replace(/<[^>]+>/g, "");
  const R0 = 10.5;

  function langkahTopik(t) {
    const intro = { judul: `${t.zona} · ${t.judul}`, isi: polos(t.ringkas) };
    const P = { 4: M.GRID.map(x => `${x.n}: ${x.i}`), 6: M.RUMAH.map(x => `${x.j}: ${x.i}`), 7: M.PESO.map(x => `${x.n}: ${x.i}`), 12: M.AMEC.map(x => `${x.n}: ${x.i}`) };
    const L = P[t.id] || (t.aktivitas.tipe === "urut" ? t.aktivitas.item : t.poin.map(polos));
    return [intro, ...L.map((x, i) => ({ judul: `${t.zona} · langkah ${i + 1}/${L.length}`, isi: x }))];
  }

  window.bangunStudio = function (root, opsi = {}) {
    const R = el("a-entity", {}, root);
    // lantai studio mengkilap + garis neon
    el("a-cylinder", { radius: 15, height: .3, position: "0 -.15 0", color: "#0D2552", material: "metalness: .5; roughness: .3", "segments-radial": 64 }, R);
    [[14.6, 15, "#FFFFFF"], [6.6, 6.8, "#7EA2FF"], [3, 3.12, "#FFFFFF"]].forEach(([a, b, w]) => el("a-ring", { "radius-inner": a, "radius-outer": b, rotation: "-90 0 0", position: "0 .02 0", color: w, material: "shader: flat", "segments-theta": 64 }, R));
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; el("a-box", { width: .05, height: .01, depth: 8, position: `${(Math.cos(a) * 10.8).toFixed(2)} .02 ${(Math.sin(a) * 10.8).toFixed(2)}`, rotation: `0 ${-a * 180 / Math.PI + 90} 0`, color: "#FFFFFF", material: "shader: flat; opacity: .35; transparent: true" }, R); }
    // menara siar di pusat
    const tw = el("a-entity", { position: "0 0 0" }, R);
    el("a-cylinder", { radius: 1.3, height: .35, position: "0 .17 0", color: "#13306B" }, tw);
    el("a-cylinder", { radius: .16, height: 4.2, position: "0 2.4 0", color: "#E5E7EB", material: "metalness: .7; roughness: .3" }, tw);
    el("a-sphere", { radius: .28, position: "0 4.6 0", color: "#13306B", material: "emissive: #13306B; emissiveIntensity: .9", animation: "property: material.emissiveIntensity; from: .3; to: 1.2; dir: alternate; loop: true; dur: 700" }, tw);
    [0, 1, 2].forEach(k => el("a-torus", { radius: .5, "radius-tubular": .025, position: "0 4.6 0", rotation: "90 0 0", color: ["#7D97CF", "#13306B", "#C3D0EA"][k], material: "shader: flat; transparent: true", animation: `property: scale; from: 1 1 1; to: 5 5 5; loop: true; dur: 3000; delay: ${k * 1000}; easing: linear`, animation__o: `property: material.opacity; from: .9; to: 0; loop: true; dur: 3000; delay: ${k * 1000}; easing: linear` }, tw));
    // pita ticker berputar
    const tick = el("a-cylinder", { radius: 1.05, height: .45, position: "0 1.2 0", "open-ended": true, animation: "property: rotation; to: 0 360 0; loop: true; dur: 30000; easing: linear" }, tw);
    M.tekstur(tick, M.kanvas(2048, 96, (g, w, h) => { g.fillStyle = "#13306B"; g.fillRect(0, 0, w, h); g.fillStyle = "#FFFFFF"; g.font = `800 52px ${M.FONT}`; g.fillText("● COMM-PLAN LIVE  ▸  RISET  ▸  STAKEHOLDER  ▸  SMART & KPI  ▸  PESAN  ▸  PESO  ▸  KRISIS  ▸  ETIKA  ▸  EVALUASI AMEC  ", 20, 66); }), "double");
    const logoG = el("a-entity", { position: "0 3.1 0", animation: "property: rotation; to: 0 360 0; loop: true; dur: 16000; easing: linear" }, tw);
    const logo = el("a-plane", { width: 2.6, height: .8, position: "0 0 .02" }, logoG);
    const logo2 = el("a-plane", { width: 2.6, height: .8, position: "0 0 -.02", rotation: "0 180 0" }, logoG);
    logo.setAttribute("geometry", "primitive: plane; width: 2.6; height: .8"); logo2.setAttribute("geometry", "primitive: plane; width: 2.6; height: .8");
    const ilkom = new Image(), usg = new Image(); let siap = 0;
    const pasangLogo = () => { if (++siap < 2) return; const kv = M.kanvas(780, 240, (g, w, h) => { g.fillStyle = "#FFFFFF"; M.kotakBulat(g, 0, 0, w, h, 36); g.fill(); g.strokeStyle = "#13306B"; g.lineWidth = 8; g.stroke(); const hu = 200, wu = usg.width * hu / usg.height; g.drawImage(usg, 30, 20, wu, hu); const wi = w - wu - 90, hi = ilkom.height * wi / ilkom.width; g.drawImage(ilkom, wu + 60, (h - hi) / 2, wi, hi); }); M.tekstur(logo, kv, "front"); M.tekstur(logo2, kv, "front"); };
    ilkom.onload = usg.onload = pasangLogo; ilkom.src = "logo-ilkom.png"; usg.src = "logo-usg.png";

    const zona = [];
    D.topik.forEach((t, k) => {
      const a = (k / D.topik.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / D.topik.length;
      const x = Math.cos(a) * R0, z = Math.sin(a) * R0, yaw = Math.atan2(-x, -z) * 180 / Math.PI;
      const g = el("a-entity", { position: `${x.toFixed(2)} 0 ${z.toFixed(2)}`, rotation: `0 ${yaw.toFixed(1)} 0` }, R);
      el("a-cylinder", { radius: 2.15, height: .12, position: "0 .06 0", color: "#FFFFFF" }, g);
      el("a-ring", { "radius-inner": 2.05, "radius-outer": 2.2, rotation: "-90 0 0", position: "0 .13 0", color: t.warna, material: "shader: flat" }, g);
      // LED wall
      el("a-box", { width: 2.9, height: 1.75, depth: .12, position: "0 1.75 -1.55", color: "#0A1F44" }, g);
      M.layarTeori(g, t, "0 1.75 -1.48", 2.75);
      [-1.4, 1.4].forEach(px => el("a-box", { width: .08, height: 2.7, depth: .08, position: `${px} 1.35 -1.55`, color: t.warna, material: "emissive: " + t.warna + "; emissiveIntensity: .6" }, g));
      // papan neon nama zona
      const papan = el("a-plane", { width: 2.6, height: .5, position: "0 2.95 -1.5" }, g);
      M.tekstur(papan, M.kanvas(800, 154, (c, w, h) => { c.fillStyle = "rgba(10,31,68,.9)"; M.kotakBulat(c, 4, 4, w - 8, h - 8, 30); c.fill(); c.strokeStyle = t.warna; c.lineWidth = 8; c.stroke(); c.shadowColor = t.warna; c.shadowBlur = 20; c.fillStyle = "#fff"; c.textAlign = "center"; M.pas(c, `${t.ikon} ${t.zona.toUpperCase()}`, w - 60, 60, 26); c.fillText(`${t.ikon} ${t.zona.toUpperCase()}`, w / 2, 76); c.shadowBlur = 0; c.fillStyle = "#E9EEF7"; c.font = `600 26px ${M.FONT}`; c.fillText(`${t.minggu} · ${t.sub} · ketuk untuk langkah berikutnya`, w / 2, 124); }), "front");
      const isi = el("a-entity", { position: "0 .12 -.2" }, g), ctx = { isi, fig: [], t };
      PROP[t.id](ctx);
      const sentuh = el("a-box", { width: 4.2, height: 3.2, depth: 4.2, position: "0 1.6 0", class: "klik", material: "opacity: 0; transparent: true; depthWrite: false" }, g);
      const L = langkahTopik(t); let i = 0;
      const ctl = { t, langkah: L, lanjut() { i = (i + 1) % L.length; (ANIM[t.id] || ANIM.umum)(ctx, i); return this.info(); }, info() { return { ...L[i], topik: t.id }; } };
      zona.push({ t, ctl, g, sentuh, pos: [x, z], yaw });
    });
    return { R, zona, R0 };
  };

  const F = (c, o) => { const f = O(c.isi, o); c.fig.push(f); return f; };
  const BAJU = ["#13306B", "#0D2552", "#7D97CF", "#C3D0EA", "#1B3E80", "#4A6CB5"];
  const PROP = {
    1: c => { // news desk + ON AIR
      el("a-box", { width: 1.9, height: .75, depth: .6, position: "0 .37 -.2", color: "#0A1F44" }, c.isi);
      el("a-box", { width: 1.95, height: .06, depth: .65, position: "0 .76 -.2", color: "#13306B", material: "emissive: #13306B; emissiveIntensity: .5" }, c.isi);
      F(c, { pos: "-.45 0 -.75", baju: "#0D2552", p: true, jilbab: "#E9EEF7" }); F(c, { pos: ".45 0 -.75", baju: "#0F172A", rambut: "#111827" });
      c.onair = el("a-plane", { width: .9, height: .3, position: "1.3 2.1 -1.3" }, c.isi);
      M.tekstur(c.onair, M.kanvas(300, 100, (g, w, h) => { g.fillStyle = "#13306B"; M.kotakBulat(g, 0, 0, w, h, 16); g.fill(); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = `800 52px ${M.FONT}`; g.fillText("ON AIR", w / 2, 68); }));
      const kam = el("a-entity", { position: "-1.1 0 .9", rotation: "0 20 0" }, c.isi);
      el("a-cylinder", { radius: .03, height: 1.2, position: "0 .6 0", color: "#111827" }, kam); el("a-box", { width: .3, height: .25, depth: .45, position: "0 1.3 0", color: "#1F2937" }, kam); el("a-cylinder", { radius: .09, height: .2, rotation: "90 0 0", position: "0 1.3 -.3", color: "#111827" }, kam);
    },
    2: c => { // roda RPIE
      c.roda = el("a-entity", { position: "0 1.15 -.6" }, c.isi);
      ["#13306B", "#0D2552", "#7D97CF", "#C3D0EA"].forEach((w, k) => el("a-cylinder", { radius: .85, height: .12, "theta-start": k * 90, "theta-length": 88, rotation: "90 0 0", color: w }, c.roda));
      [["R", "Research"], ["P", "Planning"], ["I", "Implementation"], ["E", "Evaluation"]].forEach(([h, n], k) => { const a = (k * 90 + 45) * Math.PI / 180; M.label(c.roda, h + " · " + n, null, `${(Math.sin(a) * .5).toFixed(2)} ${(Math.cos(a) * .5).toFixed(2)} .1`, .55, "#0A1F44"); });
      el("a-cylinder", { radius: .05, height: 1.1, position: "0 .55 -.62", color: "#374151" }, c.isi);
      F(c, { pos: "1.15 0 .2", rot: -30, baju: "#7D97CF", rambut: "#111827" });
    },
    3: c => { // SWOT boards + parabola
      [["S", "#1B3E80", -.5, 1.5], ["W", "#4A6CB5", .5, 1.5], ["O", "#3B82F6", -.5, .85], ["T", "#13306B", .5, .85]].forEach(([h, w, x, y]) => {
        const p = el("a-plane", { width: .9, height: .58, position: `${x} ${y} -.7` }, c.isi);
        M.tekstur(p, M.kanvas(300, 194, (g, W, H) => { g.fillStyle = w; M.kotakBulat(g, 0, 0, W, H, 20); g.fill(); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = `800 110px ${M.FONT}`; g.fillText(h, W / 2, 140); }));
      });
      c.dish = el("a-entity", { position: "1.3 0 .3" }, c.isi);
      el("a-cylinder", { radius: .04, height: 1.2, position: "0 .6 0", color: "#9CA3AF" }, c.dish);
      el("a-sphere", { radius: .45, "theta-length": 50, position: "0 1.45 0", rotation: "-60 0 0", color: "#E5E7EB", material: "side: double", animation: "property: rotation; from: -60 0 0; to: -60 360 0; loop: true; dur: 12000; easing: linear" }, c.dish);
    },
    4: c => { // grid lantai power-interest
      [["#13306B", .45, -.45], ["#0D2552", -.45, -.45], ["#7D97CF", .45, .45], ["#64748B", -.45, .45]].forEach(([w, x, z]) => el("a-box", { width: .86, height: .03, depth: .86, position: `${x} .02 ${z - .3}`, color: w, material: "opacity: .8; transparent: true" }, c.isi));
      M.label(c.isi, "KEKUASAAN ↑ · KEPENTINGAN →", null, "0 .5 -1.3", 1.4, "#0A1F44");
      for (let k = 0; k < 6; k++) F(c, { pos: `${((k % 3) - 1) * .5} .03 ${(k < 3 ? -.75 : .15)}`, skala: .55, baju: BAJU[k], p: k % 2 === 1, rambut: "#1F2937" });
    },
    5: c => { // bullseye + panah
      c.target = el("a-entity", { position: "0 1.2 -.7" }, c.isi);
      ["#FFFFFF", "#13306B", "#FFFFFF", "#13306B", "#C3D0EA"].forEach((w, k) => el("a-cylinder", { radius: .8 - k * .16, height: .05 + k * .01, rotation: "90 0 0", position: `0 0 ${k * .012}`, color: w }, c.target));
      el("a-cylinder", { radius: .04, height: 1.2, position: "0 .5 -.75", color: "#374151" }, c.isi);
      c.panah = el("a-entity", { position: "0 1.2 1.2", rotation: "0 0 0" }, c.isi);
      el("a-cylinder", { radius: .02, height: .9, rotation: "90 0 0", color: "#0A1F44" }, c.panah); el("a-cone", { "radius-bottom": .06, "radius-top": 0, height: .15, rotation: "-90 0 0", position: "0 0 -.5", color: "#0A1F44" }, c.panah);
      M.label(c.isi, "S · M · A · R · T", "Specific Measurable Achievable Relevant Time-bound", "0 2.25 -.7", 1.4, "#0D2552");
    },
    6: c => { // message house 3D
      c.bag = [];
      c.bag[4] = el("a-box", { width: 2, height: .2, depth: .8, position: "0 .1 -.5", color: "#0A1F44" }, c.isi);
      [-.65, 0, .65].forEach((x, k) => c.bag[k + 1] = el("a-box", { width: .38, height: 1, depth: .5, position: `${x} .7 -.5`, color: ["#13306B", "#0D2552", "#7D97CF"][k] }, c.isi));
      c.bag[0] = el("a-cone", { "radius-bottom": 1.45, "radius-top": .03, height: .75, "segments-radial": 4, rotation: "0 45 0", scale: "1 1 .45", position: "0 1.58 -.5", color: "#C3D0EA" }, c.isi);
      M.label(c.isi, "Pesan Payung", null, "0 1.55 .0", .8, "#0D2552"); M.label(c.isi, "Fondasi: Bukti", null, "0 .12 -.05", .8, "#0A1F44");
    },
    7: c => { // PESO discs + menara kecil
      c.disk = [["#13306B", -.4, -.9, "P"], ["#C3D0EA", .4, -.9, "E"], ["#7D97CF", -.4, -.1, "S"], ["#0D2552", .4, -.1, "O"]].map(([w, x, z, h], k) => { const d = el("a-cylinder", { radius: .6, height: .06, position: `${x} ${.04 + k * .01} ${z}`, color: w, material: "opacity: .75; transparent: true" }, c.isi); M.label(c.isi, h === "P" ? "Paid" : h === "E" ? "Earned" : h === "S" ? "Shared" : "Owned", null, `${x * 2.3} .45 ${z}`, .5, w === "#C3D0EA" ? "#0D2552" : w); return d; });
      c.inti = el("a-sphere", { radius: .14, position: "0 .3 -.5", color: "#fff", material: "emissive: #C3D0EA; emissiveIntensity: .6" }, c.isi);
    },
    8: c => { // ponsel raksasa + ring light + hati melayang
      const hp = el("a-entity", { position: ".55 1.15 -.3", rotation: "0 -15 0" }, c.isi);
      el("a-box", { width: .95, height: 1.8, depth: .08, color: "#111827" }, hp);
      const lay = el("a-plane", { width: .85, height: 1.65, position: "0 0 .045" }, hp);
      M.tekstur(lay, M.kanvas(300, 580, (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#13306B"); gr.addColorStop(1, "#0D2552"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        g.fillStyle = "#fff"; g.font = `800 26px ${M.FONT}`; g.fillText("@prodi.ilkom.usg", 20, 46);
        for (let k = 0; k < 3; k++) { g.fillStyle = "rgba(255,255,255,.92)"; M.kotakBulat(g, 18, 70 + k * 165, w - 36, 150, 16); g.fill(); g.fillStyle = ["#7D97CF", "#C3D0EA", "#1B3E80"][k]; M.kotakBulat(g, 30, 82 + k * 165, 90, 90, 12); g.fill(); g.fillStyle = "#0A1F44"; g.font = `700 20px ${M.FONT}`; g.fillText(["Pilar: Prestasi", "Pilar: Tips Kuliah", "Pilar: Karier"][k], 132, 112 + k * 165); g.fillStyle = "#64748B"; g.font = `600 18px ${M.FONT}`; g.fillText("♥ 1,2K  💬 86  ↗ 40", 132, 150 + k * 165); }
      }));
      const ring = el("a-torus", { radius: .45, "radius-tubular": .04, position: "1.55 1.5 .4", rotation: "0 -50 0", color: "#fff", material: "emissive: #fff; emissiveIntensity: .8" }, c.isi);
      el("a-cylinder", { radius: .02, height: 1, position: "1.55 .55 .4", color: "#111827" }, c.isi);
      c.hati = [0, 1, 2, 3].map(k => el("a-octahedron", { radius: .07, position: `${-.6 + k * .4} 1 -.4`, color: ["#13306B", "#7D97CF", "#C3D0EA", "#13306B"][k], material: "emissive: #13306B; emissiveIntensity: .3", animation: `property: position; from: ${-.6 + k * .4} 1 -.4; to: ${-.6 + k * .4} 2.6 -.4; loop: true; dur: ${2500 + k * 400}; easing: easeOutSine`, animation__o: `property: scale; from: 1 1 1; to: 0 0 0; loop: true; dur: ${2500 + k * 400}` }, c.isi));
      F(c, { pos: "-1.1 0 .3", rot: 30, baju: "#C3D0EA", p: true, jilbab: "#CBD6EC" });
    },
    9: c => { // crisis room: sirine, meja, kentongan
      el("a-cylinder", { radius: .7, height: .05, position: "0 .75 -.5", color: "#1F2937" }, c.isi);
      el("a-cylinder", { radius: .08, height: .72, position: "0 .37 -.5", color: "#111827" }, c.isi);
      c.sirine = el("a-entity", { position: "0 2.15 -1.2" }, c.isi);
      el("a-cylinder", { radius: .18, height: .25, color: "#13306B", material: "emissive: #13306B; emissiveIntensity: 1", animation: "property: material.emissiveIntensity; from: .2; to: 1.4; dir: alternate; loop: true; dur: 400" }, c.sirine);
      el("a-cone", { "radius-bottom": .6, "radius-top": .15, height: 1.6, position: ".6 0 0", rotation: "0 0 90", color: "#13306B", material: "shader: flat; opacity: .15; transparent: true; side: double; depthWrite: false" }, c.sirine);
      c.sirine.setAttribute("animation", "property: rotation; to: 0 360 0; loop: true; dur: 1500; easing: linear");
      for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + .4; F(c, { pos: `${(Math.cos(a) * 1).toFixed(2)} 0 ${(-.5 + Math.sin(a) * 1).toFixed(2)}`, rot: -a * 180 / Math.PI - 90, skala: .85, baju: BAJU[k], p: k === 1, rambut: "#111827" }); }
      const ken = el("a-entity", { position: "1.45 0 .4" }, c.isi);
      el("a-box", { width: .06, height: 1.7, depth: .06, position: "0 .85 0", color: "#78350F" }, ken); el("a-box", { width: .5, height: .06, depth: .06, position: ".2 1.7 0", color: "#78350F" }, ken);
      c.kentongan = el("a-cylinder", { radius: .1, height: .6, position: ".4 1.32 0", color: "#A16207" }, ken);
      M.label(c.isi, "Kentongan titir", "kode bahaya", "1.45 2.05 .45", .55, "#0D2552");
    },
    10: c => { // town hall: podium + audiens
      el("a-box", { width: .55, height: .95, depth: .4, position: "0 .47 -1", color: "#1B3E80" }, c.isi);
      c.pembicara = F(c, { pos: "0 0 -1.35", baju: "#0A1F44", rambut: "#111827" });
      for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) F(c, { pos: `${-.9 + k * .6} 0 ${.2 + r * .6}`, rot: 180, skala: .7, baju: BAJU[(k + r * 2) % 6], p: (k + r) % 2 === 1, rambut: "#1F2937" });
    },
    11: c => { // fact-check: perisai + kaca pembesar
      c.perisai = el("a-entity", { position: "-.5 1.2 -.7" }, c.isi);
      el("a-cylinder", { radius: .55, height: .1, "segments-radial": 6, rotation: "90 0 0", color: "#234A8F" }, c.perisai);
      el("a-cylinder", { radius: .38, height: .12, "segments-radial": 6, rotation: "90 0 0", color: "#C3D0EA" }, c.perisai);
      c.lup = el("a-entity", { position: ".6 1.2 -.4", rotation: "0 0 -30" }, c.isi);
      el("a-torus", { radius: .3, "radius-tubular": .05, color: "#E5E7EB" }, c.lup); el("a-circle", { radius: .3, color: "#BAE6FD", material: "opacity: .35; transparent: true; side: double" }, c.lup); el("a-cylinder", { radius: .05, height: .5, position: "0 -.55 0", color: "#1F2937" }, c.lup);
      const stamp = el("a-plane", { width: .9, height: .35, position: ".1 .45 .3", rotation: "-60 0 8" }, c.isi);
      M.tekstur(stamp, M.kanvas(360, 140, (g, w, h) => { g.strokeStyle = "#13306B"; g.lineWidth = 10; M.kotakBulat(g, 8, 8, w - 16, h - 16, 16); g.stroke(); g.fillStyle = "#13306B"; g.textAlign = "center"; g.font = `800 60px ${M.FONT}`; g.fillText("HOAKS?", w / 2, 92); }));
    },
    12: c => { // dashboard batang AMEC
      c.bar = []; const W = ["#CBD6EC", "#8FA3CF", "#3D63B0", "#2E57A6", "#13306B", "#C3D0EA"];
      for (let k = 0; k < 6; k++) { const h = .3 + k * .28; c.bar.push(el("a-box", { width: .3, height: h, depth: .3, position: `${-1 + k * .4} ${h / 2} -.6`, color: W[k] }, c.isi)); M.label(c.isi, M.AMEC[k].n, null, `${-1 + k * .4} ${h + .15} -.42`, .42, W[k] === "#C3D0EA" ? "#0D2552" : W[k] === "#CBD6EC" ? "#18397A" : W[k]); }
      F(c, { pos: "1.4 0 .4", rot: -40, baju: "#0D2552", p: true, jilbab: "#DDE4F2" });
    }
  };

  const lompat = f => { if (f._y0 === undefined) f._y0 = f.object3D.position.y; f.removeAttribute("animation__lompat"); f.setAttribute("animation__lompat", `property: object3D.position.y; from: ${f._y0 + .25}; to: ${f._y0}; dur: 700; easing: easeOutBack`); };
  const ANIM = {
    umum: c => c.fig.forEach((f, k) => setTimeout(() => lompat(f), k * 110)),
    1: (c, i) => { c.onair.setAttribute("animation__k", "property: scale; from: 1.3 1.3 1.3; to: 1 1 1; dur: 500"); ANIM.umum(c); },
    2: (c, i) => c.roda.setAttribute("animation__r", `property: rotation; to: 0 0 ${-((i - 1 + 9) % 9) * 40}; dur: 900; easing: easeInOutQuad`),
    3: (c, i) => ANIM.umum(c),
    4: (c, i) => { const P = [[.45, -.75], [-.45, -.75], [.45, .15], [-.45, .15]][Math.max(0, i - 1) % 4]; c.fig.forEach((f, k) => f.setAttribute("animation__p", `property: position; to: ${(P[0] + ((k % 3) - 1) * .22).toFixed(2)} .03 ${(P[1] + (k < 3 ? -.15 : .15)).toFixed(2)}; dur: 900; easing: easeInOutQuad`)); },
    5: (c, i) => { c.panah.removeAttribute("animation__t"); c.panah.setAttribute("position", "0 1.2 1.2"); c.panah.setAttribute("animation__t", `property: position; to: ${((i % 3) - 1) * .12} ${1.2 + ((i % 2) - .5) * .1} -.45; dur: 600; easing: easeInQuad`); },
    6: (c, i) => { const n = (i - 1 + 5) % 5; c.bag.forEach((b, k) => b.setAttribute("animation__s", `property: scale; to: ${i > 0 && k === n ? "1.12 1.12 1.12" : "1 1 1"}; dur: 450; easing: easeOutBack`)); },
    7: (c, i) => { const n = i - 1; c.disk.forEach((d, k) => d.setAttribute("animation__y", `property: object3D.position.y; to: ${k === n ? .35 : .04 + k * .01}; dur: 450; easing: easeOutBack`)); c.inti.setAttribute("animation__s", `property: scale; to: ${n === 4 ? "2.5 2.5 2.5" : "1 1 1"}; dur: 500`); },
    9: (c, i) => { c.kentongan.setAttribute("animation__k", "property: rotation; from: 0 0 -15; to: 0 0 15; dir: alternate; loop: 6; dur: 90"); ANIM.umum(c); },
    10: (c, i) => { lompat(c.pembicara); c.fig.slice(1).forEach((f, k) => setTimeout(() => lompat(f), 300 + k * 80)); },
    11: (c, i) => c.lup.setAttribute("animation__s", "property: position; from: .6 1.2 -.4; to: -.4 1.0 -.4; dir: alternate; loop: 2; dur: 700; easing: easeInOutSine"),
    12: (c, i) => { const n = Math.max(0, i - 1) % 6; c.bar.forEach((b, k) => b.setAttribute("material", `emissive: ${k === n && i > 0 ? "#FFFFFF" : "#000000"}; emissiveIntensity: ${k === n && i > 0 ? .4 : 0}`)); c.bar[n].setAttribute("animation__s", "property: scale; from: 1 .2 1; to: 1 1 1; dur: 700; easing: easeOutBack"); }
  };
})();
