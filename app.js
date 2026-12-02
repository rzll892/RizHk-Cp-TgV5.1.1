/**
 * RizKata — Studio Copy & Text Overlay Generator
 * Multi-Theme Gradient Edition + Remix, Batch AI, Format Baru, Tag IG/TikTok
 */

const STORAGE_KEYS = {
  USED_IDS: 'rizkata_used_ids_v2',
  HISTORY: 'rizkata_copy_history_v2',
  API_KEY: 'rizkata_gemini_api_key_v2',
  CUSTOM_ITEMS: 'rizkata_custom_items_v2',
  THEME: 'rizkata_theme_v1',
  SLANG: 'rizkata_slang_v1',
  PROVIDER: 'rizkata_provider_v1',
  OA_BASE: 'rizkata_oa_base_v1',
  OA_KEY: 'rizkata_oa_key_v1',
  OA_MODEL: 'rizkata_oa_model_v1'
};

/* ==========================================================================
   1. DATABASE KURASI ORISINAL (54 KUTIPAN SINGKAT & MENGENA)
   ========================================================================== */
const INITIAL_DATABASE = [
  // --- KATEGORI 1: CINTA & PATAH HATI ---
  {
    id: 'cp-01',
    category: 'Cinta & Patah Hati',
    tone: 'Tenang & Validasi',
    single: 'tidak lagi saling sapa,\ntapi tetap saling mendoakan dari jauh.',
    pov: {
      hook: 'kita memang sudah tidak saling menghubungi,',
      body: 'tapi namamu tetap ada di doa yang paling tenang.',
      closing: 'semoga bahagia, meski bukan bersamaku.'
    },
    concept: 'Jalanan malam berkabut atau lampu kota dari balik kaca mobil.',
    audio: 'Piano Sedih Minimalis',
    caption: 'Selesai tanpa perlu saling membenci.',
    hashtags: '#cintadanpatahhati #ikhlaskan #ceritahati #monolog #fypindonesia'
  },
  {
    id: 'cp-02',
    category: 'Cinta & Patah Hati',
    tone: 'Realistis & Dewasa',
    single: 'bukan tidak cinta,\nhanya sadar kalau dipaksakan bakal sama-sama luka.',
    pov: {
      hook: 'ternyata cinta saja tidak cukup',
      body: 'kalau arah dan cara bertahannya sudah tidak sama.',
      closing: 'melepas adalah satu-satunya jalan paling waras.'
    },
    concept: 'Dua gelas kopi di meja kayu yang salah satunya sudah kosong.',
    audio: 'Akustik Gitar Pelan',
    caption: 'Kadang mencintai paling dewasa adalah tahu kapan harus berhenti.',
    hashtags: '#dewasa #hubungan #patahhati #relasisehat #catatankecil'
  },
  {
    id: 'cp-03',
    category: 'Cinta & Patah Hati',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'dia tidak sibuk,\nkamu saja yang tidak ada di daftar prioritasnya.',
    pov: {
      hook: 'berhenti memaklumi pesan yang dibalas tiga hari sekali.',
      body: 'orang yang benar-benar mau pasti selalu punya cara.',
      closing: 'jangan mengemis waktu dari orang yang tidak peduli.'
    },
    concept: 'Layar ponsel terkunci di atas meja dengan latar ruangan gelap.',
    audio: 'Lo-fi Beat Gelap',
    caption: 'Kenyataan pahit yang sering kita tutupi dengan kata "mungkin dia sibuk".',
    hashtags: '#tamparankeras #realitacinta #hargadiri #sadarDiri #reelsindonesia'
  },
  {
    id: 'cp-04',
    category: 'Cinta & Patah Hati',
    tone: 'Tenang & Validasi',
    single: 'aneh rasanya,\ndulu sedekat itu, sekarang cuma jadi penonton cerita.',
    pov: {
      hook: 'lucu ya cara waktu bekerja.',
      body: 'dari yang tahu semua hal kecil tentangmu, jadi asing lagi.',
      closing: 'terima kasih pernah jadi bagian yang hangat.'
    },
    concept: 'Langit sore bergerak pelan atau bayangan berjalan sendirian.',
    audio: 'Ambient Hujan & Piano',
    caption: 'Dari paling dekat kembali menjadi dua orang asing.',
    hashtags: '#kenangan #orangasing #cintadanpatahhati #rindu #ceritakita'
  },
  {
    id: 'cp-05',
    category: 'Cinta & Patah Hati',
    tone: 'Realistis & Dewasa',
    single: 'setelah patah berkali-kali,\nsekarang lebih memilih tenang daripada sekadar ramai.',
    pov: {
      hook: 'makin dewasa makin malas sama hubungan yang main tebak-tebakan.',
      body: 'kalau serius ayo jalan, kalau ragu lebih baik selesai.',
      closing: 'ketenangan batin jauh lebih mahal harganya.'
    },
    concept: 'Duduk santai menikmati kopi pagi di teras rumah yang sepi.',
    audio: 'Lo-fi Pagi Tenang',
    caption: 'Bukan trauma, cuma sudah tidak punya tenaga untuk drama.',
    hashtags: '#ketenangan #cintadewasa #hubungan #pilihanhidup #selfrespect'
  },
  {
    id: 'cp-06',
    category: 'Cinta & Patah Hati',
    tone: 'Tenang & Validasi',
    single: 'rindu yang paling berat\nadalah rindu pada versi kita yang dulu.',
    pov: {
      hook: 'kadang yang kita kangenin bukan orangnya sekarang,',
      body: 'tapi rasa aman dan tawa waktu semuanya masih sederhana.',
      closing: 'dan kita tahu masa itu tidak bisa diulang.'
    },
    concept: 'Pemandangan laut tenang atau jendela kereta senja.',
    audio: 'String & Piano Lembut',
    caption: 'Bukan orangnya, tapi kenangan di dalamnya.',
    hashtags: '#rindu #nostalgia #cintadanpatahhati #senja #monolog'
  },
  {
    id: 'cp-07',
    category: 'Cinta & Patah Hati',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'kamu tidak kehilangan dia,\nkamu cuma berhenti membuang waktu untuk orang yang salah.',
    pov: {
      hook: 'berhenti menangisi pintu yang sengaja ditutup dari dalam.',
      body: 'kalau dia memang untukmu, tidak perlu dikejar sampai melukai diri.',
      closing: 'rapikan hatimu, jalan terus.'
    },
    concept: 'Langkah kaki tegas menyusuri trotoar kota di pagi hari.',
    audio: 'Minimalist Piano Tegas',
    caption: 'Sakit sebentar jauh lebih baik daripada bertahan di tempat yang salah.',
    hashtags: '#moveon #tamparankeras #cintadanpatahhati #hargadiri #bangkit'
  },
  {
    id: 'cp-08',
    category: 'Cinta & Patah Hati',
    tone: 'Realistis & Dewasa',
    single: 'jatuh cinta paling nyaman\nsaat tidak perlu berpura-pura jadi orang lain.',
    pov: {
      hook: 'hubungan yang sehat itu rasanya seperti pulang ke rumah.',
      body: 'tidak perlu jaim, tidak takut salah bicara, cukup jadi diri sendiri.',
      closing: 'semoga kita semua bertemu di titik itu.'
    },
    concept: 'Suasana hangat lampu ruangan atau jalan kaki santai berdua.',
    audio: 'Akustik Gitar Hangat',
    caption: 'Cinta yang tepat tidak akan membuatmu merasa kurang.',
    hashtags: '#rumah #cintasehat #pasangan #tenang #hubungan'
  },
  {
    id: 'cp-09',
    category: 'Cinta & Patah Hati',
    tone: 'Tenang & Validasi',
    single: 'tidak semua cerita harus punya akhir,\nada yang memang ditakdirkan cukup sampai di sini.',
    pov: {
      hook: 'berhenti mencari jawaban kenapa dia berubah.',
      body: 'beberapa pertemuan memang hanya singgah untuk memberi pelajaran.',
      closing: 'ikhlaskan, lalu tutup bukunya pelan-pelan.'
    },
    concept: 'Menutup buku catatan di meja kayu dengan cahaya sore.',
    audio: 'Piano Instrumental Pelan',
    caption: 'Menerima akhir yang menggantung tanpa harus memaksa penjelasan.',
    hashtags: '#ikhlaskan #ceritaselesai #cintadanpatahhati #dewasa #relasi'
  },

  // --- KATEGORI 2: FASE DEWASA ---
  {
    id: 'fd-01',
    category: 'Fase Dewasa',
    tone: 'Realistis & Dewasa',
    single: 'bukan tahun paling mudah,\ntapi di fase ini aku belajar banyak hal.',
    pov: {
      hook: 'rencana berantakan, ekspektasi banyak yang meleset,',
      body: 'tapi dari situ mental ini pelan-pelan ditempa jadi lebih kuat.',
      closing: 'terima kasih sudah bertahan sampai titik ini.'
    },
    concept: 'Jalanan berkabut atau pemandangan dari atas motor/mobil sore hari.',
    audio: 'Piano Instrumental Pelan',
    caption: 'Tidak selalu mulus, tapi selalu ada pelajaran di setiap belokannya.',
    hashtags: '#fasedewasa #belajarhidup #bertumbuh #realitahidup #reelsindonesia'
  },
  {
    id: 'fd-02',
    category: 'Fase Dewasa',
    tone: 'Tenang & Validasi',
    single: 'ternyata dewasa itu\ncuma anak kecil yang belajar menenangkan dirinya sendiri.',
    pov: {
      hook: 'tidak ada lagi yang langsung datang tiap kita jatuh.',
      body: 'semuanya harus diusahakan, ditenangkan, dan dibereskan sendiri.',
      closing: 'peluk dirimu sendiri, kamu sudah hebat.'
    },
    concept: 'Duduk sendirian di sudut ruangan yang tenang sambil memegang gelas hangat.',
    audio: 'Lo-fi Piano Pelan',
    caption: 'Mandiri secara emosional itu proses yang sepi tapi mendewasakan.',
    hashtags: '#fasedewasa #selfreminder #validasi #mandiri #ceritahidup'
  },
  {
    id: 'fd-03',
    category: 'Fase Dewasa',
    tone: 'Realistis & Dewasa',
    single: 'makin bertambah umur,\nlingkaran makin kecil, tapi obrolan makin jujur.',
    pov: {
      hook: 'dulu takut kehilangan banyak teman,',
      body: 'sekarang justru bersyukur cuma sisa dua-tiga orang yang benar-benar tulus.',
      closing: 'sepi sedikit tidak masalah asal damai.'
    },
    concept: 'Suasana warung kopi sederhana atau bangku taman sore hari.',
    audio: 'Akustik Gitar Santai',
    caption: 'Seleksi alam paling sehat di usia dewasa.',
    hashtags: '#fasedewasa #lingkarpertemanan #hidupdewasa #tenang #relatable'
  },
  {
    id: 'fd-04',
    category: 'Fase Dewasa',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'tidak ada yang datang menyelamatkanmu,\nsemua keputusan ada di tanganmu hari ini.',
    pov: {
      hook: 'berhenti menyalahkan keadaan atas hidupmu sekarang.',
      body: 'tanggung jawab penuh memang berat, tapi itu satu-satunya jalan berubah.',
      closing: 'ambil kendali atas hidupmu sendiri.'
    },
    concept: 'Close-up tangan menulis rencana harian di buku catatan.',
    audio: 'Synth Minimalis Gelap',
    caption: 'Fase dewasa dimulai saat kita berhenti mencari kambing hitam.',
    hashtags: '#tamparankeras #fasedewasa #tanggungjawab #mindset #disiplin'
  },
  {
    id: 'fd-05',
    category: 'Fase Dewasa',
    tone: 'Tenang & Validasi',
    single: 'tidak apa-apa belum punya jawaban,\nyang penting hari ini masih mau jalan.',
    pov: {
      hook: 'bingung sama arah hidup lima tahun ke depan?',
      body: 'tidak semua orang punya peta lengkap, banyak yang cuma modal langkah kecil.',
      closing: 'jalan saja dulu, pelan-pelan.'
    },
    concept: 'Langkah kaki menyusuri trotoar di pagi hari yang teduh.',
    audio: 'Ambient Pagi Tenang',
    caption: 'Untuk kamu yang masih sering ragu setiap kali ditanya masa depan.',
    hashtags: '#quarterlifecrisis #fasedewasa #validasi #proseshidup #tenang'
  },
  {
    id: 'fd-06',
    category: 'Fase Dewasa',
    tone: 'Realistis & Dewasa',
    single: 'kemewahan di usia sekarang\nadalah tidur nyenyak tanpa utang pikiran.',
    pov: {
      hook: 'definisi bahagia berubah total setelah dewasa.',
      body: 'bukan lagi pamer pencapaian, tapi pulang ke rumah dengan kepala tenang.',
      closing: 'jaga baik-baik kewarasanmu.'
    },
    concept: 'Lampu kamar temaram dinyalakan saat malam hari.',
    audio: 'Lo-fi Malam Hening',
    caption: 'Ketenangan batin itu mahal harganya.',
    hashtags: '#fasedewasa #hidupsederhana #ketenangan #damai #pulang'
  },
  {
    id: 'fd-07',
    category: 'Fase Dewasa',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'gengsi tidak akan membayarkan tagihanmu,\nkerjakan saja apa yang halal dan ada di depan mata.',
    pov: {
      hook: 'masih malu mulai dari bawah karena takut omongan orang?',
      body: 'orang-orang itu tidak ikut menanggung biaya hidupmu bulan depan.',
      closing: 'turunkan gengsi, naikkan usaha.'
    },
    concept: 'Suasana kerja pagi hari sebelum jalanan ramai.',
    audio: 'Beat Instrumental Tegas',
    caption: 'Hidup jauh lebih ringan setelah kita berhenti memikirkan komentar orang.',
    hashtags: '#realitahidup #fasedewasa #antigengsi #kerjakeras #tamparankeras'
  },
  {
    id: 'fd-08',
    category: 'Fase Dewasa',
    tone: 'Realistis & Dewasa',
    single: 'tidak semua hal harus dimenangkan,\nada yang cukup direlakan supaya hati lega.',
    pov: {
      hook: 'dulu selalu ingin membuktikan diri paling benar,',
      body: 'sekarang lebih memilih diam dan menjaga energi tetap utuh.',
      closing: 'tidak semua perdebatan layak dilayani.'
    },
    concept: 'Awan bergerak pelan dari balik jendela.',
    audio: 'Piano Minimalis Hangat',
    caption: 'Memilih damai daripada sekadar menang argumen.',
    hashtags: '#kedewasaan #fasedewasa #kendalidiri #stoikisme #tenang'
  },
  {
    id: 'fd-09',
    category: 'Fase Dewasa',
    tone: 'Tenang & Validasi',
    single: 'kamu sudah jauh lebih kuat\ndari versi dirimu dua tahun lalu.',
    pov: {
      hook: 'kalau hari ini merasa tertinggal dari orang lain,',
      body: 'coba tengok lagi badai yang sudah berhasil kamu lewati sendirian.',
      closing: 'jangan lupa apresiasi dirimu sendiri.'
    },
    concept: 'Cahaya matahari sore masuk lewat celah jendela.',
    audio: 'Akustik Gitar Lembut',
    caption: 'Jangan terlalu keras menilai prosesmu sendiri.',
    hashtags: '#apresiasidiri #fasedewasa #bertumbuh #validasi #ceritakita'
  },

  // --- KATEGORI 3: JEDA & LELAH ---
  {
    id: 'jl-01',
    category: 'Jeda & Lelah',
    tone: 'Tenang & Validasi',
    single: 'bukan malas,\ncuma lagi di fase mati rasa sama keadaan.',
    pov: {
      hook: 'ada hari di mana bangun tidur saja rasanya berat banget.',
      body: 'bukan tidak punya tujuan, cuma energinya sedang benar-benar habis.',
      closing: 'istirahat dulu, tidak perlu memaksa diri.'
    },
    concept: 'Cahaya sore di dinding kamar atau langit mendung.',
    audio: 'Ambient Hujan Pelan',
    caption: 'Validasi untuk hari-hari di mana kamu cuma ingin diam dan bernapas.',
    hashtags: '#matirasa #jedadanlelah #burnout #validasidiri #istirahat'
  },
  {
    id: 'jl-02',
    category: 'Jeda & Lelah',
    tone: 'Tenang & Validasi',
    single: 'capekmu valid,\nmeski seharian cuma duduk di depan layar.',
    pov: {
      hook: 'lelah pikiran itu sama mengurasnya dengan kerja fisik.',
      body: 'jangan remehkan rasa penatmu hanya karena tidak terlihat berkeringat.',
      closing: 'tutup laptopnya, istirahatkan kepalamu.'
    },
    concept: 'Menutup layar laptop perlahan di sore hari.',
    audio: 'Lo-fi Piano Pelan',
    caption: 'Istirahatlah sebelum tubuhmu yang memaksa berhenti.',
    hashtags: '#burnout #jedadanlelah #kesehatanmental #validasi #selfcare'
  },
  {
    id: 'jl-03',
    category: 'Jeda & Lelah',
    tone: 'Realistis & Dewasa',
    single: 'mesin saja butuh didinginkan,\napalagi kepala yang dipaksa mikir tiap hari.',
    pov: {
      hook: 'kamu bukan robot yang bisa produktif tanpa jeda.',
      body: 'berhenti sebentar bukan berarti kalah dalam perlombaan.',
      closing: 'isi ulang tenagamu, besok lanjut lagi.'
    },
    concept: 'Secangkir teh hangat di samping ponsel dalam mode senyap.',
    audio: 'Ambient Malam Tenang',
    caption: 'Jeda adalah bagian dari perjalanan, bukan tanda menyerah.',
    hashtags: '#jedasejenak #istirahat #jedadanlelah #waras #slowliving'
  },
  {
    id: 'jl-04',
    category: 'Jeda & Lelah',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'kantor bisa cari penggantimu minggu depan,\ntapi keluargamu tidak bisa menggantikanmu.',
    pov: {
      hook: 'masih bangga lembur tiap malam sampai lupa kesehatan?',
      body: 'loyalitas berlebihan tidak akan menyelamatkanmu saat jatuh sakit.',
      closing: 'kerja secukupnya, hidup sewajarnya.'
    },
    concept: 'Lampu gedung perkantoran di malam hari dari kejauhan.',
    audio: 'Piano Gelap Minimalis',
    caption: 'Pengingat keras agar tidak menukar kesehatan demi validasi kerja.',
    hashtags: '#worklifebalance #tamparankeras #jedadanlelah #sehat #realitakerja'
  },
  {
    id: 'jl-05',
    category: 'Jeda & Lelah',
    tone: 'Tenang & Validasi',
    single: 'hari ini tidak perlu luar biasa,\ncukup bertahan sampai malam sudah bagus.',
    pov: {
      hook: 'kalau baterai energimu hari ini cuma sisa sepuluh persen,',
      body: 'pakai mode hemat daya. kerjakan yang paling penting saja.',
      closing: 'kamu tetap berharga meski hari ini berjalan pelan.'
    },
    concept: 'Menuangkan air putih ke gelas kaca di pagi hari.',
    audio: 'Akustik Fingerstyle Pelan',
    caption: 'Turunkan standar hari ini: cukup selamat dan tetap waras.',
    hashtags: '#modehematdaya #jedadanlelah #tenang #selfreminder #validasi'
  },
  {
    id: 'jl-06',
    category: 'Jeda & Lelah',
    tone: 'Realistis & Dewasa',
    single: 'obat capek paling ampuh\nkadang cuma mematikan notifikasi selama dua jam.',
    pov: {
      hook: 'sudah libur tapi kepala masih terasa penuh?',
      body: 'mungkin karena jarimu masih terus menggulir masalah orang lain di layar.',
      closing: 'puasa informasi sebentar, biarkan kepalamu hening.'
    },
    concept: 'Duduk di teras rumah melihat pepohonan tanpa memegang HP.',
    audio: 'Suara Angin & Alam',
    caption: 'Hening dua jam saja efeknya jauh lebih lega dari tidur seharian.',
    hashtags: '#detoksdigital #hening #jedadanlelah #istirahat #pikiran'
  },
  {
    id: 'jl-07',
    category: 'Jeda & Lelah',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'rebahan sambil mikirin kerjaan itu bukan istirahat,\ncuma memindahkan stres dari kursi ke kasur.',
    pov: {
      hook: 'kenapa bangun tidur badan masih terasa remuk?',
      body: 'karena sebelum merem, otakmu masih dipaksa rapat sendirian.',
      closing: 'tinggalkan urusan kerja di luar pintu kamar.'
    },
    concept: 'Menutup buku catatan lalu mematikan lampu meja.',
    audio: 'Lo-fi Malam Pelan',
    caption: 'Istirahatkan juga pikiranmu, bukan cuma badanmu.',
    hashtags: '#overthinking #jedadanlelah #tidur #kebiasaanbaik #tamparankeras'
  },
  {
    id: 'jl-08',
    category: 'Jeda & Lelah',
    tone: 'Tenang & Validasi',
    single: 'menolak ajakan keluar karena butuh sendiri\nitu bukan sombong, cuma menjaga energi.',
    pov: {
      hook: 'tidak semua akhir pekan harus diisi keramaian.',
      body: 'kamu berhak mengisi ulang tangki energimu di kamar sendirian.',
      closing: 'nikmati waktumu tanpa perlu merasa bersalah.'
    },
    concept: 'Sudut kamar nyaman dengan cahaya lampu kuning hangat.',
    audio: 'Lo-fi Rainy Day',
    caption: 'Mengisi ulang energi sosial itu kebutuhan, bukan keegoisan.',
    hashtags: '#metime #jedadanlelah #energipositif #tenang #batasandiri'
  },
  {
    id: 'jl-09',
    category: 'Jeda & Lelah',
    tone: 'Realistis & Dewasa',
    single: 'lelah itu bukan tanda kamu lemah,\ntapi bukti kalau selama ini kamu benar-benar berjuang.',
    pov: {
      hook: 'rasa capek muncul karena kamu sedang mendaki,',
      body: 'bukan karena kamu diam di tempat tanpa melakukan apa-apa.',
      closing: 'duduk sebentar di pos peristirahatan, jangan turun gunung.'
    },
    concept: 'Pemandangan jalan menanjak dengan cahaya matahari sore.',
    audio: 'Instrumental String Pelan',
    caption: 'Berhenti sebentar untuk bernapas, bukan berhenti selamanya.',
    hashtags: '#proses #jedadanlelah #bertahan #semangatpelan #refleksi'
  },

  // --- KATEGORI 4: RELASI & BATASAN ---
  {
    id: 'rb-01',
    category: 'Relasi & Batasan',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'coba berhenti memulai chat seminggu,\ndi situ kamu tahu posisimu sebenarnya.',
    pov: {
      hook: 'jangan tertipu sama balasan ramah tapi tidak pernah memulai.',
      body: 'kepedulian yang tulus selalu berjalan dua arah.',
      closing: 'simpan tenagamu untuk yang juga mau melangkah.'
    },
    concept: 'Ponsel diletakkan telungkup di atas meja kayu.',
    audio: 'Lo-fi Beat Gelap',
    caption: 'Berhenti mengejar pintu yang dikunci dari dalam.',
    hashtags: '#relasidanbatasan #tamparankeras #komunikasi #hargadiri #sadarDiri'
  },
  {
    id: 'rb-02',
    category: 'Relasi & Batasan',
    tone: 'Tenang & Validasi',
    single: 'menjaga jarak dari yang menguras energi\nadalah bentuk menjaga kewarasan sendiri.',
    pov: {
      hook: 'pernah merasa capek banget tiap habis ketemu orang tertentu?',
      body: 'itu tanda batasanmu sedang dilanggar terus-menerus.',
      closing: 'kamu berhak mundur selangkah demi ketenanganmu.'
    },
    concept: 'Berjalan menjauh di trotoar kota yang sepi.',
    audio: 'Piano Minimalis Hangat',
    caption: 'Batasan yang sehat bukan tembok permusuhan, tapi pagar pelindung.',
    hashtags: '#boundaries #batasandiri #relasidanbatasan #waras #kesehatanmental'
  },
  {
    id: 'rb-03',
    category: 'Relasi & Batasan',
    tone: 'Realistis & Dewasa',
    single: 'tidak semua orang harus paham alasanmu,\ncukup kamu yang tahu batas kemampuanmu.',
    pov: {
      hook: 'capek menjelaskan pilihan hidup ke orang yang berniat salah paham?',
      body: 'berhenti membela diri. orang yang tepat tidak butuh penjelasan panjang.',
      closing: 'hemat suaramu untuk hal yang lebih penting.'
    },
    concept: 'Pemandangan danau tenang atau langit pagi berkabut.',
    audio: 'Ambient Alam Pelan',
    caption: 'Ketenangan datang saat kita berhenti meyakinkan semua orang.',
    hashtags: '#ketenangan #relasidanbatasan #fokusdiri #dewasa #hidupdamai'
  },
  {
    id: 'rb-04',
    category: 'Relasi & Batasan',
    tone: 'Realistis & Dewasa',
    single: 'berteman lama bukan alasan\nuntuk terus memaklumi sikap yang merendahkan.',
    pov: {
      hook: 'sering sungkan menegur karena merasa sudah kenal lama?',
      body: 'hubungan yang sehat justru berani saling jujur saat ada batas terlewati.',
      closing: 'hargai dirimu sama besarnya seperti kamu menghargai mereka.'
    },
    concept: 'Menutup buku catatan dengan tenang di atas meja.',
    audio: 'Akustik Gitar Netral',
    caption: 'Durasi perkenalan tidak otomatis menjamin rasa hormat.',
    hashtags: '#pertemanan #batasandiri #relasidanbatasan #hargadiri #dewasa'
  },
  {
    id: 'rb-05',
    category: 'Relasi & Batasan',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'sikapnya yang menggantung\nsebenarnya sudah merupakan jawaban yang paling jelas.',
    pov: {
      hook: 'masih bingung sama sikapnya yang kadang hangat kadang hilang?',
      body: 'kalau dia memang menginginkanmu, kamu tidak akan dibuat bingung.',
      closing: 'ambil keputusanmu sendiri, jangan tunggu dia.'
    },
    concept: 'Bayangan langkah kaki di aspal basah setelah hujan.',
    audio: 'Cello Minimalis',
    caption: 'Ketidakjelasan adalah penolakan yang disamarkan.',
    hashtags: '#kejelasan #relasidanbatasan #tamparankeras #realita #sadarDiri'
  },
  {
    id: 'rb-06',
    category: 'Relasi & Batasan',
    tone: 'Tenang & Validasi',
    single: 'belajar bilang "tidak"\ntanpa merasa perlu mengarang alasan panjang.',
    pov: {
      hook: 'sering mengiyakan hal yang sebenarnya bikin kamu terbebani?',
      body: 'menjaga waktumu sendiri bukan berarti kamu jahat.',
      closing: 'kata "tidak" adalah kalimat yang utuh.'
    },
    concept: 'Secangkir kopi di meja kerja dengan suasana tenang.',
    audio: 'Jazz Piano Pelan',
    caption: 'Berhenti menyenangkan semua orang dengan mengorbankan diri sendiri.',
    hashtags: '#peoplepleaser #batasandiri #relasidanbatasan #selfrespect #tenang'
  },
  {
    id: 'rb-07',
    category: 'Relasi & Batasan',
    tone: 'Realistis & Dewasa',
    single: 'komunikasi sehat itu\nmendengar untuk mengerti, bukan menunggu giliran bicara.',
    pov: {
      hook: 'banyak salah paham terjadi bukan karena kurang bicara,',
      body: 'tapi karena masing-masing sibuk menyiapkan pembelaan.',
      closing: 'dengarkan dulu sampai selesai baru merespons.'
    },
    concept: 'Dua cangkir minuman hangat di meja kayu.',
    audio: 'Piano Hangat',
    caption: 'Kunci hubungan yang awet ada di telinga yang mau mendengar.',
    hashtags: '#komunikasi #relasidanbatasan #hubungansehat #dewasa #pasangan'
  },
  {
    id: 'rb-08',
    category: 'Relasi & Batasan',
    tone: 'Tenang & Validasi',
    single: 'tidak masalah dianggap berubah,\nkalau perubahannya bikin hidupmu jauh lebih tenang.',
    pov: {
      hook: 'orang yang dulu sering memanfaatkanmu pasti bilang kamu berubah.',
      body: 'padahal kamu cuma baru sadar cara menghargai dirimu sendiri.',
      closing: 'terus pertahankan batasan sehatmu.'
    },
    concept: 'Cahaya pagi masuk ke ruangan yang rapi.',
    audio: 'Lo-fi Pagi Cerah',
    caption: 'Berubah menjadi lebih tegas itu bagian dari bertumbuh.',
    hashtags: '#bertumbuh #relasidanbatasan #batasandiri #validasi #tenang'
  },
  {
    id: 'rb-09',
    category: 'Relasi & Batasan',
    tone: 'Realistis & Dewasa',
    single: 'tidak semua perpisahan butuh pertengkaran,\nkadang cuma frekuensi obrolan yang sudah tidak sama.',
    pov: {
      hook: 'dulu kupikir pertemanan berakhir karena ada konflik besar.',
      body: 'ternyata sering kali cuma karena masing-masing tumbuh ke arah berbeda.',
      closing: 'doakan yang baik, jalan masing-masing.'
    },
    concept: 'Dua kursi kosong di sudut kafe yang sepi.',
    audio: 'Akustik Gitar Melankolis',
    caption: 'Tumbuh ke arah yang berbeda itu hal yang wajar.',
    hashtags: '#pertemanan #relasidanbatasan #kedewasaan #ceritahidup #relatable'
  },

  // --- KATEGORI 5: MONOLOG MALAM ---
  {
    id: 'mm-01',
    category: 'Monolog Malam',
    tone: 'Tenang & Validasi',
    single: 'jam sebelas malam bukan waktu yang tepat\nuntuk menilai seluruh hidupmu.',
    pov: {
      hook: 'kenapa semua penyesalan muncul pas lampu kamar dimatikan?',
      body: 'karena otak yang lelah cenderung membesar-besarkan masalah kecil.',
      closing: 'tidur dulu, besok pagi semuanya terasa lebih masuk akal.'
    },
    concept: 'Lampu kamar redup dengan cahaya tipis dari luar jendela.',
    audio: 'Ambient Hujan Malam',
    caption: 'Jangan percaya pikiran negatif yang datang lewat jam 10 malam.',
    hashtags: '#monologmalam #overthinking #tidur #tenangsejenak #malam'
  },
  {
    id: 'mm-02',
    category: 'Monolog Malam',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'mengulang kejadian lama di kepala sebelum tidur\ntidak akan mengubah ending-nya.',
    pov: {
      hook: 'masih memikirkan obrolan yang terjadi bertahun-tahun lalu?',
      body: 'orang-orang di kejadian itu sudah tidur nyenyak, kamu masih menyiksa diri.',
      closing: 'maafkan dirimu yang dulu belum tahu apa-apa.'
    },
    concept: 'Jam digital di meja nakas menunjukkan tengah malam.',
    audio: 'Minimalist Piano Gelap',
    caption: 'Berhenti memutar film lama di kepala setiap malam.',
    hashtags: '#overthinking #monologmalam #masalalu #tamparankeras #berdamai'
  },
  {
    id: 'mm-03',
    category: 'Monolog Malam',
    tone: 'Realistis & Dewasa',
    single: 'hari ini mungkin belum sempurna,\ntapi setidaknya kamu sudah berusaha sampai malam.',
    pov: {
      hook: 'sebelum tidur malam ini, sebut satu hal kecil yang berjalan baik.',
      body: 'bangun tepat waktu, sabar di jalan, atau selesai makan siang.',
      closing: 'terima kasih sudah bertahan satu hari lagi.'
    },
    concept: 'Menulis satu baris jurnal di buku sebelum mematikan lampu.',
    audio: 'Lo-fi Piano Malam',
    caption: 'Evaluasi malam yang sehat: akui kurangnya, rayakan bertahannya.',
    hashtags: '#evaluasidiri #monologmalam #bersyukur #jurnalmalam #hariini'
  },
  {
    id: 'mm-04',
    category: 'Monolog Malam',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'letakkan ponselmu,\nmenggulir layar sampai jam dua pagi tidak menjawab rasa hampa.',
    pov: {
      hook: 'tidak ngantuk, atau sebenarnya cuma takut sendirian sama pikiranmu?',
      body: 'layar HP cuma pengalih perhatian yang bikin besok pagi makin berat.',
      closing: 'matikan layar, pejamkan mata.'
    },
    concept: 'Layar ponsel dimatikan hingga menjadi hitam pekat.',
    audio: 'Synth Malam Pelan',
    caption: 'Begadang tanpa tujuan cuma menumpuk utang lelah untuk besok.',
    hashtags: '#insomnia #monologmalam #tidurcepat #sadarDiri #malamhari'
  },
  {
    id: 'mm-05',
    category: 'Monolog Malam',
    tone: 'Tenang & Validasi',
    single: 'tidak apa-apa kalau hari ini sempat salah langkah,\nbesok masih ada halaman baru.',
    pov: {
      hook: 'merasa gagal jadi versi terbaik hari ini?',
      body: 'manusia memang tempatnya luput, yang penting besok mau perbaiki.',
      closing: 'maafkan dirimu malam ini, selamat istirahat.'
    },
    concept: 'Segelas air hangat di meja samping tempat tidur.',
    audio: 'Akustik Malam Pelan',
    caption: 'Belajar memaafkan diri sendiri sebelum memejamkan mata.',
    hashtags: '#maafkandiri #monologmalam #tenang #malam #selfcompassion'
  },
  {
    id: 'mm-06',
    category: 'Monolog Malam',
    tone: 'Realistis & Dewasa',
    single: 'sepinya malam sering bikin sadar:\nyang kita butuhkan cuma hati yang lapang.',
    pov: {
      hook: 'setelah keramaian siang hari mereda,',
      body: 'banyak hal yang dikejar mati-matian ternyata tidak sepenting itu.',
      closing: 'sederhanakan keinginanmu, lapangkan hatimu.'
    },
    concept: 'Pemandangan jalanan sepi di bawah lampu jalan kuning.',
    audio: 'Ambient Kota Malam',
    caption: 'Malam selalu punya cara jujur menyaring mana yang benar-benar penting.',
    hashtags: '#monologmalam #refleksimalam #hidupsederhana #hening #renungan'
  },
  {
    id: 'mm-07',
    category: 'Monolog Malam',
    tone: 'Tenang & Validasi',
    single: 'doa-doa pelan sebelum tidur\nsedang bekerja dengan caranya sendiri.',
    pov: {
      hook: 'untuk hal-hal baik yang belum tercapai tahun ini,',
      body: 'semoga semesta sedang menyiapkan waktu paling tepat untukmu.',
      closing: 'selamat istirahat, pejuang harian.'
    },
    concept: 'Siluet jendela kamar dengan langit malam yang tenang.',
    audio: 'Piano Lembut & Hangat',
    caption: 'Menutup hari dengan harapan yang tenang tanpa tergesa-gesa.',
    hashtags: '#doa #monologmalam #harapan #selamatmalam #ketenangan'
  },
  {
    id: 'mm-08',
    category: 'Monolog Malam',
    tone: 'Realistis & Dewasa',
    single: 'kadang kita tidak butuh saran siapa-siapa,\ncuma butuh duduk diam dan jujur sama diri sendiri.',
    pov: {
      hook: 'terlalu sering dengar pendapat orang bikin lupa suara sendiri.',
      body: 'malam ini tanya ke dirimu: apa yang sebenarnya paling kamu butuhkan?',
      closing: 'jawab dengan jujur tanpa takut dihakimi.'
    },
    concept: 'Duduk santai di sudut kamar dengan cahaya lampu meja.',
    audio: 'Lo-fi Instrumental Hening',
    caption: 'Percakapan paling jujur selalu terjadi saat suasana mulai sepi.',
    hashtags: '#jujurpadadiri #monologmalam #introspeksi #tenang #pikiran'
  },
  {
    id: 'mm-09',
    category: 'Monolog Malam',
    tone: 'Realistis & Dewasa',
    single: 'penyesalan kecil hari ini adalah pelajaran besok,\nbukan beban untuk dipikul selamanya.',
    pov: {
      hook: 'ada ucapan keliru atau kerjaan kurang maksimal tadi siang?',
      body: 'catat pelajarannya, tapi jangan bawa rasa bersalahnya ke kasur.',
      closing: 'besok kita perbaiki pelan-pelan.'
    },
    concept: 'Menutup buku harian lalu mematikan lampu kamar.',
    audio: 'Akustik Gitar Pelan',
    caption: 'Belajar dari hari ini tanpa memenjarakan diri di dalamnya.',
    hashtags: '#evaluasi #monologmalam #bertumbuh #malamhari #refleksi'
  },

  // --- KATEGORI 6: PROGRES PELAN ---
  {
    id: 'pp-01',
    category: 'Progres Pelan',
    tone: 'Realistis & Dewasa',
    single: 'progres pelan tetap progres,\nyang bahaya itu berhenti karena merasa tertinggal.',
    pov: {
      hook: 'kelihatannya memang belum ada hasil besar bulan ini.',
      body: 'tapi kebiasaan kecilmu sedang diam-diam mengubah fondasi hidup.',
      closing: 'teruskan saja, jangan putus rantai konsistensinya.'
    },
    concept: 'Close-up tangan menulis atau mengetik rutin di meja kerja.',
    audio: 'Lo-fi Beat Konsisten',
    caption: 'Nggak perlu cepat, yang penting arahnya benar dan tidak berhenti.',
    hashtags: '#progrespelan #konsistensi #proses #bertumbuh #kebiasaanbaik'
  },
  {
    id: 'pp-02',
    category: 'Progres Pelan',
    tone: 'Tenang & Validasi',
    single: 'tidak perlu diumumkan ke semua orang,\nbiarkan hasilnya yang pelan-pelan bicara.',
    pov: {
      hook: 'kerja dalam diam itu rasanya memang sepi.',
      body: 'tapi di ruang sepi itu fokusmu tajam tanpa gangguan komentar orang.',
      closing: 'nikmati proses membangun di balik layar.'
    },
    concept: 'Suasana kerja pagi hari sebelum orang lain bangun.',
    audio: 'Piano Instrumental Fokus',
    caption: 'Bekerja dalam senyap, biar hasil yang membuat gaduh.',
    hashtags: '#kerjadalamdiam #progrespelan #fokus #proses #selfimprovement'
  },
  {
    id: 'pp-03',
    category: 'Progres Pelan',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'kamu meremehkan langkah kecil\nkarena terlalu terobsesi sama hasil instan.',
    pov: {
      hook: 'bosan melakukan hal yang sama tiap hari tanpa hasil cepat?',
      body: 'di titik bosan itulah bedanya orang yang berhasil dan yang menyerah.',
      closing: 'tahan bosannya, selesaikan porsimu hari ini.'
    },
    concept: 'Tumpukan buku catatan yang terisi penuh.',
    audio: 'Minimalist Beat Tegas',
    caption: 'Konsistensi itu memang membosankan, tapi hasilnya tidak pernah bohong.',
    hashtags: '#disiplin #progrespelan #konsisten #tamparankeras #proses'
  },
  {
    id: 'pp-04',
    category: 'Progres Pelan',
    tone: 'Tenang & Validasi',
    single: 'bunga di taman saja\ntidak mekar di minggu yang bersamaan.',
    pov: {
      hook: 'lihat teman sebaya sudah punya ini-itu sementara kamu masih merintis?',
      body: 'jalur lari kalian berbeda. kamu sedang menguatkan akar sebelum tumbuh tinggi.',
      closing: 'fokus sirami tanamanmu sendiri.'
    },
    concept: 'Tanaman hijau kecil di pot dekat jendela terkena cahaya pagi.',
    audio: 'Akustik Gitar Hangat',
    caption: 'Setiap orang punya zona waktunya masing-masing.',
    hashtags: '#zonawaktu #progrespelan #bertumbuhpelan #validasi #proseshidup'
  },
  {
    id: 'pp-05',
    category: 'Progres Pelan',
    tone: 'Realistis & Dewasa',
    single: 'mulai dari nol bukan berarti gagal,\ntapi memulai lagi dengan pengalaman yang lebih matang.',
    pov: {
      hook: 'terpaksa mengulang dari awal lagi di usia sekarang?',
      body: 'kamu tidak mulai dari kosong, kamu sudah tahu lubang mana yang harus dihindari.',
      closing: 'langkahmu kali ini jauh lebih terukur.'
    },
    concept: 'Halaman buku kosong yang mulai ditulis dengan pulpen.',
    audio: 'Piano Hangat & Optimis',
    caption: 'Mengulang dari awal dengan kepala yang jauh lebih bijak.',
    hashtags: '#mulaidarinol #progrespelan #pengalaman #bangkit #proses'
  },
  {
    id: 'pp-06',
    category: 'Progres Pelan',
    tone: 'Menampar (Blunt/To-the-Point)',
    single: 'berhenti menunggu motivasi datang,\nbergerak dulu, motivasi menyusul belakangan.',
    pov: {
      hook: 'menunggu mood bagus buat mulai kerja atau olahraga?',
      body: 'mood tidak bisa diandalkan. disiplin yang menggerakkanmu saat malas.',
      closing: 'mulai saja lima menit pertama sekarang.'
    },
    concept: 'Tangan menekan tombol mulai pada timer atau membuka laptop.',
    audio: 'Beat Instrumental Fokus',
    caption: 'Aksi menciptakan motivasi, bukan sebaliknya.',
    hashtags: '#mulaiAjaDulu #progrespelan #disiplin #antimalas #produktivitas'
  },
  {
    id: 'pp-07',
    category: 'Progres Pelan',
    tone: 'Tenang & Validasi',
    single: 'tidak masalah langkahmu hari ini cuma setengah jengkal,\nyang penting arahnya masih benar.',
    pov: {
      hook: 'kecepatan tidak ada gunanya kalau arahnya keliru.',
      body: 'lebih baik pelan di jalurmu sendiri daripada berlari di jalur orang lain.',
      closing: 'jaga ritmemu, kamu sedang menuju ke sana.'
    },
    concept: 'Langkah kaki santai di jalan setapak yang teduh.',
    audio: 'Ambient Alam & Gitar',
    caption: 'Arah selalu lebih menentukan daripada kecepatan.',
    hashtags: '#arahhidup #progrespelan #tenang #konsisten #hidupbermakna'
  },
  {
    id: 'pp-08',
    category: 'Progres Pelan',
    tone: 'Realistis & Dewasa',
    single: 'hari ini cukup satu persen lebih baik dari kemarin,\ntidak perlu mengalahkan siapa-siapa.',
    pov: {
      hook: 'kompetisi paling sehat adalah melawan rasa malasmu kemarin.',
      body: 'baca lima halaman atau jalan kaki sebentar saja sudah termasuk menang.',
      closing: 'rayakan langkah kecil itu.'
    },
    concept: 'Sepatu olahraga di depan pintu atau buku terbuka.',
    audio: 'Lo-fi Pagi Cerah',
    caption: 'Kemenangan kecil yang diulang tiap hari akan jadi perubahan besar.',
    hashtags: '#langkahkecil #progrespelan #konsistensi #selfgrowth #kebiasaan'
  },
  {
    id: 'pp-09',
    category: 'Progres Pelan',
    tone: 'Tenang & Validasi',
    single: 'kamu sudah melewati hari-hari\nyang dulu kamu kira tidak akan sanggup kamu lewati.',
    pov: {
      hook: 'saat ragu sama kemampuanmu sendiri hari ini,',
      body: 'ingat lagi titik terendah yang berhasil kamu lewati sendirian dulu.',
      closing: 'kamu jauh lebih tangguh dari yang kamu kira.'
    },
    concept: 'Cahaya matahari pagi masuk lewat celah jendela kamar.',
    audio: 'String & Piano Lembut',
    caption: 'Bukti nyata kamu kuat adalah kamu masih bertahan sampai hari ini.',
    hashtags: '#tangguh #progrespelan #validasidiri #bertahan #ceritahidup'
  }
];

