/* Comm-Plan Live — logika halaman materi */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const AI = window.SakaAI, D = window.STRATCOM, esc = AI.esc, N = D.meta.namaAI;
  $$(".nama-ai").forEach(e => e.textContent = N);
  const LSP = "stratcom_progres";
  const prog = (() => { try { return JSON.parse(localStorage.getItem(LSP)) || {}; } catch (e) { return {}; } })();
  const simpanProg = () => { try { localStorage.setItem(LSP, JSON.stringify(prog)); } catch (e) {} renderGrid(); };
  const selesai = id => prog[id] && prog[id].coba && prog[id].refleksi;
  const TOT = D.topik.length;
  const AR_T = { 4: "grid", 6: "rumah", 7: "peso", 12: "amec" };
  const tautan3D = t => AR_T[t.id] ? [`ar.html?m=${AR_T[t.id]}`, "📱 Lihat model 3D di AR"] : [`index.html?t=${t.id}`, `🥽 Masuk ${t.zona} (VR)`];

  $("#subcpmk").textContent = D.meta.cpmk;

  /* ---------- Grid topik ---------- */
  function renderGrid() {
    $("#grid").innerHTML = D.topik.map(t => `
      <button class="kartu ${selesai(t.id) ? "selesai" : ""}" data-id="${t.id}" style="--k:${t.warna}">
        <span class="no">${t.id}</span><div class="ik">${t.ikon}</div>
        <h3>${t.judul}</h3><p>${t.ringkas.replace(/<[^>]+>/g, "").slice(0, 118)}…</p>
        <div class="lok">✦ ${t.zona} · ${t.minggu}</div>
      </button>`).join("");
    const n = D.topik.filter(t => selesai(t.id)).length;
    $("#bar").style.width = (n / TOT * 100) + "%"; $("#persen").textContent = n + "/" + TOT;
    $$("#grid .kartu").forEach(k => k.onclick = () => buka(+k.dataset.id));
  }
  renderGrid();

  /* ---------- Modal ---------- */
  let T = null;
  function buka(id, tab = "pahami") {
    T = D.topik.find(t => t.id === id);
    $("#m-saka").textContent = `Zona ${T.id} · ${T.zona} · ${T.sub} · ${T.minggu}`;
    $("#m-judul").textContent = `${T.ikon} ${T.judul}`;
    const t3 = tautan3D(T), p = prog[T.id] || {};
    $("#m-body").innerHTML = `
      <div class="tab" data-isi="pahami">
        <div class="kotak"><p style="margin-top:0">${T.ringkas}</p>
          <div class="aksi"><button class="btn btn-kecil btn-putih" data-dengar>🔊 Dengarkan</button><a class="btn btn-kecil btn-primer" href="${t3[0]}">${t3[1]}</a><button class="btn btn-kecil btn-putih" data-tanya>👩🏻‍💼 Tanya ${N}</button></div></div>
        <div class="kotak"><h4>Poin kunci</h4><ul>${T.poin.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="kotak sumber"><h4>Rujukan</h4><ul>${T.sumber.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div>
      <div class="tab" data-isi="hayati">
        <div class="kotak dalil"><div class="teori-nama">📌 ${T.teori.nama}</div><p class="arti" style="font-size:16px">${T.teori.isi}</p><div class="sumber-dalil">${T.teori.sumber}</div></div>
        <div class="kotak lokal"><div class="lambang">🏮</div><div><h4>Kearifan lokal Gresik: ${T.lokal.nama}</h4><p style="margin:0">${T.lokal.isi}</p></div></div>
        <div class="kotak"><h4>💭 Insight</h4><p style="margin:0">Bagaimana ${T.teori.nama} dan nilai <b>${T.lokal.nama}</b> bisa Anda terapkan saat merancang kampanye untuk organisasi di Gresik?</p></div>
      <div class="tab" data-isi="contoh">
        <div class="jenjang">${T.contoh.map(c => `<div class="kotak"><span class="lbl">${c.konteks}</span><p style="margin:0">${c.teks}</p></div>`).join("")}</div>
        <div class="kotak" style="margin-top:14px"><h4>Pertanyaan diskusi (HOTS)</h4><ol>${T.diskusi.map(d => `<li>${d}</li>`).join("")}</ol></div>
      </div>
      <div class="tab" data-isi="coba"><div class="kotak" id="akt"></div></div>
      <div class="tab" data-isi="analisis">
        <div class="kotak">
          <div class="baris" style="justify-content:space-between"><h4 style="margin:0">🧠 Laboratorium Kasus AI</h4><span class="chip ${AI.online() ? "on" : "off"}">${AI.online() ? "Gemini daring" : "Mode offline"}</span></div>
          <p style="margin:8px 0 12px;color:#475569">Langkah: (1) bangkitkan kasus organisasi fiktif, (2) tulis analisis dan rekomendasi strategi berbasis teori dan data, (3) dapatkan umpan balik rubrik dari ${N}.</p>
          <div class="baris"><select class="input" id="jenjang" style="max-width:260px"><option>UMKM & ekonomi kreatif</option><option>Perusahaan industri</option><option>Pemerintah daerah/desa</option><option>Kampus & sekolah</option><option>Organisasi nirlaba/komunitas</option><option>Rumah sakit & layanan kesehatan</option></select>
            <button class="btn btn-primer btn-kecil" id="b-kasus">✨ Bangkitkan Kasus</button>
            ${AI.online() ? "" : '<button class="btn btn-hantu btn-kecil" data-setel>⚙️ Aktifkan Gemini</button>'}</div>
          <div class="ai-out" id="o-kasus"></div>
          <label style="display:block;font-weight:700;margin:16px 0 6px">Analisis & rencana edukasi Anda</label>
          <textarea id="jawab" rows="6" placeholder="Identifikasi masalah komunikasi & stakeholder, gunakan teori yang relevan, lalu rumuskan tujuan, pesan, kanal, dan KPI yang etis dan kontekstual…">${esc(p.jawab || "")}</textarea>
          <div class="aksi"><button class="btn btn-primer btn-kecil" id="b-nilai">📋 Nilai Analisis Saya</button><button class="btn btn-putih btn-kecil" id="b-dengar-fb" style="display:none">🔊 Dengarkan umpan balik</button></div>
          <div class="ai-out" id="o-nilai"></div>
          <p class="disclaimer">Kasus bersifat simulasi dengan organisasi fiktif. Umpan balik AI perlu diverifikasi dengan rujukan dan dosen.</p>
        </div>
      </div>
      <div class="tab" data-isi="refleksi">
        <div class="kotak"><h4>📝 Refleksi (3-2-1)</h4><p style="margin:0 0 10px;color:#475569">Tuliskan: <b>3</b> hal yang saya pahami, <b>2</b> hal yang akan saya terapkan dalam proyek kampanye, <b>1</b> pertanyaan yang masih tersisa.</p>
          <textarea id="refleksi" rows="7">${esc(p.refleksiTeks || "")}</textarea>
          <div class="aksi"><button class="btn btn-primer btn-kecil" id="b-ref">💾 Simpan Refleksi</button>${T.id < TOT ? `<button class="btn btn-putih btn-kecil" id="b-lanjut">Zona berikutnya →</button>` : ""}</div></div>
      </div>`;
    renderAktivitas(); pasangTab(tab);
    $("#modal").classList.add("buka"); $("#modal").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    $("[data-dengar]").onclick = () => AI.suara.bicara(T.judul + ". " + T.ringkas + ". " + T.poin.join(". "));
    $("[data-tanya]").onclick = () => AI.kirimKeChat(`Jelaskan inti zona "${T.judul}": konsep kunci (${T.teori.nama}), contoh penerapan pada organisasi di Gresik, dan kesalahan yang sering terjadi. Akhiri dengan satu pertanyaan pemantik.`);
    const st = $("[data-setel]"); if (st) st.onclick = () => AI.bukaSetelan();
    $("#b-kasus").onclick = async () => {
      const o = $("#o-kasus"); o.classList.add("tampil"); o.innerHTML = `<span class="memuat"><i></i><i></i><i></i></span> ${N} sedang menyusun kasus…`;
      const r = await AI.kasus(T.id, $("#jenjang").value); o.innerHTML = AI.md(r.teks); o.dataset.kasus = r.teks;
    };
    $("#b-nilai").onclick = async () => {
      const j = $("#jawab").value.trim();
      if (j.split(/\s+/).length < 15) { AI.toast("Tulis analisis minimal ±15 kata dulu, nggih."); return; }
      const soal = $("#o-kasus").dataset.kasus || T.diskusi[0];
      const o = $("#o-nilai"); o.classList.add("tampil"); o.innerHTML = '<span class="memuat"><i></i><i></i><i></i></span> Menilai dengan rubrik…';
      const r = await AI.nilai(T.id, soal, j); o.innerHTML = AI.md(r.teks);
      prog[T.id] = { ...(prog[T.id] || {}), analisis: true, jawab: j }; simpanProg();
      const b = $("#b-dengar-fb"); b.style.display = ""; b.onclick = () => AI.suara.bicara(r.teks);
    };
    $("#b-ref").onclick = () => {
      const v = $("#refleksi").value.trim();
      if (v.length < 30) { AI.toast("Refleksi masih terlalu singkat."); return; }
      prog[T.id] = { ...(prog[T.id] || {}), refleksi: true, refleksiTeks: v }; simpanProg();
      AI.toast(selesai(T.id) ? `Zona ${T.id} tuntas! ✓` : "Refleksi tersimpan. Selesaikan juga tab 🧩 Coba."); tandaiTab();
    };
    const l = $("#b-lanjut"); if (l) l.onclick = () => buka(T.id + 1);
    tandaiTab();
  }
  function tandaiTab() {
    const p = prog[T.id] || {};
    $$("#m-tabs button").forEach(b => { const k = b.dataset.tab; b.textContent = b.textContent.replace(" ✓", ""); if ((k === "coba" && p.coba) || (k === "analisis" && p.analisis) || (k === "refleksi" && p.refleksi)) b.textContent += " ✓"; });
  }
  function pasangTab(nama) {
    $$("#m-tabs button").forEach(b => { b.classList.toggle("aktif", b.dataset.tab === nama); b.onclick = () => pasangTab(b.dataset.tab); });
    $$("#m-body .tab").forEach(t => t.classList.toggle("aktif", t.dataset.isi === nama));
  }
  function tutup() { $("#modal").classList.remove("buka"); $("#modal").setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; AI.suara.diam(); }
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal" || e.target.closest("[data-tutup]")) tutup(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") tutup(); });

  /* ---------- Aktivitas ---------- */
  const acakUrut = a => { const b = a.map((x, i) => ({ x, i })); do { for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } } while (b.every((o, k) => o.i === k)); return b; };
  function lulus() { prog[T.id] = { ...(prog[T.id] || {}), coba: true }; simpanProg(); tandaiTab(); AI.toast("Aktivitas tuntas ✓"); }
  function renderAktivitas() {
    const A = T.aktivitas, el = $("#akt");
    let html = `<h4>🧩 ${A.judul}</h4><p style="margin:0 0 8px;color:#1E3A8A">${A.instruksi}</p>`;
    if (A.tipe === "pasang") {
      html += A.item.map((it, i) => `<div class="akt-item" data-i="${i}"><span>${it.t}</span><select aria-label="Jawaban ${i + 1}"><option value="">— pilih —</option>${A.opsi.map(o => `<option>${o}</option>`).join("")}</select></div>`).join("");
      el.innerHTML = html + `<div class="aksi"><button class="btn btn-primer btn-kecil" id="cek">Periksa</button></div><div class="umpan" id="umpan"></div>`;
      $("#cek").onclick = () => {
        let b = 0;
        $$(".akt-item", el).forEach(r => { const ok = $("select", r).value === A.item[r.dataset.i].k; b += ok; r.classList.toggle("benar", ok); r.classList.toggle("salah", !ok); });
        const u = $("#umpan"); u.classList.add("tampil");
        u.innerHTML = b === A.item.length ? `🎉 <b>Sempurna ${b}/${A.item.length}!</b>` : `<b>${b}/${A.item.length} benar.</b> Perhatikan item merah, baca kembali tab 👁️ Pahami, lalu coba lagi.`;
        if (b === A.item.length) lulus();
      };
    } else if (A.tipe === "kasus") {
      el.innerHTML = html + `<div class="kotak" style="background:#EFF6FF">${A.soal}</div>` + A.pilihan.map((p, i) => `<button class="pil" data-i="${i}">${String.fromCharCode(65 + i)}. ${p.t}</button>`).join("") + `<div class="umpan" id="umpan"></div>`;
      $$(".pil", el).forEach(b => b.onclick = () => {
        const p = A.pilihan[b.dataset.i]; $$(".pil", el).forEach(x => x.classList.remove("benar", "salah")); b.classList.add(p.ok ? "benar" : "salah");
        const u = $("#umpan"); u.classList.add("tampil"); u.innerHTML = (p.ok ? "✅ " : "❌ ") + p.fb; if (p.ok) lulus();
      });
    } else {
      let urut = acakUrut(A.item);
      const gambar = () => {
        $("#urut-list").innerHTML = urut.map((o, k) => `<div class="akt-item"><span><b>${k + 1}.</b> ${o.x}</span><span class="urut-btn"><button data-n="${k}" data-d="-1" aria-label="Naik">▲</button><button data-n="${k}" data-d="1" aria-label="Turun">▼</button></span></div>`).join("");
        $$("#urut-list button").forEach(b => b.onclick = () => { const n = +b.dataset.n, m = n + +b.dataset.d; if (m < 0 || m >= urut.length) return; [urut[n], urut[m]] = [urut[m], urut[n]]; gambar(); });
      };
      el.innerHTML = html + `<div id="urut-list"></div><div class="aksi"><button class="btn btn-primer btn-kecil" id="cek">Periksa urutan</button><button class="btn btn-putih btn-kecil" id="acak">↺ Acak ulang</button></div><div class="umpan" id="umpan"></div>`;
      gambar();
      $("#acak").onclick = () => { urut = acakUrut(A.item); gambar(); $("#umpan").classList.remove("tampil"); };
      $("#cek").onclick = () => {
        const rows = $$("#urut-list .akt-item"); let b = 0;
        urut.forEach((o, k) => { const ok = o.i === k; b += ok; rows[k].classList.toggle("benar", ok); rows[k].classList.toggle("salah", !ok); });
        const u = $("#umpan"); u.classList.add("tampil");
        u.innerHTML = b === urut.length ? "🎉 <b>Urutan tepat!</b> Masyaallah, Anda memahami alurnya." : `<b>${b}/${urut.length} posisi tepat.</b> Gunakan ▲▼ untuk memperbaiki.`;
        if (b === urut.length) lulus();
      };
    }
  }

  /* ---------- Mission Control: Campaign Builder ---------- */
  const MC = { s: 0, brief: D.brief[0], kuad: {}, tujuan: "", rumah: { atap: "", p: ["", "", ""], f: "" }, peso: { P: 60, E: 5, S: 25, O: 10 }, anggaran: 10000000, ok: {} };
  const KUAD = [["Manage closely", "#13306B", "kuasa tinggi · kepentingan tinggi"], ["Keep satisfied", "#0D2552", "kuasa tinggi · kepentingan rendah"], ["Keep informed", "#7D97CF", "kuasa rendah · kepentingan tinggi"], ["Monitor", "#64748B", "kuasa rendah · kepentingan rendah"]];
  const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
  function cekSmart(t) {
    const x = t.toLowerCase();
    return {
      S: t.split(/\s+/).length >= 10 && /(warga|siswa|mahasiswa|nelayan|gen z|orang tua|pelanggan|ump?km|pemuda|publik|guru|pengunjung|wisatawan|toko|karyawan|calon)/.test(x),
      M: /\d/.test(x) && /(%|persen|orang|kali|pendaftar|pengikut|rumah tangga|unit|peserta|kunjungan|responden|transaksi|\d{2,})/.test(x),
      A: /(dari|baseline|menjadi|naik|meningkat|turun|menurun)/.test(x),
      R: /(sampah|pilah|daftar|pendaftar|beli|penjualan|kunjung|sadar|sikap|setuju|ikut|partisipasi|minat|prospek|kebanggaan|kesadaran)/.test(x),
      T: /(bulan|minggu|tahun|hari|semester|kuartal|triwulan|januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember|20\d\d|akhir)/.test(x)
    };
  }
  function gambarMC() {
    $$("#mc-side .mc-step").forEach(b => { const k = +b.dataset.s; b.classList.toggle("aktif", k === MC.s); b.classList.toggle("ok", !!MC.ok[k]); b.onclick = () => { MC.s = k; gambarMC(); }; });
    const m = $("#mc-main"), B = MC.brief, nav = (lbl = "Lanjut →") => `<div class="aksi">${MC.s > 0 ? `<button class="btn btn-putih btn-kecil" data-mc="-1">← Kembali</button>` : ""}${MC.s < 5 ? `<button class="btn btn-primer btn-kecil" data-mc="1">${lbl}</button>` : ""}</div>`;
    const kartuBrief = `<div class="mc-brief"><b>📁 Klien:</b> ${B.org}<br><b>Masalah:</b> ${B.masalah}</div>`;
    if (MC.s === 0) {
      m.innerHTML = `<h3 style="margin:0 0 8px">① Pilih brief klien</h3><p style="margin:0 0 10px;color:#46546E">Setiap brief adalah organisasi atau situasi fiktif berlatar Gresik. Baca masalahnya, lalu rancang kampanyenya.</p>
        <div style="display:grid;gap:8px">${D.brief.map(b => `<button class="pil ${b.id === B.id ? "benar" : ""}" data-b="${b.id}" style="text-align:left"><b>${b.org}</b><br><small>${b.masalah}</small></button>`).join("")}</div>${nav("Mulai rancang →")}`;
      $$("[data-b]", m).forEach(x => x.onclick = () => { MC.brief = D.brief.find(b => b.id === x.dataset.b); MC.kuad = {}; MC.ok = {}; gambarMC(); });
      MC.ok[0] = true;
    }
    if (MC.s === 1) {
      const sisa = B.publik.filter(p => !MC.kuad[p]);
      m.innerHTML = `<h3 style="margin:0 0 6px">② Stakeholder mapping (Power–Interest Grid)</h3>${kartuBrief}
        <p style="margin:0 0 6px;font-size:14px">Ketuk stakeholder, lalu ketuk kuadrannya:</p><div id="tok">${sisa.map(p => `<button class="token" data-p="${esc(p)}">${p}</button>`).join("") || "<small>Semua stakeholder sudah ditempatkan ✓</small>"}</div>
        <div class="grid4" style="margin-top:10px">${KUAD.map(([n, w, d]) => `<div class="kuad" data-k="${n}" style="border-color:${w}"><h5 style="color:${w}">${n} <small style="color:#64748B;font-weight:600">${d}</small></h5>${B.publik.filter(p => MC.kuad[p] === n).map(p => `<span class="token" style="background:${w}" data-lepas="${esc(p)}">${p} ✕</span>`).join("")}</div>`).join("")}</div>
        <div class="aksi"><button class="btn btn-emas btn-kecil" id="cek-grid">✔ Cek pemetaan</button></div><div class="umpan" id="u-grid"></div>${nav()}`;
      let pilihP = null;
      $$("[data-p]", m).forEach(x => x.onclick = () => { $$("[data-p]", m).forEach(y => y.classList.remove("pilih")); x.classList.add("pilih"); pilihP = x.dataset.p; });
      $$("[data-k]", m).forEach(x => x.onclick = e => { if (e.target.dataset.lepas) { delete MC.kuad[e.target.dataset.lepas]; gambarMC(); return; } if (pilihP) { MC.kuad[pilihP] = x.dataset.k; gambarMC(); } });
      $("#cek-grid").onclick = () => {
        const u = $("#u-grid"); u.classList.add("tampil");
        const benar = B.publik.filter(p => MC.kuad[p] === B.ideal[p]).length;
        u.innerHTML = `<b>${benar}/${B.publik.length}</b> sesuai kunci dosen.<br>` + B.publik.map(p => `${MC.kuad[p] === B.ideal[p] ? "✅" : "🔁"} <b>${p}</b> → disarankan <i>${B.ideal[p]}</i>`).join("<br>") + `<br><small>Pemetaan bisa diperdebatkan—yang penting alasannya berbasis kuasa dan kepentingan.</small>`;
        if (benar >= B.publik.length - 1) MC.ok[1] = true; gambarMCside();
      };
    }
    if (MC.s === 2) {
      m.innerHTML = `<h3 style="margin:0 0 6px">③ Tulis tujuan SMART</h3>${kartuBrief}
        <textarea id="tj" rows="3" placeholder="Contoh: Meningkatkan persentase rumah tangga nelayan di Desa X yang memilah sampah plastik dari 15% menjadi 35% dalam 6 bulan (Jan–Jun 2027), diukur dengan survei rumah tangga.">${esc(MC.tujuan)}</textarea>
        <div class="smart" id="smart"></div><p style="font-size:12.5px;color:#64748B;margin:0">Penilaian otomatis berbasis pola kata (indikatif). Minta ${N} menilai lebih dalam di langkah ⑥.</p>${nav()}`;
      const upd = () => { MC.tujuan = $("#tj").value; const c = cekSmart(MC.tujuan); $("#smart").innerHTML = Object.entries({ S: "Specific", M: "Measurable", A: "Achievable (ada baseline)", R: "Relevant", T: "Time-bound" }).map(([k, v]) => `<span class="${c[k] ? "ok" : ""}">${c[k] ? "✓" : "○"} ${k} · ${v}</span>`).join(""); MC.ok[2] = Object.values(c).every(Boolean); gambarMCside(); };
      $("#tj").oninput = upd; upd();
    }
    if (MC.s === 3) {
      const R = MC.rumah;
      m.innerHTML = `<h3 style="margin:0 0 6px">④ Bangun message house</h3>${kartuBrief}
        <div class="rumah"><div class="atap"><input id="r-atap" placeholder="Pesan payung (≤ 8 kata)" value="${esc(R.atap)}"></div>
        <div class="pilar">${[0, 1, 2].map(k => `<div><small><b>Pilar ${k + 1}</b></small><textarea data-pl="${k}" rows="3" placeholder="Pesan kunci untuk publik ${k + 1}">${esc(R.p[k])}</textarea></div>`).join("")}</div>
        <div class="fondasi"><small style="color:#C3D0EA"><b>Fondasi: bukti</b></small><textarea id="r-f" rows="2" placeholder="Data, testimoni, fakta pendukung">${esc(R.f)}</textarea></div></div>
        <div class="umpan" id="u-rumah"></div>${nav()}`;
      const upd = () => { R.atap = $("#r-atap").value; R.p = $$("[data-pl]", m).map(x => x.value); R.f = $("#r-f").value; const n = R.atap.trim().split(/\s+/).filter(Boolean).length; const u = $("#u-rumah"); u.classList.add("tampil"); u.innerHTML = `${n && n <= 8 ? "✅" : "○"} Pesan payung ringkas (${n} kata) · ${R.p.filter(x => x.trim().length > 10).length}/3 pilar terisi · ${/\d/.test(R.f) ? "✅ bukti memuat data" : "○ tambahkan data/angka sebagai bukti"}`; MC.ok[3] = n && n <= 8 && R.p.every(x => x.trim().length > 10) && R.f.trim().length > 10; gambarMCside(); };
      $$("input,textarea", m).forEach(x => x.oninput = upd); upd();
    }
    if (MC.s === 4) {
      m.innerHTML = `<h3 style="margin:0 0 6px">⑤ Media mix PESO</h3>${kartuBrief}
        <div class="slider"><span>Anggaran</span><input type="range" id="angg" min="2000000" max="50000000" step="1000000" value="${MC.anggaran}"><b id="angg-v"></b></div>
        ${[["P", "Paid", "#13306B"], ["E", "Earned", "#18397A"], ["S", "Shared", "#1E4389"], ["O", "Owned", "#0D2552"]].map(([k, n, w]) => `<div class="slider"><span style="color:${w}">${n}</span><input type="range" data-ps="${k}" min="0" max="100" value="${MC.peso[k]}" style="accent-color:${w}"><b id="v-${k}"></b></div>`).join("")}
        <canvas id="grafik-peso" width="640" height="220" style="width:100%;max-width:640px;background:#0A1F44;border-radius:16px;margin-top:8px"></canvas>
        <p style="font-size:12.5px;color:#64748B;margin:4px 0 0">Model ilustratif (bukan data nyata): paid menambah jangkauan cepat, earned menambah kredibilitas, shared menambah percakapan, owned menambah aset jangka panjang. Keseimbangan meningkatkan skor integrasi.</p>${nav()}`;
      const upd = () => {
        MC.anggaran = +$("#angg").value; $("#angg-v").textContent = rp(MC.anggaran);
        $$("[data-ps]", m).forEach(x => MC.peso[x.dataset.ps] = +x.value);
        const tot = Object.values(MC.peso).reduce((a, b) => a + b, 0) || 1, f = k => MC.peso[k] / tot;
        ["P", "E", "S", "O"].forEach(k => $("#v-" + k).textContent = Math.round(f(k) * 100) + "%");
        const juta = MC.anggaran / 1e6;
        const jangkau = Math.round((f("P") * 9000 + f("S") * 4500 + f("E") * 3500 + f("O") * 1500) * Math.sqrt(juta));
        const kred = Math.round(30 + f("E") * 90 + f("O") * 30 - f("P") * 25), perc = Math.round(20 + f("S") * 110 + f("E") * 20), aset = Math.round(15 + f("O") * 120);
        const ent = -["P", "E", "S", "O"].reduce((a, k) => a + (f(k) > 0 ? f(k) * Math.log(f(k)) : 0), 0) / Math.log(4);
        const integ = Math.round(ent * 100);
        const c = $("#grafik-peso"), g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height);
        const data = [["Jangkauan", Math.min(100, jangkau / 400), "#13306B", jangkau.toLocaleString("id-ID") + " org"], ["Kredibilitas", Math.min(100, kred), "#C3D0EA"], ["Percakapan", Math.min(100, perc), "#7D97CF"], ["Aset jangka panjang", Math.min(100, aset), "#8FA3CF"], ["Skor integrasi", integ, "#3D63B0"]];
        g.font = "700 14px Plus Jakarta Sans, sans-serif";
        data.forEach(([n, v, w, lbl], i) => { const y = 22 + i * 40; g.fillStyle = "#E9EEF7"; g.fillText(n, 16, y + 14); g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(190, y, 420, 20); g.fillStyle = w; g.fillRect(190, y, 4.2 * Math.max(2, v), 20); g.fillStyle = "#fff"; g.fillText(lbl || Math.round(v) + "/100", 196 + Math.min(330, 4.2 * Math.max(2, v)), y + 15); });
        MC.hasil = { jangkau, kred, perc, aset, integ }; MC.ok[4] = integ >= 80; gambarMCside();
      };
      $$("input", m).forEach(x => x.oninput = upd); upd();
    }
    if (MC.s === 5) {
      const P = MC.peso, tot = Object.values(P).reduce((a, b) => a + b, 0) || 1;
      const ringkas = `**Klien:** ${B.org}\n**Masalah:** ${B.masalah}\n**Pemetaan stakeholder:** ${B.publik.map(p => `${p} → ${MC.kuad[p] || "belum dipetakan"}`).join("; ")}\n**Tujuan:** ${MC.tujuan || "(belum diisi)"}\n**Message house:** atap "${MC.rumah.atap || "-"}"; pilar: ${MC.rumah.p.map(x => x || "-").join(" | ")}; bukti: ${MC.rumah.f || "-"}\n**Media mix (${rp(MC.anggaran)}):** Paid ${Math.round(P.P / tot * 100)}%, Earned ${Math.round(P.E / tot * 100)}%, Shared ${Math.round(P.S / tot * 100)}%, Owned ${Math.round(P.O / tot * 100)}%`;
      m.innerHTML = `<h3 style="margin:0 0 6px">⑥ Pitch deck ringkas & review ${N}</h3>
        <div class="kotak" style="margin:0 0 10px">${AI.md(ringkas)}</div>
        <div class="aksi"><button class="btn btn-emas btn-kecil" id="b-review">👩🏻‍💼 Minta review ${N}</button><button class="btn btn-putih btn-kecil" id="b-salin">📋 Salin ringkasan</button><a class="btn btn-putih btn-kecil" href="ar.html?m=rumah">📱 Message house di AR</a></div>
        <div class="ai-out" id="mc-out"></div>${nav()}`;
      $("#b-salin").onclick = () => { navigator.clipboard?.writeText(ringkas.replace(/\*\*/g, "")); AI.toast("Ringkasan tersalin ✓"); };
      $("#b-review").onclick = async () => {
        const o = $("#mc-out"); o.classList.add("tampil"); o.innerHTML = `<span class="memuat"><i></i><i></i><i></i></span> ${N} sedang membaca pitch Anda…`;
        const c = cekSmart(MC.tujuan), skorSmart = Object.values(c).filter(Boolean).length;
        const r = await AI.tanya(`Review rancangan kampanye mahasiswa berikut sebagai dosen komunikasi stratejik. Beri skor 1–4 untuk: (1) ketepatan stakeholder mapping, (2) kualitas tujuan SMART, (3) kekuatan message house, (4) logika media mix PESO, (5) etika & kepekaan lokal. Lalu 2 kekuatan, 2 perbaikan prioritas, dan 1 ide taktik kreatif berbasis kearifan lokal Gresik. Maks 250 kata.\n\n${ringkas}`, {
          fallback: () => `| Kriteria | Skor |\n|---|---|\n| Stakeholder mapping | ${Math.min(4, 1 + B.publik.filter(p => MC.kuad[p] === B.ideal[p]).length * 3 / B.publik.length | 0)}/4 |\n| Tujuan SMART | ${Math.max(1, Math.round(skorSmart * 4 / 5))}/4 |\n| Message house | ${MC.ok[3] ? 4 : MC.rumah.atap ? 2 : 1}/4 |\n| Media mix PESO | ${MC.hasil ? (MC.hasil.integ >= 80 ? 4 : MC.hasil.integ >= 60 ? 3 : 2) : 1}/4 |\n\n**Kekuatan**\n- ${MC.ok[1] ? "Pemetaan stakeholder sudah tepat." : "Anda sudah mencoba memetakan stakeholder."}\n- ${MC.ok[3] ? "Arsitektur pesan lengkap dan didukung bukti." : "Struktur kampanye sudah runtut."}\n\n**Perbaikan prioritas**\n- ${skorSmart < 5 ? "Lengkapi tujuan dengan baseline, angka target, dan tenggat waktu." : "Tambahkan metode pengukuran KPI yang jelas."}\n- ${MC.hasil && MC.hasil.integ < 80 ? "Seimbangkan peran keempat kanal PESO." : "Rancang alur antarkanal: owned sebagai rumah konten, earned & shared untuk kredibilitas dan percakapan."}\n\n**Ide taktik lokal:** gunakan momen seperti Pasar Bandeng atau obrolan warung kopi cethe sebagai titik temu publik.\n\n_Mode offline: review berbasis rubrik otomatis. Aktifkan Gemini (⚙️) untuk review yang lebih mendalam._` });
        o.innerHTML = AI.md(r.teks); MC.ok[5] = true; gambarMCside();
      };
    }
    $$("[data-mc]", m).forEach(x => x.onclick = () => { MC.s = Math.max(0, Math.min(5, MC.s + +x.dataset.mc)); gambarMC(); });
  }
  function gambarMCside() { $$("#mc-side .mc-step").forEach(b => b.classList.toggle("ok", !!MC.ok[+b.dataset.s])); }
  gambarMC();

  /* ---------- Crisis Room ---------- */
  const KR = D.krisis; let kb = 0, kskor = 50, kTimer = null, kRiwayat = [];
  function meter() { return `<div class="meter"><small style="color:#CBD6EC;font-weight:700">INDEKS KEPERCAYAAN PUBLIK</small><canvas id="gauge" width="260" height="150" style="width:100%;max-width:260px"></canvas><div class="jam" id="k-sisa">--</div><small style="color:#CBD6EC">detik untuk memutuskan</small></div>`; }
  function gambarGauge() {
    const c = $("#gauge"); if (!c) return; const g = c.getContext("2d"), v = Math.max(0, Math.min(100, kskor));
    g.clearRect(0, 0, 260, 150); g.lineWidth = 22; g.lineCap = "round";
    g.strokeStyle = "rgba(255,255,255,.1)"; g.beginPath(); g.arc(130, 130, 100, Math.PI, 2 * Math.PI); g.stroke();
    const gr = g.createLinearGradient(30, 0, 230, 0); gr.addColorStop(0, "#13306B"); gr.addColorStop(.5, "#C3D0EA"); gr.addColorStop(1, "#3D63B0");
    g.strokeStyle = gr; g.beginPath(); g.arc(130, 130, 100, Math.PI, Math.PI + Math.PI * v / 100); g.stroke();
    g.fillStyle = "#fff"; g.font = "800 34px Space Grotesk, sans-serif"; g.textAlign = "center"; g.fillText(Math.round(v), 130, 125);
  }
  function mulaiKrisis() {
    kb = 0; kskor = 50; kRiwayat = [];
    $("#kr").innerHTML = `<div><span class="live">BREAKING</span><h3 style="margin-top:8px">${KR.judul}</h3><p style="color:#DDE4F2;margin:6px 0">${KR.org}</p><p style="margin:0 0 10px;color:#F7F9FC">${KR.latar}</p>
      <div class="aksi"><button class="btn btn-primer" id="k-mulai">🚨 Mulai simulasi</button><button class="btn btn-putih btn-kecil" id="k-tanpa">Mode tanpa batas waktu</button></div></div>${meter()}`;
    gambarGauge();
    $("#k-mulai").onclick = () => { KR.waktu = 45; babak(); };
    $("#k-tanpa").onclick = () => { KR.waktu = 0; babak(); };
  }
  function babak() {
    clearInterval(kTimer);
    const B = KR.babak[kb];
    $("#kr").innerHTML = `<div><div class="baris" style="justify-content:space-between"><span class="live">LIVE · ${B.jam}</span><span class="chip" style="background:rgba(255,255,255,.1);color:#fff">Babak ${kb + 1}/${KR.babak.length}</span></div>
      <div class="feed">${B.feed.map((p, i) => `<div class="post" style="animation-delay:${i * .5}s">${p.replace(/^(@\S+|Grup WA[^:]*:|Akun[^:]*:|Wartawan[^🎥]*|Warga:|Komentar netizen:|Hasil awal:|Media[^.]*|Tagar)/, "<b>$1</b>")}</div>`).join("")}</div>
      <h3 style="font-size:18px">${B.tanya}</h3><div id="k-opsi">${B.opsi.map((o, i) => `<button class="pil" data-i="${i}">${o.t}</button>`).join("")}</div><div class="umpan" id="k-umpan"></div>
      <div class="aksi"><button class="btn btn-putih btn-kecil" id="k-next" style="display:none">${kb < KR.babak.length - 1 ? "Babak berikutnya →" : "Lihat laporan krisis →"}</button></div></div>${meter()}`;
    gambarGauge();
    let sisa = KR.waktu, dijawab = false;
    const jawab = i => {
      if (dijawab) return; dijawab = true; clearInterval(kTimer);
      const o = i == null ? { s: -15, fb: "Waktu habis! Dalam krisis, keragu-raguan dibaca publik sebagai menghindar." } : B.opsi[i];
      kskor += o.s; kRiwayat.push({ jam: B.jam, pilihan: i == null ? "(tidak menjawab)" : o.t, s: o.s });
      $$("#k-opsi .pil").forEach((b, j) => { b.disabled = true; if (B.opsi[j].s > 0) b.classList.add("benar"); else if (j === i) b.classList.add("salah"); });
      const u = $("#k-umpan"); u.classList.add("tampil"); u.innerHTML = `${o.s > 0 ? "✅" : "⚠️"} <b>${o.s > 0 ? "+" : ""}${o.s} poin kepercayaan.</b> ${o.fb}`;
      $("#k-next").style.display = ""; gambarGauge(); AI.suara.bicara(o.fb);
    };
    $$("#k-opsi .pil").forEach(b => b.onclick = () => jawab(+b.dataset.i));
    $("#k-next").onclick = () => { kb++; kb < KR.babak.length ? babak() : laporan(); };
    if (KR.waktu) { $("#k-sisa").textContent = sisa; kTimer = setInterval(() => { sisa--; const el = $("#k-sisa"); if (el) el.textContent = sisa; if (sisa <= 0) jawab(null); }, 1000); }
    else $("#k-sisa").textContent = "∞";
  }
  function laporan() {
    const v = Math.max(0, Math.min(100, kskor)), lulus = v >= 75;
    $("#kr").innerHTML = `<div><span class="live">CRISIS REPORT</span><h3 style="margin-top:8px">${lulus ? "🏆 Reputasi berhasil dipulihkan!" : v >= 50 ? "⚖️ Reputasi bertahan, tapi rapuh" : "📉 Kepercayaan publik merosot"}</h3>
      <div class="feed">${kRiwayat.map(r => `<div class="post"><b>${r.jam}</b> · ${r.pilihan} <b style="color:${r.s > 0 ? "#16A34A" : "#DC2626"}">(${r.s > 0 ? "+" : ""}${r.s})</b></div>`).join("")}</div>
      <p style="color:#DDE4F2;font-size:14px">Prinsip SCCT: informasi instruksional & empati lebih dulu, sesuaikan strategi dengan tanggung jawab yang diatribusikan publik (krisis dapat dicegah → rebuild), satu suara, dan transparansi pascakrisis. Seperti kentongan titir: cepat, jelas, dan dipahami semua.</p>
      <div class="aksi"><button class="btn btn-primer btn-kecil" id="k-ulang">↺ Ulangi simulasi</button><button class="btn btn-emas btn-kecil" id="k-ai">👩🏻‍💼 Debrief dengan ${N}</button><button class="btn btn-putih btn-kecil" id="k-rp">🎭 Latihan doorstop jurnalis</button></div></div>${meter()}`;
    gambarGauge(); $("#k-sisa").textContent = lulus ? "LULUS" : "ULANGI";
    $("#k-ulang").onclick = mulaiKrisis;
    $("#k-ai").onclick = () => AI.kirimKeChat(`Debrief simulasi krisis "${KR.judul}" (perusahaan fiktif). Keputusan saya: ${kRiwayat.map(r => `${r.jam}: ${r.pilihan} (${r.s})`).join("; ")}. Skor akhir kepercayaan ${Math.round(v)}/100. Analisis dengan SCCT Coombs: apa yang sudah tepat, apa yang perlu diperbaiki, dan susun holding statement ideal (maks 70 kata).`);
    $("#k-rp").onclick = () => { AI.bukaChat(); const sel = document.querySelector(".chat-mode select"); if (sel) { sel.value = "jurnalis"; sel.dispatchEvent(new Event("change")); } };
  }
  mulaiKrisis();

  /* ---------- Kuis ---------- */
  let qi = 0, skor = 0, jw = [];
  function kuis() {
    const K = D.kuis, el = $("#kuis");
    if (qi >= K.length) {
      const n = Math.round(skor / K.length * 100);
      el.innerHTML = `<div style="text-align:center"><div class="skor">${n}</div><p>Benar ${skor} dari ${K.length} soal</p>
        ${n >= 75 ? `<div class="lencana"><span style="font-size:52px">🏅</span><b style="color:#13306B">Strategic Communicator</b><small>Comm-Plan Live · Komunikasi Stratejik</small></div>` : `<p>Belum mencapai 75. Pelajari kembali zona yang terlewat, lalu ulangi, nggih.</p>`}
        <div class="aksi" style="justify-content:center;margin-top:16px"><button class="btn btn-primer" id="ulang">↺ Ulangi</button></div>
        <details style="text-align:left;margin-top:18px"><summary style="cursor:pointer;font-weight:700">Lihat pembahasan</summary><ol>${K.map((q, i) => `<li style="margin:8px 0">${q.q}<br><b style="color:${jw[i] === q.a ? "#047857" : "#be123c"}">${jw[i] === q.a ? "✓" : "✗"} Kunci: ${q.o[q.a]}</b></li>`).join("")}</ol></details></div>`;
      $("#ulang").onclick = () => { qi = 0; skor = 0; jw = []; kuis(); };
      return;
    }
    const q = K[qi];
    el.innerHTML = `<div class="baris" style="justify-content:space-between"><span class="chip">Soal ${qi + 1} / ${K.length}</span><span class="chip">Skor: ${skor}</span></div>
      <div class="bar" style="width:100%;margin:12px 0"><i style="width:${qi / K.length * 100}%"></i></div>
      <p class="kuis-q">${q.q}</p>${q.o.map((o, i) => `<button class="pil" data-i="${i}">${String.fromCharCode(65 + i)}. ${o}</button>`).join("")}`;
    $$(".pil", el).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; jw[qi] = i; $$(".pil", el).forEach(x => x.disabled = true);
      b.classList.add(i === q.a ? "benar" : "salah"); $$(".pil", el)[q.a].classList.add("benar");
      if (i === q.a) skor++; setTimeout(() => { qi++; kuis(); }, 900);
    });
  }
  kuis();

  /* ---------- AI ---------- */
  AI.pasangChat();
  $("#hero-ai").onclick = () => AI.bukaChat();
  $("#nav-ai").onclick = e => { e.preventDefault(); AI.bukaSetelan(); };
  const m = location.hash.match(/topik-(\d+)/); if (m) buka(+m[1]);
})();
