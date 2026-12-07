import React, { useState, useEffect } from 'react';
import { NavTab } from '../types/islamicity';
import {
  BookOpen,
  Compass,
  Coins,
  Globe2,
  ShieldCheck,
  Sparkles,
  Users,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Landmark,
  Layers,
  Tv,
  HeartHandshake,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

interface GlobalIslamicityKaffahModuleProps {
  onSelectTab?: (tab: NavTab) => void;
  onOpenQrisWithAmount?: (amount: number, category: string) => void;
  onOpenKhatamTracker?: () => void;
}

interface KaffahDimension {
  id: string;
  index: string;
  label: string;
  arabicConcept: string;
  title: string;
  quranAnchor: string;
  partialTrap: string;
  smartSolution: string;
  bestEmpowerment: string;
  deliverables: string[];
  actionLabel: string;
  targetTab?: NavTab;
  actionType?: 'tab' | 'khatam' | 'qris';
}

const KAFFAH_DIMENSIONS: KaffahDimension[] = [
  {
    id: 'aqidah-ruhiyah',
    index: '01',
    label: 'Aqidah & Ruhiyah',
    arabicConcept: 'التَّوْحِيدُ وَالتَّزْكِيَةُ',
    title: 'Tauhid Murni & Benteng dari Langkah Setan',
    quranAnchor: 'QS. Al-Baqarah [2]: 208 · QS. Thaha [20]: 124',
    partialTrap:
      'Memisahkan spiritualitas dari aturan hidup (sekularisme parsial), menjadikan ibadah sekadar rutinitas seremonial tanpa ketundukan penuh pada syariat Allah, sehingga mudah terseret langkah-langkah setan.',
    smartSolution:
      'Menjadikan Al-Qur’an dan As-Sunnah sebagai kompas tunggal keputusan harian (ḍawābiṭ), dipelihara melalui sholat tepat waktu, tilawah terukur 30 juz, dan pembiasaan sholawat.',
    bestEmpowerment:
      'Setiap warga Islamicity menjaga ketahanan ruhiyah keluarga dengan jadwal ibadah konsisten dan majelis ilmu terarah agar jiwa tenang dan tidak mengalami ma’îsyatan dhankâ (penghidupan yang sempit).',
    deliverables: [
      'Penegakan sholat lima waktu berjamaah & pengingat adzan teratur',
      'Target khatam 30 Juz Al-Qur’an dengan mutaba’ah harian',
      'Dzikir & sholawat harian sebagai penguat akhlaq dan keikhlasan',
    ],
    actionLabel: 'Buka Jadwal Sholat & Alarm',
    targetTab: 'jadwal-sholat',
    actionType: 'tab',
  },
  {
    id: 'ekonomi-muamalah',
    index: '02',
    label: 'Ekonomi Berdaulat',
    arabicConcept: 'الِاقْتِصَادُ الْإِسْلَامِيُّ',
    title: 'Kemandirian Ekonomi Syariah & ZISWAF Produktif',
    quranAnchor: 'QS. Al-Baqarah [2]: 208 · QS. Al-Hajj [22]: 78',
    partialTrap:
      'Mengamalkan ibadah mahdhah tetapi tetap bergantung pada sistem riba, transaksi penuh gharar, dan pengelolaan dana sosial yang bersifat konsumtif tanpa strategi pemberdayaan jangka panjang.',
    smartSolution:
      'Mengintegrasikan akad syariah murni (Mudarabah, Musyarakah, Murabahah, Sukuk aset riil) dengan penghimpunan ZISWAF terukur serta transparansi laporan keuangan.',
    bestEmpowerment:
      'Mengubah mustahik menjadi muzakki melalui modal usaha halal, penguatan sentra ekonomi mikro UPIC, dan penyaluran amanah lewat QRIS serta Bank Mega Syariah (1000002201) / BSI (7 8888 1919 8).',
    deliverables: [
      'Audit zakat penghasilan, maal, emas, dan perdagangan setiap bulan',
      'Pembiayaan bebas riba & pendampingan UMKM halal berbasis masjid',
      'Laporan riwayat zakat transparan & siap unduh (PDF) untuk akuntabilitas',
    ],
    actionLabel: 'Hitung Zakat & Wakaf Sekarang',
    targetTab: 'zakat-qris',
    actionType: 'tab',
  },
  {
    id: 'ilmu-media',
    index: '03',
    label: 'Ilmu & Media Global',
    arabicConcept: 'الْإِعْلَامُ وَالدَّعْوَةُ',
    title: 'Literasi Cerdas & Jaringan Penyiaran Peradaban',
    quranAnchor: 'QS. An-Nahl [16]: 125 · QS. Fatir [35]: 28',
    partialTrap:
      'Membiarkan ruang publik dan layar digital generasi muda dikuasai konten nir-adab, hoaks, dan narasi yang menjauhkan umat dari petunjuk ulama rabbani.',
    smartSolution:
      'Memanfaatkan teknologi digital, siaran multi-kanal bebas iklan komersial (ARTVISI 70+ kanal), dan kurikulum kajian terstruktur untuk menyebarkan mafâhîm Islam secara cerdas dan jernih.',
    bestEmpowerment:
      'Menjadikan media dakwah sebagai aset strategis yang mandiri secara operasional (model City Media & UPIC hyperlocal) sehingga narasi kebenaran menjangkau rumah tangga Muslim di seluruh dunia.',
    deliverables: [
      'Siaran Live TV & Radio Islami 24 jam tanpa jeda iklan merusak',
      'Produksi kajian tematik, podcast keluarga, dan kelas pakar terukur',
      'Pengukuran kinerja dakwah berbasis data & target KPI berkelanjutan',
    ],
    actionLabel: 'Tonton Siaran ARTVISI Global',
    targetTab: 'tv-radio',
    actionType: 'tab',
  },
  {
    id: 'sosial-masjid',
    index: '04',
    label: 'Masjid & Komunitas',
    arabicConcept: 'الْمَسْجِدُ وَالْمُجْتَمَعُ',
    title: 'Masjid sebagai Pusat Solusi Warga & Ukhuwah',
    quranAnchor: 'QS. Ali ‘Imran [3]: 104 · QS. Al-Anbiya [21]: 107',
    partialTrap:
      'Mempersempit fungsi masjid hanya sebagai bangunan sholat seremonial yang terkunci di luar jam ibadah, sementara warga sekitar kesulitan mencari layanan kesehatan, pendidikan, dan solidaritas sosial.',
    smartSolution:
      'Menghidupkan masjid sebagai pusat literasi, layanan kesehatan/terapi Islami, musyawarah warga, dan simpul distribusi logistik kemanusiaan yang tangkas.',
    bestEmpowerment:
      'Menghubungkan masjid terdekat dengan jaringan UPIC dan Forum Ukhuwah agar setiap persoalan keluarga dan sosial segera tertangani oleh barisan amar ma’ruf nahi munkar yang solid.',
    deliverables: [
      'Pemetaan masjid terdekat & akses kegiatan jamaah berbasis lokasi',
      'Forum diskusi & pendampingan masalah dakwah, keluarga, dan muamalah',
      'Program Terapi LimoCity & Expert Class yang menopang kemandirian masjid',
    ],
    actionLabel: 'Buka Peta Masjid Sekitar',
    targetTab: 'peta-masjid',
    actionType: 'tab',
  },
  {
    id: 'simpul-global',
    index: '05',
    label: 'Simpul Global',
    arabicConcept: 'الشَّبَكَةُ الْعَالَمِيَّةُ',
    title: 'Konsolidasi 700+ Simpul Ulama, Santri & Profesional',
    quranAnchor: 'QS. An-Nisa [4]: 141 · QS. Al-Maidah [5]: 8',
    partialTrap:
      'Potensi besar ulama, santri, dokter, insinyur, pengusaha, dan relawan Muslim berjalan terpencar-pencar tanpa koordinasi, sehingga kalah pengaruh oleh jaringan global yang terorganisir.',
    smartSolution:
      'Merajut direktori terpadu 700+ simpul lintas profesi, alumni, perempuan, pakar, dan pesantren dalam satu ekosistem misi menuju Baldatun Thoyyibatun wa Rabbun Ghofur.',
    bestEmpowerment:
      'Melahirkan kolaborasi lintas kota hingga lintas negara—mulai dari rantai pasok halal, solidaritas kemanusiaan global, hingga dukungan dana abadi umat.',
    deliverables: [
      'Direktori terverifikasi simpul relawan, ulama, pakar, dan profesional',
      'Sinergi program UPIC hyperlocal yang dapat direplikasi di berbagai kota',
      'Kesiapan kader peradaban yang berilmu, ber-khasyah, dan berdaya saing global',
    ],
    actionLabel: 'Jelajahi 700+ Simpul Umat',
    targetTab: 'simpul-umat',
    actionType: 'tab',
  },
];

interface ReadinessCheckItem {
  id: string;
  domain: 'Ruhiyah' | 'Muamalah' | 'Keluarga' | 'Dakwah Global';
  title: string;
  guidance: string;
}

const READINESS_ITEMS: ReadinessCheckItem[] = [
  {
    id: 'kaffah-sholat-quran',
    domain: 'Ruhiyah',
    title: 'Menjaga sholat tepat waktu & tilawah Al-Qur’an harian terukur',
    guidance: 'Mengokohkan fondasi keimanan agar terhindar dari kelalaian (QS. 2:208 & QS. 20:124).',
  },
  {
    id: 'kaffah-sholawat-dzikir',
    domain: 'Ruhiyah',
    title: 'Membiasakan dzikir pagi-petang dan target sholawat harian',
    guidance: 'Menjaga kejernihan hati dan melembutkan akhlaq dalam berinteraksi dengan sesama.',
  },
  {
    id: 'kaffah-bebas-riba',
    domain: 'Muamalah',
    title: 'Menghindari transaksi riba, gharar, dan maysir dalam keuangan',
    guidance: 'Memilih bank dan akad syariah yang adil sebagai wujud ketaatan ekonomi secara kaffah.',
  },
  {
    id: 'kaffah-ziswaf-rutin',
    domain: 'Muamalah',
    title: 'Menghitung zakat berkala & menyalurkan infaq/wakaf produktif',
    guidance: 'Mengalirkan harta halal untuk pemberdayaan dhuafa dan kemandirian media dakwah.',
  },
  {
    id: 'kaffah-keluarga-adab',
    domain: 'Keluarga',
    title: 'Membina adab keluarga & konsumsi informasi halal di rumah',
    guidance: 'Menjadikan rumah sebagai madrasah pertama dengan siaran edukatif yang menjaga fitrah anak.',
  },
  {
    id: 'kaffah-ilmu-ulama',
    domain: 'Keluarga',
    title: 'Rutin menyimak majelis ilmu ulama terpercaya sebagai kompas hidup',
    guidance: 'Menjadikan fatwa dan teladan ulama ber-khasyah sebagai benteng dari syubhat.',
  },
  {
    id: 'kaffah-masjid-simpul',
    domain: 'Dakwah Global',
    title: 'Aktif memakmurkan masjid sekitar & mendukung simpul umat',
    guidance: 'Mengubah kepedulian menjadi kontribusi tenaga, profesi, atau jejaring nyata.',
  },
  {
    id: 'kaffah-narasi-global',
    domain: 'Dakwah Global',
    title: 'Turut menyebarkan narasi kebaikan & solusi Islam yang rahmatan lil ‘alamin',
    guidance: 'Menjadi duta akhlaq mulia di lingkungan kerja, komunitas lokal, maupun ruang digital global.',
  },
];

const GLOBAL_ECOSYSTEM_TIERS = [
  {
    step: 'Tahap 01',
    scope: 'Pribadi & Keluarga Kaffah',
    subtitle: 'Fondasi Ketahanan Iman & Rumah Tangga',
    description:
      'Memulai ketaatan menyeluruh dari diri dan keluarga: sholat berjamaah, khatam Al-Qur’an, sholawat, nafkah halal bebas riba, serta literasi tontonan yang bersih.',
    anchorMetric: 'Harian · Ibadah, Adab & Nafkah Halal',
  },
  {
    step: 'Tahap 02',
    scope: 'Masjid & Sentra UPIC Hyperlocal',
    subtitle: 'Eksekusi Pemberdayaan Berbasis Wilayah',
    description:
      'Masjid dan Unit Pemberdayaan (UPIC) menjadi pusat solusi warga—mengelola zakat produktif, layanan terapi kesehatan, kelas pakar, dan penguatan ekonomi mikro setempat.',
    anchorMetric: 'Bulanan · ZISWAF Produktif & Mandiri Biaya',
  },
  {
    step: 'Tahap 03',
    scope: 'Jaringan Global Islamicity & ARTVISI',
    subtitle: 'Konsolidasi Media, Ulama & Simpul Lintas Negeri',
    description:
      'Menghubungkan 70+ kanal TV/Radio ARTVISI dan 700+ simpul ulama, santri, pakar, serta profesional untuk menghadirkan solusi Islam kaffah bagi masyarakat global.',
    anchorMetric: 'Berkelanjutan · 70+ Kanal Siaran & 700+ Simpul',
  },
];

const STORAGE_KEY = 'islamicity_kaffah_readiness_v1';

export const GlobalIslamicityKaffahModule: React.FC<GlobalIslamicityKaffahModuleProps> = ({
  onSelectTab,
  onOpenQrisWithAmount,
  onOpenKhatamTracker,
}) => {
  const [selectedDimId, setSelectedDimId] = useState<string>(KAFFAH_DIMENSIONS[0].id);
  const [domainFilter, setDomainFilter] = useState<
    'Semua' | 'Ruhiyah' | 'Muamalah' | 'Keluarga' | 'Dakwah Global'
  >('Semua');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const activeDim =
    KAFFAH_DIMENSIONS.find((item) => item.id === selectedDimId) ?? KAFFAH_DIMENSIONS[0];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDimensionAction = (dim: KaffahDimension) => {
    if (dim.actionType === 'khatam' && onOpenKhatamTracker) {
      onOpenKhatamTracker();
      return;
    }
    if (dim.actionType === 'qris' && onOpenQrisWithAmount) {
      onOpenQrisWithAmount(100000, 'wakaf');
      return;
    }
    if (dim.targetTab && onSelectTab) {
      onSelectTab(dim.targetTab);
    }
  };

  const filteredItems =
    domainFilter === 'Semua'
      ? READINESS_ITEMS
      : READINESS_ITEMS.filter((item) => item.domain === domainFilter);

  const readinessPct = Math.round((checkedIds.length / READINESS_ITEMS.length) * 100);

  return (
    <div className="space-y-8">
      {/* Editorial Hero & Poros Ayat QS. Al-Baqarah [2]: 208 */}
      <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border border-emerald-700/40 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium">
          <span>Global Islamicity Kaffah</span>
          <span aria-hidden="true">·</span>
          <span>QS. Al-Baqarah [2]: 208</span>
          <span aria-hidden="true">·</span>
          <span>Solusi Cerdas &amp; Pemberdayaan Umat</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight text-balance">
              Solusi Cerdas &amp; Berdaya Terbaik Menuju Global Islamicity Kaffah
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              Seruan Ilahi dalam <strong className="text-amber-300">QS. Al-Baqarah [2]: 208</strong> memerintahkan kaum beriman masuk ke dalam Islam secara menyeluruh (<span className="italic text-emerald-300">kāffah</span>)—menyatukan kecerdasan syariah, ketahanan ekonomi tanpa riba, kekuatan media dakwah, dan solidaritas simpul global untuk menjawab krisis peradaban.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onSelectTab && onSelectTab('zakat-qris')}
                className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Coins className="w-4 h-4" />
                <span>Zakat &amp; Wakaf Berdaya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onSelectTab && onSelectTab('analitik-upic')}
                className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Landmark className="w-4 h-4 text-amber-300" />
                <span>Model Cerdas UPIC</span>
              </button>

              {onOpenKhatamTracker && (
                <button
                  type="button"
                  onClick={onOpenKhatamTracker}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Tracker Khatam 30 Juz</span>
                </button>
              )}
            </div>
          </div>

          {/* Primary Quranic Anchor Card */}
          <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950/90 border border-emerald-700/40 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs text-emerald-400 font-semibold">
              <span>Dalil Utama · Al-Baqarah [2]: 208</span>
              <span className="text-amber-300">Landasan Kaffah</span>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-right text-xl sm:text-2xl text-amber-200 leading-loose"
            >
              يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُّبِينٌ
            </p>
            <p className="text-xs text-emerald-300/90 italic leading-relaxed">
              Yā ayyuhallażīna āmanudkhulū fis-silmi kāffah, wa lā tattabi‘ū khuṭuwātisy-syaiṭān, innahū lakum ‘aduwwum mubīn.
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pt-2 border-t border-slate-800">
              &ldquo;Wahai orang-orang yang beriman! Masuklah ke dalam Islam secara keseluruhan (kaffah), dan janganlah kamu ikuti langkah-langkah setan. Sungguh, ia musuh yang nyata bagimu.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Matriks 5 Dimensi Solusi Cerdas & Berdaya */}
      <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Lima Dimensi Solusi Cerdas &amp; Berdaya Terbaik (Kaffah)</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              Pilih dimensi untuk membandingkan jebakan pemahaman parsial dengan solusi cerdas dan langkah pemberdayaan di ekosistem Islamicity.
            </p>
          </div>
          <div className="text-xs text-slate-400 whitespace-nowrap">
            5 Pilar Sistem Hidup Islami
          </div>
        </div>

        {/* Dimension Selector Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Pilih dimensi Global Islamicity Kaffah"
        >
          {KAFFAH_DIMENSIONS.map((dim) => {
            const isSelected = dim.id === activeDim.id;
            return (
              <button
                key={dim.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedDimId(dim.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  isSelected
                    ? 'bg-emerald-600 border-emerald-500 text-slate-950'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {dim.index}. {dim.label}
              </button>
            );
          })}
        </div>

        {/* Active Dimension Detail View */}
        <div className="p-5 sm:p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-400 tabular-nums">
                <span>Dimensi {activeDim.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDim.quranAnchor}</span>
              </div>
              <h5 className="text-lg sm:text-xl font-bold text-white">
                {activeDim.title}
              </h5>
            </div>
            <div className="font-arabic text-xl text-amber-300 text-right shrink-0">
              {activeDim.arabicConcept}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Jebakan Parsial */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-red-300">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>Risiko Parsial &amp; Langkah Setan</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeDim.partialTrap}
              </p>
            </div>

            {/* Solusi Cerdas */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Solusi Cerdas (Hikmah &amp; Syariah)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeDim.smartSolution}
              </p>
            </div>

            {/* Daya Terbaik */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-700/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Daya Terbaik (Eksekusi Nyata)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeDim.bestEmpowerment}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <ul className="space-y-1.5 text-xs text-slate-300">
              {activeDim.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleDimensionAction(activeDim)}
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <span>{activeDim.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Arsitektur Skala Global (Dari Keluarga ke Peradaban Global) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Arsitektur Skala Global Islamicity</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              Bagaimana solusi kaffah bergerak dari ketahanan rumah tangga hingga jaringan dakwah dan ekonomi lintas wilayah.
            </p>
          </div>
          <span className="text-xs text-emerald-400 font-medium whitespace-nowrap">
            Hyperlocal-to-Global Model
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {GLOBAL_ECOSYSTEM_TIERS.map((tier) => (
            <div
              key={tier.step}
              className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span className="font-mono font-bold text-amber-300">{tier.step}</span>
                  <span className="text-slate-400">{tier.anchorMetric}</span>
                </div>
                <h5 className="text-base font-bold text-white leading-snug">
                  {tier.scope}
                </h5>
                <div className="text-xs font-medium text-emerald-300">
                  {tier.subtitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {tier.description}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Terintegrasi dalam ekosistem Islamicity Media</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Muhasabah & Peta Aksi Kaffah Pribadi */}
      <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Audit Kesiapan Amal Kaffah (QS. Al-Baqarah [2]: 208)</span>
            </h4>
            <p className="text-xs text-slate-400">
              Tandai komitmen nyata Anda lintas aspek ruhiyah, muamalah bebas riba, pembinaan keluarga, dan kontribusi dakwah global.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
              {(['Semua', 'Ruhiyah', 'Muamalah', 'Keluarga', 'Dakwah Global'] as const).map(
                (domainName) => (
                  <button
                    key={domainName}
                    type="button"
                    onClick={() => setDomainFilter(domainName)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      domainFilter === domainName
                        ? 'bg-emerald-600 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {domainName}
                  </button>
                )
              )}
            </div>

            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Real-time Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="text-slate-400">Capaian Komitmen Hidup Kaffah Anda</span>
            <span className="font-bold text-emerald-400">
              {checkedIds.length}/{READINESS_ITEMS.length} langkah aktif ({readinessPct}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={readinessPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Persentase komitmen amal kaffah"
            className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-300"
              style={{ width: `${readinessPct}%` }}
            />
          </div>
        </div>

        {/* Interactive Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredItems.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                aria-pressed={isChecked}
                className={`p-4 rounded-xl border text-left transition-colors flex items-start gap-3 ${
                  isChecked
                    ? 'bg-emerald-950/35 border-emerald-500/50 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                    isChecked
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                      : 'border-slate-600 bg-slate-900'
                  }`}
                >
                  {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-amber-300">
                    Aspek {item.domain}
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-snug text-white">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.guidance}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Direct Rekening & Action Footer */}
        <div className="pt-4 border-t border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs">
          <div className="space-y-1 text-slate-300">
            <div className="font-semibold text-white flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Saluran Resmi Pemberdayaan Global Islamicity</span>
            </div>
            <p className="text-slate-400 tabular-nums">
              <strong className="text-amber-300">Islamicenter (Al Islamicity) · Bank Mega Syariah: 1000002201</strong> (Konfirmasi WA:{' '}
              <span className="font-mono text-emerald-300">087772094424</span>) ·{' '}
              <strong className="text-amber-300">ARTVISI · BSI: 7 8888 1919 8</strong> (Konfirmasi WA:{' '}
              <span className="font-mono text-emerald-300">0822 2882 1515</span>)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQrisWithAmount && onOpenQrisWithAmount(100000, 'wakaf')}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Dukung Program via QRIS</span>
            </button>
            {onSelectTab && (
              <button
                type="button"
                onClick={() => onSelectTab('komunitas')}
                className="px-3.5 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                <span>Forum Ukhuwah</span>
              </button>
            )}
            {onSelectTab && (
              <button
                type="button"
                onClick={() => onSelectTab('tv-radio')}
                className="px-3.5 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Tv className="w-3.5 h-3.5 text-emerald-400" />
                <span>Live TV &amp; Radio</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