/* ==========================================================================
   2. STATE & STORAGE MANAGEMENT
   ========================================================================== */
const state = {
  theme: 'aurora',
  category: 'Semua',
  tone: 'Semua',
  format: 'tunggal',
  lowercase: true,
  slang: true,
  skipped: new Set(),
  usedIds: new Set(),
  history: [],
  customItems: [],
  activeCards: [],
  apiKey: '',
  provider: 'gemini',   // gemini | openai (kompatibel OpenAI: Groq, OpenRouter, dll.)
  oaBase: '',
  oaKey: '',
  oaModel: '',
  apiStatus: 'off',      // off | unchecked | checking | ok | error
  apiStatusMsg: '',
  apiCheckedAt: null,
  overlayConfig: {
    text: '',
    font: 'Plus Jakarta Sans',
    size: 46,
    align: 'center',
    fill: 'solid:#FFFFFF',
    shadow: true
  }
};

function applyTheme(themeName) {
  state.theme = themeName || 'aurora';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);

  document.querySelectorAll('#themeSwitcher .theme-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.themeVal === state.theme);
  });
}

function loadState() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'aurora';
    applyTheme(savedTheme);

    const savedUsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.USED_IDS) || '[]');
    state.usedIds = new Set(savedUsed);

    const savedHistory = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
    state.history = Array.isArray(savedHistory) ? savedHistory : [];

    const savedCustom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ITEMS) || '[]');
    state.customItems = Array.isArray(savedCustom) ? savedCustom : [];

    state.apiKey = localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
    state.provider = localStorage.getItem(STORAGE_KEYS.PROVIDER) === 'openai' ? 'openai' : 'gemini';
    state.oaBase = localStorage.getItem(STORAGE_KEYS.OA_BASE) || '';
    state.oaKey = localStorage.getItem(STORAGE_KEYS.OA_KEY) || '';
    state.oaModel = localStorage.getItem(STORAGE_KEYS.OA_MODEL) || '';
    state.slang = localStorage.getItem(STORAGE_KEYS.SLANG) !== '0';
  } catch (err) {
    console.warn('Gagal memuat localStorage:', err);
  }
}

