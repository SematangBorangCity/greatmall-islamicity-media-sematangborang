import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Tv, 
  Heart, 
  CheckCircle2, 
  AlertCircle, 
  Sliders, 
  Target, 
  ArrowUpRight
} from 'lucide-react';

interface AnalyticsUpicDashboardProps {
  sholawatCount: number;
}

export const AnalyticsUpicDashboard: React.FC<AnalyticsUpicDashboardProps> = ({
  sholawatCount
}) => {
  // Simulator states for BEP & KPI tracking
  const [therapyClients, setTherapyClients] = useState<number>(36); // target min 32
  const [classTickets, setClassTickets] = useState<number>(12); // target min 10
  const [adSpend] = useState<number>(300000);

  // Content & Outreach monthly mock state for Top-of-Funnel KPIs
  const [mediaKpiState] = useState({
    hyperlocalContent: 34, // target min 30
    liveKajianSessions: 5, // target min 4
    avgEngagementPct: 6.2, // target min 5.0%
    localReachAccounts: 3450, // target min 2000
    testimonialVideos: 4, // target min 4
  });

  // Financial assumptions from prompt
  const fixedMonthlyCost = 1600000;
  const therapyMargin = 35000;
  const classMargin = 50000;

  // Real-time calculations
  const therapyRevenueContribution = therapyClients * therapyMargin;
  const classRevenueContribution = classTickets * classMargin;
  const totalContribution = therapyRevenueContribution + classRevenueContribution;
  const netBalance = totalContribution - fixedMonthlyCost;
  const costCoveragePercent = Math.round((totalContribution / fixedMonthlyCost) * 100);

  const totalLeads = therapyClients + classTickets;
  const calculatedCpl = totalLeads > 0 ? Math.round(adSpend / totalLeads) : 0;

  // Structured KPI scorecard rows derived from state
  const kpiRows = useMemo(() => {
    const cplTarget = 15000;
    const cplEfficiencyPct =
      calculatedCpl > 0 ? Math.min(150, Math.round((cplTarget / calculatedCpl) * 100)) : 0;

    return [
      {
        no: 1,
        name: 'Frekuensi Konten Hyperlocal',
        category: 'Konten & Jangkauan',
        targetLabel: 'Min 30 Konten',
        actualLabel: `${mediaKpiState.hyperlocalContent} Konten`,
        actualRatioPct: Math.round((mediaKpiState.hyperlocalContent / 30) * 100),
        barWidthPct: Math.min(100, Math.round((mediaKpiState.hyperlocalContent / 30) * 100)),
        isMet: mediaKpiState.hyperlocalContent >= 30,
        statusLabel: mediaKpiState.hyperlocalContent >= 30 ? 'Tercapai' : 'Proses',
        isBusinessHighlight: false,
      },
      {
        no: 2,
        name: 'Frekuensi Live Kajian',
        category: 'Konten & Jangkauan',
        targetLabel: 'Min 4 Sesi/bln',
        actualLabel: `${mediaKpiState.liveKajianSessions} Sesi`,
        actualRatioPct: Math.round((mediaKpiState.liveKajianSessions / 4) * 100),
        barWidthPct: Math.min(100, Math.round((mediaKpiState.liveKajianSessions / 4) * 100)),
        isMet: mediaKpiState.liveKajianSessions >= 4,
        statusLabel: mediaKpiState.liveKajianSessions >= 4 ? 'Tercapai' : 'Proses',
        isBusinessHighlight: false,
      },
      {
        no: 3,
        name: 'Tingkat Engagement Rata-Rata',
        category: 'Konten & Jangkauan',
        targetLabel: 'Min 5.0%',
        actualLabel: `${mediaKpiState.avgEngagementPct.toFixed(1)}%`,
        actualRatioPct: Math.round((mediaKpiState.avgEngagementPct / 5.0) * 100),
        barWidthPct: Math.min(100, Math.round((mediaKpiState.avgEngagementPct / 5.0) * 100)),
        isMet: mediaKpiState.avgEngagementPct >= 5.0,
        statusLabel: mediaKpiState.avgEngagementPct >= 5.0 ? 'Tercapai' : 'Proses',
        isBusinessHighlight: false,
      },
      {
        no: 4,
        name: 'Peningkatan Jangkauan Lokal (Reach)',
        category: 'Konten & Jangkauan',
        targetLabel: 'Min 2.000 Akun',
        actualLabel: `${mediaKpiState.localReachAccounts.toLocaleString('id-ID')} Akun`,
        actualRatioPct: Math.round((mediaKpiState.localReachAccounts / 2000) * 100),
        barWidthPct: Math.min(100, Math.round((mediaKpiState.localReachAccounts / 2000) * 100)),
        isMet: mediaKpiState.localReachAccounts >= 2000,
        statusLabel: mediaKpiState.localReachAccounts >= 2000 ? 'Tercapai' : 'Proses',
        isBusinessHighlight: false,
      },
      {
        no: 5,
        name: 'Produksi Testimoni LimoCity Terapi',
        category: 'Konten & Jangkauan',
        targetLabel: 'Min 4 Video',
        actualLabel: `${mediaKpiState.testimonialVideos} Video`,
        actualRatioPct: Math.round((mediaKpiState.testimonialVideos / 4) * 100),
        barWidthPct: Math.min(100, Math.round((mediaKpiState.testimonialVideos / 4) * 100)),
        isMet: mediaKpiState.testimonialVideos >= 4,
        statusLabel: mediaKpiState.testimonialVideos >= 4 ? 'Tercapai' : 'Proses',
        isBusinessHighlight: false,
      },
      {
        no: 6,
        name: 'Kontribusi Leads (LimoCity Terapi)',
        category: 'Bisnis & BEP',
        targetLabel: 'Min 32 Klien',
        actualLabel: `${therapyClients} Klien`,
        actualRatioPct: Math.round((therapyClients / 32) * 100),
        barWidthPct: Math.min(100, Math.round((therapyClients / 32) * 100)),
        isMet: therapyClients >= 32,
        statusLabel:
          therapyClients >= 32
            ? 'Tercapai'
            : therapyClients >= 24
            ? 'Mendekati'
            : 'Perlu Evaluasi',
        isBusinessHighlight: true,
      },
      {
        no: 7,
        name: 'Kontribusi Revenue (Expert Class)',
        category: 'Bisnis & BEP',
        targetLabel: 'Min 10 Tiket',
        actualLabel: `${classTickets} Tiket`,
        actualRatioPct: Math.round((classTickets / 10) * 100),
        barWidthPct: Math.min(100, Math.round((classTickets / 10) * 100)),
        isMet: classTickets >= 10,
        statusLabel:
          classTickets >= 10
            ? 'Tercapai'
            : classTickets >= 7
            ? 'Mendekati'
            : 'Perlu Evaluasi',
        isBusinessHighlight: true,
      },
      {
        no: 8,
        name: 'Cost Per Lead (CPL) Rata-rata',
        category: 'Bisnis & BEP',
        targetLabel: 'Maks Rp 15.000',
        actualLabel: calculatedCpl > 0 ? `Rp ${calculatedCpl.toLocaleString('id-ID')}` : 'N/A',
        actualRatioPct: cplEfficiencyPct,
        barWidthPct: Math.min(100, cplEfficiencyPct),
        isMet: totalLeads > 0 && calculatedCpl <= cplTarget,
        statusLabel:
          totalLeads === 0
            ? 'Belum Ada Lead'
            : calculatedCpl <= cplTarget
            ? 'Sangat Efisien'
            : 'Melebihi Batas',
        isBusinessHighlight: true,
      },
    ];
  }, [mediaKpiState, therapyClients, classTickets, calculatedCpl, totalLeads]);

  const metKpiCount = kpiRows.filter((row) => row.isMet).length;

  // Monthly Performance Trend Chart view mode
  const [trendMode, setTrendMode] = useState<'kpi-index' | 'content-reach' | 'leads-bep'>('kpi-index');

  const monthlyKpiTrends = useMemo(() => {
    // Current month (Des 2026) Top-of-Funnel & Bottom-of-Funnel KPI indices
    const currentContentIndex = Math.round(
      ((mediaKpiState.hyperlocalContent / 30 +
        mediaKpiState.liveKajianSessions / 4 +
        mediaKpiState.avgEngagementPct / 5.0 +
        mediaKpiState.localReachAccounts / 2000) /
        4) *
        100
    );

    return [
      {
        month: 'Mei 26',
        fullMonth: 'Mei 2026',
        contentIndex: 78,
        bepCoverage: 68,
        kontenCount: 22,
        liveSessions: 3,
        reachAccounts: 1480,
        engagementPct: 4.1,
        therapyLeads: 20,
        classTickets: 6,
      },
      {
        month: 'Jun 26',
        fullMonth: 'Juni 2026',
        contentIndex: 86,
        bepCoverage: 76,
        kontenCount: 25,
        liveSessions: 3,
        reachAccounts: 1740,
        engagementPct: 4.5,
        therapyLeads: 23,
        classTickets: 7,
      },
      {
        month: 'Jul 26',
        fullMonth: 'Juli 2026',
        contentIndex: 94,
        bepCoverage: 85,
        kontenCount: 28,
        liveSessions: 4,
        reachAccounts: 2050,
        engagementPct: 4.9,
        therapyLeads: 26,
        classTickets: 8,
      },
      {
        month: 'Agu 26',
        fullMonth: 'Agustus 2026',
        contentIndex: 103,
        bepCoverage: 94,
        kontenCount: 30,
        liveSessions: 4,
        reachAccounts: 2380,
        engagementPct: 5.2,
        therapyLeads: 29,
        classTickets: 9,
      },
      {
        month: 'Sep 26',
        fullMonth: 'September 2026',
        contentIndex: 111,
        bepCoverage: 101,
        kontenCount: 31,
        liveSessions: 4,
        reachAccounts: 2690,
        engagementPct: 5.5,
        therapyLeads: 32,
        classTickets: 10,
      },
      {
        month: 'Okt 26',
        fullMonth: 'Oktober 2026',
        contentIndex: 118,
        bepCoverage: 106,
        kontenCount: 32,
        liveSessions: 5,
        reachAccounts: 3020,
        engagementPct: 5.8,
        therapyLeads: 34,
        classTickets: 11,
      },
      {
        month: 'Nov 26',
        fullMonth: 'November 2026',
        contentIndex: 124,
        bepCoverage: 110,
        kontenCount: 33,
        liveSessions: 5,
        reachAccounts: 3240,
        engagementPct: 6.0,
        therapyLeads: 35,
        classTickets: 11,
      },
      {
        month: 'Des 26',
        fullMonth: 'Desember 2026 (Aktual)',
        contentIndex: currentContentIndex,
        bepCoverage: costCoveragePercent,
        kontenCount: mediaKpiState.hyperlocalContent,
        liveSessions: mediaKpiState.liveKajianSessions,
        reachAccounts: mediaKpiState.localReachAccounts,
        engagementPct: mediaKpiState.avgEngagementPct,
        therapyLeads: therapyClients,
        classTickets,
      },
    ];
  }, [costCoveragePercent, mediaKpiState, therapyClients, classTickets]);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
            <span>Dashboard Analitik Dampak Sosial & Evaluasi BEP UPIC Limo</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Monitoring real-time keterlibatan umat, performa siaran hyperlocal, dan tata kelola anggaran berbasis hasil riil.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1.5 rounded-lg self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Status Sistem: Siaran & Transaksi Berjalan Normal</span>
        </div>
      </div>

      {/* 4 High-Level Impact Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Total ZISWAF Tersalurkan</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white tabular-nums">
            Rp 482.500.000
          </div>
          <p className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1 font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% bulan ini via QRIS & BSI</span>
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Dzikir Sholawat Berjamaah</span>
            <Heart className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-300 tabular-nums">
            {sholawatCount.toLocaleString('id-ID')}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Terhimpun dari jamaah nusantara
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Jam Siaran Dakwah & Live</span>
            <Tv className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white tabular-nums">
            2.840 Jam
          </div>
          <p className="text-[11px] text-blue-400 mt-2">
            15+ Saluran TV & Radio ARTVISI
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>Penerima Manfaat / Mustahik</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white tabular-nums">
            18.420 Jiwa
          </div>
          <p className="text-[11px] text-purple-400 mt-2">
            Termasuk pasien dhuafa LimoCity
          </p>
        </div>
      </div>

      {/* UPIC Limo Hyperlocal Center Showcase */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-video lg:aspect-auto">
            <img
              src="/src/assets/images/islamic_community_center_1792488059603.jpg"
              alt="Unit Pelayanan Islamicity Limo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:hidden" />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                Profil Unit Kerja Hyperlocal
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Unit Pelayanan Islamicity (UPIC) Limo, Kota Depok
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Divisi City Media & Dakwah Lokal berfokus pada produksi konten <em>hyperlocal</em> dengan konsep <strong>low-cost setup</strong> (memanfaatkan perangkat HP & Laptop yang tersedia), mengintegrasikan layanan dakwah, terapi thibbun nabawi syariah (LimoCity Terapi), dan Expert Class wirausaha.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Setup Awal:</span>
                <strong className="text-white font-mono">Rp 600.000</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Beban Operasional:</span>
                <strong className="text-white font-mono">Rp 1.600.000 / bln</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Model Keberlanjutan:</span>
                <strong className="text-emerald-400 font-medium">BEP Fungsional</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rencana Anggaran Biaya (RAB) Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Table A: Setup Investasi Awal */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="font-bold text-white text-sm">
              A. Biaya Investasi Awal (Setup Modal Rendah)
            </h4>
            <span className="text-xs font-mono text-emerald-400 font-bold">Total: Rp 600.000</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-300">A1. Mic Lavalier Clip-on (2 unit)</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 300.000</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-300">A2. Lighting Dasar (Ring Light / Softbox 1 unit)</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 250.000</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-300">A3. Lisensi Aplikasi Editing HP (CapCut Pro / VN)</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 50.000</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 italic">
            *Biaya satu kali pengadaan di luar laptop/smartphone relawan yang sudah tersedia.
          </p>
        </div>

        {/* Table B: Biaya Operasional Bulanan */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="font-bold text-white text-sm">
              B. Biaya Operasional Bulanan (Recurring Cost)
            </h4>
            <span className="text-xs font-mono text-amber-300 font-bold">Total: Rp 1.600.000</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-300">B1. Honorarium Koordinator Konten & Editor (1 org)</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 1.000.000</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-300">B2. Kuota Internet Khusus Live Streaming</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 200.000</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-300">B3. Promosi Ads Media Sosial (IG/FB Hyperlocal)</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 300.000</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-300">B4. Biaya Produksi / Liputan Lapangan Tak Terduga</span>
              <span className="font-mono tabular-nums text-slate-200">Rp 100.000</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 italic">
            *Biaya operasional tetap yang harus ditutupi oleh kontribusi leads unit bisnis UPIC Limo.
          </p>
        </div>
      </div>

      {/* Interactive BEP Simulator Console */}
      <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-800/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>Simulator Titik Impas (Break-Even Point / BEP) Fungsional</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Media berfungsi sebagai <em>Authority Builder</em> yang menghasilkan <em>Leads</em> bagi LimoCity Terapi & Expert Class.
            </p>
          </div>

          <div className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono flex items-center gap-1.5 ${
            netBalance >= 0
              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
              : 'bg-red-950 text-red-300 border border-red-500/50'
          }`}>
            {netBalance >= 0 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-red-400" />}
            <span>STATUS: {netBalance >= 0 ? `SURPLUS MANDIRI (+Rp ${netBalance.toLocaleString('id-ID')})` : `DEFISIT (-Rp ${Math.abs(netBalance).toLocaleString('id-ID')})`}</span>
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
          {/* Slider 1: LimoCity Terapi */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-200">
                Klien Layanan LimoCity Terapi (Target BEP: 32 Klien)
              </span>
              <span className="font-mono text-emerald-400 font-bold text-sm tabular-nums">
                {therapyClients} Klien
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="70"
              value={therapyClients}
              onChange={(e) => setTherapyClients(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Margin Rp 35.000 / Klien</span>
              <span className="text-slate-200 font-mono font-medium">
                Kontribusi: Rp {therapyRevenueContribution.toLocaleString('id-ID')} ({Math.round((therapyRevenueContribution / 1120000) * 100)}% target)
              </span>
            </div>
          </div>

          {/* Slider 2: Expert Class Tickets */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-200">
                Tiket Pelatihan Expert Class (Target BEP: 10 Tiket)
              </span>
              <span className="font-mono text-amber-300 font-bold text-sm tabular-nums">
                {classTickets} Tiket
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={classTickets}
              onChange={(e) => setClassTickets(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Margin Rp 50.000 / Tiket</span>
              <span className="text-slate-200 font-mono font-medium">
                Kontribusi: Rp {classRevenueContribution.toLocaleString('id-ID')} ({Math.round((classRevenueContribution / 480000) * 100)}% target)
              </span>
            </div>
          </div>
        </div>

        {/* Financial Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block text-[11px]">Beban Operasional:</span>
            <strong className="text-white font-mono text-sm">Rp {fixedMonthlyCost.toLocaleString('id-ID')}</strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Total Kontribusi Masuk:</span>
            <strong className="text-emerald-400 font-mono text-sm">Rp {totalContribution.toLocaleString('id-ID')}</strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Rasio Penutupan Biaya:</span>
            <strong className="text-amber-300 font-mono text-sm">{costCoveragePercent}%</strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">CPL (Cost Per Lead):</span>
            <strong className={`font-mono text-sm ${calculatedCpl <= 15000 ? 'text-emerald-400' : 'text-red-400'}`}>
              Rp {calculatedCpl.toLocaleString('id-ID')} {calculatedCpl <= 15000 ? '(Efisien)' : '(Tinggi)'}
            </strong>
          </div>
        </div>
      </div>

      {/* Monthly KPI Performance Trend LineChart (Recharts) */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Tren Performa Bulanan Divisi City Media &amp; Dakwah Lokal</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Visualisasi capaian bulanan terhadap target KPI minimum (Mei–Desember 2026; bulan berjalan tersinkron dengan simulator BEP).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setTrendMode('kpi-index')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                trendMode === 'kpi-index'
                  ? 'bg-emerald-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              % Pencapaian KPI
            </button>
            <button
              type="button"
              onClick={() => setTrendMode('content-reach')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                trendMode === 'content-reach'
                  ? 'bg-emerald-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Konten &amp; Reach
            </button>
            <button
              type="button"
              onClick={() => setTrendMode('leads-bep')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                trendMode === 'leads-bep'
                  ? 'bg-emerald-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Leads &amp; Kelas
            </button>
          </div>
        </div>

        {/* Target Benchmark Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px]">Target Konten Lokal</span>
            <strong className="text-white font-mono tabular-nums">Min 30 Konten/bln</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px]">Target Jangkauan (Reach)</span>
            <strong className="text-sky-300 font-mono tabular-nums">Min 2.000 Akun/bln</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px]">Target Leads Terapi</span>
            <strong className="text-emerald-400 font-mono tabular-nums">Min 32 Klien/bln</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px]">Target Expert Class</span>
            <strong className="text-amber-300 font-mono tabular-nums">Min 10 Tiket/bln</strong>
          </div>
        </div>

        <div className="w-full h-72 sm:h-80 p-3 rounded-xl bg-slate-950 border border-slate-800">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={260}>
            {trendMode === 'kpi-index' ? (
              <LineChart data={monthlyKpiTrends} margin={{ top: 14, right: 20, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[50, 'auto']}
                  tickFormatter={(v) => `${v}%`}
                  width={48}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const row = payload[0]?.payload as (typeof monthlyKpiTrends)[number];
                    return (
                      <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 shadow-xl text-xs space-y-1.5 min-w-[230px]">
                        <div className="font-bold text-white border-b border-slate-800 pb-1">
                          {row.fullMonth}
                        </div>
                        <div className="flex items-center justify-between gap-3 tabular-nums">
                          <span className="text-emerald-400">Indeks Konten &amp; Reach:</span>
                          <span className="font-mono font-bold text-emerald-300">{row.contentIndex}%</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 tabular-nums">
                          <span className="text-amber-400">Penutupan Biaya BEP:</span>
                          <span className="font-mono font-bold text-amber-300">{row.bepCoverage}%</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-800 text-slate-400 tabular-nums">
                          <span>Patokan Target Minimum:</span>
                          <span className="font-mono text-slate-200">100%</span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <ReferenceLine
                  y={100}
                  stroke="#64748b"
                  strokeDasharray="5 5"
                  label={{
                    value: 'Target KPI 100%',
                    position: 'insideTopRight',
                    fill: '#cbd5e1',
                    fontSize: 10,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="contentIndex"
                  name="Indeks KPI Konten & Jangkauan (%)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="bepCoverage"
                  name="Rasio Target BEP Bisnis (%)"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            ) : trendMode === 'content-reach' ? (
              <LineChart data={monthlyKpiTrends} margin={{ top: 14, right: 16, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#10b981"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[15, 40]}
                  width={42}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#38bdf8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[1000, 4000]}
                  tickFormatter={(v) => `${(Number(v) / 1000).toFixed(1)}rb`}
                  width={48}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const row = payload[0]?.payload as (typeof monthlyKpiTrends)[number];
                    return (
                      <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 shadow-xl text-xs space-y-1.5 min-w-[235px]">
                        <div className="font-bold text-white border-b border-slate-800 pb-1">
                          {row.fullMonth}
                        </div>
                        <div className="flex items-center justify-between gap-3 tabular-nums">
                          <span className="text-emerald-400">Konten Hyperlocal:</span>
                          <span className="font-mono font-bold text-emerald-300">{row.kontenCount} / min 30</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 tabular-nums">
                          <span className="text-sky-400">Jangkauan (Reach):</span>
                          <span className="font-mono font-bold text-sky-300">
                            {row.reachAccounts.toLocaleString('id-ID')} / min 2.000
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3 text-slate-300 tabular-nums">
                          <span>Engagement Rata-Rata:</span>
                          <span className="font-mono font-semibold text-amber-300">{row.engagementPct}%</span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <ReferenceLine
                  yAxisId="left"
                  y={30}
                  stroke="#10b981"
                  strokeDasharray="4 4"
                  label={{
                    value: 'Target 30 Konten',
                    position: 'insideTopLeft',
                    fill: '#6ee7b7',
                    fontSize: 10,
                  }}
                />
                <ReferenceLine
                  yAxisId="right"
                  y={2000}
                  stroke="#38bdf8"
                  strokeDasharray="4 4"
                  label={{
                    value: 'Target 2.000 Akun',
                    position: 'insideBottomRight',
                    fill: '#7dd3fc',
                    fontSize: 10,
                  }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="kontenCount"
                  name="Konten Hyperlocal (Target ≥ 30)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="reachAccounts"
                  name="Jangkauan Lokal / Akun (Target ≥ 2.000)"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#38bdf8', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            ) : (
              <LineChart data={monthlyKpiTrends} margin={{ top: 14, right: 20, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 'auto']}
                  width={40}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const row = payload[0]?.payload as (typeof monthlyKpiTrends)[number];
                    return (
                      <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 shadow-xl text-xs space-y-1.5 min-w-[235px]">
                        <div className="font-bold text-white border-b border-slate-800 pb-1">
                          {row.fullMonth}
                        </div>
                        <div className="flex items-center justify-between gap-3 tabular-nums">
                          <span className="text-emerald-400">Klien LimoCity Terapi:</span>
                          <span className="font-mono font-bold text-emerald-300">{row.therapyLeads} / min 32</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 tabular-nums">
                          <span className="text-amber-400">Tiket Expert Class:</span>
                          <span className="font-mono font-bold text-amber-300">{row.classTickets} / min 10</span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <ReferenceLine
                  y={32}
                  stroke="#10b981"
                  strokeDasharray="4 4"
                  label={{
                    value: 'Target 32 Klien Terapi',
                    position: 'insideTopRight',
                    fill: '#6ee7b7',
                    fontSize: 10,
                  }}
                />
                <ReferenceLine
                  y={10}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{
                    value: 'Target 10 Tiket Kelas',
                    position: 'insideBottomRight',
                    fill: '#fcd34d',
                    fontSize: 10,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="therapyLeads"
                  name="Klien LimoCity Terapi (Target ≥ 32)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="classTickets"
                  name="Tiket Expert Class (Target ≥ 10)"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* KPI Evaluation Scorecard Table with Real-Time Visual Progress Bars */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-400" />
              <span>Key Performance Indicator (KPI) Sederhana Divisi Media</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Indikator bulanan untuk mengukur kualitas jangkauan (Top of Funnel) dan kontribusi bisnis riil (Bottom of Funnel).
            </p>
          </div>

          <div className="text-xs font-mono tabular-nums text-emerald-300 bg-slate-950 border border-slate-800 px-3.5 py-2 rounded-xl self-start sm:self-auto">
            Capaian Bulanan: <strong className="text-white">{metKpiCount} / {kpiRows.length} KPI Tercapai</strong>
          </div>
        </div>

        {/* Highlight Visual Progress Cards for Core Monthly BEP Targets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-white">Target Leads LimoCity Terapi</span>
              <span
                className={`font-mono font-bold tabular-nums ${
                  therapyClients >= 32 ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {therapyClients} / 32 Klien ({Math.round((therapyClients / 32) * 100)}%)
              </span>
            </div>
            <div
              className="w-full h-2.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.min(100, Math.round((therapyClients / 32) * 100))}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres target 32 klien LimoCity Terapi"
            >
              <div
                className={`h-full transition-all duration-300 ${
                  therapyClients >= 32
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                    : 'bg-gradient-to-r from-amber-500 to-amber-400'
                }`}
                style={{ width: `${Math.min(100, Math.round((therapyClients / 32) * 100))}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
              <span>
                {therapyClients >= 32
                  ? `Target terlampaui (+${therapyClients - 32} klien)`
                  : `Kurang ${32 - therapyClients} klien lagi menuju target`}
              </span>
              <span className="text-slate-300 font-mono">
                Rp {therapyRevenueContribution.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-white">Target Tiket Expert Class</span>
              <span
                className={`font-mono font-bold tabular-nums ${
                  classTickets >= 10 ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {classTickets} / 10 Tiket ({Math.round((classTickets / 10) * 100)}%)
              </span>
            </div>
            <div
              className="w-full h-2.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.min(100, Math.round((classTickets / 10) * 100))}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres target 10 tiket Expert Class"
            >
              <div
                className={`h-full transition-all duration-300 ${
                  classTickets >= 10
                    ? 'bg-gradient-to-r from-emerald-500 to-amber-400'
                    : 'bg-gradient-to-r from-amber-500 to-amber-400'
                }`}
                style={{ width: `${Math.min(100, Math.round((classTickets / 10) * 100))}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
              <span>
                {classTickets >= 10
                  ? `Target terlampaui (+${classTickets - 10} tiket)`
                  : `Kurang ${10 - classTickets} tiket lagi menuju target`}
              </span>
              <span className="text-slate-300 font-mono">
                Rp {classRevenueContribution.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-2.5 px-3">No</th>
                <th className="py-2.5 px-3">Indikator Kinerja (KPI)</th>
                <th className="py-2.5 px-3">Kategori</th>
                <th className="py-2.5 px-3">Target Minimum</th>
                <th className="py-2.5 px-3">Realisasi Saat Ini</th>
                <th className="py-2.5 px-3 min-w-[180px]">Progres Target Bulanan</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300 tabular-nums">
              {kpiRows.map((kpi) => (
                <tr
                  key={kpi.no}
                  className={kpi.isBusinessHighlight ? 'bg-emerald-950/20 font-bold' : ''}
                >
                  <td className="py-3 px-3">{kpi.no}</td>
                  <td className="py-3 px-3 font-sans text-white">{kpi.name}</td>
                  <td
                    className={`py-3 px-3 ${
                      kpi.isBusinessHighlight ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    {kpi.category}
                  </td>
                  <td className="py-3 px-3">{kpi.targetLabel}</td>
                  <td
                    className={`py-3 px-3 ${
                      kpi.isMet ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {kpi.actualLabel}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex-1 h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden"
                        role="progressbar"
                        aria-valuenow={kpi.barWidthPct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Progres ${kpi.name}: ${kpi.actualRatioPct}%`}
                      >
                        <div
                          className={`h-full transition-all duration-300 ${
                            kpi.isMet
                              ? 'bg-emerald-500'
                              : kpi.actualRatioPct >= 75
                              ? 'bg-amber-400'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${kpi.barWidthPct}%` }}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-mono w-10 text-right tabular-nums ${
                          kpi.isMet ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {kpi.actualRatioPct}%
                      </span>
                    </div>
                  </td>
                  <td
                    className={`py-3 px-3 font-sans font-semibold whitespace-nowrap ${
                      kpi.isMet
                        ? 'text-emerald-400'
                        : kpi.actualRatioPct >= 75
                        ? 'text-amber-300'
                        : 'text-red-400'
                    }`}
                  >
                    {kpi.statusLabel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
