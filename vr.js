/* Comm-Plan Live — Studio VR */
(function () {
  const AI = window.SakaAI, D = window.STRATCOM, M = window.SModels, $ = s => document.querySelector(s);
  const N = D.meta.namaAI, scene = $("#scene"), el = M.el, info = $("#info");
  document.querySelectorAll(".nama-ai").forEach(e => e.textContent = N);
  $("#petunjuk").textContent = `Ketuk zona untuk langkah berikutnya · Ketuk ${N} di depan menara siar untuk bertanya`;

  /* langit malam kota & bintang */
  M.tekstur($("#langit"), M.kanvas(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#050F26"); gr.addColorStop(.3, "#0A1F44"); gr.addColorStop(.46, "#1E4389"); gr.addColorStop(.5, "#4C6FB8"); gr.addColorStop(.53, "#0B2148"); gr.addColorStop(1, "#050F26"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), "back");
  for (let i = 0; i < 160; i++) { const a = Math.random() * Math.PI * 2, e = .2 + Math.random() * 1.2, r = 250; el("a-sphere", { radius: .4 + Math.random() * .6, position: `${(Math.cos(a) * Math.cos(e) * r).toFixed(0)} ${(Math.sin(e) * r).toFixed(0)} ${(Math.sin(a) * Math.cos(e) * r).toFixed(0)}`, color: "#FFFFFF", material: "shader: flat; fog: false" }, scene); }
  // skyline kota dengan jendela menyala
  const jendela = M.kanvas(64, 128, (g, w, h) => { g.fillStyle = "#0B2148"; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 10) for (let x = 5; x < w; x += 10) { if (Math.random() < .6) { g.fillStyle = ["#FFFFFF", "#DDE4F2", "#AFC4F5", "#7EA2FF"][Math.floor(Math.random() * 4)]; g.fillRect(x, y, 5, 5); } } });
  const kota = $("#kota");
  for (let i = 0; i < 46; i++) {
    const a = i / 46 * Math.PI * 2 + Math.random() * .05, r = 48 + Math.random() * 18, h = 8 + Math.random() * 26, w = 4 + Math.random() * 5;
    const b = el("a-box", { width: w, height: h, depth: w, position: `${(Math.cos(a) * r).toFixed(1)} ${h / 2 - .2} ${(Math.sin(a) * r).toFixed(1)}`, rotation: `0 ${(-a * 180 / Math.PI).toFixed(0)} 0` }, kota);
    b.setAttribute("material", { shader: "flat", src: jendela, repeat: `${Math.max(1, Math.round(w / 3))} ${Math.round(h / 5)}`, color: "#ffffff" });
    if (i % 5 === 0) el("a-sphere", { radius: .4, position: `${(Math.cos(a) * r).toFixed(1)} ${h + .3} ${(Math.sin(a) * r).toFixed(1)}`, color: "#13306B", material: "shader: flat; fog: false", animation: "property: visible; from: true; to: false; dir: alternate; loop: true; dur: 900" }, kota);
  }
  // papan reklame neon di kejauhan
  [["BRAND", "#13306B", 0], ["NEWS", "#7D97CF", 1.6], ["PR", "#C3D0EA", 3.3], ["CAMPAIGN", "#8FA3CF", 4.8]].forEach(([t, w, a]) => {
    const p = el("a-plane", { width: 10, height: 3.4, position: `${(Math.cos(a) * 42).toFixed(1)} 14 ${(Math.sin(a) * 42).toFixed(1)}`, rotation: `0 ${(-a * 180 / Math.PI - 90).toFixed(0)} 0` }, kota);
    M.tekstur(p, M.kanvas(600, 204, (g, W, H) => { g.fillStyle = "#FFFFFF"; M.kotakBulat(g, 0, 0, W, H, 30); g.fill(); g.strokeStyle = "#13306B"; g.lineWidth = 10; g.stroke(); g.fillStyle = "#13306B"; g.textAlign = "center"; g.font = `800 110px "Space Grotesk", ${M.FONT}`; g.fillText(t, W / 2, 140); }));
  });
  // ikon sosial melayang
  ["❤", "👍", "💬", "🔔", "▶", "#"].forEach((ic, k) => {
    const p = el("a-plane", { width: .9, height: .9, position: `${(Math.cos(k) * 7).toFixed(1)} ${4.5 + (k % 3)} ${(Math.sin(k) * 7).toFixed(1)}`, rotation: `0 ${(Math.atan2(-Math.cos(k), -Math.sin(k)) * 180 / Math.PI).toFixed(0)} 0`, animation: `property: position; dir: alternate; loop: true; dur: ${3000 + k * 500}; to: ${(Math.cos(k) * 7).toFixed(1)} ${5.3 + (k % 3)} ${(Math.sin(k) * 7).toFixed(1)}; easing: easeInOutSine` }, scene);
    M.tekstur(p, M.kanvas(128, 128, (g, w, h) => { g.fillStyle = ["#13306B", "#0D2552", "#7D97CF", "#C3D0EA", "#13306B", "#1B3E80"][k]; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "800 64px sans-serif"; g.fillText(ic, 64, 86); }));
  });

  /* pulau & stasiun */
  const pulau = window.bangunStudio($("#dunia"));

  /* avatar Mrs. Riza */
  const av = $("#avatar"); av.setAttribute("position", "1.7 0 2.3");
  const f = M.orang(av, { baju: "#FFFFFF", p: true, jilbab: "#4C7DFF", skala: 1.25 });
  el("a-sphere", { radius: .035, position: ".17 .88 .22", color: "#C3D0EA" }, f.badan); // mikrofon klip
  f.querySelectorAll("*").forEach(e => e.classList.add("klik"));
  M.label(av, N, "ketuk untuk bertanya", "0 2.35 0", 1.1, "#13306B");
  av.setAttribute("animation", "property: rotation; from: 0 -25 0; to: 0 25 0; dir: alternate; loop: true; dur: 5000; easing: easeInOutSine");

  /* panel info */
  function tampil(t, inf) {
    document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("aktif", +b.dataset.id === t.id));
    info.innerHTML = `<button class="x" aria-label="Tutup">✕</button><span class="eyebrow">Zona ${t.id} · ${t.zona} · ${t.sub} · ${t.minggu}</span>
      <h3>${t.ikon} ${t.judul}</h3>
      ${inf ? `<div class="kotak" style="padding:10px 12px;margin:6px 0;font-size:14px;border-left:5px solid ${t.warna}"><b>${inf.judul}</b><br>${inf.isi}</div>` : ""}
      <div class="kotak dalil" style="padding:10px 12px;margin:10px 0"><div class="teori-nama" style="font-size:16px">📌 ${t.teori.nama}</div><p class="arti" style="font-size:13px;margin:4px 0">${t.teori.isi}</p><div class="sumber-dalil">${t.teori.sumber}</div></div>
      <div class="kotak lokal" style="padding:10px 12px;margin:0 0 10px;font-size:13.5px"><div>✦ <b>${t.lokal.nama}:</b> ${t.lokal.isi}</div></div>
      <div class="aksi"><button class="btn btn-kecil btn-putih" data-a="dengar">🔊 Dengarkan</button><button class="btn btn-kecil btn-primer" data-a="ai">👩🏻‍💼 ${N}, jelaskan!</button><a class="btn btn-kecil btn-putih" href="materi.html#topik-${t.id}">📖 Modul & soal</a></div>
      <div class="ai-out" id="vr-ai"></div>`;
    info.classList.add("tampil"); info._t = t; info._inf = inf;
  }
  info.addEventListener("click", async e => {
    if (e.target.closest(".x")) { info.classList.remove("tampil"); AI.suara.diam(); return; }
    const a = e.target.closest("[data-a]")?.dataset.a, t = info._t; if (!a || !t) return;
    if (a === "dengar") AI.suara.bicara((info._inf ? info._inf.isi.replace(/<[^>]+>/g, " ") + ". " : "") + t.teori.isi + " " + t.lokal.isi);
    if (a === "ai") {
      const o = $("#vr-ai"); o.classList.add("tampil"); o.innerHTML = '<span class="memuat"><i></i><i></i><i></i></span>';
      const r = await AI.jelaskan(t.id, info._inf ? info._inf.isi.replace(/<[^>]+>/g, " ").slice(0, 160) : t.judul, ["UMKM bandeng Gresik", "humas kampus", "pemerintah desa pesisir", "perusahaan di kawasan industri Gresik"][Math.floor(Math.random() * 3)]);
      o.innerHTML = AI.md(r.teks); AI.suara.bicara(r.teks);
    }
  });

  pulau.zona.forEach(s => s.sentuh.addEventListener("click", () => { tampil(s.t, s.ctl.lanjut()); denting(); }));

  let diVR = false;
  av.addEventListener("click", async () => {
    if (diVR) { const t = info._t || D.topik[0]; const r = await AI.jelaskan(t.id, t.judul); AI.suara.bicara(r.teks); }
    else AI.bukaChat();
  });

  /* navigasi: berdiri di depan stasiun, menghadap ke arahnya */
  const rig = $("#rig"), kam = $("#kamera");
  function ke(id) {
    const s = pulau.zona.find(x => x.t.id === id), [x, z] = s.pos, k = (pulau.R0 - (innerHeight > innerWidth ? 5.6 : 4.0)) / pulau.R0;
    const rx = x * k, rz = z * k, yaw = Math.atan2(-(x - rx), -(z - rz)) * 180 / Math.PI;
    rig.setAttribute("animation__p", `property: position; to: ${rx.toFixed(2)} 0 ${rz.toFixed(2)}; dur: 1100; easing: easeInOutQuad`);
    rig.setAttribute("rotation", `0 ${yaw.toFixed(1)} 0`);
    const lc = kam.components["look-controls"]; if (lc) { lc.pitchObject.rotation.x = -0.12; lc.yawObject.rotation.y = 0; }
    tampil(s.t, s.ctl.info());
  }
  const nav = $("#nav");
  nav.innerHTML = D.topik.map(t => `<button data-id="${t.id}" title="${t.zona}: ${t.judul}">${t.id}</button>`).join("") + `<button data-av title="${N}">👩🏻‍💼</button>`;
  nav.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-av")) { rig.setAttribute("animation__p", "property: position; to: 0 0 5.5; dur: 1000; easing: easeInOutQuad"); rig.setAttribute("rotation", "0 0 0"); AI.bukaChat(); return; }
    ke(+b.dataset.id);
  });
  window.addEventListener("keydown", e => { if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; const n = e.key === "0" ? 10 : e.key === "-" ? 11 : e.key === "=" ? 12 : +e.key; if (n >= 1 && n <= 12 && $("#mulai").classList.contains("tutup")) ke(n); });

  /* gaze headset */
  let gaze = null;
  scene.addEventListener("enter-vr", () => {
    diVR = true; info.classList.remove("tampil");
    if (!gaze) gaze = el("a-entity", { cursor: "fuse: true; fuseTimeout: 1500", raycaster: "objects: .klik; far: 30", position: "0 0 -0.9", geometry: "primitive: ring; radiusInner: 0.012; radiusOuter: 0.02", material: "color: #13306B; shader: flat", animation__fusing: "property: scale; startEvents: fusing; from: 1 1 1; to: 0.3 0.3 0.3; dur: 1500", animation__leave: "property: scale; startEvents: mouseleave; to: 1 1 1; dur: 100" }, kam);
    AI.suara.bicara("Selamat datang di Comm-Plan Live. Tatap zona untuk membuka materi strategi.");
  });
  scene.addEventListener("exit-vr", () => { diVR = false; if (gaze) { gaze.remove(); gaze = null; } });

  /* audio: denting & ombak */
  let ctx; const audio = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; };
  function nada(fq, t, d, v) { const c = audio(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = fq; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05); }
  function denting() { try { const c = audio(), t = c.currentTime; nada(659, t, .5, .1); nada(988, t + .09, .6, .07); nada(1319, t + .18, .7, .05); } catch (e) {} }
  let amb = null;
  $("#b-suasana").onclick = () => {
    if (amb) { amb.stop(); amb = null; $("#b-suasana").textContent = "🎧 Ambience: mati"; return; }
    const c = audio(), t = c.currentTime, g = c.createGain(); g.gain.value = .05; g.connect(c.destination);
    const os = [110, 164.8, 220, 277.2].map((f, k) => { const o = c.createOscillator(); o.type = k % 2 ? "triangle" : "sine"; o.frequency.value = f; const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .08 + k * .03; lg.gain.value = 3; lfo.connect(lg); lg.connect(o.frequency); o.connect(g); o.start(t); lfo.start(t); return [o, lfo]; });
    const ketuk = setInterval(() => { try { const n = c.currentTime; nada(880, n, .08, .03); nada(660, n + .25, .08, .02); } catch (e) {} }, 2000);
    amb = { stop() { os.forEach(([o, l]) => { o.stop(); l.stop(); }); clearInterval(ketuk); } };
    $("#b-suasana").textContent = "🎧 Ambience: hidup";
  };

  /* kotak sambutan & orbit pelan */
  const putar = on => {
    if (on) { rig.setAttribute("position", "0 6 22"); rig.setAttribute("rotation", "0 0 0"); kam.setAttribute("rotation", "-14 0 0"); [$("#dunia"), av].forEach(e => e.setAttribute("animation__orbit", "property: rotation; from: 0 0 0; to: 0 360 0; dur: 110000; loop: true; easing: linear")); }
    else { [$("#dunia"), av].forEach(e => { e.removeAttribute("animation__orbit"); e.setAttribute("rotation", "0 0 0"); }); rig.setAttribute("position", "0 0 6.5"); const lc = kam.components["look-controls"]; if (lc) { lc.pitchObject.rotation.x = -0.08; lc.yawObject.rotation.y = 0; } }
  };
  putar(true);
  function masuk(id) {
    $("#mulai").classList.add("tutup"); document.body.classList.remove("sambut-buka"); putar(false); denting();
    if (id) setTimeout(() => ke(id), 300); else AI.toast("You are LIVE! 🔴 Ketuk zona atau tombol 1–12.");
  }
  $("#masuk").onclick = () => masuk(0);
  $("#b-chat").onclick = () => { $("#mulai").classList.add("tutup"); document.body.classList.remove("sambut-buka"); putar(false); AI.bukaChat(); };
  $("#b-menu").onclick = () => { $("#mulai").classList.remove("tutup"); document.body.classList.add("sambut-buka"); info.classList.remove("tampil"); };
  const q = new URLSearchParams(location.search);
  if (q.get("t")) masuk(+q.get("t")); else if (q.get("vr")) masuk(0);
  AI.pasangChat();
})();