function saveUsedIds() {
  localStorage.setItem(STORAGE_KEYS.USED_IDS, JSON.stringify([...state.usedIds]));
}

function saveHistory() {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history.slice(0, 15)));
}

function saveCustomItems() {
  localStorage.setItem(STORAGE_KEYS.CUSTOM_ITEMS, JSON.stringify(state.customItems.slice(0, 200)));
}

function getAllDatabase() {
  return [...state.customItems, ...INITIAL_DATABASE];
}

/* ==========================================================================
   3. SMART PHRASE COMBINER ENGINE + GEMINI API
   ========================================================================== */
const MICRO_TEMPLATES = {
  'Tenang & Validasi': {
    singles: [
      'tidak apa-apa kalau soal {kw},\nlangkahmu hari ini terasa lebih pelan.',
      'wajar kalau urusan {kw}\nbikin kepalamu terasa penuh malam ini.',
      'soal {kw},\nkamu tidak wajib membereskannya dalam satu malam.',
      'di tengah fase {kw},\ningat bahwa bertahan sampai hari ini sudah hebat.'
    ],
    povs: [
      {
        hook: 'lagi kepikiran berat soal {kw}?',
        body: 'tidak apa-apa kalau butuh waktu lebih lama untuk mencerna semuanya.',
        closing: 'pelan-pelan saja, kamu tidak harus selalu kuat.'
      },
      {
        hook: 'kalau {kw} bikin harimu terasa berat,',
        body: 'turunkan dulu ekspektasi ke dirimu sendiri malam ini.',
        closing: 'istirahat sebentar, besok lanjut lagi.'
      }
    ],
    concept: 'Video POV suasana tenang di dekat jendela atau jalanan berkabut.',
    audio: 'Lo-fi Piano Pelan'
  },
  'Realistis & Dewasa': {
    singles: [
      'bukan {kw} yang paling mudah,\ntapi dari sini aku belajar banyak hal.',
      'makin dewasa sadar soal {kw},\ntidak semua hal bisa kita kendalikan.',
      'belajar berdamai dengan {kw},\nsupaya kepala tetap waras menjalani hari.',
      'pada akhirnya soal {kw},\nyang dicari cuma hati yang lebih lapang.'
    ],
    povs: [
      {
        hook: 'kenyataan soal {kw} sering meleset dari rencana.',
        body: 'tapi justru dari situ kita belajar mana yang benar-benar penting.',
        closing: 'fokus saja pada hal yang bisa dikendalikan.'
      },
      {
        hook: 'makin dewasa cara menyikapi {kw} ikut berubah.',
        body: 'tidak lagi mencari validasi, cukup menjaga ketenangan diri.',
        closing: 'terima prosesnya, rapikan satu per satu.'
      }
    ],
    concept: 'Shot minimalis pemandangan dari kendaraan atau meja kerja sepi.',
    audio: 'Akustik Gitar Hangat'
  },
  'Menampar (Blunt/To-the-Point)': {
    singles: [
      'terus mengeluhkan {kw}\ntidak akan mengubah apa pun kalau polamu masih sama.',
      'berhenti mencari alasan soal {kw},\nambil keputusanmu hari ini.',
      'soal {kw},\ntidak ada yang datang membereskannya selain dirimu sendiri.',
      'jangan biarkan urusan {kw}\nmenyita energi untuk hal yang tidak pasti.'
    ],
    povs: [
      {
        hook: 'masih terus menunda membereskan soal {kw}?',
        body: 'semakin lama dihindari, semakin berat beban yang ditanggung.',
        closing: 'selesaikan atau tinggalkan hari ini.'
      },
      {
        hook: 'kenyataan pahit tentang {kw}:',
        body: 'keadaan tidak berubah hanya karena kamu berharap semuanya membaik sendiri.',
        closing: 'ubah kebiasaanmu mulai sekarang.'
      }
    ],
    concept: 'Close-up ponsel terkunci atau buku catatan di meja kayu.',
    audio: 'Minimalist Beat Tegas'
  }
};

