/* Comm-Plan Live — Model AR */
(function () {
  const AI = window.SakaAI, D = window.STRATCOM, M = window.SModels, $ = s => document.querySelector(s);
  const N = D.meta.namaAI, scene = $("#scene"), info = $("#info"), aksi = $("#aksi");
  const MODEL = ["studio", "rumah", "peso", "grid", "amec"];

  // Studio mini (miniatur studio VR)
  const mini = M.el("a-entity", { scale: ".045 .045 .045", position: "0 0 0" }, $("#m-studio"));
  const pulau = window.bangunStudio(mini, { mini: true });
  pulau.stasiun = pulau.zona;
  const SUB = ["rumah", "peso", "grid", "amec"];
  const ctl = { rumah: M.rumahPesan($("#m-rumah")), peso: M.peso($("#m-peso")), grid: M.grid($("#m-grid")), amec: M.amec($("#m-amec")) };
  SUB.forEach(k => M.el("a-box", { width: 1.5, height: 1.5, depth: 1.5, position: "0 .6 0", class: "klik", material: "opacity: 0; transparent: true; depthWrite: false" }, $("#m-" + k)));
  let aktif = "studio", inf = null, sAktif = 0;

  function tampil(x) {
    inf = x; const t = D.topik.find(t => t.id === x.topik);
    info.innerHTML = `<button class="x" aria-label="Tutup">✕</button><span class="eyebrow">${t.ikon} Zona ${t.id} · ${t.zona}</span><h3>${x.judul}</h3>
      <p style="margin:0 0 8px;font-size:14px">${x.isi}</p>
      <div class="kotak dalil" style="padding:8px 12px;margin:8px 0"><b>📌 ${t.teori.nama}</b><div class="sumber-dalil">${t.teori.sumber}</div></div>
      <div class="aksi"><button class="btn btn-kecil btn-putih" data-a="dengar">🔊 Dengarkan</button><button class="btn btn-kecil btn-primer" data-a="ai">👩🏻‍💼 Analisis ${N}</button><a class="btn btn-kecil btn-putih" href="materi.html#topik-${t.id}">📖 Modul & soal</a></div>
      <div class="ai-out" id="ar-ai"></div>`;
    info.classList.add("tampil");
  }
  info.addEventListener("click", async e => {
    if (e.target.closest(".x")) { info.classList.remove("tampil"); AI.suara.diam(); return; }
    const a = e.target.closest("[data-a]")?.dataset.a; if (!a || !inf) return;
    if (a === "dengar") AI.suara.bicara(inf.judul + ". " + inf.isi.replace(/<[^>]+>/g, " "));
    if (a === "ai") {
      const o = $("#ar-ai"); o.classList.add("tampil"); o.innerHTML = '<span class="memuat"><i></i><i></i><i></i></span>';
      const r = await AI.jelaskan(inf.topik, inf.judul, ["UMKM bandeng Gresik", "humas kampus", "perusahaan di kawasan industri Gresik"][Math.floor(Math.random() * 3)]);
      o.innerHTML = AI.md(r.teks); AI.suara.bicara(r.teks);
    }
  });

  pulau.stasiun.forEach((s, k) => s.sentuh.addEventListener("click", () => { if (aktif !== "studio") return; sAktif = k; sorot(k); tampil(s.ctl.lanjut()); }));
  function sorot(k) { pulau.stasiun.forEach((s, j) => s.g.setAttribute("animation__s", `property: object3D.position.y; to: ${j === k ? 1.2 : 0}; dur: 400`)); }
  SUB.forEach(k => $("#m-" + k).addEventListener("click", () => { if (k === aktif) tampil(ctl[k].lanjut()); }));

  const AKSI = {
    studio: () => {
      aksi.innerHTML = `<button class="pill" id="b-prev">◀ Zona</button><button class="pill" id="b-next">Zona ▶</button><button class="pill" id="b-step">Langkah berikutnya</button><button class="pill" id="b-ai1">👩🏻‍💼 Kuis lisan</button>`;
      const pilih = k => { sAktif = (k + 12) % 12; sorot(sAktif); tampil(pulau.zona[sAktif].ctl.info()); };
      $("#b-prev").onclick = () => pilih(sAktif - 1); $("#b-next").onclick = () => pilih(sAktif + 1);
      $("#b-step").onclick = () => tampil(pulau.zona[sAktif].ctl.lanjut());
      $("#b-ai1").onclick = () => AI.kirimKeChat(`Uji pemahaman saya tentang "${pulau.zona[sAktif].t.judul}". Ajukan 3 pertanyaan bertahap (konsep, analisis kasus Gresik, penerapan strategi) satu per satu, lalu beri umpan balik.`);
    },
    rumah: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Bagian berikutnya ▶</button><a class="pill" href="materi.html#mc">🚀 Bangun di Mission Control</a><button class="pill" id="b-ai2">👩🏻‍💼 Review pesan saya</button>`;
      $("#b-next").onclick = () => tampil(ctl.rumah.lanjut());
      $("#b-ai2").onclick = () => AI.kirimKeChat("Bantu saya menyusun message house untuk kampanye UMKM bandeng Gresik (fiktif): mulai dari pesan payung, lalu tanyakan publik sasaran saya sebelum menyusun pilar dan bukti.");
    },
    peso: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Kanal berikutnya ▶</button><button class="pill" id="b-ai3">👩🏻‍💼 Uji media mix</button>`;
      $("#b-next").onclick = () => tampil(ctl.peso.lanjut());
      $("#b-ai3").onclick = () => AI.kirimKeChat("Berikan saya satu brief kampanye fiktif di Gresik dengan anggaran terbatas, lalu minta saya menyusun media mix PESO dan beri umpan balik atas logika integrasinya.");
    },
    grid: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Kuadran berikutnya ▶</button><a class="pill" href="materi.html#topik-4">📖 Zona 4</a><button class="pill" id="b-ai4">👩🏻‍💼 Latihan mapping</button>`;
      $("#b-next").onclick = () => tampil(ctl.grid.lanjut());
      $("#b-ai4").onclick = () => AI.kirimKeChat("Berikan saya kasus rencana proyek fiktif di Gresik dengan 6 stakeholder. Minta saya menempatkan mereka dalam power–interest grid dan menentukan publik aktif/laten menurut teori situasional Grunig, lalu nilai jawaban saya.");
    },
    amec: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Tahap berikutnya ▶</button><button class="pill" id="b-ai5">👩🏻‍💼 Susun KPI</button>`;
      $("#b-next").onclick = () => tampil(ctl.amec.lanjut());
      $("#b-ai5").onclick = () => AI.kirimKeChat("Bantu saya menyusun indikator output, outtake, outcome, dan impact untuk kampanye literasi digital lansia di Gresik (fiktif), sesuai AMEC dan Barcelona Principles 3.0.");
    }
  };
  function ganti(m) {
    aktif = m; info.classList.remove("tampil");
    MODEL.forEach(k => $("#m-" + k).setAttribute("visible", k === m));
    scene.setAttribute("raycaster", `objects: #m-${m} .klik; far: 20`);
    document.querySelectorAll("#tab button").forEach(b => b.classList.toggle("aktif", b.dataset.m === m));
    AKSI[m]();
    if (innerWidth > 700) tampil(m === "studio" ? pulau.zona[sAktif].ctl.info() : ctl[m].info());
  }
  $("#tab").addEventListener("click", e => { const b = e.target.closest("button"); if (b) ganti(b.dataset.m); });

  /* putar & skala */
  const putar = $("#putar"); let rotY = 0, skala = 1, seret = null, pinch = null;
  const terap = () => { putar.setAttribute("rotation", `0 ${rotY} 0`); putar.setAttribute("scale", `${skala} ${skala} ${skala}`); };
  $("#zin").onclick = () => { skala = Math.min(2.5, skala * 1.2); terap(); };
  $("#zout").onclick = () => { skala = Math.max(.4, skala / 1.2); terap(); };
  $("#rst").onclick = () => { skala = 1; rotY = 0; terap(); };
  scene.addEventListener("pointerdown", e => { seret = { x: e.clientX, r: rotY }; });
  window.addEventListener("pointermove", e => { if (!seret) return; rotY = seret.r + (e.clientX - seret.x) * .5; terap(); });
  window.addEventListener("pointerup", () => seret = null);
  scene.addEventListener("touchmove", e => { if (e.touches.length === 2) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinch) { skala = Math.max(.4, Math.min(2.5, skala * d / pinch)); terap(); } pinch = d; } }, { passive: true });
  scene.addEventListener("touchend", () => pinch = null);

  /* mulai */
  const POS = () => innerHeight > innerWidth ? "0 1.05 -2.9" : "0 1.0 -2.1";
  $("#akar").setAttribute("position", POS());
  $("#akar").setAttribute("rotation", "18 0 0");
  const awal = () => { $("#mulai").style.display = "none"; const m = new URLSearchParams(location.search).get("m"); ganti(MODEL.includes(m) ? m : "studio"); };
  $("#b-3d").onclick = awal;
  $("#b-cam").onclick = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      const v = $("#cam"); v.srcObject = s; v.style.display = "block"; await v.play().catch(() => {});
      document.body.style.background = "#000"; awal(); AI.toast("AR Kamera aktif — gerakkan ponsel perlahan");
    } catch (e) { AI.toast("Kamera tidak dapat diakses. Beralih ke mode 3D."); awal(); }
  };
  if (navigator.xr && navigator.xr.isSessionSupported) navigator.xr.isSessionSupported("immersive-ar").then(ok => { if (ok) $("#b-xr").style.display = ""; }).catch(() => {});
  $("#b-xr").onclick = () => { awal(); try { scene.enterAR(); AI.toast("Arahkan ke lantai/meja, ketuk untuk meletakkan model"); } catch (e) { AI.toast("WebXR AR gagal dimulai."); } };
  scene.addEventListener("enter-vr", () => { if (scene.is("ar-mode")) { $("#akar").setAttribute("position", "0 .6 -1.2"); $("#akar").setAttribute("rotation", "0 0 0"); } });
  scene.addEventListener("exit-vr", () => { $("#akar").setAttribute("position", POS()); $("#akar").setAttribute("rotation", "18 0 0"); });
  AI.pasangChat();
})();
