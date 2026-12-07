import React, { useState, useEffect } from 'react';
import { NavTab } from '../types/islamicity';
import {
  Tv,
  ShieldCheck,
  BarChart3,
  Building2,
  Coins,
  Layers,
  Users,
  CheckCircle2,
  Maximize2,
  Download,
  X,
  RotateCcw,
  ArrowRight,
  Compass,
  Landmark,
} from 'lucide-react';

interface KomisiPenyiaranVisiMisiModuleProps {
  onSelectTab?: (tab: NavTab) => void;
  onOpenQrisWithAmount?: (amount: number, category: string) => void;
}

const MASTERPLAN_INFOGRAPHIC_SRC = '/assets/aistudio/image_de9ec62d.png';
const GOVERNANCE_STORAGE_KEY = 'islamicity_kpi_governance_checks_v1';

interface MissionItem {
  number: string;
  title: string;
  infographicAnchor: string;
  description: string;
}

const KPI_MISSIONS: MissionItem[] = [
  {
    number: '01',
    title: 'Menegakkan Tata Kelola Profesional',
    infographicAnchor: 'Tata Kelola Profesional · Konsultan & CEO',
    description:
      'Membangun sistem tata kelola penyiaran yang transparan dan efisien, dengan struktur manajemen yang kompeten (seperti Konsultan dan CEO).',
  },
  {
    number: '02',
    title: 'Menjamin Akuntabilitas',
    infographicAnchor: 'Akuntabilitas · Laporan Tepat Waktu (Real-time Reporting)',
    description:
      'Melaksanakan transparansi penuh dalam pengelolaan, dengan Laporan Tepat Waktu (Real-time Reporting) yang akurat kepada seluruh pemangku kepentingan.',
  },
  {
    number: '03',
    title: 'Membangun Komite Pengawas yang Berintegritas',
    infographicAnchor: 'Komite Pengawas · Konsultan Masjid, MUI, BWI, Muhammadiyah',
    description:
      'Mengelola dan mengawasi entitas strategis (seperti Konsultan Masjid, MUI, BWI, Muhammadiyah, dll.) untuk memastikan keselarasan dengan nilai-nilai keislaman (Kaffaah).',
  },
  {
    number: '04',
    title: 'Mengintegrasikan Penyiaran dengan Ekosistem Digital',
    infographicAnchor: 'Ekosistem Superaplikasi & Data Real-time',
    description:
      'Memanfaatkan teknologi dan data real-time untuk meningkatkan efektivitas, kecepatan, dan dampak dakwah serta informasi kepada publik.',
  },
  {
    number: '05',
    title: 'Berorientasi pada Kemaslahatan Umat',
    infographicAnchor: 'Lingkungan Kota Santri Kaffaah',
    description:
      'Memastikan setiap kebijakan dan konten penyiaran memberikan manfaat nyata bagi peningkatan kualitas hidup dan spiritualitas masyarakat di lingkungan Kota Santri.',
  },
];

interface MasterplanPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  headlineMetric: string;
  highlights: Array<{ label: string; value: string }>;
  summary: string;
}