/* --------------------------------------------------------------------------
   3a. UTILITAS UMUM, GAYA BAHASA (BAKU -> GAUL), FORMAT KONTEN
   -------------------------------------------------------------------------- */
const CATEGORIES = [...new Set(INITIAL_DATABASE.map(i => i.category))];
const TONES = [...new Set(INITIAL_DATABASE.map(i => i.tone))];
const randFrom = arr => arr[Math.floor(Math.random() * arr.length)];

// Mengubah kata baku jadi bahasa sehari-hari saat ditampilkan (data asli tidak berubah)
const SLANG_MAP = [
  [/\btidak apa-apa\b/gi, 'gapapa'],
  [/\btidak\b/gi, 'gak'],
  [/\bsudah\b/gi, 'udah'],
  [/\bsaja\b/gi, 'aja'],
  [/\bhanya\b/gi, 'cuma'],
  [/\bsekadar\b/gi, 'cuma'],
  [/\bsedang\b/gi, 'lagi'],
  [/\bmemang\b/gi, 'emang'],
  [/\bkalau\b/gi, 'kalo'],
  [/\bseperti\b/gi, 'kayak'],
  [/\bbagaimana\b/gi, 'gimana'],
  [/\bmengapa\b/gi, 'kenapa'],
  [/\bingin\b/gi, 'pengen'],
  [/\bbenar-benar\b/gi, 'beneran'],
  [/\btahu\b/gi, 'tau'],
  [/\bsebentar\b/gi, 'bentar'],
  [/\bsedikit\b/gi, 'dikit'],
  [/\bmalas\b/gi, 'males'],
  [/\blelah\b/gi, 'capek'],
  [/\bsebenarnya\b/gi, 'sebenernya'],
  [/\bterima kasih\b/gi, 'makasih']
];

function slangify(str) {
  if (!state.slang || !str) return str;
  let out = str;
  for (const [re, rep] of SLANG_MAP) out = out.replace(re, rep);
  return out;
}

const KIND_LABEL = { list: 'Tanda-tanda', poll: 'Polling', chat: 'Chat' };

/* --------------------------------------------------------------------------
   3b. HASHTAG & CAPTION PER PLATFORM (IG vs TIKTOK)
   -------------------------------------------------------------------------- */
// Tag niche yang benar-benar dipakai orang untuk mencari/mengelompokkan konten
const CATEGORY_TAGS = {
  'Cinta & Patah Hati': { ig: ['patahhati', 'moveon', 'galau'], tt: ['galau', 'patahhati', 'moveon'] },
  'Fase Dewasa': { ig: ['quarterlifecrisis', 'fasedewasa', 'selfgrowth'], tt: ['quarterlifecrisis', 'fasedewasa', 'relatable'] },
  'Jeda & Lelah': { ig: ['burnout', 'healing', 'mentalhealth'], tt: ['burnout', 'capek', 'healing'] },
  'Relasi & Batasan': { ig: ['boundaries', 'selfrespect', 'redflag'], tt: ['boundaries', 'redflag', 'relatable'] },
  'Monolog Malam': { ig: ['overthinking', 'malamhari', 'selfreminder'], tt: ['overthinking', 'malam', 'galau'] },
  'Progres Pelan': { ig: ['konsistensi', 'selfgrowth', 'progress'], tt: ['konsistensi', 'selfimprovement', 'motivasi'] }
};

// Tag buatan sendiri / terlalu umum yang nyaris tidak membantu algoritma
const DEAD_TAGS = new Set([
  'cintadanpatahhati', 'jedadanlelah', 'relasidanbatasan', 'fypindonesia', 'reelsindonesia',
  'catatankecil', 'ceritakita', 'ceritahati', 'ceritahidup', 'tenang', 'dewasa', 'hubungan',
  'monolog', 'pikiran', 'hidup', 'hariini', 'proses', 'realita'
]);

const IG_CTA = [
  'save dulu buat dibaca pas lagi butuh.',
  'kirim ke orang yang perlu denger ini.',
  'save & share kalau kamu relate.'
];
const TT_CTA = [
  'tag temen yang lagi ngalamin ini.',
  'relate gak? komen ya.',
  'mau lanjut? komen "lanjut".'
];

function normTag(t) {
  return String(t).toLowerCase().replace(/[^a-z0-9]/g, '');
}

function normTags(input) {
  if (typeof input === 'string') input = input.split(/\s+/);
  if (!Array.isArray(input)) return [];
  return [...new Set(input.map(normTag).filter(Boolean))];
}

function getPlatformTags(item) {
  const cat = CATEGORY_TAGS[item.category] || { ig: ['refleksi'], tt: ['relatable'] };
  const own = normTags(item.hashtags || '').filter(
    t => !DEAD_TAGS.has(t) && !cat.ig.includes(t) && !cat.tt.includes(t) && t !== 'fyp'
  );
  const derivedIg = [...new Set([...cat.ig.slice(0, 2), ...own.slice(0, 1), 'katakata', 'relatable'])];
  const derivedTt = [...new Set(['fyp', ...cat.tt.slice(0, 2), ...own.slice(0, 1), 'relatable'])];

  const fromIg = item.tags ? normTags(item.tags.ig) : [];
  const fromTt = item.tags ? normTags(item.tags.tt) : [];
  const ig = (fromIg.length ? fromIg : derivedIg).slice(0, 5);
  const tt = (fromTt.length ? fromTt : derivedTt).slice(0, 5);

  return {
    ig: ig.map(t => '#' + t).join(' '),
    tt: tt.map(t => '#' + t).join(' ')
  };
}

