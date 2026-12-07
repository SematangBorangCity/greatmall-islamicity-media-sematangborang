export interface ArticleItem {
  id: string;
  title: string;
  kicker: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  quranVerse?: {
    arabic: string;
    surah: string;
    translation: string;
  };
  keyTakeaways: string[];
}

export const ISLAMICITY_ARTICLES: ArticleItem[] = [
  {
    id: 'visi-misi-komisi-penyiaran-islamicity-kota-santri',
    title: 'Visi & Misi Komisi Penyiaran Islamicity: Tata Kelola Profesional Kota Santri Kaffah',
    kicker: 'Pilar 4 Governance · Komisi Penyiaran Islamicity',
    author: 'Benn Al Islamicity & Tim',
    date: 'Desember 2026',
    readTime: '5 menit baca',
    excerpt: 'Rumusan Visi dan 5 Misi Komisi Penyiaran Islamicity berdasarkan Pilar 4 Masterplan Kota Santri Kaffah: menegakkan tata kelola profesional, laporan real-time, komite pengawas berintegritas, ekosistem digital, dan kemaslahatan umat.',
    quranVerse: {
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُّبِينٌ',
      surah: 'QS. Al-Baqarah [2]: 208',
      translation: 'Wahai orang-orang yang beriman! Masuklah ke dalam Islam secara keseluruhan (kaffah), dan janganlah kamu ikuti langkah-langkah setan. Sungguh, ia musuh yang nyata bagimu.'
    },
    content: [
      'Visi Komisi Penyiaran Islamicity: "Menjadi pilar utama dalam mewujudkan tata kelola penyiaran yang profesional, berintegritas, dan berorientasi pada kemaslahatan umat, mendukung terbentuknya Kota Santri Kaffaah yang cerdas dan berdaya secara global."',
      'Untuk mencapai visi tersebut, Komisi Penyiaran Islamicity mengemban lima misi strategis yang diturunkan langsung dari Pilar 4 Masterplan Kota Santri Kaffah (Tata Kelola Profesional & Akuntabilitas / Governance): (1) Menegakkan Tata Kelola Profesional dengan struktur manajemen yang kompeten seperti Konsultan dan CEO; serta (2) Menjamin Akuntabilitas melalui transparansi penuh dengan Laporan Tepat Waktu (Real-time Reporting) kepada seluruh pemangku kepentingan.',
      'Misi ketiga (3) adalah Membangun Komite Pengawas yang Berintegritas guna mengelola dan mengawasi entitas strategis—seperti Konsultan Masjid, MUI, BWI, Muhammadiyah, dan lembaga mitra—demi menjaga keselarasan dengan nilai-nilai Islam Kaffaah. Misi keempat (4) adalah Mengintegrasikan Penyiaran dengan Ekosistem Digital menggunakan teknologi serta data real-time untuk efektivitas dan jangkauan dakwah publik.',
      'Kelima (5), Berorientasi pada Kemaslahatan Umat dengan memastikan setiap kebijakan dan konten penyiaran memberi manfaat nyata bagi peningkatan kualitas hidup, kemandirian ekonomi, serta spiritualitas masyarakat Kota Santri yang cerdas dan berdaya secara global.'
    ],
    keyTakeaways: [
      'Tata Kelola Profesional: Sistem penyiaran transparan & efisien dengan struktur Konsultan dan CEO.',
      'Akuntabilitas Real-Time: Pelaporan tepat waktu yang akurat untuk publik dan pemangku kepentingan.',
      'Komite Pengawas Berintegritas: Pengawasan strategis bersama Konsultan Masjid, MUI, BWI, dan Muhammadiyah.',
      'Ekosistem Digital & Kemaslahatan: Integrasi superaplikasi dakwah untuk kualitas hidup Kota Santri Kaffaah.'
    ]
  },
  {
    id: 'istiqomah-lebih-baik-dari-1000-karomah',
    title: 'Istiqomah Lebih Baik dari 1.000 Karomah: Rahasia Keteguhan Amal Menuju Husnul Khatimah',
    kicker: 'Tazkiyah & Disiplin Amal',
    author: 'Majelis Ulama & Pembina Akhlaq Islamicity',
    date: 'Desember 2026',
    readTime: '5 menit baca',
    excerpt: 'Kaidah ulama salaf "Al-Istiqâmah khairun min alfi karâmah" mengajarkan bahwa konsistensi ketaatan dalam syariat jauh lebih mulia dan menyelamatkan daripada seribu keajaiban luar biasa.',
    quranVerse: {
      arabic: 'إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ',
      surah: 'QS. Fussilat [41]: 30',
      translation: 'Sesungguhnya orang-orang yang berkata, "Tuhan kami adalah Allah," kemudian mereka meneguhkan pendirian (istiqomah), maka malaikat-malaikat akan turun kepada mereka (seraya berkata), "Janganlah kamu merasa takut dan janganlah kamu bersedih hati; dan bergembiralah kamu dengan (memperoleh) surga yang telah dijanjikan kepadamu."'
    },
    content: [
      'Di kalangan para ulama salaf dan ahli hikmah, dikenal sebuah kaidah emas: "Al-Istiqâmah khairun min alfi karâmah" — keistiqomahan lebih baik daripada seribu karomah. Kalimat ini meluruskan cara pandang umat agar tidak terpukau oleh hal-hal ajaib yang menyalahi kebiasaan alam (khawâriqul-\'âdât), melainkan menakar kemuliaan seseorang dari keteguhan iman dan kesetiaannya menjalankan syariat Allah.',
      'Rasulullah SAW bersabda ketika Sufyan bin Abdillah Ats-Tsaqafi meminta nasihat paling ringkas dalam Islam: "Katakanlah: Aku beriman kepada Allah, lalu beristiqomahlah" (HR. Muslim). Dalam hadis shahih lainnya (HR. Bukhari dan Muslim), beliau menegaskan bahwa amalan yang paling dicintai Allah Ta\'ala adalah amalan yang paling kontinu meskipun sedikit (adwamuha wa in qalla).',
      'Mengapa istiqomah jauh lebih berat dan mulia daripada karomah? Sebab keajaiban sesaat tidak menjamin keselamatan akhirat dan terkadang justru mengundang sifat ujub atau menyerupai istidraj bila terlepas dari syariat. Sebaliknya, menjaga sholat lima waktu tepat waktu, konsisten membaca Al-Qur\'an, bersholawat, menunaikan zakat, dan memelihara muamalah halal setiap hari adalah bukti nyata keikhlasan dan taufik Allah.',
      'Di Islamicity, semangat istiqomah ini diwujudkan dalam amal harian yang ringan namun berkelanjutan—mulai dari pelacak tilawah 30 juz, target harian sholawat, zakat bulanan, hingga manajemen dakwah hyperlocal UPIC yang melayani umat tanpa henti.'
    ],
    keyTakeaways: [
      'Karomah sejati adalah keteguhan beribadah dan berakhlaq sesuai perintah Allah (QS. Hud [11]: 112).',
      'Amalan kecil yang terjaga rutin lebih dicintai Allah daripada semangat sesaat yang cepat padam.',
      'Istiqomah mendatangkan ketenangan malaikat dari rasa takut dan sedih (QS. Fussilat [41]: 30).',
      'Peradaban umat dibangun lewat konsistensi kolektif, bukan ketergantungan pada sensasi instan.'
    ]
  },
  {
    id: 'solusi-cerdas-global-islamicity-kaffah-2-208',
    title: 'Solusi Cerdas & Berdaya Terbaik Menuju Global Islamicity Kaffah (QS. Al-Baqarah [2]: 208)',
    kicker: 'Visi Peradaban · Islam Kaffah',
    author: 'Dewan Pakar, Ulama & Strategi Global Islamicity',
    date: 'Desember 2026',
    readTime: '6 menit baca',
    excerpt: 'Menghadirkan solusi cerdas dan berdaya terbaik bagi peradaban global dengan memasuki Islam secara menyeluruh (kaffah) sesuai QS. Al-Baqarah [2]: 208—menyatukan aqidah, ekonomi bebas riba, media dakwah, masjid, dan jaringan simpul global.',
    quranVerse: {
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُّبِينٌ',
      surah: 'QS. Al-Baqarah [2]: 208',
      translation: 'Wahai orang-orang yang beriman! Masuklah ke dalam Islam secara keseluruhan (kaffah), dan janganlah kamu ikuti langkah-langkah setan. Sungguh, ia musuh yang nyata bagimu.'
    },
    content: [
      'Perintah Allah SWT dalam QS. Al-Baqarah [2]: 208 agar orang-orang beriman masuk ke dalam Islam secara menyeluruh (kaffah) merupakan cetak biru paling cerdas untuk membangun peradaban yang berdaya. Krisis kemanusiaan, ketimpangan ekonomi ribawi, disinformasi digital, dan keterasingan batin lahir ketika manusia mengambil ajaran Islam secara parsial lalu mengikuti langkah-langkah setan (khutuwatisy-syaithan).',
      'Solusi cerdas berdaya terbaik dari Global Islamicity berpijak pada lima dimensi terpadu: (1) Tauhid dan tazkiyah yang menjaga arah hidup keluarga; (2) Kemandirian ekonomi syariah melalui penghapusan riba serta pengelolaan ZISWAF produktif lewat rekening amanah seperti Bank Mega Syariah (1000002201) dan BSI (7 8888 1919 8); (3) Penguasaan literasi dan media penyiaran dakwah tanpa iklan merusak lewat 70+ jaringan ARTVISI.',
      'Di tingkat wilayah (hyperlocal), dimensi keempat menghidupkan masjid sebagai pusat solusi warga—memadukan ibadah, layanan terapi kesehatan LimoCity, dan kelas pakar terukur melalui model UPIC agar operasional dakwah mandiri (BEP). Sedangkan di tingkat global, dimensi kelima mengonsolidasikan lebih dari 700 simpul ulama, santri, profesional, dan relawan lintas negeri.',
      'Dengan memadukan ketundukan kaffah pada wahyu, transparansi manajemen modern, dan solidaritas berjamaah, Global Islamicity bergerak dari rumah tangga hingga jejaring lintas negara menuju masyarakat Baldatun Thoyyibatun wa Rabbun Ghofur.'
    ],
    keyTakeaways: [
      'Islam Kaffah (QS. 2:208): Menolak sekularisme parsial dan langkah-langkah setan dalam seluruh aspek hidup.',
      'Solusi Cerdas: Integrasi wahyu, literasi digital, manajemen ZISWAF transparan, dan model kemandirian UPIC.',
      'Daya Terbaik: Transformasi mustahik menjadi muzakki serta penguatan masjid sebagai sentra solusi warga.',
      'Jangkauan Global: Sinergi siaran ARTVISI 24 jam dan 700+ simpul ulama serta profesional lintas wilayah.'
    ]
  },
  {
    id: 'resolusi-jihad-harta-jiwaraga-ulama',
    title: 'Resolusi Jihad di Jalan Allah dengan Harta & Jiwa Raga serta Peran Ulama Islamicity Saat Ini',
    kicker: 'Resolusi Jihad & Kepemimpinan Ulama',
    author: 'Majelis Ulama & Dewan Syariah Islamicity',
    date: 'November 2026',
    readTime: '6 menit baca',
    excerpt: 'Aktualisasi jihad fi sabilillah dengan harta (bi amwâlikum) dan jiwa raga (bi anfusikum) beserta empat peran strategis ulama Islamicity berdasarkan QS. An-Nisa [4]: 141, QS. Al-Hajj [22]: 78, QS. Fatir [35]: 28, QS. Ali \'Imran [3]: 104, dan QS. Thaha [20]: 124.',
    quranVerse: {
      arabic: 'وَجَاهِدُوا فِي اللَّهِ حَقَّ جِهَادِهِ ۚ هُوَ اجْتَبَاكُمْ وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ ۚ ... فَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَاعْتَصِمُوا بِاللَّهِ هُوَ مَوْلَاكُمْ ۖ فَنِعْمَ الْمَوْلَىٰ وَنِعْمَ النَّصِيرُ',
      surah: 'QS. Al-Hajj [22]: 78',
      translation: 'Dan berjihadlah kamu pada jalan Allah dengan jihad yang sebenar-benarnya... Maka dirikanlah sholat, tunaikanlah zakat, dan berpeganglah kamu pada tali Allah. Dia adalah Pelindungmu, maka Dialah sebaik-baik Pelindung dan sebaik-baik Penolong.'
    },
    content: [
      'Resolusi Jihad di jalan Allah bukanlah slogan historis semata, melainkan mandat abadi Al-Qur\'an yang memadukan pengorbanan harta (bi amwâlikum) dan kesungguhan jiwa raga (bi anfusikum). Dalam QS. Al-Hajj [22]: 78, Allah memerintahkan orang beriman untuk berjihad dengan jihad yang sebenar-benarnya (haqqa jihâdihi), menegakkan sholat, menunaikan zakat, serta berpegang teguh kepada tali Allah.',
      'Di tengah tantangan peradaban modern, QS. An-Nisa [4]: 141 menegaskan prinsip kedaulatan iman: Allah sekali-kali tidak akan memberi jalan kepada orang-orang kafir untuk menguasai kaum mukminin. Artinya, jihad harta melalui zakat produktif, wakaf media dakwah, dan pembebasan umat dari sistem ribawi merupakan keharusan strategis agar umat berdaulat secara ekonomi dan pemikiran.',
      'Gerakan tersebut membutuhkan kepemimpinan ulama yang berintegritas sebagaimana ditegaskan dalam QS. Fatir [35]: 28, bahwa sesungguhnya yang paling takut kepada Allah (khasyah) di antara hamba-hamba-Nya hanyalah para ulama. Bersama konsolidasi dakwah jama\'i yang menyeru kepada kebajikan dan menegakkan amar ma\'ruf nahi munkar (QS. Ali \'Imran [3]: 104), ulama Islamicity memikul amanah menyatukan pesantren, masjid, relawan, dan jaringan media dakwah.',
      'Akhirnya, QS. Thaha [20]: 124 memberikan peringatan tegas bahwa siapa saja yang berpaling dari peringatan Allah (dzikrullâh), baginya penghidupan yang sempit (ma\'îsyatan dhankâ). Karena itu, peran utama Ulama Islamicity saat ini adalah membimbing umat kembali kepada Al-Qur\'an, syariat, dzikir, dan ukhuwah agar krisis moral dan ekonomi berganti menjadi keberkahan dunia hingga keselamatan akhirat.'
    ],
    keyTakeaways: [
      'Jihad Harta & Jiwa Raga: Menyatukan zakat/wakaf produktif dengan pengabdian ilmu, tenaga, dan akhlaq.',
      'Kedaulatan Mukminin (QS. 4:141): Membangun kemandirian ekonomi syariah dan media dakwah umat.',
      'Ulama Ber-Khasyah (QS. 35:28 & 3:104): Memimpin barisan amar ma\'ruf nahi munkar secara kolektif.',
      'Obat Ma\'îsyatan Dhankâ (QS. 20:124): Mengembalikan kehidupan umat pada dzikrullah dan syariat Allah.'
    ]
  },
  {
    id: 'hakikat-mafahim-islam',
    title: 'Hakikat Mafâhîm Islam sebagai Pedoman Perilaku (Ḍawābiṭ)',
    kicker: 'Fikrah & Pedoman Perilaku Muslim',
    author: 'Dewan Pakar & Syariah Islamicity Media',
    date: 'November 2026',
    readTime: '5 menit baca',
    excerpt: 'Memahami mafâhîm Islam bukan sekadar tumpukan informasi akademis (ma\'lûmât), melainkan makna mendalam yang memiliki realitas faktual dan berfungsi sebagai pedoman perilaku (ḍawābiṭ) menuju keselamatan akhirat.',
    quranVerse: {
      arabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
      surah: 'QS. Al-Anbiya [21]: 107',
      translation: 'Dan Kami tidak mengutus engkau (Muhammad), melainkan sebagai rahmat bagi seluruh alam.'
    },
    content: [
      'Pemikiran Islam (mafâhîm) bukanlah sekadar tumpukan pengetahuan teoritis, akademik, atau wawasan ilmiah semata seperti astronomi, kedokteran, atau kimia (ma\'lûmât). Setiap makna yang ditunjukkan oleh mafâhîm Islam memiliki realitas faktual yang dapat ditunjuk—baik fakta terindra seperti hukum dan solusi kemasyarakatan, maupun hal gaib yang diyakini melalui akal dan penginderaan seperti malaikat, surga, dan neraka.',
      'Fungsi utama mafâhîm Islam adalah sebagai ḍawābiṭ (pedoman dan aturan) untuk mengarahkan perilaku manusia dalam kehidupan dunia menuju keselamatan di akhirat. Oleh karena itu, seorang Muslim wajib memahami dua hal mendasar: pertama, Islam hadir sebagai undang-undang pengatur perilaku (al-nâhiyah al-\'amaliyyah) yang menitikberatkan pengamalan nyata dalam interaksi manusia. Jika Islam hanya dipelajari sebagai materi pengajaran tanpa diamalkan, Islam akan kehilangan daya hidup dan ruh aslinya—sebagaimana pemahaman orientalis yang hanya mencari kepuasan ilmiah.',
      'Kedua, Al-Qur\'an dan Hadis berkedudukan sebagai Dîn dan Syariat. Ayat-ayat tentang alam semesta—seperti peredaran matahari, lautan, gunung, dan tumbuhan—tidak diturunkan sebagai teori sains, geografi, atau eksperimen kimia, melainkan untuk mengarahkan akal manusia kepada kekuasaan dan keagungan Allah agar hati tunduk beriman kepada-Nya.',
      'Seluruh nash sumber hukum Islam (baik dari segi manthûq, mafhûm, maupun dalâlah) berpusat pada satu poros utama: Aqidah beserta hukum-hukum syariat dan pemikiran yang terpancar darinya. Mengetahui hukum syariat tanpa merealisasikannya sebagai pedoman hidup sehari-hari adalah musibah yang melemahkan pengaruh Islam; karena itu Islam wajib diposisikan secara kaffah untuk kebahagiaan dunia dan keselamatan akhirat.'
    ],
    keyTakeaways: [
      'Mafâhîm adalah makna faktual yang menjadi pedoman perilaku (ḍawābiṭ), bukan sekadar informasi teoritis.',
      'Islam adalah undang-undang praktis (al-nâhiyah al-\'amaliyyah), bukan sekadar bahan hafalan akademis.',
      'Ayat-ayat kauniyah bertujuan membangkitkan kesadaran atas kekuasaan dan keagungan Allah SWT.',
      'Seluruh nash berporos pada Aqidah dan syariat sebagai petunjuk, rahmat, nasihat, dan solusi hidup.'
    ]
  },
  {
    id: 'konsep-islamicity-modern',
    title: 'Konsep Media Islamicity dalam Perspektif Al-Qur’an, Sunnah, Para Ahli, dan Praktik Global',
    kicker: 'Landasan Teologis & Manajemen Aset',
    author: 'Dewan Pakar & Syariah Islamicity Media',
    date: 'Oktober 2026',
    readTime: '6 menit baca',
    excerpt: 'Memahami Islamicity sebagai wadah induk landasan spiritual dan moral dalam pengelolaan aset, tata kelola media dakwah, dan ekosistem keuangan Islam yang adil dan berkelanjutan.',
    quranVerse: {
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ ۖ وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ',
      surah: 'QS. Al-Maidah [5]: 8',
      translation: 'Wahai orang-orang yang beriman, jadilah kamu penegak keadilan karena Allah, (ketika) menjadi saksi dengan adil. Dan janganlah kebencianmu terhadap suatu kaum mendorong kamu untuk berlaku tidak adil. Berlaku adillah, karena adil itu lebih dekat kepada takwa.'
    },
    content: [
      'Istilah “Islamicity” merujuk pada segala sesuatu yang berkaitan dengan Islam, baik itu nilai-nilai, prinsip, hukum, maupun praktik peradaban sehari-hari. Dalam konteks “induk sosialisasi legalitas aset manajemen dan induk collateral serta induk tatanan yang maha mulya Allah SWT”, Islamicity merupakan wadah spiritual dan moral dalam pengelolaan aset publik dan komunikasi massa.',
      'Al-Qur\'an dan Sunnah meletakkan empat pilar fundamental: Keadilan (\'Adalah) dalam setiap muamalah tanpa eksploitasi, Amanah (transparansi dan akuntabilitas kepemilikan), Kehalalan (bebas dari riba, maysir, dan gharar), serta Keseimbangan (Mizan antara kemakmuran duniawi dan bekal ukhrawi).',
      'Para ahli keuangan Islam modern telah mengkodifikasikan instrumen syariah berdaya guna tinggi: Sukuk (surat berharga berbasis aset riil), Mudarabah (kerjasama bagi hasil antara shahibul maal dan mudharib), Musyarakah (kemitraan modal setara), serta Murabahah (jual beli transparan dengan margin jelas).',
      'Di panggung global, platform media berperan sebagai akselerator literasi dan pemersatu umat, merajut potensi ekonomi mikro menjadi kekuatan raksasa yang mandiri dan bermartabat.'
    ],
    keyTakeaways: [
      'Empat Pilar: Keadilan, Amanah, Kehalalan, dan Keseimbangan Hidup.',
      'Instrumen Nyata: Sukuk, Mudarabah, Musyarakah, dan Murabahah.',
      'Media Berjamaah: Mengubah pusat biaya (cost center) menjadi penggerak nilai sosial & ekonomi nyata.'
    ]
  },
  {
    id: 'narasi-terbaik-media-islam',
    title: 'Strategi Menyusun Narasi Positif Islamicity di Era Digital',
    kicker: 'Komunikasi & Peradaban',
    author: 'Divisi Redaksi & Dakwah Hyperlocal',
    date: 'Oktober 2026',
    readTime: '5 menit baca',
    excerpt: 'Bagaimana menghadirkan narasi dakwah yang humanis, menangkal stigmatisasi, dan membuktikan solusi Islam atas kemiskinan dan ketimpangan sosial melalui jurnalisme beradab.',
    quranVerse: {
      arabic: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ',
      surah: 'QS. An-Nahl [16]: 125',
      translation: 'Serulah (manusia) kepada jalan Tuhan-mu dengan hikmah dan pelajaran yang baik dan bantahlah mereka dengan cara yang baik.'
    },
    content: [
      'Media bukan sekadar alat transmisi informasi, melainkan medium penyempurna akhlaq sebagaimana teladan baginda Rasulullah SAW. Dalam membangun narasi Islamicity yang memikat dan dipercaya, fokus harus bertumpu pada kisah manusia (Human Stories).',
      'Cerita inspiratif tentang wirausahawan Muslim yang memberdayakan desanya, dokter relawan yang melayani mustahik tanpa biaya, serta saintis Muslim yang memecahkan problematika lingkungan memiliki daya sentuh berkali-kali lipat dibanding ceramah normatif.',
      'Visual yang memikat dan data terpercaya (infografis, live broadcast, podcast interaktif) memudahkan generasi muda mencerna substansi syariah tanpa terbebani jargon berbelit.',
      'Bahasa yang inklusif dan solutif menangkal stigmatisasi negatif, menegaskan bahwa nilai-nilai Islam sejalan dengan keadilan universal yang didambakan seluruh umat manusia.'
    ],
    keyTakeaways: [
      'Fokus pada kisah nyata pemberdayaan dan keteladanan akhlaq.',
      'Gunakan infografis, video pendek, dan siaran langsung tanpa iklan yang mengganggu.',
      'Bangun sinergi dengan 70+ jaringan ARTVISI dan komunitas dakwah akar rumput.'
    ]
  },
  {
    id: 'maulid-nabi-penyempurna-akhlaq',
    title: 'Maulid Nabi Muhammad SAW: Meneguhkan Komitmen Peradaban Akhlaq Mulya',
    kicker: 'Spiritualitas & Keteladanan',
    author: 'Majelis As-Sholawat Islamicity',
    date: 'Oktober 2026',
    readTime: '4 menit baca',
    excerpt: 'Menggemakan jutaan sholawat bersama sebagai gerakan spiritual dan aksi riil meneruskan estafet perjuangan Rasulullah SAW menuju Baldatun Thoyyibatun wa Rabbun Ghofur.',
    quranVerse: {
      arabic: 'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',
      surah: 'QS. Al-Ahzab [33]: 56',
      translation: 'Sesungguhnya Allah dan malaikat-malaikat-Nya bersholawat untuk Nabi. Wahai orang-orang yang beriman, bersholawatlah kamu untuk Nabi dan ucapkanlah salam penghormatan kepadanya.'
    },
    content: [
      'Peringatan Maulid Nabi Muhammad SAW senantiasa menjadi panggilan jiwa bagi setiap insan beriman untuk merenungi misi agung kenabian: "Innama bu\'itstu li-utammima makarimal akhlaq" (Sesungguhnya aku diutus hanyalah untuk menyempurnakan kemuliaan akhlaq).',
      'Gerakan Jutaan Sholawat Digital Islamicity Media dirancang bukan sekadar hitungan angka di layar, melainkan ikhtiar menghidupkan dzikir di sanubari jutaan Muslim serentak dari pelosok kampung hingga mancanegara.',
      'Melalui satu ketukan tombol sholawat, doa terpanjat bagi keselamatan bangsa-bangsa Islam, kemandirian ekonomi dhuafa, dan keberkahan bagi para pemimpin yang amanah dan istiqomah melayani rakyat.'
    ],
    keyTakeaways: [
      'Sholawat adalah wasilah syafaat dan pembuka pintu rahmat Ilahi.',
      'Menghubungkan dzikir lisan dengan perbaikan akhlaq kepemimpinan dan muamalah.',
      'Penyebaran dakwah sholawat sebagai sedekah jariyah tanpa batas ruang dan waktu.'
    ]
  }
];
