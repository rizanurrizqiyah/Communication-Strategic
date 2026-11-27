/* =========================================================
   Comm-Plan Live — Studio Imersif Komunikasi Stratejik
   MK Komunikasi Stratejik (IK3F23) · Prodi Ilmu Komunikasi · Universitas Sunan Gresik
   ========================================================= */
window.STRATCOM = {
  meta: {
    app: "Comm-Plan Live",
    tagline: "Studio Imersif Komunikasi Stratejik",
    namaAI: "Mrs. Riza",            // ← ganti nama asisten AI cukup di sini
    avatarAI: "👩🏻‍💼",
    mk: "Komunikasi Stratejik (IK3F23) · 2 SKS",
    dosen: "Riza Nur Rizqiyah, S.I.Kom., M.I.Kom.",
    prodi: "Program Studi Ilmu Komunikasi — Universitas Sunan Gresik",
    cpmk: "Menganalisis model perencanaan komunikasi stratejik di ekosistem digital, merumuskan analisis situasi dan stakeholder berbasis data, merancang pesan–kanal–taktik serta manajemen krisis, dan menyusun rancangan kampanye yang etis beserta indikator evaluasinya (CPMK 1–4, Sub-CPMK 1–7)."
  },

  topik: [
    {
      id: 1, zona: "On Air Desk", judul: "Fondasi & Evolusi Komunikasi Stratejik", ikon: "🎙️", sub: "Sub-CPMK 1", minggu: "Minggu 1", warna: "#13306B",
      teori: { nama: "Definisi Hallahan dkk.", isi: "Komunikasi stratejik adalah penggunaan komunikasi secara terencana (purposeful) oleh organisasi untuk memenuhi misinya.", sumber: "Hallahan, Holtzhausen, van Ruler, Verčič & Sriramesh (2007)" },
      lokal: { nama: "Dakwah Kreatif Sunan Giri", isi: "Sunan Giri dari Gresik dikenal menyampaikan nilai lewat dolanan dan tembang anak seperti Jelungan dan Cublak-cublak Suweng. Pesannya jelas tujuannya, publiknya anak-anak, dan kemasannya disesuaikan: inilah inti komunikasi yang strategis." },
      ringkas: "<b>Komunikasi stratejik</b> adalah penggunaan komunikasi secara <b>sengaja dan terencana</b> oleh organisasi untuk mencapai misinya (Hallahan dkk., 2007). Kajiannya memayungi enam disiplin: <b>manajemen, pemasaran, public relations, komunikasi teknis, komunikasi politik, serta kampanye informasi/pemasaran sosial</b>. Perbedaannya dengan komunikasi biasa: ia berangkat dari <b>tujuan organisasi</b>, berbasis <b>riset</b>, menyasar <b>publik tertentu</b>, dan <b>diukur</b> hasilnya. Paradigmanya berevolusi dari model satu arah (press agentry, public information) menuju model <b>dua arah simetris</b> (Grunig) dan <b>kokreasional</b>—publik ikut menciptakan makna (Botan, 2018). Di ekosistem digital, organisasi tidak lagi menjadi satu-satunya pengirim pesan: publik, media, dan algoritma ikut membentuk percakapan.",
      poin: [
        "Strategis = berorientasi tujuan, berbasis riset, terencana, terukur, dan adaptif.",
        "Enam disiplin yang dipayungi: manajemen, pemasaran, PR, komunikasi teknis, politik, dan kampanye sosial.",
        "Empat model PR Grunig: press agentry, public information, two-way asymmetric, two-way symmetric.",
        "Model kokreasional (Botan): publik bukan sasaran pasif, melainkan mitra penciptaan makna.",
        "Era digital: komunikasi bersifat jejaring, real-time, dan sangat dipengaruhi algoritma platform."
      ],
      contoh: [
        { konteks: "Kampus", teks: "Universitas di Gresik ingin menaikkan jumlah pendaftar dari luar Jawa Timur. Ini tujuan organisasi; komunikasinya dirancang dari riset calon mahasiswa, bukan sekadar 'posting rutin'." },
        { konteks: "Pemerintah daerah", teks: "Dinas Kesehatan menyusun kampanye imunisasi dengan memetakan keraguan orang tua lebih dulu, lalu memilih tokoh agama dan bidan desa sebagai juru bicara." },
        { konteks: "UMKM", teks: "Produsen otak-otak bandeng Gresik menggeser komunikasi dari jualan satu arah menjadi dialog di kolom komentar dan siaran langsung." }
      ],
      aktivitas: { tipe: "pasang", judul: "Strategis atau Sekadar Komunikasi?", instruksi: "Tentukan model PR Grunig yang paling tampak pada setiap praktik.",
        opsi: ["Press agentry", "Public information", "Two-way asymmetric", "Two-way symmetric"],
        item: [
          { t: "Akun brand membuat sensasi berlebihan demi viral tanpa peduli akurasi.", k: "Press agentry" },
          { t: "Pemkab merilis informasi jadwal pelayanan secara akurat, satu arah, lewat situs resmi.", k: "Public information" },
          { t: "Perusahaan melakukan survei konsumen hanya untuk mencari cara paling efektif membujuk mereka.", k: "Two-way asymmetric" },
          { t: "Pabrik dan warga sekitar berdialog dan sama-sama mengubah rencana pengelolaan limbah.", k: "Two-way symmetric" }
        ] },
      diskusi: ["Apakah semua unggahan akun resmi organisasi bisa disebut komunikasi stratejik? Apa kriterianya?", "Bagaimana algoritma media sosial mengubah posisi organisasi sebagai 'pengirim pesan'?"],
      sumber: ["Hallahan, K., dkk. (2007). Defining Strategic Communication. IJSC, 1(1), 3–35.", "Holtzhausen, D., & Zerfass, A. (2015). The Routledge Handbook of Strategic Communication.", "Botan, C. H. (2018). Strategic Communication Theory and Practice: The Cocreational Model."]
    },
    {
      id: 2, zona: "Planning Wall", judul: "Model Perencanaan & Riset Formatif", ikon: "🧭", sub: "Sub-CPMK 2", minggu: "Minggu 2", warna: "#0D2552",
      teori: { nama: "Sembilan Langkah Smith", isi: "Riset formatif (situasi, organisasi, publik) → Strategi (tujuan, strategi aksi & respons, strategi pesan) → Taktik (pemilihan taktik, implementasi) → Riset evaluatif.", sumber: "Smith, R. D. (2017). Strategic Planning for Public Relations" },
      lokal: { nama: "Nyethe di Warung Kopi", isi: "Warung kopi cethe di Gresik adalah ruang publik tempat warga bertukar kabar. Mendengarkan percakapan warung kopi adalah riset formatif paling jujur: dari sana terlihat isu, bahasa, dan tokoh yang dipercaya warga." },
      ringkas: "Perencanaan komunikasi stratejik berlangsung dalam siklus <b>R-P-I-E</b>: <b>Research</b>, <b>Planning</b>, <b>Implementation</b>, <b>Evaluation</b>. Smith (2017) merincinya menjadi <b>sembilan langkah</b> dalam empat fase: (1) <b>riset formatif</b>—menganalisis situasi, organisasi, dan publik; (2) <b>strategi</b>—menetapkan tujuan, merumuskan strategi aksi dan respons, serta strategi pesan; (3) <b>taktik</b>—memilih taktik komunikasi dan mengimplementasikan rencana; (4) <b>riset evaluatif</b>. <b>Riset formatif</b> dilakukan sebelum kampanye: desk research, survei, wawancara, FGD, <b>social listening</b>, dan audit komunikasi. Macnamara (2016) mengingatkan bahwa organisasi sering pandai 'berbicara' tetapi lupa <b>mendengarkan</b> (organizational listening).",
      poin: [
        "Tanpa riset, strategi hanyalah tebakan; riset formatif menentukan masalah yang sebenarnya.",
        "Data primer: survei, wawancara, FGD, observasi. Data sekunder: laporan, berita, data platform.",
        "Social listening memantau percakapan, sentimen, dan tren tentang organisasi atau isu.",
        "Audit komunikasi menilai pesan, kanal, dan efektivitas komunikasi yang sudah berjalan.",
        "Perencanaan bersifat siklus: hasil evaluasi menjadi riset formatif untuk program berikutnya."
      ],
      contoh: [
        { konteks: "Kampanye sampah plastik", teks: "Sebelum membuat konten, tim melakukan survei 200 warga pesisir Gresik dan menemukan masalahnya bukan ketidaktahuan, melainkan tidak ada tempat sampah terpilah." },
        { konteks: "Rumah sakit", teks: "Social listening menunjukkan keluhan terbanyak tentang antrean, bukan biaya; pesan kampanye pun digeser ke layanan daftar daring." },
        { konteks: "Organisasi mahasiswa", teks: "BEM melakukan FGD dengan mahasiswa baru untuk memahami alasan rendahnya partisipasi kegiatan sebelum merancang open recruitment." }
      ],
      aktivitas: { tipe: "urut", judul: "Sembilan Langkah Smith", instruksi: "Urutkan langkah perencanaan stratejik menurut Smith (2017).",
        item: ["Menganalisis situasi.", "Menganalisis organisasi.", "Menganalisis publik.", "Menetapkan tujuan dan sasaran.", "Merumuskan strategi aksi dan respons.", "Mengembangkan strategi pesan.", "Memilih taktik komunikasi.", "Mengimplementasikan rencana strategis.", "Mengevaluasi rencana strategis."] },
      diskusi: ["Mengapa banyak organisasi melewatkan riset formatif? Apa risikonya?", "Rancang tiga pertanyaan riset untuk memahami rendahnya minat warga Gresik membaca di perpustakaan daerah."],
      sumber: ["Smith, R. D. (2017). Strategic Planning for Public Relations (5th ed.). Routledge.", "Macnamara, J. (2016). Organizational Listening. Peter Lang.", "Botan, C. H. (2018). Strategic Communication Theory and Practice."]
    },
    {
      id: 3, zona: "Situation Room", judul: "Analisis Situasi, Lingkungan & Isu", ikon: "🛰️", sub: "Sub-CPMK 2", minggu: "Minggu 3", warna: "#25488F",
      teori: { nama: "PESTEL & SWOT", isi: "PESTEL memindai lingkungan makro (politik, ekonomi, sosial, teknologi, lingkungan, hukum); SWOT memetakan kekuatan–kelemahan internal serta peluang–ancaman eksternal.", sumber: "Smith (2017); Cornelissen (2020)" },
      lokal: { nama: "Gresik Kota Industri & Santri", isi: "Gresik memadukan kawasan industri besar, pesisir nelayan, dan tradisi pesantren. Analisis situasi di Gresik harus membaca ketiga lapisan ini sekaligus: isu lingkungan, ekonomi warga, dan nilai religius." },
      ringkas: "<b>Analisis situasi</b> menjawab pertanyaan: apa yang sebenarnya terjadi? Langkahnya membedakan <b>fakta</b>, <b>asumsi</b>, <b>isu</b>, <b>risiko</b>, dan <b>peluang</b>. Alat yang umum: <b>PESTEL</b> untuk memindai lingkungan makro, <b>SWOT</b> untuk memetakan faktor internal (strengths, weaknesses) dan eksternal (opportunities, threats), serta <b>TOWS</b> untuk menurunkan SWOT menjadi strategi. <b>Isu</b> adalah kesenjangan antara harapan publik dan perilaku organisasi yang berpotensi menjadi perhatian publik; bila dibiarkan, isu dapat berkembang menjadi krisis. Hasil akhirnya adalah <b>pernyataan situasi</b> yang ringkas dan didukung data terverifikasi.",
      poin: [
        "Fakta dapat diverifikasi; asumsi perlu diuji; opini publik adalah data, bukan kebenaran.",
        "PESTEL: Political, Economic, Social, Technological, Environmental, Legal.",
        "SWOT: S dan W bersifat internal; O dan T bersifat eksternal.",
        "TOWS mengubah SWOT menjadi strategi SO, WO, ST, dan WT.",
        "Situasi bisa berupa masalah (problem) yang harus diatasi atau peluang (opportunity) yang perlu dimanfaatkan."
      ],
      contoh: [
        { konteks: "UMKM bandeng", teks: "Kekuatan: resep turun-temurun. Kelemahan: kemasan sederhana. Peluang: wisata religi Gresik. Ancaman: produk serupa dari kota lain di marketplace." },
        { konteks: "Kampus", teks: "Faktor teknologi (T dalam PESTEL): calon mahasiswa mencari informasi lewat TikTok, bukan brosur." },
        { konteks: "Industri", teks: "Faktor lingkungan dan hukum: regulasi emisi baru menjadi isu yang dapat memicu sorotan warga dan media." }
      ],
      aktivitas: { tipe: "pasang", judul: "Petakan ke SWOT", instruksi: "Kelompokkan temuan berikut ke dalam SWOT untuk sebuah kampus swasta di Gresik.",
        opsi: ["Strength", "Weakness", "Opportunity", "Threat"],
        item: [
          { t: "Dosen praktisi media yang aktif dan dikenal publik.", k: "Strength" },
          { t: "Akun media sosial kampus jarang membalas komentar.", k: "Weakness" },
          { t: "Pertumbuhan kawasan industri membuka kebutuhan humas profesional.", k: "Opportunity" },
          { t: "Kampus negeri di kota tetangga membuka jalur mandiri lebih awal.", k: "Threat" },
          { t: "Biaya kuliah lebih terjangkau dibanding kampus sejenis.", k: "Strength" }
        ] },
      diskusi: ["Bagaimana membedakan isu, masalah, dan krisis? Berikan contoh di Gresik.", "Data apa saja yang Anda perlukan untuk menyusun PESTEL kampanye pariwisata religi Gresik?"],
      sumber: ["Smith, R. D. (2017). Strategic Planning for Public Relations.", "Cornelissen, J. (2020). Corporate Communication (6th ed.). SAGE.", "Holtzhausen & Zerfass (2015). The Routledge Handbook of Strategic Communication."]
    },
    {
      id: 4, zona: "Stakeholder Map", judul: "Stakeholder Mapping, Publik & Segmentasi", ikon: "🗺️", sub: "Sub-CPMK 2", minggu: "Minggu 4", warna: "#1E4389",
      teori: { nama: "Power–Interest Grid & Teori Situasional", isi: "Mendelow memetakan stakeholder berdasarkan kekuasaan dan kepentingan; Grunig membedakan publik nonpublik, laten, sadar, dan aktif berdasarkan pengenalan masalah, hambatan, dan keterlibatan.", sumber: "Mendelow (1991); Grunig & Hunt; Cornelissen (2020)" },
      lokal: { nama: "Rembug Desa & Tokoh Kunci", isi: "Di desa-desa Gresik, keputusan penting dibicarakan dalam rembug desa bersama kepala desa, kiai, tokoh pemuda, dan ibu-ibu PKK. Memetakan siapa yang didengar dalam rembug adalah stakeholder mapping versi lokal." },
      ringkas: "<b>Stakeholder</b> adalah pihak yang memengaruhi atau dipengaruhi organisasi; <b>publik</b> adalah stakeholder yang muncul karena suatu isu. <b>Power–Interest Grid</b> (Mendelow) membagi empat kuadran: <b>Manage closely</b> (kuasa tinggi–kepentingan tinggi), <b>Keep satisfied</b> (kuasa tinggi–kepentingan rendah), <b>Keep informed</b> (kuasa rendah–kepentingan tinggi), dan <b>Monitor</b> (keduanya rendah). <b>Teori situasional publik</b> (Grunig) melihat tiga variabel—<b>problem recognition</b>, <b>constraint recognition</b>, <b>level of involvement</b>—untuk membedakan <b>nonpublik, publik laten, publik sadar, dan publik aktif</b>. <b>Segmentasi</b> membagi audiens berdasarkan demografi, geografi, psikografi, perilaku, dan penggunaan media, lalu menetapkan <b>prioritas publik</b>.",
      poin: [
        "Stakeholder bersifat relatif terhadap organisasi; publik muncul di sekitar isu tertentu.",
        "Kuadran Manage closely membutuhkan dialog intens dan keterlibatan dalam keputusan.",
        "Publik aktif mengenali masalah, merasa terlibat, dan sedikit hambatan—mereka paling cepat bertindak.",
        "Segmentasi psikografis dan perilaku media sering lebih berguna daripada demografi saja.",
        "Prioritas publik ditentukan oleh tujuan kampanye, pengaruh, dan sumber daya."
      ],
      contoh: [
        { konteks: "Rencana pabrik baru", teks: "Warga terdampak dan pemerintah desa = manage closely; investor = keep satisfied; pegiat lingkungan daring = keep informed sekaligus berpotensi menjadi publik aktif." },
        { konteks: "Kampanye vaksin", teks: "Orang tua yang ragu (publik sadar) membutuhkan pesan berbeda dari orang tua yang sudah aktif mencari vaksin." },
        { konteks: "Kampus", teks: "Segmentasi calon mahasiswa: lulusan SMA/SMK Gresik, santri pondok, dan pekerja industri yang ingin kuliah sambil bekerja." }
      ],
      aktivitas: { tipe: "pasang", judul: "Kuadran Power–Interest", instruksi: "Rencana perluasan pelabuhan di pesisir Gresik. Tempatkan setiap stakeholder.",
        opsi: ["Manage closely", "Keep satisfied", "Keep informed", "Monitor"],
        item: [
          { t: "Kelompok nelayan yang wilayah tangkapnya terdampak dan aktif berunjuk rasa.", k: "Manage closely" },
          { t: "Kementerian pemberi izin yang belum menaruh perhatian khusus.", k: "Keep satisfied" },
          { t: "Mahasiswa pegiat lingkungan yang aktif menulis di media sosial namun tidak punya wewenang.", k: "Keep informed" },
          { t: "Warga kabupaten lain yang jauh dari lokasi dan tidak terdampak.", k: "Monitor" }
        ] },
      diskusi: ["Mengapa posisi stakeholder dalam grid bisa berubah cepat di era media sosial?", "Rumuskan tiga segmen audiens untuk kampanye literasi digital lansia di Gresik."],
      sumber: ["Cornelissen, J. (2020). Corporate Communication (6th ed.). SAGE.", "Smith, R. D. (2017). Strategic Planning for Public Relations.", "Grunig, J. E. (1997). A situational theory of publics."]
    },
    {
      id: 5, zona: "Target Lab", judul: "Problem Statement, Tujuan SMART & KPI", ikon: "🎯", sub: "Sub-CPMK 3", minggu: "Minggu 5", warna: "#2A4F99",
      teori: { nama: "SMART & Hierarki Tujuan", isi: "Tujuan yang baik Specific, Measurable, Achievable, Relevant, Time-bound. Smith membagi sasaran menjadi awareness, acceptance, dan action.", sumber: "Smith (2017); Macnamara (2018)" },
      lokal: { nama: "Sanggring Kolak Ayam Gumeno", isi: "Tradisi Sanggring di Desa Gumeno, Gresik, dimasak bersama setiap Ramadan dengan pembagian tugas jelas, takaran pasti, dan waktu tetap. Tujuan bersama yang terukur dan berbatas waktu membuat ratusan orang bergerak serempak." },
      ringkas: "<b>Problem statement</b> merumuskan masalah komunikasi secara ringkas: siapa, apa, di mana, sejak kapan, dan apa dampaknya bagi organisasi. Dari situ disusun <b>goal</b> (arah umum) dan <b>objectives</b> (sasaran terukur) dengan kriteria <b>SMART</b>: <b>Specific, Measurable, Achievable, Relevant, Time-bound</b>. Smith (2017) membagi sasaran menjadi tiga tingkat: <b>awareness</b> (pengetahuan/informasi), <b>acceptance</b> (sikap/minat), dan <b>action</b> (perilaku). Setiap sasaran diturunkan menjadi <b>KPI</b> (key performance indicators) yang jelas cara mengukurnya, baseline-nya, dan target angkanya. Macnamara (2018) menegaskan bahwa evaluasi tidak mungkin dilakukan bila tujuan tidak dirumuskan dengan baik sejak awal.",
      poin: [
        "Problem statement bukan solusi; ia mendeskripsikan kesenjangan antara kondisi sekarang dan yang diharapkan.",
        "Goal bersifat umum; objective harus spesifik dan terukur.",
        "Hierarki sasaran: awareness → acceptance → action.",
        "KPI membutuhkan baseline, target, metode pengukuran, dan periode.",
        "Hindari KPI kosong seperti 'meningkatkan citra' tanpa indikator dan angka."
      ],
      contoh: [
        { konteks: "Tidak SMART", teks: "“Meningkatkan kesadaran masyarakat tentang bahaya sampah plastik.”" },
        { konteks: "SMART", teks: "“Meningkatkan persentase warga Kecamatan Ujungpangkah yang memilah sampah plastik dari 18% menjadi 35% dalam enam bulan (Januari–Juni 2027), diukur melalui survei rumah tangga.”" },
        { konteks: "KPI berjenjang", teks: "Awareness: 60% responden mengenali pesan kampanye. Acceptance: 45% setuju memilah sampah itu penting. Action: 35% rumah tangga memilah sampah." }
      ],
      aktivitas: { tipe: "pasang", judul: "Awareness, Acceptance, atau Action?", instruksi: "Klasifikasikan sasaran berikut menurut tingkatannya.",
        opsi: ["Awareness", "Acceptance", "Action"],
        item: [
          { t: "70% mahasiswa baru mengetahui layanan konseling kampus pada akhir bulan pertama.", k: "Awareness" },
          { t: "Persentase warga yang setuju bahwa vaksin aman naik dari 50% menjadi 65% dalam 3 bulan.", k: "Acceptance" },
          { t: "300 UMKM Gresik mendaftar pelatihan ekspor sebelum 31 Maret.", k: "Action" },
          { t: "Pengunjung situs mengunduh panduan K3 sebanyak 2.000 kali dalam satu kuartal.", k: "Action" },
          { t: "Citra positif perusahaan menurut survei persepsi naik 10 poin dalam setahun.", k: "Acceptance" }
        ] },
      diskusi: ["Mengapa tujuan 'viral' tidak cukup sebagai tujuan komunikasi stratejik?", "Ubah tujuan 'membuat warga peduli kesehatan' menjadi tiga sasaran SMART berjenjang."],
      sumber: ["Smith, R. D. (2017). Strategic Planning for Public Relations.", "Macnamara, J. (2018). Evaluating Public Communication. Routledge.", "AMEC. (2020). Integrated Evaluation Framework."]
    },
    {
      id: 6, zona: "Message House", judul: "Strategi Pesan: Framing, Storytelling & Message Architecture", ikon: "🏛️", sub: "Sub-CPMK 4", minggu: "Minggu 6", warna: "#18397A",
      teori: { nama: "Framing Entman & Message House", isi: "Membingkai berarti memilih aspek realitas dan menonjolkannya untuk mendefinisikan masalah, mendiagnosis penyebab, memberi penilaian moral, dan menawarkan solusi.", sumber: "Entman (1993); Cornelissen (2020)" },
      lokal: { nama: "Damar Kurung Gresik", isi: "Damar kurung, lampion khas Gresik yang dipopulerkan maestro Masmundari, menuturkan cerita kehidupan dalam panel-panel bergambar yang diterangi cahaya. Satu tema besar, beberapa adegan pendukung: persis seperti arsitektur pesan." },
      ringkas: "Strategi pesan menjawab: apa yang ingin publik ingat, rasakan, dan lakukan? <b>Value proposition</b> merumuskan nilai unik yang ditawarkan organisasi bagi publik. <b>Message architecture</b> sering digambarkan sebagai <b>message house</b>: <b>atap</b> = pesan payung (umbrella message), <b>pilar</b> = 3–4 pesan kunci untuk tiap publik, <b>fondasi</b> = bukti pendukung (data, testimoni, fakta). <b>Framing</b> (Entman, 1993) memilih dan menonjolkan aspek realitas untuk mendefinisikan masalah, mendiagnosis penyebab, memberi penilaian moral, dan menawarkan solusi. <b>Storytelling</b> membuat pesan mudah diingat melalui tokoh, konflik, dan resolusi. Pesan juga harus disesuaikan dengan bahasa, nilai, dan budaya publik.",
      poin: [
        "Satu pesan payung, beberapa pesan kunci, dan bukti di setiap pilar.",
        "Framing bekerja melalui pemilihan kata, metafora, contoh, dan visual.",
        "Storytelling efektif: tokoh yang dekat dengan publik, konflik nyata, dan resolusi yang menunjukkan peran organisasi.",
        "Pesan yang konsisten lintas kanal membangun pengenalan dan kepercayaan.",
        "Uji pesan (message testing) pada perwakilan publik sebelum diluncurkan."
      ],
      contoh: [
        { konteks: "Kampanye anti-sampah", teks: "Pesan payung: “Laut Gresik, Dapur Kita.” Pilar: kesehatan keluarga, penghasilan nelayan, dan kebanggaan kampung. Fondasi: data tangkapan ikan menurun dan testimoni nelayan." },
        { konteks: "Framing", teks: "Isu kemacetan bisa dibingkai sebagai 'masalah infrastruktur' (solusi: jalan baru) atau 'masalah perilaku' (solusi: transportasi umum)." },
        { konteks: "Storytelling", teks: "Video kampus menampilkan kisah anak nelayan Ujungpangkah yang menjadi jurnalis—tokoh dekat, perjuangan nyata, peran kampus sebagai jembatan." }
      ],
      aktivitas: { tipe: "pasang", judul: "Bagian Message House", instruksi: "Tempatkan setiap elemen pada bagian rumah pesan yang tepat.",
        opsi: ["Atap (pesan payung)", "Pilar (pesan kunci)", "Fondasi (bukti)"],
        item: [
          { t: "“Kuliah dekat rumah, karier mendunia.”", k: "Atap (pesan payung)" },
          { t: "Kurikulum berbasis praktik dengan magang di industri Gresik.", k: "Pilar (pesan kunci)" },
          { t: "82% lulusan bekerja dalam 6 bulan menurut tracer study.", k: "Fondasi (bukti)" },
          { t: "Beasiswa bagi santri dan anak nelayan.", k: "Pilar (pesan kunci)" },
          { t: "Testimoni alumni yang kini menjadi humas perusahaan nasional.", k: "Fondasi (bukti)" }
        ] },
      diskusi: ["Bandingkan dua framing berita tentang isu yang sama. Bagaimana framing memengaruhi solusi yang dianggap wajar?", "Kapan storytelling berisiko menjadi manipulatif?"],
      sumber: ["Entman, R. M. (1993). Framing: Toward clarification of a fractured paradigm. Journal of Communication.", "Cornelissen, J. (2020). Corporate Communication.", "Botan, C. H. (2018). Strategic Communication Theory and Practice."]
    },
    {
      id: 7, zona: "PESO Hub", judul: "Strategi Kanal & Integrasi Media (PESO)", ikon: "📡", sub: "Sub-CPMK 4 & 6", minggu: "Minggu 7", warna: "#3D63B0",
      teori: { nama: "Model PESO", isi: "Paid, Earned, Shared, dan Owned media dipadukan agar saling memperkuat; titik temu keempatnya menghasilkan otoritas dan kepercayaan.", sumber: "Dietrich, G. (2014). Spin Sucks; Smith (2017)" },
      lokal: { nama: "Pasar Bandeng Gresik", isi: "Pasar Bandeng di pengujung Ramadan adalah 'event' yang menarik liputan media (earned), ramai dibagikan warga (shared), dipromosikan pemda (owned), dan didukung sponsor (paid). Satu peristiwa lokal menghidupkan keempat kanal sekaligus." },
      ringkas: "Pemilihan kanal didasarkan pada <b>tujuan, karakteristik publik, pesan, dan sumber daya</b>. Model <b>PESO</b> membagi media menjadi: <b>Paid</b> (iklan, konten berbayar, endorsement KOL), <b>Earned</b> (liputan media, ulasan, pemberitaan karena layak berita), <b>Shared</b> (media sosial, komunitas, konten yang dibagikan dan dibuat pengguna), dan <b>Owned</b> (situs web, blog, newsletter, akun resmi). Strategi terintegrasi memastikan setiap kanal punya peran: owned sebagai rumah konten, earned membangun kredibilitas, shared memperluas percakapan, paid mempercepat jangkauan. Pemilihan kanal juga mempertimbangkan <b>channel fit</b>, frekuensi, biaya, dan kemampuan mengukur hasil.",
      poin: [
        "Paid: cepat dan terkontrol, tetapi mahal dan kredibilitasnya lebih rendah.",
        "Earned: kredibel karena pihak ketiga, tetapi tidak dapat dikontrol penuh.",
        "Shared: interaktif dan viral, tetapi rawan disinformasi dan krisis.",
        "Owned: dikendalikan penuh dan menjadi aset jangka panjang, tetapi butuh waktu membangun audiens.",
        "Integrasi: pesan yang sama, peran kanal berbeda, alur yang saling mengarahkan."
      ],
      contoh: [
        { konteks: "Peluncuran produk UMKM", teks: "Owned: katalog di situs. Paid: iklan bertarget di Instagram. Shared: tantangan resep warga. Earned: liputan media lokal tentang inovasi bandeng tanpa duri." },
        { konteks: "Kampanye kesehatan", teks: "Puskesmas memadukan grup WhatsApp kader (shared), siaran radio lokal (earned/paid), dan poster di posyandu (owned)." },
        { konteks: "Rekrutmen kampus", teks: "Konten TikTok dosen (owned/shared) diperkuat iklan bertarget wilayah (paid) dan liputan prestasi mahasiswa (earned)." }
      ],
      aktivitas: { tipe: "pasang", judul: "P, E, S, atau O?", instruksi: "Tentukan jenis media setiap kanal.",
        opsi: ["Paid", "Earned", "Shared", "Owned"],
        item: [
          { t: "Artikel berita media daring yang meliput program CSR tanpa dibayar.", k: "Earned" },
          { t: "Newsletter bulanan kampus untuk alumni.", k: "Owned" },
          { t: "Video ulasan pelanggan yang diunggah dan dibagikan sendiri oleh pelanggan.", k: "Shared" },
          { t: "Konten bersponsor dengan influencer lokal.", k: "Paid" },
          { t: "Situs resmi pemerintah kabupaten.", k: "Owned" }
        ] },
      diskusi: ["Mengapa earned media dianggap paling kredibel? Apakah selalu demikian di era media sosial?", "Susun media mix PESO untuk kampanye wisata religi Gresik dengan anggaran terbatas."],
      sumber: ["Dietrich, G. (2014). Spin Sucks. Que Publishing.", "Smith, R. D. (2017). Strategic Planning for Public Relations.", "Cornelissen, J. (2020). Corporate Communication."]
    },
    {
      id: 8, zona: "Content Studio", judul: "Komunikasi Digital & Strategi Media Sosial", ikon: "📱", sub: "Sub-CPMK 5", minggu: "Minggu 9", warna: "#2E57A6",
      teori: { nama: "Content Pillar & Hero–Hub–Hygiene", isi: "Content pillar menjaga konsistensi tema; kerangka hero (kampanye besar), hub (seri berkala), hygiene (konten kebutuhan harian) mengatur ritme produksi.", sumber: "Cornelissen (2020); praktik industri" },
      lokal: { nama: "Grup WA Kampung & Bahasa Suroboyoan", isi: "Di Gresik, informasi menyebar cepat lewat grup WhatsApp RT, jamaah, dan alumni pondok, sering dengan bahasa Jawa Timuran yang akrab. Konten digital yang efektif memahami kanal dan bahasa sehari-hari publiknya." },
      ringkas: "Strategi digital menerjemahkan tujuan dan pesan ke dalam <b>arsitektur konten</b>. <b>Content pillar</b> adalah 3–5 tema utama yang mewakili pesan kunci. <b>Kalender konten</b> mengatur frekuensi, format, dan momentum. Kerangka <b>hero–hub–hygiene</b> menyeimbangkan konten kampanye besar, seri berkala, dan konten harian yang menjawab kebutuhan publik. Setiap platform punya <b>channel fit</b>: TikTok/Reels untuk jangkauan, Instagram untuk visual dan komunitas, LinkedIn untuk profesional, WhatsApp untuk kedekatan. Metrik digital meliputi <b>reach, impressions, engagement rate, click-through rate, konversi</b>, dan <b>sentimen</b>. Komunikator juga perlu memahami cara kerja <b>algoritma</b>, <b>social listening</b>, dan pengelolaan komunitas.",
      poin: [
        "Content pillar menurunkan pesan kunci menjadi tema konten yang berulang.",
        "Format mengikuti platform: vertikal pendek, carousel, live, thread, atau broadcast.",
        "Engagement rate lebih bermakna daripada jumlah pengikut.",
        "Community management: membalas, memoderasi, dan mengajak dialog adalah bagian strategi.",
        "Konten yang baik menjawab kebutuhan audiens, bukan sekadar promosi organisasi."
      ],
      contoh: [
        { konteks: "Akun kampus", teks: "Pilar: prestasi mahasiswa, tips kuliah, kehidupan kampus, dan karier alumni. Hero: video penerimaan mahasiswa baru; hub: seri mingguan 'Kelas Praktisi'; hygiene: info jadwal dan FAQ." },
        { konteks: "Pemda", teks: "Akun pemkab memakai bahasa santai Jawa Timuran untuk info layanan dan menjawab pertanyaan warga lewat fitur Q&A." },
        { konteks: "UMKM", teks: "Siaran langsung proses membuat pudak khas Gresik meningkatkan engagement dan penjualan saat musim mudik." }
      ],
      aktivitas: { tipe: "pasang", judul: "Hero, Hub, atau Hygiene?", instruksi: "Klasifikasikan konten untuk akun resmi kampus.",
        opsi: ["Hero", "Hub", "Hygiene"],
        item: [
          { t: "Film pendek kampanye penerimaan mahasiswa baru yang diluncurkan sekali setahun.", k: "Hero" },
          { t: "Seri mingguan 'Ngopi Bareng Dosen' setiap Kamis.", k: "Hub" },
          { t: "Infografis cara mengurus KRS dan jadwal UAS.", k: "Hygiene" },
          { t: "Podcast bulanan alumni berprestasi.", k: "Hub" },
          { t: "Jawaban FAQ tentang beasiswa di story highlight.", k: "Hygiene" }
        ] },
      diskusi: ["Bagaimana algoritma memengaruhi strategi konten organisasi nonprofit?", "Susun empat content pillar untuk akun Prodi Ilmu Komunikasi USG."],
      sumber: ["Cornelissen, J. (2020). Corporate Communication (6th ed.).", "Holtzhausen & Zerfass (2015). The Routledge Handbook of Strategic Communication.", "Macnamara, J. (2018). Evaluating Public Communication."]
    },
    {
      id: 9, zona: "Crisis Room", judul: "Manajemen Isu, Risiko & Komunikasi Krisis", ikon: "🚨", sub: "Sub-CPMK 5", minggu: "Minggu 10", warna: "#0D2552",
      teori: { nama: "Situational Crisis Communication Theory (SCCT)", isi: "Respons krisis disesuaikan dengan tingkat tanggung jawab yang diatribusikan publik: klaster korban, kecelakaan, atau dapat dicegah; strategi deny, diminish, rebuild, dan bolstering.", sumber: "Coombs, W. T. (2015). Ongoing Crisis Communication" },
      lokal: { nama: "Kentongan Titir", isi: "Di kampung-kampung Jawa, kentongan dipukul bertubi-tubi (titir) sebagai tanda bahaya: cepat, jelas, dan semua warga paham artinya. Prinsip yang sama berlaku dalam krisis: kecepatan, kejelasan, dan kode yang disepakati." },
      ringkas: "<b>Manajemen isu</b> mendeteksi dan menangani isu sebelum menjadi krisis; <b>manajemen risiko</b> memetakan kemungkinan dan dampak ancaman. <b>Krisis</b> adalah peristiwa tak terduga yang mengancam harapan stakeholder dan kinerja organisasi. Menurut <b>SCCT</b> (Coombs), langkah pertama adalah memberi <b>informasi instruksional</b> (keselamatan) dan <b>penyesuaian</b> (empati). Lalu respons disesuaikan dengan <b>klaster krisis</b>: <b>victim</b> (bencana alam, rumor), <b>accidental</b> (kegagalan teknis), dan <b>preventable</b> (kelalaian/pelanggaran). Strategi respons: <b>deny</b> (menyerang penuduh, menyangkal, kambing hitam), <b>diminish</b> (dalih, justifikasi), <b>rebuild</b> (kompensasi, permintaan maaf), dan <b>bolstering</b> (mengingatkan kebaikan, apresiasi). Prinsip kunci: cepat, akurat, konsisten, empatik, dan satu suara.",
      poin: [
        "Prioritas pertama: keselamatan publik dan informasi instruksional.",
        "Semakin besar tanggung jawab yang diatribusikan publik, semakin perlu strategi rebuild.",
        "Denial hanya tepat untuk rumor atau tuduhan yang memang tidak benar dan dapat dibuktikan.",
        "Siapkan crisis plan, juru bicara, holding statement, dan dark site sebelum krisis terjadi.",
        "Di media sosial, diam terlalu lama memberi ruang bagi spekulasi dan hoaks."
      ],
      contoh: [
        { konteks: "Accidental", teks: "Kebocoran pipa di pabrik akibat kerusakan teknis: perusahaan segera memberi instruksi keselamatan, menjelaskan penyebab, dan menanggung perbaikan." },
        { konteks: "Preventable", teks: "Data pribadi pelanggan bocor karena kelalaian: organisasi perlu meminta maaf, menjelaskan langkah perbaikan, dan memberi kompensasi atau perlindungan." },
        { konteks: "Victim/rumor", teks: "Beredar hoaks produk makanan mengandung bahan berbahaya: produsen membantah dengan bukti uji laboratorium dan sertifikat resmi." }
      ],
      aktivitas: { tipe: "pasang", judul: "Klaster Krisis SCCT", instruksi: "Tentukan klaster krisis untuk setiap kejadian.",
        opsi: ["Victim", "Accidental", "Preventable"],
        item: [
          { t: "Banjir rob merendam gudang dan menghentikan distribusi.", k: "Victim" },
          { t: "Server aplikasi down karena lonjakan trafik yang tak terduga.", k: "Accidental" },
          { t: "Manajer mengabaikan prosedur keselamatan sehingga pekerja terluka.", k: "Preventable" },
          { t: "Beredar rumor palsu bahwa kampus akan ditutup.", k: "Victim" },
          { t: "Produk ditarik karena cacat produksi mesin.", k: "Accidental" }
        ] },
      diskusi: ["Kapan permintaan maaf menjadi strategi yang tepat, dan kapan berisiko secara hukum?", "Susun holding statement 60 kata untuk kebakaran kecil di kantin kampus."],
      sumber: ["Coombs, W. T. (2015). Ongoing Crisis Communication (4th ed.). SAGE.", "Cornelissen, J. (2020). Corporate Communication.", "Holtzhausen & Zerfass (2015). The Routledge Handbook of Strategic Communication."]
    },
    {
      id: 10, zona: "Town Hall", judul: "Komunikasi Internal, Kepemimpinan & Perubahan", ikon: "🏢", sub: "Sub-CPMK 5", minggu: "Minggu 11", warna: "#1B3E80",
      teori: { nama: "Model Perubahan Lewin", isi: "Perubahan organisasi berlangsung melalui unfreeze (menyiapkan), change (bergerak), dan refreeze (menguatkan kebiasaan baru); komunikasi berperan di setiap tahap.", sumber: "Lewin (1947); Cornelissen (2020)" },
      lokal: { nama: "Guyub & Tepo Seliro", isi: "Budaya guyub (kebersamaan) dan tepo seliro (tenggang rasa) di Jawa Timur membuat karyawan lebih menerima perubahan bila diajak bicara langsung, didengar keluhannya, dan pimpinan hadir di tengah mereka." },
      ringkas: "<b>Komunikasi internal</b> membangun pemahaman, keterlibatan, dan kepercayaan karyawan. Karyawan adalah publik pertama dan <b>duta organisasi</b>; krisis eksternal sering berawal dari komunikasi internal yang buruk. Arus komunikasi berlangsung <b>ke bawah, ke atas, horizontal</b>, dan <b>diagonal</b>. Dalam <b>komunikasi perubahan</b>, model <b>Lewin</b> membagi tiga tahap: <b>unfreeze</b> (menjelaskan mengapa perlu berubah), <b>change</b> (mendampingi transisi), dan <b>refreeze</b> (menguatkan kebiasaan baru). <b>Kotter</b> menekankan urgensi, koalisi, visi, dan kemenangan kecil. Pemimpin berperan sebagai komunikator utama: hadir, jujur, konsisten, dan mendengar. Kanal internal: town hall, intranet, newsletter, grup kerja, dan komunikasi tatap muka atasan langsung.",
      poin: [
        "Karyawan sebaiknya mendengar berita penting dari organisasi lebih dulu, bukan dari media.",
        "Komunikasi dua arah: survei engagement, forum tanya jawab, dan kotak saran.",
        "Atasan langsung adalah kanal internal paling dipercaya.",
        "Resistensi terhadap perubahan sering berasal dari ketidakpastian, bukan penolakan terhadap tujuan.",
        "Employee advocacy memperkuat reputasi bila karyawan merasa bangga dan terinformasi."
      ],
      contoh: [
        { konteks: "Digitalisasi absensi", teks: "Unfreeze: pimpinan menjelaskan masalah absensi manual. Change: pelatihan dan pendampingan per unit. Refreeze: apresiasi unit yang tertib dan evaluasi berkala." },
        { konteks: "Merger", teks: "Town hall dibuka dengan pengakuan kecemasan karyawan, lalu menjawab langsung soal status kerja sebelum membahas visi." },
        { konteks: "Kampus", teks: "Perubahan kurikulum dikomunikasikan kepada dosen dan tendik lewat workshop, bukan hanya surat edaran." }
      ],
      aktivitas: { tipe: "urut", judul: "Tahapan Komunikasi Perubahan", instruksi: "Urutkan langkah komunikasi perubahan sistem kerja baru (berbasis Lewin).",
        item: ["Menjelaskan alasan dan urgensi perubahan kepada seluruh karyawan.", "Mendengarkan kekhawatiran melalui forum dan survei.", "Melatih dan mendampingi karyawan selama transisi.", "Membagikan kemenangan kecil dan cerita sukses unit.", "Menguatkan kebiasaan baru lewat SOP, apresiasi, dan evaluasi berkala."] },
      diskusi: ["Mengapa komunikasi internal sering diabaikan dalam strategi organisasi?", "Rancang rencana komunikasi internal ketika kampus pindah ke gedung baru."],
      sumber: ["Cornelissen, J. (2020). Corporate Communication (6th ed.).", "Kotter, J. P. (1996). Leading Change. Harvard Business School Press.", "Holtzhausen & Zerfass (2015). The Routledge Handbook of Strategic Communication."]
    },
    {
      id: 11, zona: "Fact-Check Lab", judul: "Etika, Hukum, Disinformasi, Privasi Data & AI", ikon: "🛡️", sub: "Sub-CPMK 5–6", minggu: "Minggu 12", warna: "#234A8F",
      teori: { nama: "Gangguan Informasi (Information Disorder)", isi: "Misinformasi (salah tanpa niat jahat), disinformasi (salah dan sengaja), dan malinformasi (benar tetapi dipakai untuk merugikan).", sumber: "Wardle & Derakhshan (2017), Council of Europe" },
      lokal: { nama: "Kroscek ala Santri: Tabayun", isi: "Di lingkungan pesantren Gresik dikenal kebiasaan tabayun: memeriksa kebenaran kabar sebelum menyebarkannya. Sikap ini sejalan dengan praktik cek fakta dan etika komunikator profesional." },
      ringkas: "Komunikator stratejik bekerja dalam batas <b>etika</b> dan <b>hukum</b>. Etika profesi kehumasan menuntut kejujuran, transparansi, akurasi, dan menghormati kepentingan publik (misalnya Kode Etik PERHUMAS). Di Indonesia, praktik komunikasi terikat antara lain oleh <b>UU ITE</b> dan <b>UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi</b>. <b>Gangguan informasi</b> mencakup <b>misinformasi</b>, <b>disinformasi</b>, dan <b>malinformasi</b> (Wardle & Derakhshan, 2017). Organisasi perlu melakukan cek fakta, prebunking/debunking, dan tidak memakai taktik manipulatif seperti buzzer bayaran yang menyamar. Penggunaan <b>AI generatif</b> menuntut <b>transparansi (disclosure)</b>, <b>verifikasi</b> fakta, kewaspadaan terhadap <b>bias</b>, perlindungan data, dan tanggung jawab manusia atas keputusan komunikasi.",
      poin: [
        "Kejujuran dan transparansi adalah fondasi kepercayaan jangka panjang.",
        "Data pribadi publik hanya boleh diproses dengan dasar yang sah, tujuan jelas, dan aman (UU PDP).",
        "Disinformasi ditangani dengan kecepatan, bukti, dan kanal kredibel—bukan dengan kontra-hoaks.",
        "Konten buatan AI perlu diverifikasi dan diungkapkan bila berpotensi menyesatkan publik.",
        "Influencer/konten berbayar wajib diberi penanda agar publik tidak tertipu."
      ],
      contoh: [
        { konteks: "AI generatif", teks: "Tim humas memakai AI untuk draf siaran pers, tetapi setiap data dan kutipan diverifikasi manusia dan tidak memasukkan data rahasia ke alat AI publik." },
        { konteks: "Privasi", teks: "Panitia acara tidak membagikan daftar nomor HP peserta ke sponsor tanpa persetujuan." },
        { konteks: "Disinformasi", teks: "Pemkab menghadapi video lama yang diklaim banjir terbaru dengan klarifikasi cepat, sumber asli video, dan informasi resmi kondisi terkini." }
      ],
      aktivitas: { tipe: "pasang", judul: "Mis, Dis, atau Malinformasi?", instruksi: "Klasifikasikan kasus berikut.",
        opsi: ["Misinformasi", "Disinformasi", "Malinformasi"],
        item: [
          { t: "Seorang ibu meneruskan info obat herbal palsu karena percaya itu benar.", k: "Misinformasi" },
          { t: "Akun anonim sengaja membuat foto editan pejabat untuk menjatuhkan lawan politik.", k: "Disinformasi" },
          { t: "Data medis asli seseorang disebarkan untuk mempermalukannya.", k: "Malinformasi" },
          { t: "Kompetitor menyebar ulasan palsu bahwa produk bandeng mengandung formalin.", k: "Disinformasi" }
        ] },
      diskusi: ["Apa batas etis penggunaan AI dalam membuat konten kampanye organisasi?", "Bagaimana organisasi menanggapi hoaks tanpa justru memperluas penyebarannya?"],
      sumber: ["Wardle, C., & Derakhshan, H. (2017). Information Disorder. Council of Europe.", "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.", "Kode Etik Kehumasan Indonesia (PERHUMAS)."]
    },
    {
      id: 12, zona: "Data Dashboard", judul: "Pengukuran, Evaluasi & Integrasi Proposal Kampanye", ikon: "📊", sub: "Sub-CPMK 7", minggu: "Minggu 13–15", warna: "#3A5FA8",
      teori: { nama: "AMEC Integrated Evaluation Framework", isi: "Evaluasi mengikuti rantai objectives → inputs → activities → outputs → outtakes → outcomes → impact; Barcelona Principles 3.0 menegaskan AVE bukan nilai komunikasi.", sumber: "AMEC (2020); Macnamara (2018)" },
      lokal: { nama: "Laporan Pertanggungjawaban Warga", isi: "Panitia kegiatan kampung di Gresik biasa membacakan laporan pertanggungjawaban di depan warga: berapa dana, apa yang dikerjakan, apa hasilnya. Transparansi hasil inilah semangat evaluasi komunikasi yang jujur." },
      ringkas: "Evaluasi membuktikan apakah komunikasi mencapai tujuannya. Kerangka <b>AMEC</b> menyusun rantai: <b>inputs</b> (sumber daya, riset), <b>activities</b> (produksi), <b>outputs</b> (apa yang didistribusikan: jumlah rilis, unggahan, liputan), <b>outtakes</b> (respons awal audiens: perhatian, pemahaman, engagement), <b>outcomes</b> (perubahan pengetahuan, sikap, perilaku), dan <b>impact</b> (dampak bagi organisasi dan masyarakat). <b>Barcelona Principles 3.0</b> (2020) menegaskan antara lain: penetapan tujuan adalah prasyarat mutlak, ukur outputs hingga impact, gunakan data kualitatif dan kuantitatif, <b>AVE bukan nilai komunikasi</b>, serta evaluasi berakar pada integritas dan transparansi. Hasil evaluasi dipadukan dalam <b>proposal kampanye terintegrasi</b>: situasi, stakeholder, tujuan, audiens, pesan, kanal, taktik, timeline, anggaran, risiko, etika, KPI, dan evaluasi.",
      poin: [
        "Output ≠ outcome: 50 unggahan bukan bukti perubahan perilaku.",
        "Outtake mengukur respons awal: pemahaman, ingatan, engagement, sentimen.",
        "Outcome dan impact membutuhkan baseline dan pengukuran sebelum–sesudah.",
        "AVE (advertising value equivalency) tidak mengukur nilai komunikasi.",
        "Proposal kampanye yang kuat konsisten dari riset hingga indikator evaluasi."
      ],
      contoh: [
        { konteks: "Output", teks: "12 video edukasi diunggah dan 5 media lokal memuat rilis." },
        { konteks: "Outtake & outcome", teks: "Outtake: 40% penonton menonton hingga selesai. Outcome: kunjungan imunisasi naik 25% dibanding baseline tiga bulan sebelumnya." },
        { konteks: "Impact", teks: "Angka kasus campak di wilayah sasaran turun dalam setahun, dan kepercayaan warga terhadap puskesmas meningkat." }
      ],
      aktivitas: { tipe: "urut", judul: "Rantai Evaluasi AMEC", instruksi: "Urutkan tahapan dalam Integrated Evaluation Framework AMEC.",
        item: ["Objectives (tujuan)", "Inputs (sumber daya & riset)", "Activities (perencanaan & produksi)", "Outputs (distribusi & paparan)", "Outtakes (respons awal audiens)", "Outcomes (perubahan pengetahuan, sikap, perilaku)", "Impact (dampak bagi organisasi & masyarakat)"] },
      diskusi: ["Mengapa banyak laporan kampanye berhenti di output? Bagaimana memperbaikinya?", "Susun dashboard sederhana (5 indikator) untuk kampanye literasi digital di Gresik."],
      sumber: ["Macnamara, J. (2018). Evaluating Public Communication. Routledge.", "AMEC. (2020). Barcelona Principles 3.0 & Integrated Evaluation Framework.", "Smith, R. D. (2017). Strategic Planning for Public Relations."]
    }
  ],

  /* ---------- Campaign Builder (Mission Control) ---------- */
  brief: [
    { id: "pantai", org: "Komunitas Laut Lestari (fiktif) × Pemdes pesisir Ujungpangkah", masalah: "Sampah plastik di pantai meningkat; tangkapan nelayan menurun. Warga tahu sampah itu buruk, tetapi belum memilah karena belum ada sistem dan contoh.", publik: ["Nelayan & istri nelayan", "Pemuda karang taruna", "Pemilik warung pesisir", "Pemerintah desa", "Wisatawan pantai"], ideal: { "Nelayan & istri nelayan": "Manage closely", "Pemerintah desa": "Manage closely", "Pemuda karang taruna": "Keep informed", "Pemilik warung pesisir": "Keep informed", "Wisatawan pantai": "Monitor" } },
    { id: "kampus", org: "Prodi Ilmu Komunikasi USG", masalah: "Pendaftar prodi stagnan; calon mahasiswa menganggap ilmu komunikasi 'hanya jadi MC/YouTuber' dan tidak tahu prospek kerja humas di industri Gresik.", publik: ["Siswa SMA/SMK kelas XII", "Orang tua siswa", "Guru BK", "Alumni & HR industri", "Santri pondok"], ideal: { "Siswa SMA/SMK kelas XII": "Manage closely", "Orang tua siswa": "Keep satisfied", "Guru BK": "Manage closely", "Alumni & HR industri": "Keep satisfied", "Santri pondok": "Keep informed" } },
    { id: "umkm", org: "Sentra Pudak & Otak-otak Bandeng Gresik (fiktif)", masalah: "Penjualan turun di luar musim mudik; generasi muda menganggap jajanan khas Gresik 'kuno' dan kalah dari camilan kekinian.", publik: ["Gen Z Gresik–Surabaya", "Pemudik & wisatawan religi", "Toko oleh-oleh", "Dinas Koperasi & UMKM", "Food vlogger lokal"], ideal: { "Gen Z Gresik–Surabaya": "Manage closely", "Pemudik & wisatawan religi": "Keep informed", "Toko oleh-oleh": "Manage closely", "Dinas Koperasi & UMKM": "Keep satisfied", "Food vlogger lokal": "Keep satisfied" } }
  ],

  /* ---------- Crisis Room: simulasi krisis real-time ---------- */
  krisis: {
    judul: "Video Viral: “Air Sungai Menghitam di Dekat Pabrik”",
    org: "PT Samudra Kimia Nusantara (fiktif), Gresik",
    latar: "Pukul 06.40 sebuah video warga menunjukkan air sungai menghitam di dekat pabrik Anda dan menyebar di TikTok dan grup WhatsApp. Tim teknis belum memastikan penyebabnya. Anda kepala komunikasi korporat.",
    babak: [
      { jam: "07.10", feed: ["@warga_pangkah: Iki opo maneh?? Kali ireng, iwak podo mati 😡 #GresikDarurat", "Grup WA RT 03: 'Jare limbah pabrik, anak-anak ojo dolanan nang kali'", "Akun berita lokal: 'Warga keluhkan sungai menghitam, pabrik belum beri tanggapan'"],
        tanya: "Langkah pertama Anda?",
        opsi: [
          { t: "Diam dulu sampai hasil investigasi teknis 100% selesai agar tidak salah bicara.", s: -18, fb: "Diam terlalu lama memberi ruang spekulasi dan hoaks. SCCT menekankan respons awal yang cepat." },
          { t: "Rilis holding statement dalam satu jam: mengakui laporan, menyampaikan keprihatinan, mengimbau warga sementara tidak memakai air sungai, dan menjanjikan pembaruan pukul 12.00.", s: 20, fb: "Tepat! Informasi instruksional + empati + komitmen pembaruan adalah respons awal terbaik." },
          { t: "Membantah keras: 'Itu bukan limbah kami, video itu hoaks.'", s: -25, fb: "Denial tanpa bukti sangat berisiko; bila ternyata benar, kepercayaan runtuh." }
        ] },
      { jam: "09.30", feed: ["Wartawan TV menunggu di gerbang pabrik 🎥", "@aktivis_lingkungan: Sudah 3 jam, mana tanggung jawab? Kami tunggu data uji air!", "Tagar #GresikDarurat masuk trending lokal"],
        tanya: "Media meminta wawancara langsung. Siapa juru bicara dan apa pesannya?",
        opsi: [
          { t: "Satpam diminta menyampaikan bahwa manajemen sedang rapat.", s: -15, fb: "Juru bicara harus terlatih dan berwenang; kesan menghindar memperburuk persepsi." },
          { t: "Direktur operasional didampingi humas: fakta yang sudah diketahui, langkah yang sedang diambil (penghentian sementara saluran, uji air bersama DLH), dan jadwal pembaruan.", s: 20, fb: "Juru bicara berwenang, satu suara, fakta + aksi + transparansi. Melibatkan pihak ketiga (DLH) menambah kredibilitas." },
          { t: "Mengundang influencer untuk membuat konten positif tentang CSR perusahaan.", s: -20, fb: "Bolstering di tengah krisis yang belum jelas akan terlihat mengalihkan isu dan tidak empatik." }
        ] },
      { jam: "13.00", feed: ["Hasil awal: ada kebocoran pada saluran pembuangan akibat pipa retak (kegagalan teknis).", "Warga: 'Ternak bebek kami juga sakit' 🦆", "Komentar netizen: 'Minta maaf lah, jangan ngeles!'"],
        tanya: "Penyebab teridentifikasi sebagai kegagalan teknis yang bisa dicegah dengan perawatan lebih baik. Strategi respons?",
        opsi: [
          { t: "Justifikasi: 'Kerusakannya kecil, dampaknya tidak signifikan.'", s: -15, fb: "Mengecilkan dampak ketika warga merasakan kerugian akan memicu kemarahan." },
          { t: "Rebuild: permintaan maaf terbuka, perbaikan pipa, pembersihan sungai, kompensasi bagi warga terdampak, dan pemantauan kualitas air bersama warga & DLH.", s: 25, fb: "Krisis yang dapat dicegah menuntut strategi rebuild. Kompensasi dan pemantauan bersama memulihkan kepercayaan." },
          { t: "Menyalahkan kontraktor perawatan pipa.", s: -18, fb: "Scapegoating merusak kredibilitas; organisasi tetap dianggap bertanggung jawab." }
        ] },
      { jam: "Hari ke-3", feed: ["Sungai mulai jernih; uji DLH menunjukkan parameter membaik.", "Warga mengapresiasi posko pengaduan, namun masih ada yang khawatir.", "Media mempertanyakan apakah akan terulang."],
        tanya: "Fase pascakrisis. Apa yang Anda lakukan?",
        opsi: [
          { t: "Menganggap selesai dan berhenti berkomunikasi agar isu cepat dilupakan.", s: -12, fb: "Pascakrisis adalah fase belajar dan memulihkan reputasi; berhenti mendadak menyisakan ketidakpercayaan." },
          { t: "Publikasikan laporan evaluasi, jadwal audit rutin, dashboard kualitas air terbuka, forum dialog bulanan dengan warga, dan perbarui rencana krisis.", s: 22, fb: "Transparansi pascakrisis dan pembelajaran organisasi memperkuat reputasi jangka panjang." },
          { t: "Pasang iklan besar-besaran tentang keberhasilan perusahaan.", s: -10, fb: "Iklan tanpa dialog dan bukti perbaikan terkesan pencitraan." }
        ] }
    ]
  },

  kuis: [
    { q: "Definisi komunikasi stratejik menurut Hallahan dkk. (2007) adalah…", o: ["Komunikasi pemasaran untuk meningkatkan penjualan", "Penggunaan komunikasi secara terencana oleh organisasi untuk memenuhi misinya", "Komunikasi antarpribadi pimpinan", "Penyebaran informasi melalui media massa"], a: 1 },
    { q: "Model PR Grunig yang menekankan dialog dan saling penyesuaian antara organisasi dan publik adalah…", o: ["Press agentry", "Public information", "Two-way asymmetric", "Two-way symmetric"], a: 3 },
    { q: "Dalam sembilan langkah Smith, 'menganalisis publik' termasuk fase…", o: ["Riset formatif", "Strategi", "Taktik", "Riset evaluatif"], a: 0 },
    { q: "Dalam SWOT, 'regulasi baru yang mempersulit izin usaha' termasuk…", o: ["Strength", "Weakness", "Opportunity", "Threat"], a: 3 },
    { q: "Stakeholder dengan kekuasaan tinggi tetapi kepentingan rendah sebaiknya…", o: ["Manage closely", "Keep satisfied", "Keep informed", "Monitor"], a: 1 },
    { q: "Huruf T dalam SMART berarti…", o: ["Targeted", "Trendy", "Time-bound", "Tactical"], a: 2 },
    { q: "Dalam message house, data dan testimoni ditempatkan pada…", o: ["Atap", "Pilar", "Fondasi", "Pintu"], a: 2 },
    { q: "Liputan media tentang program organisasi tanpa dibayar termasuk…", o: ["Paid media", "Earned media", "Shared media", "Owned media"], a: 1 },
    { q: "Metrik yang lebih menggambarkan interaksi audiens dibanding jumlah pengikut adalah…", o: ["Engagement rate", "Jumlah unggahan", "Ukuran logo", "AVE"], a: 0 },
    { q: "Menurut SCCT, krisis akibat kelalaian manajemen yang dapat dicegah sebaiknya ditangani dengan strategi…", o: ["Deny", "Diminish", "Rebuild", "Diam"], a: 2 },
    { q: "Informasi salah yang sengaja dibuat untuk merugikan disebut…", o: ["Misinformasi", "Disinformasi", "Malinformasi", "Prebunking"], a: 1 },
    { q: "Menurut Barcelona Principles 3.0, ukuran yang BUKAN nilai komunikasi adalah…", o: ["Outcome", "Impact", "AVE (Advertising Value Equivalency)", "Data kualitatif"], a: 2 }
  ],

  kasusOffline: {
    1: ["Sebuah kampus swasta di Gresik mengunggah 3 konten setiap hari, tetapi pendaftar tidak bertambah. Rektor menganggap itu 'sudah strategis'. Analisis dengan konsep komunikasi stratejik (Hallahan dkk.) dan model PR Grunig, lalu rumuskan perbaikannya."],
    2: ["Dinas Pariwisata langsung membuat video promosi wisata religi tanpa riset dan hasilnya sepi penonton. Rancang riset formatif dengan langkah Smith dan organizational listening untuk program berikutnya."],
    3: ["Sentra UMKM bandeng mengalami penurunan penjualan 30% dalam setahun. Susun analisis situasi dengan PESTEL dan SWOT, bedakan fakta dan asumsi, lalu rumuskan pernyataan situasinya."],
    4: ["Rencana pembangunan tempat pembuangan akhir sampah baru di sebuah kecamatan Gresik memicu penolakan. Petakan stakeholder dengan power–interest grid dan teori situasional publik, lalu tetapkan prioritas publik."],
    5: ["Tujuan kampanye sebuah puskesmas: 'Agar masyarakat lebih sadar kesehatan.' Analisis kelemahannya, susun problem statement, lalu rumuskan tiga sasaran SMART (awareness, acceptance, action) beserta KPI-nya."],
    6: ["Kampanye anti-perundungan di sekolah gagal karena pesannya terlalu menggurui. Rancang ulang dengan message house, framing, dan storytelling yang dekat dengan remaja Gresik."],
    7: ["Sebuah koperasi nelayan punya anggaran kampanye kecil. Rancang media mix PESO yang terintegrasi dan jelaskan peran setiap kanal."],
    8: ["Akun Instagram pemkab ramai pengikut tetapi engagement rate rendah dan komentar warga jarang dibalas. Analisis dan rancang strategi konten (content pillar, hero–hub–hygiene, community management)."],
    9: ["Beredar video keracunan makanan setelah acara di sebuah restoran ternama di Gresik. Tentukan klaster krisis menurut SCCT, rancang respons 24 jam pertama, dan susun holding statement."],
    10: ["Sebuah pabrik akan mengganti sistem shift kerja; isu PHK beredar di antara karyawan. Rancang komunikasi perubahan berbasis Lewin dan peran pemimpin."],
    11: ["Tim kampanye sebuah lembaga memakai foto buatan AI tanpa keterangan dan memakai data peserta untuk iklan tanpa izin. Analisis pelanggaran etika dan hukum, lalu susun pedoman penggunaan AI dan data yang bertanggung jawab."],
    12: ["Laporan kampanye literasi digital hanya berisi jumlah unggahan dan nilai AVE. Evaluasi dengan kerangka AMEC dan Barcelona Principles 3.0, lalu susun indikator output–outtake–outcome–impact."]
  },
  kunci: {
    1: ["hallahan", "terencana", "misi", "tujuan", "grunig", "simetris", "dua arah", "kokreasional", "botan", "riset"],
    2: ["riset", "formatif", "smith", "survei", "fgd", "wawancara", "listening", "audit", "rpie", "evaluasi"],
    3: ["pestel", "swot", "tows", "fakta", "asumsi", "isu", "peluang", "ancaman", "data", "situasi"],
    4: ["stakeholder", "power", "interest", "manage closely", "keep satisfied", "publik aktif", "laten", "segmentasi", "prioritas", "grunig"],
    5: ["smart", "specific", "measurable", "time", "kpi", "baseline", "awareness", "acceptance", "action", "problem statement"],
    6: ["message house", "payung", "pilar", "bukti", "framing", "entman", "storytelling", "value proposition", "pesan kunci", "uji pesan"],
    7: ["peso", "paid", "earned", "shared", "owned", "integrasi", "kanal", "media mix", "kredibel", "anggaran"],
    8: ["content pillar", "pilar", "hero", "hub", "hygiene", "engagement", "algoritma", "kalender", "komunitas", "listening"],
    9: ["scct", "coombs", "holding statement", "rebuild", "permintaan maaf", "klaster", "instruksional", "juru bicara", "empati", "cepat"],
    10: ["internal", "lewin", "unfreeze", "refreeze", "kotter", "town hall", "pemimpin", "dua arah", "karyawan", "resistensi"],
    11: ["etika", "uu pdp", "data pribadi", "ite", "disinformasi", "misinformasi", "cek fakta", "transparansi", "disclosure", "bias"],
    12: ["amec", "output", "outtake", "outcome", "impact", "barcelona", "ave", "baseline", "kpi", "dashboard"]
  }
};