function getCaptionPreview(item) {
  if (item.caption && typeof item.caption === 'object') return item.caption.ig || item.caption.tt || '';
  return slangify(item.caption || '');
}

function getCaption(item, platform) {
  if (item.caption && typeof item.caption === 'object') {
    return item.caption[platform] || item.caption.ig || item.caption.tt || '';
  }
  const base = slangify(item.caption || '');
  return `${base} ${randFrom(platform === 'ig' ? IG_CTA : TT_CTA)}`.trim();
}

function buildPack(item, platform, mainText) {
  return `${mainText}\n\n---\n${getCaption(item, platform)}\n\n${getPlatformTags(item)[platform]}`;
}

/* --------------------------------------------------------------------------
   3c. TEMPLATE FORMAT BARU (OFFLINE): TANDA-TANDA, POLLING, CHAT
   -------------------------------------------------------------------------- */
const MICRO_KINDS = {
  list: {
    'Tenang & Validasi': [
      'tanda kamu lagi butuh jeda soal {kw}:\n• gampang kepikiran tiap malam\n• hal kecil jadi kerasa berat\n• pengen sendiri tapi gak tau kenapa\n\nitu valid. istirahat dulu.',
      'hal yang boleh kamu lakuin soal {kw}:\n• gak langsung beres hari ini\n• nangis dulu kalau perlu\n• minta tolong tanpa ngerasa ngerepotin'
    ],
    'Realistis & Dewasa': [
      'yang baru kusadar soal {kw}:\n• gak semua hal bisa dikontrol\n• gak semua orang harus paham\n• tenang lebih mahal daripada menang',
      '3 hal yang berubah pas dewasa soal {kw}:\n• lebih milih diem daripada debat\n• lebih milih pulang daripada ramai\n• lebih jujur sama diri sendiri'
    ],
    'Menampar (Blunt/To-the-Point)': [
      'tanda kamu cuma muter-muter soal {kw}:\n• ngeluh terus, gerak enggak\n• nunggu orang lain berubah\n• bilang "nanti" tiap hari\n\nberhenti. mulai satu langkah kecil.',
      'red flag dari diri sendiri soal {kw}:\n• nyalahin keadaan\n• ngejar yang udah jelas gak mau\n• ngorbanin tidur buat overthinking'
    ]
  },
  poll: {
    'Tenang & Validasi': [
      'soal {kw},\nkamu tim "diem dulu" atau tim "cerita ke orang"?\n\ncomment ya, aku baca semua.',
      'jujur, soal {kw}\nkamu lagi di fase yang mana?\n\n1. masih denial\n2. udah mulai terima\n3. pura-pura baik-baik aja'
    ],
    'Realistis & Dewasa': [
      'dewasa bikin cara kita nyikapin {kw} berubah.\ntim "bahas sampai tuntas" atau tim "biarin aja"?\n\nkomen di bawah.',
      'pilih satu soal {kw}:\n\nA. tenang tapi sepi\nB. ramai tapi capek'
    ],
    'Menampar (Blunt/To-the-Point)': [
      'soal {kw}, jawab jujur:\nkamu udah usaha atau cuma ngeluh?\n\n1. usaha\n2. ngeluh\n\nbalas angkanya di komen.',
      '{kw}: lanjut atau tinggalin?\n\ntulis di komen. gak usah sungkan.'
    ]
  },
  chat: {
    'Tenang & Validasi': [
      'dia: kamu kenapa?\nkamu: gapapa, cuma capek soal {kw}.\ndia: capekmu valid kok.\nkamu: ...makasih ya.',
      'temen: udah makan?\nkamu: belum, kepikiran {kw}.\ntemen: makan dulu, mikirnya nanti.'
    ],
    'Realistis & Dewasa': [
      'dia: kok sekarang beda?\nkamu: aku lagi belajar soal {kw}.\ndia: oh.\nkamu: iya. dan aku baik-baik aja.',
      'temen: ngapain aja akhir-akhir ini?\nkamu: belajar nerima {kw}.\ntemen: gimana hasilnya?\nkamu: pelan, tapi jalan.'
    ],
    'Menampar (Blunt/To-the-Point)': [
      'dia: maaf ya, lagi sibuk.\nkamu: soal {kw}?\ndia: iya...\nkamu: sibuk atau gak mau, bilang aja.',
      'kamu: kenapa {kw} gak kelar-kelar?\ndiri sendiri: karena kamu nunda.\nkamu: ...bener juga.'
    ]
  }
};

function runSmartPhraseCombiner(keyword, category, tone, kind = 'quote') {
  const cleanKw = keyword.trim().replace(/[.!?]+$/, '').toLowerCase();
  const bank = MICRO_TEMPLATES[tone] || MICRO_TEMPLATES['Realistis & Dewasa'];

  const singleTpl = randFrom(bank.singles);
  const povTpl = randFrom(bank.povs);

  const tagSlug = cleanKw
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('');

  const cat = CATEGORY_TAGS[category] || { ig: [], tt: [] };
  const tags = {
    ig: [...new Set([tagSlug, ...cat.ig.slice(0, 2), 'katakata', 'relatable'].filter(Boolean))].slice(0, 5),
    tt: [...new Set(['fyp', tagSlug, ...cat.tt.slice(0, 2), 'relatable'].filter(Boolean))].slice(0, 5)
  };

  const item = {
    id: 'ai-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    category: category,
    tone: tone,
    single: singleTpl.replace(/\{kw\}/g, cleanKw),
    pov: {
      hook: povTpl.hook.replace(/\{kw\}/g, cleanKw),
      body: povTpl.body.replace(/\{kw\}/g, cleanKw),
      closing: povTpl.closing.replace(/\{kw\}/g, cleanKw)
    },
    concept: bank.concept,
    audio: bank.audio,
    caption: {
      ig: `soal ${cleanKw}, buat kamu yang lagi ngerasain ini. ${randFrom(IG_CTA)}`,
      tt: `soal ${cleanKw}... ${randFrom(TT_CTA)}`
    },
    tags: tags,
    hashtags: ''
  };

  if (kind !== 'quote' && MICRO_KINDS[kind]) {
    const variants = MICRO_KINDS[kind][tone] || MICRO_KINDS[kind]['Realistis & Dewasa'];
    const main = randFrom(variants).replace(/\{kw\}/g, cleanKw);
    item.kind = kind;
    item.main = main;
    item.single = main;
    item.pov = { hook: main.split('\n')[0], body: main, closing: '' };
  }
  return item;
}

/* --------------------------------------------------------------------------
   3d. REMIX: GABUNG ULANG HOOK + ISI + PENUTUP DARI DATABASE
   -------------------------------------------------------------------------- */
const PART_BANKS = (() => {
  const banks = {};
  INITIAL_DATABASE.forEach(it => {
    const key = it.category + '|' + it.tone;
    if (!banks[key]) banks[key] = { hooks: [], bodies: [], closings: [] };
    banks[key].hooks.push({ text: it.pov.hook, src: it.id });
    banks[key].bodies.push({ text: it.pov.body, src: it.id });
    banks[key].closings.push({ text: it.pov.closing, src: it.id });
  });
  return banks;
})();

function generateRemixItems(count, { category = 'Semua', tone = 'Semua' } = {}) {
  const existing = new Set(getAllDatabase().map(i => i.remixKey).filter(Boolean));
  const out = [];
  let tries = 0;

  while (out.length < count && tries < count * 40) {
    tries++;
    const cat = category !== 'Semua' ? category : randFrom(CATEGORIES);
    const tn = tone !== 'Semua' ? tone : randFrom(TONES);
    const bank = PART_BANKS[cat + '|' + tn];
    if (!bank) continue;

    const h = randFrom(bank.hooks);
    const b = randFrom(bank.bodies);
    const c = randFrom(bank.closings);
    if (h.src === b.src && b.src === c.src) continue; // jangan hasilkan teks asli

    const key = `${h.src}.${b.src}.${c.src}`;
    if (existing.has(key)) continue;
    existing.add(key);

    const meta = INITIAL_DATABASE.find(i => i.id === b.src);
    out.push({
      id: 'rx-' + Date.now() + '-' + out.length,
      remixKey: key,
      category: cat,
      tone: tn,
      single: h.text.replace(/[,.]+$/, '') + '\n' + b.text,
      pov: { hook: h.text, body: b.text, closing: c.text },
      concept: meta.concept,
      audio: meta.audio,
      caption: meta.caption,
      hashtags: meta.hashtags
    });
  }
  return out;
}

function addItemsToStock(items, label) {
  if (!items.length) {
    showToast('Kombinasi di filter ini sudah habis, coba filter lain');
    return;
  }
  if (state.category !== 'Semua' && items[0].category !== state.category) resetFiltersUI();
  if (state.tone !== 'Semua' && items[0].tone !== state.tone) resetFiltersUI();

  state.customItems.unshift(...items);
  saveCustomItems();
  state.activeCards = items.slice(0, 3);
  updateStockCounter();
  renderCards();
  showToast(`${items.length} teks baru masuk stok (${label})`);
}

/* --------------------------------------------------------------------------
   3e. GEMINI: GENERATE 1 ATAU BANYAK TEKS SEKALIGUS
   -------------------------------------------------------------------------- */
// Urutan dicoba dari kiri ke kanan. Model yang berhasil diingat di browser.
const GEMINI_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
const MODEL_STORAGE_KEY = 'rizkata_gemini_model_v1';
let activeGeminiModel = '';
try { activeGeminiModel = localStorage.getItem(MODEL_STORAGE_KEY) || ''; } catch (_) { /* abaikan */ }
if (!GEMINI_MODELS.includes(activeGeminiModel)) activeGeminiModel = GEMINI_MODELS[0];

class GeminiError extends Error {
  constructor(kind, message, status) {
    super(message);
    this.kind = kind;       // auth | quota | model | server | network | timeout | parse | other
    this.status = status || 0;
  }
}

function classifyGeminiHttpError(status, apiMessage, model) {
  const msg = apiMessage || '';
  if (status === 401 || /api key|API_KEY/i.test(msg)) {
    return new GeminiError('auth', 'API key tidak valid. Cek lagi kuncinya.', status);
  }
  if (status === 403) return new GeminiError('auth', 'Key ditolak atau tidak punya izin (403).', status);
  if (status === 429) return new GeminiError('quota', 'Kuota habis atau terlalu sering (429). Tunggu sebentar.', status);
  if (status === 404) return new GeminiError('model', `Model ${model} tidak tersedia untuk key ini (404).`, status);
  if (status >= 500) return new GeminiError('server', `Server Google sedang sibuk (${status}). Biasanya sementara, coba lagi sebentar.`, status);
  return new GeminiError('other', `Error API ${status}${msg ? ': ' + msg.slice(0, 90) : ''}`, status);
}

async function geminiRequestOnce(model, body, timeoutMs, keyOverride) {
  const key = keyOverride || state.apiKey;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || 30000);
  let response;
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } catch (err) {
    if (err && err.name === 'AbortError') throw new GeminiError('timeout', 'Koneksi ke Gemini terlalu lama (timeout).');
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new GeminiError('network', 'Perangkat sedang offline. Nyalakan internet lalu coba lagi.');
    }
    throw new GeminiError('network', 'Tidak bisa menjangkau Gemini. Bisa karena sinyal, VPN, DNS pribadi, pemblokir iklan, atau server Google sedang sibuk. Coba lagi.');
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    let apiMsg = '';
    try {
      const j = await response.json();
      apiMsg = (j && j.error && j.error.message) || '';
    } catch (_) { /* abaikan */ }
    throw classifyGeminiHttpError(response.status, apiMsg, model);
  }
  return response.json();
}

async function probeGoogleReachable() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    await fetch('https://generativelanguage.googleapis.com/', { mode: 'no-cors', cache: 'no-store', signal: controller.signal });
    return true;
  } catch (_) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// Coba model yang terakhir berhasil dulu, lalu model lain jika "tidak tersedia" atau kuotanya 0.
async function geminiRequest(body, timeoutMs, keyOverride) {
  const order = [activeGeminiModel, ...GEMINI_MODELS.filter(m => m !== activeGeminiModel)];
  let lastErr = null;

  for (let pass = 0; pass < 2; pass++) {
    let allServerBusy = true;
    for (const model of order) {
      try {
        const data = await geminiRequestOnce(model, body, timeoutMs, keyOverride);
        if (model !== activeGeminiModel) {
          activeGeminiModel = model;
          try { localStorage.setItem(MODEL_STORAGE_KEY, model); } catch (_) { /* abaikan */ }
        }
        return data;
      } catch (err) {
        lastErr = err;
        const kind = err instanceof GeminiError ? err.kind : '';
        const deviceOffline = kind === 'network' && typeof navigator !== 'undefined' && navigator.onLine === false;
        const transient = kind === 'server' || (kind === 'network' && !deviceOffline);
        if (!transient) allServerBusy = false;
        // model tak tersedia, kuota 0, server sibuk, atau gangguan jaringan sesaat: coba model berikutnya
        const canTryNext = kind === 'model' || kind === 'quota' || transient;
        if (!canTryNext) throw err;
      }
    }
    // Ulang sekali setelah jeda hanya jika semua model gagal karena server sibuk.
    if (pass === 0 && allServerBusy) {
      await new Promise(r => setTimeout(r, 2500));
    } else {
      break;
    }
  }
  // Jika akhirnya gagal karena jaringan, cari tahu apakah Google terjangkau atau diblokir.
  if (lastErr instanceof GeminiError && lastErr.kind === 'network' &&
      !(typeof navigator !== 'undefined' && navigator.onLine === false)) {
    const reachable = await probeGoogleReachable();
    lastErr = new GeminiError('network', reachable
      ? 'Google terjangkau, tapi jawabannya tidak terbaca browser. Biasanya server sedang sibuk atau kuota habis. Coba lagi 5-10 menit.'
      : 'Browser ini tidak bisa menjangkau googleapis.com. Cek VPN, DNS Pribadi, pemblokir iklan, atau coba jaringan lain.');
  }
  throw lastErr;
}