const MASTERPLAN_PILLARS: MasterplanPillar[] = [
  {
    id: 'pilar-4',
    code: 'Pilar 4',
    title: 'Tata Kelola Profesional & Akuntabilitas (Governance)',
    subtitle: 'Poros Utama Komisi Penyiaran Islamicity',
    headlineMetric: 'Real-time Reporting · Komite Pengawas Lintas Lembaga',
    highlights: [
      { label: 'Struktur Manajemen', value: 'Konsultan & CEO Kompeten' },
      { label: 'Entitas Pengawas', value: 'Konsultan Masjid, MUI, BWI, Muhammadiyah, dll.' },
      { label: 'Sistem Pelaporan', value: 'Laporan Tepat Waktu (Real-time Reporting)' },
      { label: 'Tujuan Ekosistem', value: 'Kota Santri Kaffaah Cerdas & Berdaya Global' },
    ],
    summary:
      'Menjadi landasan langsung Visi & Misi Komisi Penyiaran Islamicity untuk menjamin setiap kebijakan penyiaran, distribusi konten, dan pengelolaan amanah berjalan transparan serta terawasi.',
  },
  {
    id: 'pilar-1',
    code: 'Pilar 1',
    title: 'Pengembangan Lahan Berdaya (Asset-Backed Development)',
    subtitle: 'Fondasi Aset Fisik Kota Santri',
    headlineMetric: 'Target Luas 200 – 404 HA · Kemitraan Awal Rp 4 Milyar',
    highlights: [
      { label: 'Target Kawasan', value: '200 – 404 Hektare (HA)' },
      { label: 'Penguasaan Lahan Awal (A3)', value: '2 HA senilai Rp 2 Milyar' },
      { label: 'Sinergi Pembangunan (A4)', value: 'Senilai Rp 2 Milyar' },
      { label: 'Total Kemitraan Awal', value: 'Rp 4 Milyar' },
    ],
    summary:
      'Memastikan pengembangan kawasan Kota Santri memiliki basis aset lahan riil yang kuat sebagai penopang kemandirian pesantren, pusat dakwah, dan pemberdayaan ekonomi umat.',
  },
  {
    id: 'pilar-2',
    code: 'Pilar 2',
    title: 'Wakaf Produktif & Monetisasi Digital (Wakaf Digital Twin)',
    subtitle: 'Ekosistem Superaplikasi & Wakaf Terukur',
    headlineMetric: 'Target Awal 2 HA (20.000 m²) · Estimasi ± Rp 30 Milyar',
    highlights: [
      { label: 'Target Awal Wakaf', value: '2 HA (20.000 m²)' },
      { label: 'Paket Wakaf Lahan', value: '$100 / m² (± Rp 1,5 Juta / m²)' },
      { label: 'Estimasi Konversi', value: '± Rp 30 Milyar ($2,000,000)' },
      { label: 'Paket Souvenir & App', value: '$500 / 5 m² · 10–100 Aplikasi Terintegrasi' },
    ],
    summary:
      'Menghubungkan wakaf lahan produktif dengan ekosistem superaplikasi digital sehingga partisipasi umat global terdata transparan dan berkelanjutan.',
  },
  {
    id: 'pilar-3',
    code: 'Pilar 3',
    title: 'Fasilitas Kawasan Terpadu Kota Santri',
    subtitle: 'Integrasi TECS (Technology, Education, Community, Spirituality)',
    headlineMetric: '7 Fasilitas Terpadu · Masjid Menara & Multimedia',
    highlights: [
      { label: 'Pusat Ibadah & Syiar', value: 'Masjid Menara & Miniatur Kabah (Haji & Umroh)' },
      { label: 'Infrastruktur Penyiaran', value: 'Sistem Multimedia & Sound System + Energi Surya' },
      { label: 'Pusat Keilmuan', value: 'Pesantren, Pusat Pengembangan & Kerangka TECS' },
      { label: 'Pemberdayaan Warga', value: 'Pendidikan, Pelatihan & Kewirausahaan Berdaya' },
    ],
    summary:
      'Menghadirkan kawasan terpadu yang menyatukan masjid, pendidikan pesantren, studio multimedia, energi hijau, dan pelatihan kewirausahaan bagi kemaslahatan masyarakat.',
  },
];

interface GovernanceChecklistItem {
  id: string;
  missionRef: string;
  label: string;
  detail: string;
}

const GOVERNANCE_CHECKLIST: GovernanceChecklistItem[] = [
  {
    id: 'gov-ceo-konsultan',
    missionRef: 'Misi 01',
    label: 'Menetapkan struktur Konsultan & CEO penyiaran yang kompeten',
    detail: 'Memisahkan fungsi eksekutif operasional dan dewan konsultan agar tata kelola tetap profesional.',
  },
  {
    id: 'gov-realtime-report',
    missionRef: 'Misi 02',
    label: 'Menerbitkan Laporan Tepat Waktu (Real-time Reporting) untuk pemangku kepentingan',
    detail: 'Menyajikan metrik siaran, kinerja KPI hyperlocal, dan laporan keuangan ZISWAF/BEP secara terbuka.',
  },
  {
    id: 'gov-komite-pengawas',
    missionRef: 'Misi 03',
    label: 'Sinergi Komite Pengawas bersama Konsultan Masjid, MUI, BWI & Muhammadiyah',
    detail: 'Menjamin seluruh isi siaran, akad wakaf, dan kebijakan media selaras dengan nilai Islam Kaffah.',
  },
  {
    id: 'gov-ekosistem-digital',
    missionRef: 'Misi 04',
    label: 'Integrasi penyiaran TV/Radio ARTVISI ke ekosistem superaplikasi digital',
    detail: 'Memanfaatkan data real-time untuk memperluas jangkauan dakwah dan mempercepat respons informasi publik.',
  },
  {
    id: 'gov-maslahat-santri',
    missionRef: 'Misi 05',
    label: 'Evaluasi dampak konten bagi kualitas hidup & spiritualitas Kota Santri',
    detail: 'Memastikan setiap program edukasi, kajian, dan pemberdayaan ekonomi membawa manfaat nyata.',
  },
];

