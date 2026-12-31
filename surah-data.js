/**
 * surah-data.js
 * ============================================================
 * PUSAT DATA SURAH — Tahlil Nahwi Al-Qur'an
 * ============================================================
 * Cara penggunaan:
 *   - Untuk tambah surah baru: tambah 1 entri baru di array SURAH_DATA
 *   - Semua halaman HTML akan otomatis mengambil data dari file ini
 *   - Jangan hardcode data surah di file HTML manapun
 *
 * Status surah:
 *   "tersedia"  → file HTML ayat sudah ada, bisa dikunjungi
 *   "rencana"   → belum dikerjakan, ditampilkan sebagai "segera hadir"
 *
 * Format path file ayat:
 *   /surah/[nomor 3 digit]/ayat-[nomor ayat].html
 *   Contoh: /surah/001/ayat-1.html
 *
 * ============================================================
 */

const SURAH_DATA = [

  // ── SURAH TERSEDIA ─────────────────────────────────────────

  {
    nomor: 1,
    nomorStr: "001",
    namaLatin: "Al-Fatihah",
    namaArab: "الفاتحة",
    arti: "Pembuka",
    jumlahAyat: 7,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-1 · 7 ayat · pembukaan dengan nama Allah, pujian bagi Rabb semesta alam, dan pengagungan-Nya (1–4) + pernyataan hanya menyembah dan hanya memohon pertolongan kepada-Nya (5) + doa memohon jalan yang lurus, jalan orang-orang yang diberi nikmat (6–7) · konsep: taqdir basmalah, unsur penjelas fi'il, khabar syibh jumlah, na't lintas ayat, isim fa'il, maf'ul bih didahulukan, wawu dan huruf 'athaf, amr naqish, fi'il dua maf'ul, badal, isim maushul"
  },
  {
    nomor: 113,
    nomorStr: "113",
    namaLatin: "Al-Falaq",
    namaArab: "الفلق",
    arti: "Waktu Subuh",
    jumlahAyat: 5,
    jenis: "Madaniyah",
    status: "tersedia",
    keterangan: "Surah ke-113 · 5 ayat · perintah berlindung kepada Rabb waktu subuh (1) + dari kejahatan makhluk secara umum (2) + lalu tiga yang khusus: malam yang gelap, para peniup buhul, dan pendengki (3–5) · konsep: fa'al bermakna maf'ul, yang khusus sesudah yang umum, kaidah idza, idza zharaf murni, jar-majrur yang bergantung pada syibh fi'il"
  },
  {
    nomor: 114,
    nomorStr: "114",
    namaLatin: "An-Naas",
    namaArab: "الناس",
    arti: "Manusia",
    jumlahAyat: 6,
    jenis: "Madaniyah",
    status: "tersedia",
    keterangan: "Surah ke-114 · 6 ayat · perintah berlindung kepada Rabb, Raja, dan Ilah manusia (1–3) + dari kejahatan setan pembisik yang bersembunyi (4–5) + dari golongan jin dan manusia (6) · konsep: pembentukan amr, maqul al-qaul, maalik dan malik, shighah mubalaghah fa''al, jamak taksir, muta'allaq jar-majrur"
  },

  // ── JUZ AMMA (78–112) — STATUS RENCANA ────────────────────

  {
    nomor: 77,
    nomorStr: "077",
    namaLatin: "Al-Mursalat",
    namaArab: "المرسلات",
    arti: "Yang Diutus",
    jumlahAyat: 50,
    jenis: "Makkiyah",
    status: "rencana",
    keterangan: "",
  },
  {
    nomor: 78,
    nomorStr: "078",
    namaLatin: "An-Naba'",
    namaArab: "النبأ",
    arti: "Berita Besar",
    jumlahAyat: 40,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-78 · 40 ayat · pertanyaan tentang berita besar yang mereka perselisihkan, hari kebangkitan, lalu ancaman yang diulang (1–5) + bukti kekuasaan Allah dalam penciptaan: bumi, gunung, pasangan, tidur, malam, siang, langit, matahari, hujan, dan tumbuhan (6–16) + hari keputusan: sangkakala, langit terbuka, gunung dijalankan, lalu Jahannam bagi orang yang melampaui batas dan sebabnya (17–30) + kemenangan orang yang bertakwa: kebun, anggur, pasangan, gelas yang penuh, dan pemberian yang mencukupi (31–36) + keagungan Rabb pada hari itu, ajakan kembali, dan penyesalan orang kafir (37–40) · konsep: ma istifham yang alifnya dibuang, hamzah taqrir, ja'ala dengan satu atau dua maf'ul bih, tasybih baligh, lam ta'lil, yauma yang mudhaf kepada kalimat, kana bermakna menjadi, kana dan fi'il mudhari' untuk kebiasaan, istitsna' tam dan mufarragh, maf'ul muthlaq, masdar sebagai na't, isytighal, khabar inna yang wajib didahulukan, ghairu munsharif, badal lintas ayat, fa' fashihah, man syarthiyyah, i'lal ittakhadza, layta dan nun wiqayah"
  },
  {
    nomor: 79,
    nomorStr: "079",
    namaLatin: "An-Nazi'at",
    namaArab: "النازعات",
    arti: "Malaikat yang Mencabut",
    jumlahAyat: 46,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-79 · 46 ayat · lima sumpah dengan para malaikat (1–5) + dua tiupan, hati yang berdebar, dan ejekan para pengingkar kebangkitan (6–14) + kisah Musa dan Fir'aun: panggilan di lembah suci, ajakan yang lembut, dan hukuman bagi yang sombong (15–26) + penciptaan langit dan bumi sebagai bukti kebangkitan (27–33) + malapetaka terbesar dan dua golongan: neraka bagi yang melampaui batas, surga bagi yang takut kepada Rabb-nya (34–41) + pertanyaan tentang waktu kiamat dan singkatnya dunia (42–46) · konsep: wawu qasam dan jawab yang dibuang, isim fa'il yang beramal, maf'ul muthlaq, kalimat hal, masdar marrah, idza fuja'iyyah, hal laka ila, am muttashilah, tamyiz, isytighal, maf'ul li-ajlih, amma tafshiliyyah, khabar inna berupa kalimat, masdar mimi, ma istifham yang alifnya dibuang, innama, ka'anna"
  },
  {
    nomor: 80,
    nomorStr: "080",
    namaLatin: "'Abasa",
    namaArab: "عبس",
    arti: "Ia Bermuka Masam",
    jumlahAyat: 42,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-80 · 42 ayat · teguran kepada Nabi ﷺ tentang orang buta yang datang dengan rasa takut dan orang yang merasa dirinya cukup (1–10) + kemuliaan Al-Qur'an: peringatan di lembaran yang ditinggikan dan disucikan, di tangan para malaikat yang mulia (11–16) + asal-usul manusia: dari nuthfah, ditakdirkan, dimudahkan jalannya, dimatikan, dikubur, lalu dibangkitkan (17–23) + nikmat makanan: air dicurahkan, bumi dibelah, delapan hasil bumi untuk manusia dan ternaknya (24–32) + hari kiamat: suara yang memekakkan, seseorang lari dari saudara, ibu, bapak, istri, dan anak-anaknya, lalu dua golongan wajah (33–42) · konsep: masdar mu'awwal, la'alla dan fa' sababiyyah, amma tafshiliyyah, na't lintas ayat, ma ta'ajjubiyyah, badal dengan mengulang harf jar, lamma jazimah, lam amr, maf'ul muthlaq, isim jins jam'i, maf'ul li-ajlih, jawab idza yang dibuang, al-asma' al-khamsah, khabar muqaddam, mubtada' nakirah untuk pembagian, khabar berbilang, jamak taksir berwazan fa'alah"
  },
  {
    nomor: 81,
    nomorStr: "081",
    namaLatin: "At-Takwir",
    namaArab: "التكوير",
    arti: "Penggulungan",
    jumlahAyat: 29,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-81 · 29 ayat · matahari digulung, bintang berjatuhan, gunung dijalankan, lautan dinyalakan, bayi perempuan yang dikubur hidup-hidup ditanya, lembaran amal dibentangkan, neraka dinyalakan dan surga didekatkan — setiap jiwa mengetahui apa yang dibawanya (1–14) + sumpah dengan bintang, malam, dan subuh: Al-Qur'an perkataan utusan yang mulia, kuat, berkedudukan di sisi Pemilik 'Arsy, ditaati, dan terpercaya (15–21) + teman kalian tidak gila, ia telah melihat Jibril, tidak kikir menyampaikan wahyu, dan Al-Qur'an bukan perkataan setan; ke mana kalian akan pergi? ia peringatan bagi seluruh alam, bagi yang hendak istiqamah, dengan kehendak Allah (22–29) · konsep: idza syarthiyyah dengan fi'il yang dibuang dan ditafsirkan, dua belas syarat dengan satu jawab, fi'il majhul dan na'ib fa'il, ayy istifham yang mu'rab, la tambahan sebelum uqsimu, muqsam bih yang di-'athaf-kan, inna dan lam muzahlaqah pada jawab qasam, na't lintas ayat, tsamma zharaf makan, ma hijaziyyah dan ba' za'idah, fa' fashihah dan aina istifham, in nafiyah dan illa, badal dengan mengulang harf jar, masdar mu'awwal sebagai maf'ul bih dan zharaf"
  },
  {
    nomor: 82,
    nomorStr: "082",
    namaLatin: "Al-Infithar",
    namaArab: "الانفطار",
    arti: "Terbelah",
    jumlahAyat: 19,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-82 · 19 ayat · langit terbelah, bintang berjatuhan, lautan dipancarkan, dan kubur dibongkar — setiap jiwa mengetahui apa yang dikerjakan dan dilalaikannya (1–5) + teguran: apa yang memperdayakanmu terhadap Rabb-mu Yang Maha Pemurah, yang menciptakan dan menyempurnakanmu; kalian justru mendustakan pembalasan (6–9) + para malaikat penjaga yang mulia, mencatat, dan mengetahui amal (10–12) + orang yang berbakti dalam kenikmatan, orang yang durhaka dalam neraka dan tidak keluar darinya; hari pembalasan diagungkan dua kali lalu dijelaskan: tidak ada jiwa yang berdaya untuk jiwa lain, dan segala urusan milik Allah (13–19) · konsep: idza syarthiyyah dengan fi'il yang dibuang dan ditafsirkan, syarat berbilang dengan satu jawab, fi'il majhul dan na'ib fa'il, ma maushul dengan 'a'id yang dibuang, nida' dengan ayyuha, na't berturut-turut dan na't lintas ayat, ayy dan ma za'idah, kalla dan bal, khabar inna yang wajib didahulukan dan lam pada isimnya, khabar inna yang dibuang, kalimat hal, ma hijaziyyah dan ba' za'idah, wa ma adraka, isim zaman sebagai maf'ul bih bagi udzkur yang dibuang, yauma'idzin dan tanwin 'iwadh"
  },
  {
    nomor: 83,
    nomorStr: "083",
    namaLatin: "Al-Muthaffifin",
    namaArab: "المطففين",
    arti: "Orang yang Curang",
    jumlahAyat: 36,
    jenis: "Madaniyah",
    status: "tersedia",
    keterangan: "Surah ke-83 · 36 ayat · celaka bagi orang yang curang dalam takaran dan timbangan, yang tidak yakin akan dibangkitkan pada hari manusia berdiri menghadap Rabb semesta alam (1–6) + catatan orang durhaka di Sijjin, pendustaan hari pembalasan, hati yang tertutup dosa, lalu terhalang dari Rabb, masuk Jahim, dan dicela (7–17) + catatan orang yang berbakti di 'Illiyyin, disaksikan yang didekatkan; dipan, wajah bercahaya, rahiq yang tersegel dengan kesturi dan Tasnim — untuk itulah hendaknya orang berlomba (18–28) + ejekan orang berdosa terhadap orang beriman di dunia, yang berbalik pada hari pembalasan (29–36) · konsep: mubtada' nakirah bermakna doa, badal dan na't dengan isim maushul, idza syarthiyyah, dua macam ala, anna menempati dua maf'ul, khabar inna yang dibuang, wa ma adraka, wazan fi''il, yauma'idzin dan tanwin 'iwadh, fi'il majhul dan na'ib fa'il, bal idhrab, jar-majrur dan zharaf didahulukan, nun jamak mudzakkar salim gugur karena idhafah, kalimat sebagai na't dan hal, lam amr, manshub karena pujian dan tadhmin, kana dengan khabar mudhari', qaul yang dibuang"
  },
  {
    nomor: 84,
    nomorStr: "084",
    namaLatin: "Al-Insyiqaq",
    namaArab: "الانشقاق",
    arti: "Terbelah",
    jumlahAyat: 25,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-84 · 25 ayat · langit terbelah dan bumi diratakan, keduanya patuh kepada Rabb-nya; manusia bersusah payah menuju Rabb-nya dan pasti menemui-Nya (1–6) + dua golongan: kitab dari kanan dengan hisab yang mudah, dan kitab dari belakang punggung dengan seruan kebinasaan, karena menyangka tidak akan kembali — bala, Rabb-nya selalu melihatnya (7–15) + sumpah demi syafaq, malam, dan bulan purnama bahwa manusia melalui keadaan demi keadaan (16–19) + celaan bagi yang tidak beriman dan tidak bersujud ketika Al-Qur'an dibacakan — ayat sajdah, kabar azab bagi pendusta, dan pahala yang tidak terputus bagi orang beriman (20–25) · konsep: idza dengan isim sesudahnya dan jawab idza yang dibuang, nida' dengan ayyuha dan badal, amma tafshiliyyah dengan fa' pada jawabnya, fi'il majhul dengan dua maf'ul, manshub karena harf jar dibuang, kana naqish pada sifat Allah, an mukhaffafah dan dhamir sya'n, bala huruf jawab, la uqsimu dan muqsam bih berantai, lam qasam dan nun taukid pada al-af'al al-khamsah, ma istifham dengan kalimat hal, bal idhrab intiqali, isim tafdhil, fa' fashihah dan fi'il amr, istitsna' munqathi', empat karakter na't dan idhafah sebagai na't"
  },
  {
    nomor: 85,
    nomorStr: "085",
    namaLatin: "Al-Buruj",
    namaArab: "البروج",
    arti: "Gugusan Bintang",
    jumlahAyat: 22,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-85 · 22 ayat · sumpah demi langit bergugus bintang, hari yang dijanjikan, dan para saksi; laknat atas para pembuat parit yang membakar orang-orang beriman semata karena iman mereka (1–9) + azab bagi penyiksa yang tidak bertaubat dan surga bagi orang beriman (10–11) + sifat-sifat Allah: keras hukuman-Nya, memulai dan mengembalikan, Maha Pengampun, Maha Pengasih, Pemilik 'Arsy, Maha Kuasa berbuat apa yang Dia kehendaki (12–16) + Fir'aun dan Tsamud, para pendusta yang diliputi Allah, dan Al-Qur'an yang mulia di Lauh Mahfuzh (17–22) · konsep: wawu qasam dengan fi'il qasam yang dibuang, empat karakter na't dan idhafah sebagai na't, fi'il majhul sebagai jawab qasam, badal isytimal dan badal lintas ayat, idz zharf zaman, nafy dan istitsna' dengan masdar mu'awwal, taukid al-madh bima yusybih adz-dzamm, fa' pada khabar inna, kalimat dan syibh jumlah sebagai na't, khabar wajib didahulukan, isim isyarah dengan lam bu'd, dhamir fashl, satu mubtada' dengan lima khabar, shighah mubalaghah fa'ul dan fa''al, al-asma' al-khamsah, ghairu munsharif, hal istifham, bal idhrab intiqali"
  },
  {
    nomor: 86,
    nomorStr: "086",
    namaLatin: "Ath-Thariq",
    namaArab: "الطارق",
    arti: "Bintang Malam",
    jumlahAyat: 17,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-86 · 17 ayat · sumpah dengan langit dan bintang yang menembus bahwa setiap jiwa ada penjaganya (1–4) + asal penciptaan manusia dari air yang memancar sebagai bukti kuasa Allah mengembalikannya pada hari rahasia-rahasia diuji (5–10) + sumpah kedua: Al-Qur'an firman pemisah, bukan senda gurau (11–14) + tipu daya orang-orang kafir, balasan Allah, dan perintah memberi mereka tangguh barang sebentar (15–17) · konsep: wawu qasam dan dua jawab qasam, wa ma adraka, khabar bagi mubtada' yang dibuang, in nafiyah dan lamma bermakna illa, lam amr, ma istifham yang alifnya dibuang, kalimat fi'liyyah sebagai na't, zharf zaman dan 'amil-nya, min dan ba' za'idah, ma hijaziyyah, masdar sebagai na't, maf'ul muthlaq, fa' fashihah, taukid lafzhi dengan fi'il semakna, tashghir"
  },
  {
    nomor: 87,
    nomorStr: "087",
    namaLatin: "Al-A'la",
    namaArab: "الأعلى",
    arti: "Yang Maha Tinggi",
    jumlahAyat: 19,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-87 · 19 ayat · perintah menyucikan nama Rabb Yang Mahatinggi dan sifat-sifat-Nya dalam mencipta, menakdirkan, memberi petunjuk, dan menumbuhkan tumbuhan (1–5) + janji kepada Rasul: dibacakan Al-Qur'an, tidak lupa, dan dimudahkan (6–8) + perintah memberi peringatan dan dua golongan yang menyambutnya (9–13) + keberuntungan orang yang menyucikan diri, teguran atas sikap mengutamakan dunia, dan lembaran-lembaran Ibrahim dan Musa (14–19) · konsep: na't bagi Rabb (khilaf sifat bagi ism), isim maushul sebagai na't lintas ayat, fa' 'athaf, fi'il dengan dua maf'ul dan hal mufrad, sin istiqbal, la nafiyah sesudah fa', istitsna' mufarragh, inna untuk ta'lil, fa' fashihah, in bermakna idz, idgham ta' tafa''ala, maf'ul bih didahulukan atas fa'il, qad tahqiq, ma'thuf kepada shilah, bal idhrab intiqali, wawu haliyyah, inna dan lam muzahlaqah, badal lintas ayat, ghairu munsharif nama 'ajam"
  },
  {
    nomor: 88,
    nomorStr: "088",
    namaLatin: "Al-Ghasyiyah",
    namaArab: "الغاشية",
    arti: "Hari Pembalasan",
    jumlahAyat: 26,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-88 · 26 ayat · berita tentang hari yang menyelimuti dan wajah-wajah yang hina, letih, dan disiksa (1–7) + wajah-wajah yang berseri di surga yang tinggi dengan kenikmatannya (8–16) + ajakan memperhatikan unta, langit, gunung, dan bumi (17–20) + perintah memberi peringatan, batas tugas Rasul, azab bagi yang berpaling, kepastian kembali dan hisab (21–26) · konsep: hal istifhamiyyah, mubtada' nakirah karena tanwi', yauma'idzin, khabar berbilang, fi'il majhul, laisa dengan ba' za'idah, istitsna' (khilaf munqathi' atau muttashil), na't berbilang, tatmim, khabar wajib didahulukan, hamzah istifham sebelum fa' 'athaf, kaifa dan ta'liq, innama untuk pembatasan, fa' sesudah maushul bermakna syarat, maf'ul muthlaq dari isim masdar, inna dengan khabar yang didahulukan, tsumma untuk jarak kedudukan"
  },
  {
    nomor: 89,
    nomorStr: "089",
    namaLatin: "Al-Fajr",
    namaArab: "الفجر",
    arti: "Fajar",
    jumlahAyat: 30,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-89 · 30 ayat · sumpah dengan fajar, sepuluh malam, yang genap dan yang ganjil, dan malam yang berlalu (1–5) + kebinasaan 'Ad, Iram, Tsamud, dan Fir'aun yang melampaui batas; Rabb-mu benar-benar mengawasi (6–14) + anggapan keliru manusia tentang kemuliaan dan kehinaan, lalu empat celaan atas cinta dunia (15–20) + hari kiamat, penyesalan yang terlambat, dan azab yang tiada tara (21–26) + seruan kepada jiwa yang tenang (27–30) · konsep: isim manqush berpola muntaha al-jumu', bilangan berlawanan gender, ya' dibuang di akhir ayat, hal istifhamiyyah, badal dan 'athaf bayan, amma tafshiliyyah, ma za'idah, nun wiqayah, bal idhrab, maf'ul muthlaq yang disifati, hal yang diulang, anna istifhamiyyah, layta, qaul yang dibuang, amr mabni dengan membuang nun, maf'ul bih karena perluasan"
  },
  {
    nomor: 90,
    nomorStr: "090",
    namaLatin: "Al-Balad",
    namaArab: "البلد",
    arti: "Negeri",
    jumlahAyat: 20,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-90 · 20 ayat · sumpah dengan negeri Makkah, keadaan Nabi di dalamnya, serta bapak dan anaknya; jawabnya: manusia diciptakan dalam kepayahan (1–4) + celaan atas manusia yang sombong dengan hartanya, dan pengingat nikmat mata, lisan, dan dua jalan (5–10) + jalan yang mendaki: memerdekakan budak, memberi makan anak yatim dan orang miskin, di atas iman yang saling berpesan dengan sabar dan kasih sayang (11–17) + golongan kanan dan golongan kiri (18–20) · konsep: la uqsimu, kalimat sisipan, an mukhaffafah, la sebelum fi'il madhi, wa ma adraka dan kalimat penjelas, masdar yang beramal, al-asma' al-khamsah (dzu), masdar mimi, kana dengan khabar jar-majrur, khabar yang wajib didahulukan"
  },
  {
    nomor: 91,
    nomorStr: "091",
    namaLatin: "Asy-Syams",
    namaArab: "الشمس",
    arti: "Matahari",
    jumlahAyat: 15,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-91 · 15 ayat · sumpah dengan matahari, bulan, siang, malam, langit, bumi, dan jiwa yang dikenalkan jalan fujur dan takwa (1–8); jawabnya: beruntung yang menyucikan jiwa, merugi yang mengotorinya (9–10) + kisah Tsamud: pendustaan, penyembelihan unta Allah, dan kebinasaan yang merata (11–15) · konsep: idza sesudah sumpah, ma mashdariyyah, dhamir yang kembali kepada yang tidak disebut, fi'il dua maf'ul, jawab qasam dengan qad tanpa lam, nama kabilah dan ta' ta'nits, idz, tahdzir, fi'il ruba'i, wawu haliyyah"
  },
  {
    nomor: 92,
    nomorStr: "092",
    namaLatin: "Al-Lail",
    namaArab: "الليل",
    arti: "Malam",
    jumlahAyat: 21,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-92 · 21 ayat · sumpah dengan malam, siang, dan penciptaan laki-laki dan perempuan; jawabnya: usaha manusia berbeda-beda (1–4) + dua golongan dan jalan yang dimudahkan bagi masing-masing (5–11) + petunjuk, akhirat, dan dunia milik Allah (12–13) + neraka bagi yang paling celaka dan keridhaan bagi yang paling bertakwa (14–21) · konsep: idza sesudah sumpah, amma dan man maushul, lam pada isim inna yang diakhirkan, na't lintas ayat, fi'il dua maf'ul dimajhulkan, ma nafiyah tidak beramal, min za'idah, istitsna' munqathi'"
  },
  {
    nomor: 93,
    nomorStr: "093",
    namaLatin: "Adh-Dhuha",
    namaArab: "الضحى",
    arti: "Waktu Dhuha",
    jumlahAyat: 11,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-93 · 11 ayat · sumpah dengan dhuha dan malam; jawabnya: Rabb tidak meninggalkan dan tidak membenci Rasul-Nya ﷺ (1–3) + yang kemudian lebih baik dan pemberian yang membuat ridha (4–5) + tiga nikmat yang telah lalu (6–8) + tiga perintah syukur dengan amma (9–11) · konsep: jawab qasam yang dinafikan, lam ibtida', wajada dua maf'ul atau hal, makna dhallan, isim sesudah amma yang bukan mubtada', fa' za'idah"
  },
  {
    nomor: 94,
    nomorStr: "094",
    namaLatin: "Al-Insyirah",
    namaArab: "الانشراح",
    arti: "Kelapangan",
    jumlahAyat: 8,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-94 · 8 ayat · tiga nikmat bagi Rasulullah ﷺ: dada dilapangkan, beban diturunkan, sebutan ditinggikan (1–4) + janji kemudahan bersama kesulitan, diulang dua kali (5–6) + perintah bersungguh-sungguh dalam ibadah dan berharap hanya kepada Allah (7–8) · konsep: makna wizr, isim ma'rifah dan nakirah yang diulang, kedudukan ayat 6, makna selesai dan bersungguh-sungguh, fa' za'idah"
  },
  {
    nomor: 95,
    nomorStr: "095",
    namaLatin: "At-Tin",
    namaArab: "التين",
    arti: "Buah Tin",
    jumlahAyat: 8,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-95 · 8 ayat · sumpah dengan tin, zaitun, Bukit Sinai, dan negeri yang aman (1–3) + manusia diciptakan dalam bentuk terbaik lalu dikembalikan ke tempat terendah (4–5) + pengecualian bagi orang yang beriman dan beramal shalih (6) + teguran bagi yang mendustakan hari pembalasan dan penetapan bahwa Allah hakim yang paling adil (7–8) · konsep: rangkaian muqsam bih, makna al-amin, lam dan qad pada jawab qasam, kedudukan asfala safilin, istitsna' muttashil dan munqathi', laisa dan ba' za'idah pada khabarnya"
  },
  {
    nomor: 96,
    nomorStr: "096",
    namaLatin: "Al-'Alaq",
    namaArab: "العلق",
    arti: "Segumpal Darah",
    jumlahAyat: 19,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-96 · 19 ayat · wahyu pertama: perintah membaca dengan nama Rabb Pencipta dan Pengajar (1–5) + manusia melampaui batas karena merasa cukup (6–8) + orang yang melarang hamba shalat: tiga pertanyaan a-ra'aita dan teguran bahwa Allah melihat (9–14) + ancaman dan perintah sujud (15–19) · konsep: ragam makna ba', maf'ul yang dibuang, badal fi'il, isim tafdhil dengan al, maf'ul li-ajlih, fa'il dan maf'ul satu orang pada fi'il qalbi, in syarthiyyah dan jawab yang dibuang, aw, badal nakirah dari ma'rifah, perintah yang maknanya bukan perintah, la nahiyah"
  },
  {
    nomor: 97,
    nomorStr: "097",
    namaLatin: "Al-Qadr",
    namaArab: "القدر",
    arti: "Kemuliaan",
    jumlahAyat: 5,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-97 · 5 ayat · Al-Qur'an diturunkan pada Lailatul Qadr dan pengagungan malam itu (1–2) + tiga keutamaannya: lebih baik daripada seribu bulan, turunnya para malaikat dan Jibril dengan izin Rabb mereka, keselamatan sampai terbit fajar (3–5) · konsep: inna dan naa, dhamir yang kembali kepada yang belum disebut, wa ma adraka dan ta'liq, isim tafdhil khair dengan min, dua ta' di awal mudhari', idhafah bertingkat, kull, khabar didahulukan untuk pengkhususan, hatta sebelum isim, masdar mimi"
  },
  {
    nomor: 98,
    nomorStr: "098",
    namaLatin: "Al-Bayyinah",
    namaArab: "البينة",
    arti: "Bukti Nyata",
    jumlahAyat: 8,
    jenis: "Madaniyah",
    status: "tersedia",
    keterangan: "Surah ke-98 · 8 ayat · bukti yang nyata: Rasul yang membacakan lembaran-lembaran yang disucikan (1–3) + ahli kitab berpecah sesudah bukti datang, padahal perintahnya satu: ikhlas, shalat, dan zakat (4–5) + balasan dua golongan: seburuk-buruk dan sebaik-baik makhluk, ridha dua arah, dan khasyyah (6–8) · konsep: lam dan kana naqish yang majzum, hal berupa jar-majrur, hatta dan an yang tersembunyi, badal, kalimat sifat, khabar yang wajib didahulukan, hashr dengan nafy dan illa, ma mashdariyyah, wawu haliyyah, lam ta'lil, dua hal, idhafah kepada sifat, inna dengan khabar jar-majrur, dhamir fashl, isim tafdhil khair dan syarr, man maushul"
  },
  {
    nomor: 99,
    nomorStr: "099",
    namaLatin: "Az-Zalzalah",
    namaArab: "الزلزلة",
    arti: "Kegoncangan",
    jumlahAyat: 8,
    jenis: "Madaniyah",
    status: "tersedia",
    keterangan: "Surah ke-99 · 8 ayat · guncangan bumi pada hari kiamat dan kesaksiannya atas perintah Rabb-nya (1–5) + manusia keluar berkelompok-kelompok untuk diperlihatkan amalnya (6) + pasangan al-jāmi'ah al-fādzdzah: kebaikan dan keburukan seberat dzarrah (7–8) · konsep: idza syarthiyyah dengan tiga syarat dan satu jawab, fi'il majhul ruba'i, maf'ul muthlaq yang di-idhafah-kan, ma istifham dengan khabar jar-majrur, maqul al-qaul, yauma'idzin sebagai badal dan tanwin 'iwadh, ba' sababiyyah dan masdar mu'awwal dari anna, hal, lam ta'lil dan an yang tersembunyi, man isim syarat jazim, tamyiz"
  },
  {
    nomor: 100,
    nomorStr: "100",
    namaLatin: "Al-'Adiyat",
    namaArab: "العاديات",
    arti: "Kuda Perang",
    jumlahAyat: 11,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-100 · 11 ayat · lima sumpah Allah ﷻ dengan kuda-kuda perang (1–5) + jawab sumpah: manusia sangat ingkar kepada Rabb-nya, menyaksikan keingkarannya, dan sangat cinta harta (6–8) + peringatan tentang kebangkitan dan Rabb Yang Maha Teliti (9–11) · konsep: wawu qasam, masdar sebagai hal (maf'ul muthlaq dengan fi'il dibuang), fa' 'athaf berantai, 'athaf fi'il kepada isim fa'il ber-al, inna dan lam muzahlaqah, jar-majrur didahulukan untuk penekanan, shighah mubalaghah fa'ul, hamzah istifham sebelum fa', idza dengan 'amil dibuang, shilah jar-majrur, yauma'idzin"
  },
  {
    nomor: 101,
    nomorStr: "101",
    namaLatin: "Al-Qari'ah",
    namaArab: "القارعة",
    arti: "Hari Kiamat",
    jumlahAyat: 11,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-101 · 11 ayat · nama dan pengagungan hari kiamat (1–3) + gambaran manusia dan gunung-gunung pada hari itu (4–5) + timbangan amal: kehidupan yang memuaskan atau Hawiyah, api yang sangat panas (6–11) · konsep: rabith pengulangan lafazh mubtada', wa ma adraka, zharaf yang di-idhafah-kan kepada kalimat, kana dengan khabar jar-majrur, amma syarthiyyah tafshiliyyah, isim maushul man sebagai mubtada', fa' rabithah, ha' saktah, mubtada' yang dibuang"
  },
  {
    nomor: 102,
    nomorStr: "102",
    namaLatin: "At-Takatsur",
    namaArab: "التكاثر",
    arti: "Bermegah-megahan",
    jumlahAyat: 8,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-102 · 8 ayat · celaan atas bermegah-megahan sampai masuk kubur (1–2) + tiga hardikan kalla (3–5) + tiga jawab sumpah: melihat Jahim, melihatnya dengan mata yakin, ditanya tentang kenikmatan (6–8) · konsep: maf'ul bih didahulukan atas fa'il, hatta, sawfa, tsumma, law dan jawab yang dibuang, nun taukid pada al-af'al al-khamsah, maf'ul muthlaq, yauma'idzin dan tanwin 'iwadh"
  },
  {
    nomor: 103,
    nomorStr: "103",
    namaLatin: "Al-'Ashr",
    namaArab: "العصر",
    arti: "Masa",
    jumlahAyat: 3,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-103 · 3 ayat · sumpah dengan masa (1) + jawabnya: manusia dalam kerugian (2) + pengecualian empat sifat (3) · konsep: wawu qasam, lam muzahlaqah, istitsna' tam mutsbat, jamak mu'annats salim, sifat yang berdiri sendiri, wazan tafa'ala"
  },
  {
    nomor: 104,
    nomorStr: "104",
    namaLatin: "Al-Humazah",
    namaArab: "الهمزة",
    arti: "Pengumpat",
    jumlahAyat: 9,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-104 · 9 ayat · ancaman bagi setiap pengumpat dan pencela, yang mengumpulkan harta dan menyangka hartanya mengekalkannya (1–3) + bantahannya: dia akan dilemparkan ke dalam Al-Huthamah (4) + gambaran Al-Huthamah: api Allah yang naik sampai ke hati dan ditutup rapat dengan tiang-tiang yang panjang (5–9) · konsep: isim yang selalu mudhaf, wazan fu'alah, masdar mu'awwal, anna menempati dua maf'ul, kalla, lam jawab qasam dan nun taukid, wa ma adraka, idhafah kepada Allah, ibdal ta' ifti'al"
  },
  {
    nomor: 105,
    nomorStr: "105",
    namaLatin: "Al-Fil",
    namaArab: "الفيل",
    arti: "Gajah",
    jumlahAyat: 5,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-105 · 5 ayat · pertanyaan yang menetapkan: bagaimana Rabb bertindak terhadap pasukan bergajah (1) + rinciannya: tipu daya mereka disia-siakan, burung yang berbondong-bondong dikirimkan dan melempari mereka dengan batu dari tanah yang dibakar, lalu mereka menjadi seperti daun tanaman yang dimakan (2–5) · konsep: istifham taqriri, ta'liq oleh kaifa, ja'ala dua maf'ul, 'athaf madhi kepada mudhari' sesudah lam, isim kolektif, muntaha al-jumu', kaf tasybih"
  },
  {
    nomor: 106,
    nomorStr: "106",
    namaLatin: "Al-Quraisy",
    namaArab: "قريش",
    arti: "Suku Quraisy",
    jumlahAyat: 4,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-106 · 4 ayat · kebiasaan orang-orang Quraisy bepergian pada musim dingin dan musim panas (1–2) + perintah menyembah Rabb Ka'bah (3) + yang memberi mereka makan dari kelaparan dan mengamankan mereka dari ketakutan (4) · konsep: muta'allaq lam di awal surah, isim ghairu munsharif, tashghir, masdar beramal, fa' fashihah, lam amr, dua makna amana"
  },
  {
    nomor: 107,
    nomorStr: "107",
    namaLatin: "Al-Ma'un",
    namaArab: "الماعون",
    arti: "Barang yang Berguna",
    jumlahAyat: 7,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-107 · 7 ayat · orang yang mendustakan hari pembalasan: menghardik anak yatim dan tidak mendorong memberi makan orang miskin (1–3) + ancaman bagi orang yang lalai dari shalatnya, berbuat riya', dan enggan memberikan barang yang berguna (4–7) · konsep: a-ra'aita, istifham tanpa jawaban, fa' fashihah, isim isyarah dzalika, fi'il mudha'af, isim masdar, mubtada' nakirah bermakna doa"
  },
  {
    nomor: 108,
    nomorStr: "108",
    namaLatin: "Al-Kawtsar",
    namaArab: "الكوثر",
    arti: "Nikmat yang Banyak",
    jumlahAyat: 3,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-108 · 3 ayat · pemberian Al-Kautsar kepada Rasulullah ﷺ (1) + perintah shalat dan menyembelih untuk Rabb (2) + pembencinyalah yang terputus (3) · konsep: inna dengan dhamir na, fa' 'athaf bermakna sebab, amr naqish, dhamir di antara isim inna dan khabarnya, sifat wazan af'al"
  },
  {
    nomor: 109,
    nomorStr: "109",
    namaLatin: "Al-Kafirun",
    namaArab: "الكافرون",
    arti: "Orang-orang Kafir",
    jumlahAyat: 6,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-109 · 6 ayat · seruan kepada orang-orang kafir (1) + berlepas diri dari sembahan mereka, diulang untuk menegaskan (2–5) + bagi kalian agama kalian, dan bagiku agamaku (6) · konsep: nida' dengan ayyuha, la nafiyah di depan mudhari' dan di depan kalimat nominal, isim fa'il beramal, pengulangan kalimat, khabar didahulukan untuk pengkhususan, ya' mutakallim yang dibuang"
  },
  {
    nomor: 110,
    nomorStr: "110",
    namaLatin: "An-Nashr",
    namaArab: "النصر",
    arti: "Pertolongan",
    jumlahAyat: 3,
    jenis: "Madaniyah",
    status: "tersedia",
    keterangan: "Surah ke-110 · 3 ayat · datangnya pertolongan Allah, kemenangan, dan manusia yang masuk Islam berbondong-bondong (1–2) + perintah bertasbih, memuji Rabb, dan memohon ampun kepada-Nya (3) · konsep: idza syarthiyyah, idhafah masdar, hal mufrad dan hal jumlah, hal dari isim jamid, al-af'al al-khamsah, jenis fa', inna untuk ta'lil, kana pada sifat Allah"
  },
  {
    nomor: 111,
    nomorStr: "111",
    namaLatin: "Al-Masad",
    namaArab: "المسد",
    arti: "Sabut",
    jumlahAyat: 5,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-111 · 5 ayat · kebinasaan Abu Lahab; harta dan usahanya tidak berguna baginya (1–2) + ancaman api yang bergejolak baginya (3) + istrinya, pembawa kayu bakar, dengan tali sabut di lehernya (4–5) · konsep: fi'il madhi bermakna doa, ta' ta'nits, mutsanna yang diidhafahkan, asma' khamsah, huruf istiqbal, nashab untuk celaan, jumlah mu'taridhah, khabar yang wajib didahulukan"
  },
  {
    nomor: 112,
    nomorStr: "112",
    namaLatin: "Al-Ikhlas",
    namaArab: "الإخلاص",
    arti: "Kemurnian Tauhid",
    jumlahAyat: 4,
    jenis: "Makkiyah",
    status: "tersedia",
    keterangan: "Surah ke-112 · 4 ayat · keesaan Allah, tempat bergantung segala sesuatu (1–2) + Dia tidak beranak dan tidak diperanakkan (3) + tidak ada seorang pun yang setara dengan-Nya (4) · konsep: dhamir sya'n, satu mubtada' dengan beberapa khabar, mubtada' dan khabar ma'rifah untuk pembatasan, huruf penjazm, lam nafy-jazm-qalb, kana naqish, khabar kana didahulukan"
  }

];

