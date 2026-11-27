/* =========================================================
   Comm-Plan Live — Model 3D bersama (VR & AR)
   ========================================================= */
(function () {
  if (!window.AFRAME) return;
  const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';
  let nKv = 0;
  const el = (tag, attrs, parent) => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  function kanvas(w, h, f) { const c = document.createElement("canvas"); c.id = "kv-s-" + (nKv++); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
  function tekstur(e, c, side = "double") { e.setAttribute("material", { shader: "flat", side, transparent: true, color: "#ffffff", src: c }); }
  const kotakBulat = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  function pas(g, teks, maks, fs, min, berat = 800, fam = FONT) { do { g.font = `${berat} ${fs}px ${fam}`; fs -= 2; } while (g.measureText(teks).width > maks && fs > min); }
  function label(parent, teks, sub, pos, w = .5, warna = "#0A1F44") {
    const p = el("a-plane", { width: w, height: w * .25, position: pos }, parent);
    const gambar = (t, s) => tekstur(p, kanvas(512, 128, (g, W, H) => {
      g.fillStyle = "rgba(255,255,255,.96)"; kotakBulat(g, 3, 3, W - 6, H - 6, 28); g.fill();
      g.strokeStyle = warna; g.lineWidth = 5; g.stroke();
      g.fillStyle = warna; g.textAlign = "center"; pas(g, t, W - 40, s ? 40 : 46, 14); g.fillText(t, W / 2, s ? 58 : 78);
      if (s) { g.fillStyle = "#334155"; pas(g, s, W - 30, 28, 12, 600); g.fillText(s, W / 2, 100); }
    }));
    gambar(teks, sub); p.ubah = gambar; return p;
  }
  /* figur: laki-laki (peci) / perempuan (jilbab), opsi sorban */
  function orang(parent, o = {}) {
    const s = o.skala || 1, g = el("a-entity", { position: o.pos || "0 0 0", rotation: `0 ${o.rot || 0} 0`, scale: `${s} ${s} ${s}` }, parent);
    const badan = el("a-entity", {}, g);
    el("a-cone", { "radius-bottom": .24, "radius-top": .15, height: .8, position: "0 .4 0", color: o.baju || "#0D2552" }, badan);
    el("a-sphere", { radius: .15, position: "0 .98 0", color: o.kulit || "#E0A97E" }, badan);
    if (o.p) { el("a-sphere", { radius: .162, position: "0 1.0 -.055", color: o.jilbab || "#E9EEF7" }, badan); el("a-cone", { "radius-bottom": .27, "radius-top": .13, height: .22, position: "0 .82 -.01", color: o.jilbab || "#E9EEF7" }, badan); }
    else if (o.rambut) el("a-sphere", { radius: .158, "theta-length": 80, position: "0 1.0 -.01", color: o.rambut }, badan);
    else if (o.sorban) { el("a-sphere", { radius: .16, scale: "1 .6 1", position: "0 1.1 0", color: o.sorban }, badan); }
    else el("a-cylinder", { radius: .14, height: .08, position: "0 1.12 0", color: o.peci || "#111827" }, badan);
    el("a-sphere", { radius: .018, position: "-.05 1.0 .14", color: "#1e1b18" }, badan); el("a-sphere", { radius: .018, position: ".05 1.0 .14", color: "#1e1b18" }, badan);
    g.badan = badan; return g;
  }

  /* layar LED berisi teori / model */
  function layarTeori(parent, t, pos, w = 1.7, rot = "0 0 0") {
    const p = el("a-plane", { width: w, height: w * .5625, position: pos, rotation: rot }, parent);
    tekstur(p, kanvas(1024, 576, (g, W, H) => {
      const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#0A1F44"); gr.addColorStop(1, "#13306B");
      g.fillStyle = gr; kotakBulat(g, 0, 0, W, H, 34); g.fill();
      g.strokeStyle = t.warna; g.lineWidth = 12; g.stroke();
      g.globalAlpha = .12; g.fillStyle = "#fff"; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2); g.globalAlpha = 1;
      g.fillStyle = "#13306B"; kotakBulat(g, 34, 30, 120, 44, 10); g.fill();
      g.fillStyle = "#fff"; g.font = `800 26px ${FONT}`; g.fillText("● LIVE", 48, 62);
      g.fillStyle = t.warna; g.font = `800 26px ${FONT}`; g.fillText(`${t.ikon} ZONA ${t.id} · ${t.zona.toUpperCase()}`, 172, 62);
      g.fillStyle = "#fff"; pas(g, t.teori.nama, W - 70, 52, 28, 800); g.fillText(t.teori.nama, 34, 140);
      g.fillStyle = "#E9EEF7"; g.font = `500 30px ${FONT}`;
      const kata = t.teori.isi.split(" "), ls = []; let b = "";
      kata.forEach(k => { const c = b ? b + " " + k : k; if (g.measureText(c).width > W - 80) { ls.push(b); b = k; } else b = c; }); if (b) ls.push(b);
      ls.slice(0, 7).forEach((l, i) => g.fillText(l, 34, 196 + i * 42));
      g.fillStyle = "#C3D0EA"; g.font = `700 22px ${FONT}`; pas(g, t.teori.sumber, W - 70, 24, 14, 700); g.fillText(t.teori.sumber, 34, H - 28);
    }));
    return p;
  }
  /* tiang mikrofon & lampu sorot */
  function mik(parent, pos) { const g = el("a-entity", { position: pos }, parent); el("a-cylinder", { radius: .02, height: 1.3, position: "0 .65 0", color: "#111827" }, g); el("a-sphere", { radius: .07, position: "0 1.35 0", color: "#9CA3AF" }, g); el("a-cylinder", { radius: .2, height: .03, color: "#111827" }, g); return g; }
  function sorot(parent, pos, warna) { const g = el("a-entity", { position: pos }, parent); el("a-cylinder", { radius: .03, height: 2.6, position: "0 1.3 0", color: "#1F2937" }, g); el("a-cone", { "radius-bottom": .22, "radius-top": .12, height: .35, position: "0 2.6 .1", rotation: "60 0 0", color: "#111827" }, g); el("a-cone", { "radius-bottom": 1.0, "radius-top": .12, height: 2.4, position: "0 1.6 .9", rotation: "60 0 0", color: warna, material: "shader: flat; opacity: .12; transparent: true; side: double; depthWrite: false" }, g); return g; }
  const Models = { el, kanvas, tekstur, label, orang, layarTeori, mik, sorot, FONT, kotakBulat, pas };

  /* =========================================================
     MODEL AR
     ========================================================= */
  /* 1. Message House */
  const RUMAH = [
    { j: "Atap · Pesan payung", i: "Satu kalimat inti yang ingin diingat semua publik, misalnya “Laut Gresik, Dapur Kita.” Singkat, mudah diulang, dan mencerminkan value proposition." },
    { j: "Pilar 1 · Pesan kunci", i: "Pesan kunci untuk publik pertama (mis. nelayan: penghasilan dan tangkapan ikan). Setiap pilar menjawab 'mengapa ini penting bagi saya?'" },
    { j: "Pilar 2 · Pesan kunci", i: "Pesan kunci untuk publik kedua (mis. ibu rumah tangga: kesehatan keluarga). Bahasa dan contoh disesuaikan dengan publik." },
    { j: "Pilar 3 · Pesan kunci", i: "Pesan kunci untuk publik ketiga (mis. pemuda: kebanggaan kampung dan peluang ekonomi kreatif)." },
    { j: "Fondasi · Bukti", i: "Data, riset, testimoni, dan fakta terverifikasi yang menopang semua pilar. Tanpa bukti, pesan mudah runtuh di hadapan publik kritis." }
  ];
  Models.RUMAH = RUMAH;
  Models.rumahPesan = function (root) {
    const g0 = el("a-entity", {}, root), bag = [];
    bag[4] = el("a-box", { width: 1.2, height: .12, depth: .6, position: "0 .06 0", color: "#0A1F44" }, g0);
    [-.4, 0, .4].forEach((x, k) => bag[k + 1] = el("a-box", { width: .22, height: .6, depth: .4, position: `${x} .42 0`, color: ["#13306B", "#0D2552", "#7D97CF"][k] }, g0));
    bag[0] = el("a-cone", { "radius-bottom": .85, "radius-top": .02, height: .45, "segments-radial": 4, rotation: "0 45 0", scale: "1 1 .5", position: "0 .95 0", color: "#C3D0EA" }, g0);
    label(g0, "Pesan Payung", "umbrella message", "0 1.38 .1", .55, "#0D2552");
    ["Pilar 1", "Pilar 2", "Pilar 3"].forEach((n, k) => label(g0, n, "pesan kunci", `${-.4 + k * .4} .45 .26`, .36, ["#13306B", "#0D2552", "#1E4389"][k]));
    label(g0, "Fondasi: Bukti", "data · testimoni · fakta", "0 .07 .36", .5, "#0A1F44");
    let i = -1;
    return {
      lanjut() { i = (i + 1) % RUMAH.length; return this.ke(i); },
      ke(n) { i = n; bag.forEach((b, k) => b.setAttribute("animation__s", `property: scale; to: ${k === n ? "1.15 1.15 1.15" : "1 1 1"}; dur: 450; easing: easeOutBack`)); return { judul: RUMAH[n].j, isi: RUMAH[n].i, topik: 6 }; },
      info() { return i < 0 ? { judul: "Message House", isi: "Arsitektur pesan: atap = pesan payung, pilar = pesan kunci per publik, fondasi = bukti. Ketuk untuk menelusuri setiap bagian.", topik: 6 } : this.ke(i); }
    };
  };

  /* 2. PESO */
  const PESO = [
    { n: "Paid", w: "#13306B", i: "Iklan, konten bersponsor, endorsement KOL. Cepat dan terkontrol, tetapi berbiaya dan perlu penanda iklan." },
    { n: "Earned", w: "#C3D0EA", i: "Liputan media dan ulasan pihak ketiga karena layak berita. Paling kredibel, tetapi tidak bisa dikontrol." },
    { n: "Shared", w: "#7D97CF", i: "Media sosial, komunitas, konten buatan pengguna. Interaktif dan viral, tetapi rawan disinformasi." },
    { n: "Owned", w: "#0D2552", i: "Situs, blog, newsletter, akun resmi. Dikendalikan penuh dan menjadi aset jangka panjang." },
    { n: "Integrasi PESO", w: "#FFFFFF", i: "Titik temu keempat kanal: pesan yang sama, peran berbeda, saling mengarahkan—menghasilkan otoritas dan kepercayaan." }
  ];
  Models.PESO = PESO;
  Models.peso = function (root) {
    const g0 = el("a-entity", {}, root), bola = [];
    [[-.22, .22], [.22, .22], [-.22, -.22], [.22, -.22]].forEach(([x, z], k) => {
      bola.push(el("a-cylinder", { radius: .36, height: .06, position: `${x} ${.04 + k * .012} ${z}`, color: PESO[k].w, material: "opacity: .72; transparent: true" }, g0));
      label(g0, PESO[k].n, null, `${x * 2.3} .34 ${z * 2.3}`, .52, PESO[k].w === "#C3D0EA" ? "#0D2552" : PESO[k].w);
    });
    const inti = el("a-sphere", { radius: .09, position: "0 .14 0", color: "#fff", material: "emissive: #C3D0EA; emissiveIntensity: .6" }, g0);
    let i = -1;
    return {
      lanjut() { i = (i + 1) % PESO.length; return this.ke(i); },
      ke(n) { i = n; bola.forEach((b, k) => b.setAttribute("animation__y", `property: object3D.position.y; to: ${k === n ? .2 : .04 + k * .012}; dur: 450; easing: easeOutBack`)); inti.setAttribute("animation__s", `property: scale; to: ${n === 4 ? "2.2 2.2 2.2" : "1 1 1"}; dur: 500`); return { judul: PESO[n].n, isi: PESO[n].i, topik: 7 }; },
      info() { return i < 0 ? { judul: "Model PESO", isi: "Paid, Earned, Shared, Owned saling beririsan. Ketuk untuk mengangkat setiap kanal.", topik: 7 } : this.ke(i); }
    };
  };

  /* 3. Power–Interest Grid */
  const GRID = [
    { n: "Manage closely", w: "#13306B", i: "Kuasa tinggi, kepentingan tinggi: libatkan dalam dialog intens dan keputusan (mis. warga terdampak, pemerintah desa)." },
    { n: "Keep satisfied", w: "#0D2552", i: "Kuasa tinggi, kepentingan rendah: jaga kepuasannya dengan informasi ringkas dan tepat waktu (mis. regulator, investor)." },
    { n: "Keep informed", w: "#7D97CF", i: "Kuasa rendah, kepentingan tinggi: beri informasi rutin dan ruang aspirasi; mereka bisa berubah menjadi publik aktif." },
    { n: "Monitor", w: "#94A3B8", i: "Kuasa rendah, kepentingan rendah: pantau dengan upaya minimal, siap bergeser bila isu berkembang." }
  ];
  Models.GRID = GRID;
  Models.grid = function (root) {
    const g0 = el("a-entity", {}, root), kot = [];
    const P = [[.27, -.27], [-.27, -.27], [.27, .27], [-.27, .27]]; // x=interest, z=-power
    P.forEach(([x, z], k) => { kot.push(el("a-box", { width: .52, height: .04, depth: .52, position: `${x} .02 ${z}`, color: GRID[k].w, material: "opacity: .85; transparent: true" }, g0)); label(g0, GRID[k].n, null, `${x} .22 ${z + .12}`, .5, GRID[k].w === "#94A3B8" ? "#475569" : GRID[k].w); });
    label(g0, "KEKUASAAN ↑", null, "-.78 .12 -.3", .5, "#0A1F44"); label(g0, "KEPENTINGAN →", null, ".3 .12 .72", .55, "#0A1F44");
    const W = ["#25488F", "#1B3E80", "#3B82F6", "#2E57A6", "#3D63B0", "#13306B"], fig = [];
    for (let k = 0; k < 6; k++) fig.push(orang(g0, { pos: `${(Math.random() - .5) * .9} .04 ${(Math.random() - .5) * .9}`, skala: .14, baju: W[k], p: k % 2 === 1, rambut: "#1F2937" }));
    let i = -1;
    return {
      lanjut() { i = (i + 1) % GRID.length; return this.ke(i); },
      ke(n) { i = n; kot.forEach((b, k) => b.setAttribute("animation__y", `property: object3D.position.y; to: ${k === n ? .08 : .02}; dur: 400`)); const [x, z] = P[n]; fig.forEach((f, k) => f.setAttribute("animation__p", `property: position; to: ${(x + (k % 3 - 1) * .12).toFixed(2)} ${k === n % 6 ? .1 : .06} ${(z + (k < 3 ? -.08 : .08)).toFixed(2)}; dur: 900; easing: easeInOutQuad`)); return { judul: GRID[n].n, isi: GRID[n].i, topik: 4 }; },
      info() { return i < 0 ? { judul: "Power–Interest Grid (Mendelow)", isi: "Peta stakeholder berdasarkan kekuasaan dan kepentingan. Ketuk untuk memindahkan stakeholder ke setiap kuadran.", topik: 4 } : this.ke(i); }
    };
  };

  /* 4. Rantai evaluasi AMEC */
  const AMEC = [
    { n: "Inputs", i: "Sumber daya, riset formatif, dan analisis audiens yang disiapkan." },
    { n: "Activities", i: "Perencanaan dan produksi: menulis rilis, membuat konten, menyiapkan acara." },
    { n: "Outputs", i: "Apa yang didistribusikan dan menjangkau audiens: jumlah unggahan, liputan, impresi." },
    { n: "Outtakes", i: "Respons awal audiens: perhatian, pemahaman, ingatan, engagement, sentimen." },
    { n: "Outcomes", i: "Perubahan pengetahuan, sikap, dan perilaku—butuh baseline dan pengukuran sebelum–sesudah." },
    { n: "Impact", i: "Dampak jangka panjang bagi organisasi dan masyarakat: reputasi, kebijakan, kualitas hidup." }
  ];
  Models.AMEC = AMEC;
  Models.amec = function (root) {
    const g0 = el("a-entity", {}, root), bar = [], W = ["#CBD6EC", "#8FA3CF", "#3D63B0", "#2E57A6", "#13306B", "#C3D0EA"];
    AMEC.forEach((A, k) => { const x = -.62 + k * .25, h = .1 + k * .1; bar.push(el("a-box", { width: .2, height: h, depth: .2, position: `${x} ${h / 2} 0`, color: W[k] }, g0)); label(g0, A.n, null, `${x} ${h + .14 + (k % 2) * .12} .1`, .42, W[k] === "#C3D0EA" ? "#0D2552" : W[k] === "#CBD6EC" ? "#18397A" : W[k]); });
    label(g0, "AMEC Integrated Evaluation Framework", "Barcelona Principles 3.0: AVE bukan nilai komunikasi", "0 .02 .35", .75, "#0A1F44");
    let i = -1;
    return {
      lanjut() { i = (i + 1) % AMEC.length; return this.ke(i); },
      ke(n) { i = n; bar.forEach((b, k) => b.setAttribute("material", `emissive: ${k === n ? "#FFFFFF" : "#000000"}; emissiveIntensity: ${k === n ? .35 : 0}`)); bar[n].setAttribute("animation__s", "property: scale; from: 1 .2 1; to: 1 1 1; dur: 700; easing: easeOutBack"); return { judul: `AMEC: ${AMEC[n].n}`, isi: AMEC[n].i, topik: 12 }; },
      info() { return i < 0 ? { judul: "Rantai Evaluasi AMEC", isi: "Dari inputs hingga impact. Ketuk untuk menumbuhkan setiap batang dan memahami bedanya.", topik: 12 } : this.ke(i); }
    };
  };

  window.SModels = Models;
})();