export const KomisiPenyiaranVisiMisiModule: React.FC<KomisiPenyiaranVisiMisiModuleProps> = ({
  onSelectTab,
  onOpenQrisWithAmount,
}) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('pilar-4');
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [checkedGovIds, setCheckedGovIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(GOVERNANCE_STORAGE_KEY);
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
      localStorage.setItem(GOVERNANCE_STORAGE_KEY, JSON.stringify(checkedGovIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedGovIds]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  const activePillar =
    MASTERPLAN_PILLARS.find((p) => p.id === selectedPillarId) ?? MASTERPLAN_PILLARS[0];

  const toggleGovCheck = (id: string) => {
    setCheckedGovIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const govReadinessPct = Math.round(
    (checkedGovIds.length / GOVERNANCE_CHECKLIST.length) * 100
  );

  return (
    <div className="space-y-8">
      {/* Editorial Hero: Visi Komisi Penyiaran Islamicity */}
      <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border border-emerald-700/40 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium">
            <span>Komisi Penyiaran Islamicity</span>
            <span aria-hidden="true">·</span>
            <span>Oleh Benn Al Islamicity &amp; Tim</span>
            <span aria-hidden="true">·</span>
            <span>Pilar 4 Masterplan Kota Santri Kaffah</span>
          </div>
          <span className="text-xs font-arabic text-emerald-300">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-emerald-300">
                Bismillahirrahmaanirrahiim
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight text-balance">
                Visi &amp; Misi Komisi Penyiaran Islamicity
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Dirumuskan selaras dengan <strong className="text-amber-300">Pilar 4: Tata Kelola Profesional &amp; Akuntabilitas (Governance)</strong> dan semangat besar Masterplan <strong className="text-white">Kota Santri Kaffah: Cerdas &amp; Berdaya Global</strong>.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Perbesar Masterplan Kota Santri</span>
              </button>

              {onSelectTab && (
                <button
                  type="button"
                  onClick={() => onSelectTab('tv-radio')}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Tv className="w-4 h-4 text-emerald-400" />
                  <span>Siaran TV &amp; Radio</span>
                </button>
              )}

              {onSelectTab && (
                <button
                  type="button"
                  onClick={() => onSelectTab('analitik-upic')}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <BarChart3 className="w-4 h-4 text-amber-300" />
                  <span>Laporan Real-Time</span>
                </button>
              )}
            </div>
          </div>

          {/* Visi Statement Card */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-xl bg-slate-950/90 border border-emerald-700/40 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-amber-300 pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Visi Komisi Penyiaran Islamicity</span>
              </span>
              <span className="text-emerald-400 font-normal">Kota Santri Kaffaah</span>
            </div>
            <blockquote className="text-sm sm:text-base font-semibold text-white leading-relaxed italic">
              &ldquo;Menjadi pilar utama dalam mewujudkan tata kelola penyiaran yang profesional, berintegritas, dan berorientasi pada kemaslahatan umat, mendukung terbentuknya Kota Santri Kaffaah yang cerdas dan berdaya secara global.&rdquo;
            </blockquote>
            <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800">
              Menggabungkan standar profesionalisme manajemen, akuntabilitas real-time, serta pengabdian untuk kemaslahatan umat dan kota peradaban.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: 5 Misi + Masterplan Infographic */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: 5 Misi Komisi Penyiaran & 4 Pilar Masterplan */}
        <div className="lg:col-span-7 space-y-6">
          {/* 5 Misi Komisi Penyiaran */}
          <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="space-y-1 pb-4 border-b border-slate-800">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Lima Misi Komisi Penyiaran Islamicity</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-400">
                Dijabarkan langsung dari struktur Pilar 4 Masterplan: Tata Kelola Profesional &amp; Akuntabilitas, Struktur Manajemen, Konsultan Pengawas, dan Laporan Tepat Waktu.
              </p>
            </div>

            <div className="space-y-3.5">
              {KPI_MISSIONS.map((mission) => (
                <article
                  key={mission.number}
                  className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                    <span className="font-mono font-bold text-amber-300">
                      Misi {mission.number}
                    </span>
                    <span className="text-emerald-400 font-medium">
                      {mission.infographicAnchor}
                    </span>
                  </div>
                  <h5 className="text-sm sm:text-base font-bold text-white leading-snug">
                    {mission.title}
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {mission.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Interactive 4 Pilar Masterplan Kota Santri Kaffah Explorer */}
          <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="space-y-1 pb-4 border-b border-slate-800">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Landmark className="w-5 h-5 text-amber-400 shrink-0" />
                <span>4 Pilar Masterplan Kota Santri Kaffah</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-400">
                Eksplorasi keterkaitan Pilar 4 Governance penyiaran dengan pengembangan lahan berdaya, wakaf digital twin, dan fasilitas kawasan terpadu.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih pilar masterplan Kota Santri">
              {MASTERPLAN_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedPillarId(pillar.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-600 border-emerald-500 text-slate-950'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {pillar.code}
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="space-y-1 pb-3 border-b border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-400 font-medium">
                  <span>{activePillar.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300">{activePillar.subtitle}</span>
                </div>
                <h5 className="text-base sm:text-lg font-bold text-white">
                  {activePillar.title}
                </h5>
                <div className="text-xs font-mono text-slate-300 tabular-nums">
                  {activePillar.headlineMetric}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activePillar.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-0.5"
                  >
                    <div className="text-[11px] text-slate-400">{item.label}</div>
                    <div className="text-xs font-bold text-white tabular-nums">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activePillar.summary}
              </p>

              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2.5">
                {onOpenQrisWithAmount && (
                  <button
                    type="button"
                    onClick={() => onOpenQrisWithAmount(1500000, 'wakaf')}
                    className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Coins className="w-3.5 h-3.5" />
                    <span>Partisipasi Wakaf Kota Santri</span>
                  </button>
                )}
                {onSelectTab && (
                  <button
                    type="button"
                    onClick={() => onSelectTab('simpul-umat')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Komite &amp; Simpul Umat</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right 5 Cols: Masterplan Infographic Poster + Governance Readiness */}
        <div className="lg:col-span-5 space-y-6">
          {/* Infographic Card */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Infografis Masterplan Kota Santri Kaffah</span>
              </h4>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 transition-colors whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Layar Penuh</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="w-full rounded-xl overflow-hidden border border-slate-800 hover:border-emerald-500/60 transition-colors bg-slate-950 block group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Perbesar infografis Masterplan Kota Santri Kaffah"
            >
              <img
                src={MASTERPLAN_INFOGRAPHIC_SRC}
                alt="Infografis Masterplan Kota Santri Kaffah: Cerdas dan Berdaya Global"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain max-h-[540px] mx-auto transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </button>
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
              <span>Sumber visual resmi Kota Santri Kaffah</span>
              <a
                href={MASTERPLAN_INFOGRAPHIC_SRC}
                download="masterplan-kota-santri-kaffah.png"
                className="text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 whitespace-nowrap"
              >
                <Download className="w-3 h-3" />
                <span>Unduh Poster</span>
              </a>
            </div>
          </div>

          {/* Interactive Governance Readiness Checklist (Pilar 4) */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Kesiapan Tata Kelola &amp; Pengawasan</span>
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Pantau realisasi 5 misi Komisi Penyiaran Islamicity secara berkala.
                </p>
              </div>
              {checkedGovIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedGovIds([])}
                  className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="text-slate-400">Realisasi Pilar 4 Governance</span>
                <span className="font-bold text-emerald-400">
                  {checkedGovIds.length}/{GOVERNANCE_CHECKLIST.length} ({govReadinessPct}%)
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={govReadinessPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Persentase kesiapan tata kelola Komisi Penyiaran Islamicity"
                className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${govReadinessPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              {GOVERNANCE_CHECKLIST.map((item) => {
                const isChecked = checkedGovIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleGovCheck(item.id)}
                    aria-pressed={isChecked}
                    className={`w-full text-left p-3 rounded-xl border transition-colors flex items-start gap-2.5 ${
                      isChecked
                        ? 'bg-emerald-950/35 border-emerald-500/50 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                        isChecked
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : 'border-slate-600 bg-slate-900'
                      }`}
                    >
                      {isChecked && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-semibold text-amber-300">
                        {item.missionRef}
                      </div>
                      <div className="text-xs font-bold leading-snug text-white">
                        {item.label}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {onSelectTab && (
              <button
                type="button"
                onClick={() => onSelectTab('analitik-upic')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Buka Dashboard Laporan Real-Time UPIC</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal for Masterplan Infographic */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Infografis Masterplan Kota Santri Kaffah"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[92vh] bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-bold text-white truncate">
                Masterplan Kota Santri Kaffah: Cerdas &amp; Berdaya Global
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={MASTERPLAN_INFOGRAPHIC_SRC}
                  download="masterplan-kota-santri-kaffah.png"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Tutup tampilan penuh infografis"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-3 sm:p-4 bg-slate-950 flex justify-center">
              <img
                src={MASTERPLAN_INFOGRAPHIC_SRC}
                alt="Infografis Masterplan Kota Santri Kaffah: Cerdas dan Berdaya Global"
                referrerPolicy="no-referrer"
                className="max-w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