/* ---- Status API: titik di header, badge, dan teks di Pengaturan ---- */
function setApiStatus(status, message) {
  state.apiStatus = status;
  state.apiStatusMsg = message || '';
  if (status === 'ok' || status === 'error') state.apiCheckedAt = new Date();
  updateEngineBadge();
}

function setModalApiText(cls, text) {
  const el = document.getElementById('apiStatusText');
  if (!el) return;
  el.className = 'api-status-text is-' + cls;
  el.textContent = text;
}

function formatClock(d) {
  return d ? d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '';
}

/* ---- Penyedia aktif ---- */
function normalizeBaseUrl(u) {
  return (u || '').trim().replace(/\/+$/, '');
}

function savedConfig() {
  return {
    provider: state.provider,
    key: state.provider === 'openai' ? state.oaKey : state.apiKey,
    base: state.oaBase,
    model: state.oaModel
  };
}

function aiConfigured() {
  return state.provider === 'openai'
    ? !!(state.oaKey && state.oaBase && state.oaModel)
    : !!state.apiKey;
}

function sameConfig(a, b) {
  if (a.provider !== b.provider || a.key !== b.key) return false;
  return a.provider === 'gemini' || (a.base === b.base && a.model === b.model);
}

function providerLabel(cfg) {
  const c = cfg || savedConfig();
  if (c.provider !== 'openai') return 'Gemini';
  const base = (c.base || '').toLowerCase();
  if (base.includes('groq.com')) return 'Groq';
  if (base.includes('openrouter.ai')) return 'OpenRouter';
  if (base.includes('openai.com')) return 'OpenAI';
  return 'AI kustom';
}

function activeModelName() {
  return state.provider === 'openai' ? state.oaModel : activeGeminiModel;
}

/* ---- Request ke API kompatibel OpenAI ---- */
function classifyOpenAIHttpError(status, apiMessage) {
  const msg = apiMessage || '';
  if (status === 400 && /temperature/i.test(msg)) return new GeminiError('param', 'Parameter temperature tidak didukung model ini.', status);
  if (status === 401) return new GeminiError('auth', 'API key ditolak (401). Cek lagi kuncinya.', status);
  if (status === 403) return new GeminiError('auth', 'Akses ditolak (403). Key tidak punya izin, atau wilayah/akun dibatasi.', status);
  if (status === 404) return new GeminiError('model', 'Alamat API atau nama model tidak ditemukan (404). Cek keduanya.', status);
  if (status === 400 && /model/i.test(msg)) return new GeminiError('model', 'Model tidak valid atau sudah tidak tersedia: ' + msg.slice(0, 90), status);
  if (status === 429) return new GeminiError('quota', 'Kuota habis atau terlalu sering (429). Tunggu sebentar.', status);
  if (status >= 500) return new GeminiError('server', `Server penyedia sedang sibuk (${status}). Coba lagi sebentar.`, status);
  return new GeminiError('other', `Error API ${status}${msg ? ': ' + msg.slice(0, 90) : ''}`, status);
}

async function probeUrlReachable(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    await fetch(new URL(url).origin + '/', { mode: 'no-cors', cache: 'no-store', signal: controller.signal });
    return true;
  } catch (_) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function openaiFetch(cfg, path, opts) {
  const { method = 'POST', body = null, timeoutMs = 30000 } = opts || {};
  const base = normalizeBaseUrl(cfg.base);
  if (!/^https?:\/\//i.test(base)) {
    throw new GeminiError('other', 'Alamat API tidak valid. Harus diawali https://');
  }
  const url = base + path;

  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response;
    try {
      const headers = { 'Authorization': 'Bearer ' + cfg.key };
      if (body) headers['Content-Type'] = 'application/json';
      response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });
    } catch (err) {
      if (err && err.name === 'AbortError') throw new GeminiError('timeout', 'Koneksi terlalu lama (timeout).');
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        throw new GeminiError('network', 'Perangkat sedang offline. Nyalakan internet lalu coba lagi.');
      }
      const reachable = await probeUrlReachable(url);
      let host = '';
      try { host = new URL(url).host; } catch (_) { /* abaikan */ }
      throw new GeminiError('network', reachable
        ? `${host} terjangkau, tapi jawabannya tidak terbaca browser. Penyedia mungkin tidak mengizinkan panggilan langsung dari browser (CORS), atau sedang sibuk.`
        : `Browser tidak bisa menjangkau ${host}. Cek alamat API, VPN, DNS Pribadi, atau pemblokir iklan.`);
    } finally {
      clearTimeout(timer);
    }

    if (response.ok) return response.json();

    let apiMsg = '';
    try {
      const j = await response.json();
      const m = j && j.error && (j.error.message || j.error);
      apiMsg = typeof m === 'string' ? m : '';
    } catch (_) { /* abaikan */ }

    const err = classifyOpenAIHttpError(response.status, apiMsg);
    if (err.kind === 'server' && attempt === 0) {
      await new Promise(r => setTimeout(r, 2000));
      continue;
    }
    throw err;
  }
}