// ============================================================
// FUNGSI HELPER — digunakan oleh semua halaman HTML
// ============================================================

/**
 * Kembalikan semua surah yang statusnya "tersedia"
 */
function getSurahTersedia() {
  return SURAH_DATA.filter(s => s.status === "tersedia")
    .sort((a, b) => a.nomor - b.nomor);
}

/**
 * Kembalikan semua surah yang statusnya "rencana"
 */
function getSurahRencana() {
  return SURAH_DATA.filter(s => s.status === "rencana")
    .sort((a, b) => a.nomor - b.nomor);
}

/**
 * Kembalikan data satu surah berdasarkan nomor
 * @param {number} nomor - nomor surah (1-114)
 */
function getSurahByNomor(nomor) {
  return SURAH_DATA.find(s => s.nomor === nomor) || null;
}

/**
 * Kembalikan path file HTML untuk ayat tertentu
 * Format: /001-01.html, /113-05.html, /114-06.html
 * — konsisten dengan naming convention project (sort ascending rapi)
 * @param {string} nomorStr - nomor surah 3 digit (mis. "001")
 * @param {number} ayat - nomor ayat
 */
function getPathAyat(nomorStr, ayat) {
  const ayatStr = String(ayat).padStart(2, '0');
  return `${nomorStr}-${ayatStr}.html`;
}

/**
 * Hitung statistik progress keseluruhan
 */
function getStatistik() {
  const tersedia = getSurahTersedia();
  const totalAyatQuran = 6236;

  const ayatSelesai = tersedia.reduce((sum, s) => sum + s.jumlahAyat, 0);
  const surahSelesai = tersedia.length;
  const totalSurah = SURAH_DATA.length;
  const persentase = ((ayatSelesai / totalAyatQuran) * 100).toFixed(2);

  return {
    ayatSelesai,
    surahSelesai,
    totalSurah,
    totalAyatQuran,
    persentase: parseFloat(persentase)
  };
}

/**
 * Bangun daftar opsi dropdown surah (hanya yang tersedia)
 * Mengembalikan array of { value, label }
 */
function getOpsiDropdownSurah() {
  return getSurahTersedia().map(s => ({
    value: s.nomorStr,
    label: s.nomorStr + '  ' + s.namaLatin + ' \u2014 ' + s.jumlahAyat + ' Ayat',
    data: s
  }));
}

/**
 * Bangun daftar opsi dropdown ayat untuk surah tertentu
 * @param {number} nomor - nomor surah
 */
function getOpsiDropdownAyat(nomor) {
  const surah = getSurahByNomor(nomor);
  if (!surah) return [];

  const opsi = [];
  for (let i = 1; i <= surah.jumlahAyat; i++) {
    opsi.push({
      value: i,
      label: `Ayat ${i}`,
      path: getPathAyat(surah.nomorStr, i)
    });
  }
  return opsi;
}