// Satu pintu untuk menghasilkan teks, apa pun penyedianya.
async function aiGenerateText(prompt, timeoutMs, temperature) {
  if (state.provider === 'openai') {
    const cfg = savedConfig();
    const messages = [{ role: 'user', content: prompt }];
    let data;
    try {
      data = await openaiFetch(cfg, '/chat/completions', { timeoutMs, body: { model: cfg.model, messages, temperature } });
    } catch (err) {
      if (err instanceof GeminiError && err.kind === 'param') {
        data = await openaiFetch(cfg, '/chat/completions', { timeoutMs, body: { model: cfg.model, messages } });
      } else {
        throw err;
      }
    }
    return (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
  }

  const data = await geminiRequest({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature, responseMimeType: 'application/json' }
  }, timeoutMs);
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

// Tes ringan. Jika cfg sama dengan yang tersimpan, hasilnya ikut mengubah badge global.
async function runConnectionTest(cfg) {
  const isSaved = sameConfig(cfg, savedConfig());
  const label = providerLabel(cfg);
  const btn = document.getElementById('btnTestApi');
  if (btn) { btn.disabled = true; btn.textContent = 'Mengecek...'; }
  if (isSaved) setApiStatus('checking', 'Mengecek koneksi...');
  setModalApiText('checking', `Mengecek koneksi ke ${label}...`);

  try {
    let modelName;
    if (cfg.provider === 'openai') {
      await openaiFetch(cfg, '/chat/completions', {
        timeoutMs: 20000,
        body: { model: cfg.model, messages: [{ role: 'user', content: 'Balas hanya satu kata: OK' }] }
      });
      modelName = cfg.model;
    } else {
      await geminiRequest({
        contents: [{ parts: [{ text: 'Balas hanya satu kata: OK' }] }],
        generationConfig: { maxOutputTokens: 32, temperature: 0 }
      }, 15000, cfg.key);
      modelName = activeGeminiModel;
    }
    if (isSaved) setApiStatus('ok', `Terhubung (${modelName})`);
    setModalApiText('ok', `Aktif: ${label} (${modelName}) merespons (dites ${formatClock(new Date())}).`);
    return true;
  } catch (err) {
    const msg = err instanceof GeminiError ? err.message : 'Gagal: ' + (err && err.message ? err.message : err);
    if (isSaved) setApiStatus('error', msg);
    setModalApiText('error', msg);
    return false;
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Tes Koneksi'; }
  }
}

const KIND_GUIDE = {
  quote: 'kutipan 2 baris pendek (8-15 kata) di field "single", baris dipisah \\n. Field "main" dikosongkan.',
  list: 'daftar di field "main": 1 judul pendek (misal "tanda kamu lagi...") + 3 poin diawali "• " + 1 penutup pendek, baris dipisah \\n. Field "single" isi kutipan 2 baris sebagai cadangan.',
  poll: 'pertanyaan polling di field "main": 1 pertanyaan + 2 pilihan (A/B atau 1/2) + ajakan komen, baris dipisah \\n. Field "single" isi kutipan 2 baris sebagai cadangan.',
  chat: 'dialog chat 3-4 baris di field "main", format "dia: ..." dan "kamu: ...", baris dipisah \\n. Field "single" isi kutipan 2 baris sebagai cadangan.'
};

function normalizeAIItem(raw, category, tone, kind, idx) {
  const clean = v => (typeof v === 'string' ? v.replace(/\\n/g, '\n').trim() : '');
  const main = clean(raw.main);
  const single = clean(raw.single) || main;
  if (!single) return null;

  const cap = raw.caption && typeof raw.caption === 'object'
    ? { ig: clean(raw.caption.ig), tt: clean(raw.caption.tt) }
    : { ig: clean(raw.caption), tt: clean(raw.caption) };

  const pov = raw.pov || {};
  const item = {
    id: 'gemini-' + Date.now() + '-' + idx,
    category: category,
    tone: tone,
    single: single,
    pov: { hook: clean(pov.hook), body: clean(pov.body), closing: clean(pov.closing) },
    concept: clean(raw.concept) || 'Suasana sederhana yang sesuai mood teks.',
    audio: clean(raw.audio) || 'Lo-fi Pelan',
    caption: cap,
    tags: { ig: normTags(raw.tags && raw.tags.ig), tt: normTags(raw.tags && raw.tags.tt) },
    hashtags: ''
  };

  if (kind !== 'quote' && main) {
    item.kind = kind;
    item.main = main;
  } else if (!item.pov.hook || !item.pov.body) {
    item.pov = { hook: single.split('\n')[0], body: single.split('\n').slice(1).join(' ') || single, closing: '' };
  }
  return item;
}

async function callGeminiBatch(keyword, category, tone, kind, count) {
  const recent = [
    ...state.customItems.slice(0, 12).map(i => i.main || i.single),
    ...state.history.slice(0, 8).map(h => h.text.split('\n---')[0])
  ].filter(Boolean).map(t => t.replace(/\n/g, ' / ')).slice(0, 20);

  const prompt = [
    'Kamu penulis micro-copy TikTok/Reels berbahasa Indonesia untuk anak muda (Gen Z / milenial muda).',
    `Buat ${count} entri konten BERBEDA-BEDA berdasarkan tema: "${keyword}", kategori: "${category}", nada: "${tone}".`,
    '',
    'Gaya bahasa:',
    '- Bahasa sehari-hari anak muda: pakai "gak", "udah", "banget", "aja", "kayak", "emang"; sapaan "aku/kamu".',
    '- Singkat, jujur, relatable, seperti curhat ke teman. Hindari baku kaku, puitis lebay, dan klise motivator.',
    '- Setiap entri harus punya sudut pandang, situasi, dan kalimat pembuka yang berbeda satu sama lain.',
    '',
    `Format utama: ${KIND_GUIDE[kind] || KIND_GUIDE.quote}`,
    '',
    recent.length ? 'JANGAN mirip dengan teks yang sudah pernah dipakai ini:\n- ' + recent.join('\n- ') : '',
    '',
    'Aturan hashtag: tags.ig 3-5 tag spesifik dan relevan topik (tanpa tag buatan seperti nama kategori). tags.tt 3-5 tag, boleh diawali "fyp" lalu tag topik. Tulis tanpa tanda #.',
    'Aturan caption: caption.ig berupa 1 kalimat + ajakan save/share. caption.tt berupa hook/pertanyaan pendek yang memancing komentar.',
    '',
    'Balas HANYA array JSON valid (tanpa markdown) berisi ' + count + ' objek dengan bentuk:',
    '{"single":"baris1\\nbaris2","main":"","pov":{"hook":"maks 10 kata","body":"maks 14 kata","closing":"maks 10 kata"},"concept":"1 kalimat ide visual","audio":"2-4 kata suasana musik","caption":{"ig":"...","tt":"..."},"tags":{"ig":["..."],"tt":["..."]}}'
  ].join('\n');

  const rawText = await aiGenerateText(prompt, 45000, 0.95);

  // Koneksi berhasil sampai sini, jadi API terbukti aktif.
  setApiStatus('ok', 'Terhubung (' + activeModelName() + ')');

  const match = rawText.match(/\[[\s\S]*\]/);
  if (!match) throw new GeminiError('parse', 'Respons AI tidak terbaca (bukan JSON).');

  let arr;
  try {
    arr = JSON.parse(match[0]);
  } catch (_) {
    throw new GeminiError('parse', 'Respons AI terpotong atau rusak. Coba racik lagi.');
  }
  return arr
    .map((raw, i) => normalizeAIItem(raw, category, tone, kind, i))
    .filter(Boolean);
}

// Hanya error koneksi/kunci yang menandai API "bermasalah"; error parse tidak.
function reportGeminiFailure(err) {
  if (err instanceof GeminiError && err.kind !== 'parse') {
    setApiStatus('error', err.message);
  }
  return err instanceof GeminiError ? err.message : 'AI gagal';
}

async function generateWithGeminiOrFallback(keyword, category, tone, kind = 'quote') {
  if (!aiConfigured()) {
    return runSmartPhraseCombiner(keyword, category, tone, kind);
  }
  try {
    const items = await callGeminiBatch(keyword, category, tone, kind, 1);
    if (!items.length) throw new Error('Empty result');
    return items[0];
  } catch (err) {
    console.warn('Gemini API fallback ke Smart Combiner:', err);
    showToast(reportGeminiFailure(err) + ' Pakai Smart Combiner.');
    return runSmartPhraseCombiner(keyword, category, tone, kind);
  }
}

async function handleBatchRacik() {
  const btn = document.getElementById('btnBatchAI');
  const label = btn.querySelector('span');
  const kw = document.getElementById('aiKeyword').value.trim();
  const category = document.getElementById('aiCategory').value;
  const tone = document.getElementById('aiTone').value;
  const kind = document.getElementById('aiFormat').value;

  btn.disabled = true;
  label.textContent = '...';

  let items = [];
  let source = providerLabel();
  if (aiConfigured()) {
    try {
      items = await callGeminiBatch(kw || category, category, tone, kind, 10);
    } catch (err) {
      console.warn('Batch Gemini gagal:', err);
      showToast(reportGeminiFailure(err) + ' Pakai Remix lokal.');
    }
  } else {
    showToast('Tanpa API key: memakai Remix lokal');
  }

  if (!items.length) {
    items = generateRemixItems(10, { category: state.category, tone: state.tone });
    source = 'Remix';
  }

  addItemsToStock(items, source);
  btn.disabled = false;
  label.textContent = '×10';
}

/* ==========================================================================
   4. SISTEM ANTI-BASI & ROTASI 3 KARTU AKTIF
   ========================================================================== */
function getFilteredPool(excludeIds = new Set()) {
  const build = useSkipped => getAllDatabase().filter(item => {
    if (state.usedIds.has(item.id)) return false;
    if (excludeIds.has(item.id)) return false;
    if (useSkipped && state.skipped.has(item.id)) return false;
    if (state.category !== 'Semua' && item.category !== state.category) return false;
    if (state.tone !== 'Semua' && item.tone !== state.tone) return false;
    return true;
  });

  // Teks yang di-Skip disembunyikan dulu; baru muncul lagi kalau stok lain habis
  let pool = build(true);
  if (!pool.length && state.skipped.size) pool = build(false);
  return pool;
}

function pickRandomItem(pool) {
  if (!pool.length) return null;
  // Saat filter "Semua", utamakan kategori yang belum tampil di 3 kartu aktif
  const activeCats = new Set(state.activeCards.map(c => c.category));
  const fresh = pool.filter(i => !activeCats.has(i.category));
  const source = state.category === 'Semua' && fresh.length ? fresh : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function refillActiveCards(forceReshuffle = false) {
  if (forceReshuffle) {
    state.activeCards = [];
  } else {
    state.activeCards = state.activeCards.filter(card => {
      if (state.usedIds.has(card.id)) return false;
      if (state.category !== 'Semua' && card.category !== state.category) return false;
      if (state.tone !== 'Semua' && card.tone !== state.tone) return false;
      return true;
    });
  }

  const currentIds = new Set(state.activeCards.map(c => c.id));
  while (state.activeCards.length < 3) {
    const pool = getFilteredPool(currentIds);
    const next = pickRandomItem(pool);
    if (!next) break;
    state.activeCards.push(next);
    currentIds.add(next.id);
  }

  updateStockCounter();
  renderCards();
}

function updateStockCounter() {
  const all = getAllDatabase();
  const available = all.filter(item => !state.usedIds.has(item.id)).length;
  document.getElementById('stockCounter').textContent = `${available} / ${all.length}`;
  document.getElementById('historyCount').textContent = state.history.length;
}

function applyCaseStyle(str) {
  str = slangify(str);
  if (state.lowercase) return str.toLowerCase();
  return str.replace(/(^\w|\.\s+\w|\n\w)/g, match => match.toUpperCase());
}

function getFormattedMainText(item) {
  if (item.kind && item.kind !== 'quote') return applyCaseStyle(item.main || item.single);
  if (state.format === 'pov') {
    const raw = `${item.pov.hook}\n\n${item.pov.body}\n\n${item.pov.closing}`;
    return applyCaseStyle(raw);
  }
  return applyCaseStyle(item.single);
}

/* ==========================================================================
   5. RENDERING UI & INTERAKSI KARTU
   ========================================================================== */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderMainBody(item) {
  if (item.kind && item.kind !== 'quote') {
    return `<div class="main-copy-text kind-${escapeHTML(item.kind)}">${escapeHTML(applyCaseStyle(item.main || item.single))}</div>`;
  }
  if (state.format === 'pov') {
    return `<div class="pov-block">
           <div class="pov-step">
             <span class="pov-label">1. Hook (0–3 Detik)</span>
             <div class="pov-content">${escapeHTML(applyCaseStyle(item.pov.hook))}</div>
           </div>
           <div class="pov-step">
             <span class="pov-label">2. Isi Utama</span>
             <div class="pov-content">${escapeHTML(applyCaseStyle(item.pov.body))}</div>
           </div>
           <div class="pov-step">
             <span class="pov-label">3. Penutup</span>
             <div class="pov-content">${escapeHTML(applyCaseStyle(item.pov.closing))}</div>
           </div>
         </div>`;
  }
  return `<div class="main-copy-text">${escapeHTML(applyCaseStyle(item.single))}</div>`;
}

function renderCards() {
  const grid = document.getElementById('cardsGrid');
  const emptyState = document.getElementById('emptyState');

  if (state.activeCards.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = state.activeCards.map((item, idx) => {
    const tags = getPlatformTags(item);
    const kindBadge = item.kind && KIND_LABEL[item.kind]
      ? `<span class="tag-tone">${escapeHTML(KIND_LABEL[item.kind])}</span>`
      : '';

    return `
      <article class="text-card glass-surface" data-id="${escapeHTML(item.id)}" data-index="${idx}">
        <div class="card-header-meta">
          <span class="tag-cat">${escapeHTML(item.category)}</span>
          <span class="tag-tone">${escapeHTML(item.tone.split(' ')[0])}</span>
          ${kindBadge}
        </div>

        <div class="quote-stage">
          ${renderMainBody(item)}
        </div>

        <div class="studio-notes">
          <div class="note-line">
            <strong>Visual:</strong>${escapeHTML(item.concept)}
          </div>

          <div class="audio-inline">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
            <span>${escapeHTML(item.audio)}</span>
          </div>

          <div class="caption-summary">
            <div>${escapeHTML(getCaptionPreview(item))}</div>
            <div class="hashtag-line"><b>IG</b> ${escapeHTML(tags.ig)}</div>
            <div class="hashtag-line"><b>TT</b> ${escapeHTML(tags.tt)}</div>
          </div>
        </div>

        <div class="card-actions">
          <button class="btn btn-primary-grad btn-copy-primary" data-action="copy-text" data-id="${escapeHTML(item.id)}">
            Salin Teks
          </button>
          <button class="btn btn-glass btn-tool" data-action="copy-ig" data-id="${escapeHTML(item.id)}" title="Salin Teks + Caption IG + Hashtag IG">
            +IG
          </button>
          <button class="btn btn-glass btn-tool" data-action="copy-tt" data-id="${escapeHTML(item.id)}" title="Salin Teks + Caption TikTok + Hashtag TikTok">
            +TikTok
          </button>
          <button class="btn btn-glass btn-tool" data-action="overlay" data-id="${escapeHTML(item.id)}" title="Download PNG Transparan">
            PNG
          </button>
          <button class="btn btn-glass btn-tool" data-action="skip" data-id="${escapeHTML(item.id)}" title="Ganti teks lain">
            Skip
          </button>
        </div>
      </article>
    `;
  }).join('');
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

function replaceCardWithAnimation(cardId, markAsUsed) {
  const cardEl = document.querySelector(`.text-card[data-id="${cardId}"]`);
  const cardIdx = state.activeCards.findIndex(c => c.id === cardId);
  if (cardIdx === -1) return;

  if (markAsUsed) {
    state.usedIds.add(cardId);
    saveUsedIds();
  }

  const performSwap = () => {
    const currentIds = new Set(state.activeCards.map(c => c.id));
    const pool = getFilteredPool(currentIds);
    const replacement = pickRandomItem(pool);

    if (replacement) {
      state.activeCards[cardIdx] = replacement;
    } else {
      state.activeCards.splice(cardIdx, 1);
    }

    updateStockCounter();
    renderCards();
  };

  if (cardEl) {
    cardEl.classList.add('card-exit');
    setTimeout(performSwap, 280);
  } else {
    performSwap();
  }
}

function handleCardAction(action, cardId) {
  const item = state.activeCards.find(c => c.id === cardId);
  if (!item) return;

  if (action === 'copy-text' || action === 'copy-ig' || action === 'copy-tt') {
    const mainText = getFormattedMainText(item);
    let payload = mainText;
    if (action === 'copy-ig') payload = buildPack(item, 'ig', mainText);
    if (action === 'copy-tt') payload = buildPack(item, 'tt', mainText);

    copyToClipboard(payload);

    state.history.unshift({
      text: payload,
      category: item.category,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    });
    state.history = state.history.slice(0, 15);
    saveHistory();

    showToast(action === 'copy-ig' ? 'Tersalin untuk Instagram!' : action === 'copy-tt' ? 'Tersalin untuk TikTok!' : 'Tersalin!');
    replaceCardWithAnimation(cardId, true);
  } else if (action === 'skip') {
    state.skipped.add(cardId);
    replaceCardWithAnimation(cardId, false);
  } else if (action === 'overlay') {
    openOverlayStudio(getFormattedMainText(item));
  }
}

/* ==========================================================================
   6. EXPORT OVERLAY PNG TRANSPARAN (SOLID & GRADASI)
   ========================================================================== */
function openOverlayStudio(initialText) {
  state.overlayConfig.text = initialText;
  document.getElementById('ovTextEdit').value = initialText;
  document.getElementById('overlayModal').classList.remove('hidden');

  document.fonts.ready.then(() => renderOverlayCanvas());
}

function wrapCanvasText(ctx, text, maxWidth) {
  const paragraphs = text.split('\n');
  const lines = [];

  paragraphs.forEach(para => {
    if (para.trim() === '') {
      lines.push('');
      return;
    }
    const words = para.split(' ');
    let currentLine = words[0] || '';

    for (let i = 1; i < words.length; i++) {
      const testLine = currentLine + ' ' + words[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine);
  });

  return lines;
}

function renderOverlayCanvas() {
  const canvas = document.getElementById('overlayCanvas');
  const ctx = canvas.getContext('2d');
  const { text, font, size, align, fill, shadow } = state.overlayConfig;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const fontWeight = font === 'Caveat' ? '700' : '600';
  ctx.font = `${fontWeight} ${size}px "${font}", sans-serif`;
  ctx.textBaseline = 'middle';

  const paddingX = 120;
  const maxWidth = canvas.width - paddingX * 2;
  const lines = wrapCanvasText(ctx, text, maxWidth);
  const lineHeight = size * 1.38;
  const totalHeight = lines.length * lineHeight;
  let startY = (canvas.height - totalHeight) / 2 + lineHeight / 2;

  // Tentukan fillStyle (Solid atau Gradasi)
  const [fillType, fillVal] = fill.split(':');
  if (fillType === 'grad') {
    const [c1, c2] = fillVal.split(',');
    const gradient = ctx.createLinearGradient(paddingX, startY - size, canvas.width - paddingX, startY + totalHeight);
    gradient.addColorStop(0, c1);
    gradient.addColorStop(1, c2);
    ctx.fillStyle = gradient;
  } else {
    ctx.fillStyle = fillVal;
  }

  if (shadow) {
    ctx.shadowColor = fill === 'solid:#0B0F17'
      ? 'rgba(255, 255, 255, 0.85)'
      : 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
  } else {
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  }

  ctx.textAlign = align;
  const drawX = align === 'center' ? canvas.width / 2 : paddingX;

  lines.forEach((line, idx) => {
    ctx.fillText(line, drawX, startY + idx * lineHeight);
  });
}

function downloadTransparentPNG() {
  renderOverlayCanvas();
  const canvas = document.getElementById('overlayCanvas');
  const link = document.createElement('a');
  link.download = `RizKata-Overlay-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('PNG Transparan berhasil diunduh!');
}

/* ==========================================================================
   7. RESET FUNCTIONS, RIWAYAT, & TOAST
   ========================================================================== */
function resetFiltersUI() {
  state.skipped.clear();
  state.category = 'Semua';
  state.tone = 'Semua';
  document.querySelectorAll('#categoryFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === 'Semua'));
  document.querySelectorAll('#toneFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.tone === 'Semua'));
}

function resetStockOnly() {
  state.usedIds.clear();
  saveUsedIds();
  resetFiltersUI();
  refillActiveCards(true);
  showToast('Semua stok teks berhasil dipulihkan!');
}

function resetEverything() {
  state.usedIds.clear();
  state.history = [];
  state.customItems = [];
  localStorage.removeItem(STORAGE_KEYS.USED_IDS);
  localStorage.removeItem(STORAGE_KEYS.HISTORY);
  localStorage.removeItem(STORAGE_KEYS.CUSTOM_ITEMS);
  resetFiltersUI();
  refillActiveCards(true);
  showToast('Aplikasi berhasil di-reset ke awal!');
}

function renderHistoryModal() {
  const list = document.getElementById('historyList');
  if (state.history.length === 0) {
    list.innerHTML = `<p class="muted-text" style="text-align:center; padding: 1.5rem 0;">Belum ada teks yang disalin.</p>`;
    return;
  }

  list.innerHTML = state.history.map((entry, idx) => `
    <div class="history-item">
      <div>
        <div class="history-item-text">${escapeHTML(entry.text)}</div>
        <div class="history-item-meta">${escapeHTML(entry.category)} • Disalin pukul ${escapeHTML(entry.time)}</div>
      </div>
      <button class="btn btn-glass btn-sm" data-recopy="${idx}">Salin Ulang</button>
    </div>
  `).join('');
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function updateEngineBadge() {
  const badge = document.getElementById('engineBadge');
  const dot = document.getElementById('apiDot');

  let status = aiConfigured() ? state.apiStatus : 'off';
  if (aiConfigured() && status === 'off') status = 'unchecked';
  const pl = providerLabel();

  const labels = {
    off: 'Offline Engine',
    unchecked: pl + ': belum dites',
    checking: pl + ': mengecek...',
    ok: pl + ' aktif',
    error: pl + ' error'
  };

  badge.textContent = labels[status];
  badge.className = 'engine-tag is-' + status;
  badge.title = state.apiStatusMsg || labels[status];

  if (dot) {
    dot.className = 'api-dot is-' + status;
    dot.parentElement.title = 'Pengaturan AI: ' + labels[status];
  }
}

/* ==========================================================================
   8. EVENT LISTENERS & INITIALIZATION
   ========================================================================== */
function bindEvents() {
  // Theme Switcher
  document.getElementById('themeSwitcher').addEventListener('click', e => {
    const dot = e.target.closest('.theme-dot');
    if (!dot) return;
    applyTheme(dot.dataset.themeVal);
    const names = {
      aurora: 'Midnight Aurora',
      sunset: 'Sunset Dusk',
      frost: 'Nordic Frost',
      emerald: 'Emerald Mist'
    };
    showToast(`Tema: ${names[dot.dataset.themeVal] || dot.dataset.themeVal}`);
  });

  document.getElementById('cardsGrid').addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    handleCardAction(btn.dataset.action, btn.dataset.id);
  });

  // Filter Kategori
  document.getElementById('categoryFilters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('#categoryFilters .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.category = chip.dataset.cat;
    refillActiveCards();
  });

  // Filter Nada
  document.getElementById('toneFilters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('#toneFilters .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.tone = chip.dataset.tone;
    refillActiveCards();
  });

  // Toggle Mode Format
  document.getElementById('formatToggle').addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    document.querySelectorAll('#formatToggle .seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.format = btn.dataset.format;
    renderCards();
  });

  // Toggle lowercase
  document.getElementById('toggleLowercase').addEventListener('change', e => {
    state.lowercase = e.target.checked;
    renderCards();
  });

  // Form AI Racik Kata
  document.getElementById('aiForm').addEventListener('submit', async e => {
    e.preventDefault();
    const kwInput = document.getElementById('aiKeyword');
    const keyword = kwInput.value.trim();
    if (!keyword) return;

    const category = document.getElementById('aiCategory').value;
    const tone = document.getElementById('aiTone').value;
    const submitBtn = document.getElementById('btnGenerateAI');

    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = '...';

    const kind = document.getElementById('aiFormat').value;
    const newItem = await generateWithGeminiOrFallback(keyword, category, tone, kind);

    state.customItems.unshift(newItem);
    saveCustomItems();

    if (state.category !== 'Semua' && state.category !== category) {
      state.category = 'Semua';
      document.querySelectorAll('#categoryFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === 'Semua'));
    }
    if (state.tone !== 'Semua' && state.tone !== tone) {
      state.tone = 'Semua';
      document.querySelectorAll('#toneFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.tone === 'Semua'));
    }

    state.activeCards.unshift(newItem);
    if (state.activeCards.length > 3) state.activeCards.pop();

    updateStockCounter();
    renderCards();
    kwInput.value = '';
    submitBtn.disabled = false;
    submitBtn.querySelector('span').textContent = 'Racik';
    showToast('Kata baru berhasil diracik!');
  });

  // Toggle gaya gaul
  document.getElementById('toggleSlang').addEventListener('change', e => {
    state.slang = e.target.checked;
    localStorage.setItem(STORAGE_KEYS.SLANG, state.slang ? '1' : '0');
    renderCards();
  });

  // Remix & Batch Racik
  document.getElementById('btnRemix').addEventListener('click', () => {
    const items = generateRemixItems(10, { category: state.category, tone: state.tone });
    addItemsToStock(items, 'Remix');
  });
  document.getElementById('btnBatchAI').addEventListener('click', handleBatchRacik);

  // Reset Controls
  document.getElementById('btnQuickReset').addEventListener('click', () => {
    document.getElementById('resetModal').classList.remove('hidden');
  });

  document.getElementById('btnResetFilterOnly').addEventListener('click', () => {
    resetFiltersUI();
    refillActiveCards(true);
    document.getElementById('resetModal').classList.add('hidden');
    showToast('Filter direset & kartu diacak ulang');
  });

  document.getElementById('btnResetStockOnly').addEventListener('click', () => {
    resetStockOnly();
    document.getElementById('resetModal').classList.add('hidden');
  });

  document.getElementById('btnResetEverything').addEventListener('click', () => {
    resetEverything();
    document.getElementById('resetModal').classList.add('hidden');
  });

  document.getElementById('btnResetFilter').addEventListener('click', () => {
    resetFiltersUI();
    refillActiveCards(true);
  });

  document.getElementById('btnResetUsedEmpty').addEventListener('click', resetStockOnly);

  document.getElementById('btnResetDatabase').addEventListener('click', () => {
    resetEverything();
    document.getElementById('historyModal').classList.add('hidden');
  });

  // Overlay Studio Controls
  document.getElementById('ovTextEdit').addEventListener('input', e => {
    state.overlayConfig.text = e.target.value;
    renderOverlayCanvas();
  });

  document.getElementById('ovFont').addEventListener('change', e => {
    state.overlayConfig.font = e.target.value;
    document.fonts.ready.then(() => renderOverlayCanvas());
  });

  document.getElementById('ovSize').addEventListener('input', e => {
    const val = Number(e.target.value);
    state.overlayConfig.size = val;
    document.getElementById('ovSizeVal').textContent = val;
    renderOverlayCanvas();
  });

  document.getElementById('ovAlignGroup').addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    document.querySelectorAll('#ovAlignGroup .seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.overlayConfig.align = btn.dataset.align;
    renderOverlayCanvas();
  });

  document.getElementById('ovColorGroup').addEventListener('click', e => {
    const swatch = e.target.closest('.swatch');
    if (!swatch) return;
    document.querySelectorAll('#ovColorGroup .swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    state.overlayConfig.fill = swatch.dataset.fill;
    renderOverlayCanvas();
  });

  document.getElementById('ovShadow').addEventListener('change', e => {
    state.overlayConfig.shadow = e.target.checked;
    renderOverlayCanvas();
  });

  document.getElementById('btnDownloadPNG').addEventListener('click', downloadTransparentPNG);

  // Modal Riwayat
  document.getElementById('btnHistory').addEventListener('click', () => {
    renderHistoryModal();
    document.getElementById('historyModal').classList.remove('hidden');
  });

  document.getElementById('historyList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-recopy]');
    if (!btn) return;
    const item = state.history[Number(btn.dataset.recopy)];
    if (item) {
      copyToClipboard(item.text);
      showToast('Teks dari riwayat tersalin!');
    }
  });

  // Modal Pengaturan AI (Gemini atau kompatibel OpenAI)
  const byId = id => document.getElementById(id);
  const DEFAULT_OA_BASE = 'https://api.groq.com/openai/v1';

  function syncProviderFields() {
    const p = byId('aiProvider').value;
    byId('geminiFields').classList.toggle('hidden', p !== 'gemini');
    byId('openaiFields').classList.toggle('hidden', p !== 'openai');
  }

  function syncPresetFromBase() {
    const base = normalizeBaseUrl(byId('oaBaseUrl').value);
    const preset = byId('oaPreset');
    const known = Array.from(preset.options).some(o => o.value === base);
    preset.value = known ? base : 'custom';
  }

  function readFormConfig() {
    const provider = byId('aiProvider').value;
    return {
      provider,
      key: (provider === 'openai' ? byId('oaKey').value : byId('geminiApiKey').value).trim(),
      base: normalizeBaseUrl(byId('oaBaseUrl').value),
      model: byId('oaModel').value.trim()
    };
  }

  function configReady(cfg) {
    return cfg.provider === 'openai' ? !!(cfg.key && cfg.base && cfg.model) : !!cfg.key;
  }

  function showSavedStatusInModal() {
    if (!aiConfigured()) {
      setModalApiText('off', 'Belum ada pengaturan AI yang lengkap. Memakai mesin offline.');
    } else if (state.apiStatus === 'ok') {
      setModalApiText('ok', `Aktif: ${providerLabel()} (${activeModelName()}) merespons (dites ${formatClock(state.apiCheckedAt)}).`);
    } else if (state.apiStatus === 'error') {
      setModalApiText('error', state.apiStatusMsg || 'AI belum bisa dipakai.');
    } else {
      setModalApiText('unchecked', 'Pengaturan tersimpan tapi belum dites. Tekan Tes Koneksi.');
    }
  }

  function renderModelChips(ids) {
    const box = byId('oaModelChips');
    box.innerHTML = '';
    const current = byId('oaModel').value.trim();
    ids.slice(0, 80).forEach(id => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'model-chip' + (id === current ? ' is-selected' : '');
      chip.textContent = id;
      chip.addEventListener('click', () => {
        byId('oaModel').value = id;
        box.querySelectorAll('.model-chip').forEach(c => c.classList.toggle('is-selected', c === chip));
      });
      box.appendChild(chip);
    });
    box.classList.toggle('hidden', ids.length === 0);
  }

  byId('btnSettings').addEventListener('click', () => {
    byId('aiProvider').value = state.provider;
    byId('geminiApiKey').value = state.apiKey;
    byId('oaBaseUrl').value = state.oaBase || DEFAULT_OA_BASE;
    byId('oaKey').value = state.oaKey;
    byId('oaModel').value = state.oaModel;
    syncPresetFromBase();
    syncProviderFields();
    showSavedStatusInModal();
    byId('settingsModal').classList.remove('hidden');
  });

  byId('aiProvider').addEventListener('change', syncProviderFields);

  byId('oaPreset').addEventListener('change', e => {
    if (e.target.value !== 'custom') byId('oaBaseUrl').value = e.target.value;
  });
  byId('oaBaseUrl').addEventListener('input', syncPresetFromBase);

  byId('btnFetchModels').addEventListener('click', async () => {
    const cfg = readFormConfig();
    if (!cfg.base || !cfg.key) {
      setModalApiText('off', 'Isi alamat API dan API key dulu, lalu ambil daftar model.');
      return;
    }
    const btn = byId('btnFetchModels');
    btn.disabled = true;
    btn.textContent = 'Mengambil...';
    setModalApiText('checking', `Mengambil daftar model dari ${providerLabel(cfg)}...`);
    try {
      const data = await openaiFetch(cfg, '/models', { method: 'GET', timeoutMs: 20000 });
      const ids = ((data && data.data) || [])
        .map(m => m && m.id)
        .filter(Boolean)
        .filter(id => !/whisper|tts|embed|guard|moderation|dall|image|audio|transcribe|realtime|rerank/i.test(id))
        .sort();
      renderModelChips(ids);
      setModalApiText(ids.length ? 'ok' : 'error',
        ids.length ? `${ids.length} model ditemukan. Ketuk salah satu untuk memilih.` : 'Tidak ada model teks yang ditemukan. Ketik nama model manual.');
    } catch (err) {
      setModalApiText('error', err instanceof GeminiError ? err.message : 'Gagal mengambil daftar model.');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Ambil daftar model';
    }
  });

  byId('btnSaveApiKey').addEventListener('click', () => {
    const cfg = readFormConfig();
    state.provider = cfg.provider;
    if (cfg.provider === 'openai') {
      state.oaKey = cfg.key;
      state.oaBase = cfg.base;
      state.oaModel = cfg.model;
    } else {
      state.apiKey = cfg.key;
    }

    localStorage.setItem(STORAGE_KEYS.PROVIDER, state.provider);
    const setOrRemove = (k, v) => (v ? localStorage.setItem(k, v) : localStorage.removeItem(k));
    setOrRemove(STORAGE_KEYS.API_KEY, state.apiKey);
    setOrRemove(STORAGE_KEYS.OA_KEY, state.oaKey);
    setOrRemove(STORAGE_KEYS.OA_BASE, state.oaBase);
    setOrRemove(STORAGE_KEYS.OA_MODEL, state.oaModel);

    state.apiStatus = aiConfigured() ? 'unchecked' : 'off';
    state.apiStatusMsg = '';
    updateEngineBadge();
    byId('settingsModal').classList.add('hidden');

    if (aiConfigured()) {
      showToast('Tersimpan, mengecek koneksi...');
      runConnectionTest(savedConfig()).then(ok => {
        showToast(ok ? providerLabel() + ' aktif!' : state.apiStatusMsg || 'AI belum bisa dipakai');
      });
    } else if (cfg.provider === 'openai' && (cfg.key || cfg.model)) {
      showToast('Lengkapi alamat API, key, dan nama model');
    } else {
      showToast('Menggunakan mode lokal');
    }
  });

  byId('btnTestApi').addEventListener('click', () => {
    const cfg = readFormConfig();
    if (!configReady(cfg)) {
      setModalApiText('off', cfg.provider === 'openai'
        ? 'Lengkapi alamat API, API key, dan nama model dulu.'
        : 'Isi API key dulu, lalu tekan Tes Koneksi.');
      return;
    }
    runConnectionTest(cfg);
  });

  byId('btnClearApiKey').addEventListener('click', () => {
    if (byId('aiProvider').value === 'openai') {
      state.oaKey = '';
      byId('oaKey').value = '';
      localStorage.removeItem(STORAGE_KEYS.OA_KEY);
    } else {
      state.apiKey = '';
      byId('geminiApiKey').value = '';
      localStorage.removeItem(STORAGE_KEYS.API_KEY);
    }
    state.apiStatus = aiConfigured() ? 'unchecked' : 'off';
    state.apiStatusMsg = '';
    updateEngineBadge();
    setModalApiText('off', 'Key dihapus. Isi lagi atau pakai mesin offline.');
    showToast('API Key dihapus');
  });

  // Tutup modal
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  document.getElementById('toggleSlang').checked = state.slang;
  state.apiStatus = aiConfigured() ? 'unchecked' : 'off';
  updateEngineBadge();
  bindEvents();
  if (aiConfigured()) runConnectionTest(savedConfig());
  refillActiveCards();
});