import React, { useState, useEffect, useMemo } from 'react';
import { NavTab } from '../types/islamicity';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Heart,
  Clock,
  Coins,
  RotateCcw,
  ArrowRight,
  Scale,
  ShieldCheck,
  Plus,
  Trash2,
  Calendar,
} from 'lucide-react';

interface IstiqomahKaromahModuleProps {
  onSelectTab?: (tab: NavTab) => void;
  onOpenKhatamTracker?: () => void;
}

interface DalilItem {
  id: string;
  reference: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  lesson: string;
}

const ISTIQOMAH_DALIL: DalilItem[] = [
  {
    id: 'fussilat-30',
    reference: 'QS. Fussilat [41]: 30',
    title: 'Ketenangan Hati & Kabar Gembira Bagi Orang yang Istiqomah',
    arabic:
      'إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ',
    transliteration:
      'Innallażīna qālū rabbunallāhu śummastaqāmū tatanazzalu ‘alaihimul-malā’ikatu allā takhāfū wa lā taḥzanū wa absyirū bil-jannatillatī kuntum tū‘adūn.',
    translation:
      'Sesungguhnya orang-orang yang berkata, "Tuhan kami adalah Allah," kemudian mereka meneguhkan pendirian (istiqomah), maka malaikat-malaikat akan turun kepada mereka (seraya berkata), "Janganlah kamu merasa takut dan janganlah kamu bersedih hati; dan bergembiralah kamu dengan (memperoleh) surga yang telah dijanjikan kepadamu."',
    lesson:
      'Balasan tertinggi berupa keteguhan dari rasa takut dan sedih diberikan bukan kepada pencari sensasi keajaiban, melainkan kepada mukmin yang menjaga keistiqomahan tauhid dan amalnya hingga akhir hayat.',
  },
  {
    id: 'hud-112',
    reference: 'QS. Hud [11]: 112',
    title: 'Perintah Tegak Lurus Tanpa Melampaui Batas Syariat',
    arabic:
      'فَاسْتَقِمْ كَمَا أُمِرْتَ وَمَن تَابَ مَعَكَ وَلَا تَطْغَوْا ۚ إِنَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ',
    transliteration:
      'Fastaqim kamā umirta wa man tāba ma‘aka wa lā taṭghau, innahū bimā ta‘malūna baṣīr.',
    translation:
      'Maka tetaplah engkau (Muhammad) di jalan yang benar (istiqomah), sebagaimana telah diperintahkan kepadamu dan (juga) orang yang bertobat bersamamu, dan janganlah kamu melampaui batas. Sungguh, Dia Maha Melihat apa yang kamu kerjakan.',
    lesson:
      'Standar istiqomah adalah "sebagaimana diperintahkan Allah dan Rasul-Nya" (kamā umirta)—bukan mengikuti rekayasa hawa nafsu atau amalan yang melampaui batas syariat.',
  },
  {
    id: 'hadis-muslim',
    reference: 'HR. Muslim No. 38',
    title: 'Intisari Nasihat Rasulullah SAW kepada Sufyan bin Abdillah',
    arabic: 'قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ',
    transliteration: 'Qul āmantu billāhi śummastaqim.',
    translation:
      'Katakanlah: "Aku beriman kepada Allah", kemudian beristiqomahlah engkau.',
    lesson:
      'Seluruh bangunan Islam dirangkum dalam dua kalimat agung: iman yang benar di dalam hati dan konsistensi amal nyata yang tidak goyah oleh perubahan zaman.',
  },
  {
    id: 'hadis-adwamuha',
    reference: 'HR. Bukhari & Muslim',
    title: 'Amalan Paling Dicintai Allah: Kontinu Meski Sedikit',
    arabic: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ',
    transliteration: 'Aḥabbul-a‘māli ilallāhi ta‘ālā adwamuhā wa in qalla.',
    translation:
      'Amalan yang paling dicintai oleh Allah Ta’ala adalah amalan yang paling kontinu (istiqomah) walaupun sedikit.',
    lesson:
      'Sedikit halaman Al-Qur’an, dzikir teratur, dan infaq harian yang dijaga seumur hidup jauh lebih bernilai daripada semangat sesaat yang padam keesokan harinya.',
  },
];

interface ComparisonPillar {
  id: string;
  aspect: string;
  whyIstiqomahWins: string;
  karomahTrap: string;
  islamicityPractice: string;
}

const COMPARISON_PILLARS: ComparisonPillar[] = [
  {
    id: 'hakikat',
    aspect: '01. Hakikat Kemuliaan',
    whyIstiqomahWins:
      'Istiqomah adalah karomah hakiki yang Allah anugerahkan kepada hamba agar tetap taat menegakkan perintah dan menjauhi larangan-Nya di setiap keadaan.',
    karomahTrap:
      'Kejadian luar biasa secara kasat mata (khawâriqul-‘âdât) tidak otomatis menandakan kemuliaan, bahkan dapat menjerumuskan pada tipu daya (istidraj) bila tidak selaras dengan syariat.',
    islamicityPractice:
      'Mengukur kualitas dakwah dan komunitas bukan dari klaim mistis, melainkan dari ketepatan sholat, kejujuran amanah, dan akhlaq muamalah sehari-hari.',
  },
  {
    id: 'keikhlasan',
    aspect: '02. Keamanan Hati & Ikhlas',
    whyIstiqomahWins:
      'Amal rutin yang sederhana melatih kerendahan hati, kesabaran, dan keikhlasan jangka panjang tanpa perlu sorotan manusia.',
    karomahTrap:
      'Pengejaran karomah atau keajaiban instan sering memicu ketergantungan pada popularitas, ujub, dan kekecewaan spiritual ketika doa tidak langsung tampak ajaib.',
    islamicityPractice:
      'Menjaga wirid sholawat harian, tilawah walau 2–4 halaman, dan sedekah teratur secara diam-diam maupun terstruktur.',
  },
  {
    id: 'peradaban',
    aspect: '03. Daya Bangun Peradaban',
    whyIstiqomahWins:
      'Ekonomi syariah, masjid makmur, dan media dakwah independen hanya dapat berdiri kokoh melalui disiplin bulanan dan kerja berjamaah yang kontinu.',
    karomahTrap:
      'Mengharap perubahan sosial tanpa ikhtiar terencana membuat umat pasif dan mudah goyah ketika menghadapi krisis nyata.',
    islamicityPractice:
      'Menjalankan model BEP UPIC, audit zakat bulanan, dan konsistensi siaran dakwah tanpa putus sepanjang tahun.',
  },
  {
    id: 'akhirat',
    aspect: '04. Bekal Husnul Khatimah',
    whyIstiqomahWins:
      'Allah menjamin turunnya malaikat penenang bagi mereka yang terus istiqomah sampai maut menjemput (QS. Fussilat [41]: 30).',
    karomahTrap:
      'Banyak sejarah menunjukkan orang yang sempat memukau manusia tergelincir karena meninggalkan disiplin syariat dan adab kepada Allah.',
    islamicityPractice:
      'Menata ritme harian yang realistis dan sanggup dijalankan terus-menerus hingga akhir usia.',
  },
];

interface IstiqomahHabit {
  id: string;
  label: string;
  minimalRule: string;
  category: 'Ibadah' | 'Al-Qur\'an' | 'Muamalah';
}

const DEFAULT_HABITS: IstiqomahHabit[] = [
  {
    id: 'habit-sholat',
    label: 'Sholat 5 Waktu Tepat Waktu',
    minimalRule: 'Di awal waktu / berjamaah',
    category: 'Ibadah',
  },
  {
    id: 'habit-quran',
    label: 'Tilawah Al-Qur’an Kontinu',
    minimalRule: 'Minimal 2–4 halaman setiap hari',
    category: 'Al-Qur\'an',
  },
  {
    id: 'habit-sholawat',
    label: 'Sholawat & Dzikir Harian',
    minimalRule: 'Minimal 33x atau 100x per hari',
    category: 'Ibadah',
  },
  {
    id: 'habit-sedekah',
    label: 'Infaq / Sedekah Harian & Jaga Halal',
    minimalRule: 'Walau nominal kecil · bebas riba',
    category: 'Muamalah',
  },
  {
    id: 'habit-adab',
    label: 'Menjaga Lisan & Bakti Keluarga',
    minimalRule: 'Satu kebaikan nyata di rumah/kerja',
    category: 'Muamalah',
  },
];

interface StoredIstiqomahState {
  habits: IstiqomahHabit[];
  // Map of dateKey ("YYYY-MM-DD") -> array of completed habit IDs
  dailyChecks: Record<string, string[]>;
}

const STORAGE_KEY = 'islamicity_istiqomah_tracker_v1';

function getDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getLastNDays(n: number): Array<{ key: string; shortDay: string; dayNum: string; isToday: boolean }> {
  const days: Array<{ key: string; shortDay: string; dayNum: string; isToday: boolean }> = [];
  const today = new Date();
  const todayKey = getDateKey(today);

  for (let offset = n - 1; offset >= 0; offset -= 1) {
    const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    days.push({
      key: getDateKey(dt),
      shortDay: dt.toLocaleDateString('id-ID', { weekday: 'short' }),
      dayNum: String(dt.getDate()),
      isToday: getDateKey(dt) === todayKey,
    });
  }
  return days;
}

function loadInitialState(): StoredIstiqomahState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredIstiqomahState>;
      return {
        habits: Array.isArray(parsed.habits) && parsed.habits.length > 0 ? parsed.habits : DEFAULT_HABITS,
        dailyChecks:
          parsed.dailyChecks && typeof parsed.dailyChecks === 'object'
            ? parsed.dailyChecks
            : {},
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    habits: DEFAULT_HABITS,
    dailyChecks: {},
  };
}

export const IstiqomahKaromahModule: React.FC<IstiqomahKaromahModuleProps> = ({
  onSelectTab,
  onOpenKhatamTracker,
}) => {
  const [selectedDalilId, setSelectedDalilId] = useState<string>(ISTIQOMAH_DALIL[0].id);
  const [selectedPillarId, setSelectedPillarId] = useState<string>(COMPARISON_PILLARS[0].id);
  const [state, setState] = useState<StoredIstiqomahState>(() => loadInitialState());
  const [newHabitLabel, setNewHabitLabel] = useState<string>('');
  const [newHabitRule, setNewHabitRule] = useState<string>('');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() => getDateKey(new Date()));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const last14Days = useMemo(() => getLastNDays(14), []);
  const todayKey = getDateKey(new Date());

  const activeDalil =
    ISTIQOMAH_DALIL.find((item) => item.id === selectedDalilId) ?? ISTIQOMAH_DALIL[0];
  const activePillar =
    COMPARISON_PILLARS.find((item) => item.id === selectedPillarId) ?? COMPARISON_PILLARS[0];

  const selectedDayChecked = state.dailyChecks[selectedDateKey] || [];
  const selectedDayPct =
    state.habits.length > 0
      ? Math.round((selectedDayChecked.length / state.habits.length) * 100)
      : 0;

  // Compute current consecutive streak (days with at least 1 logged Istiqomah habit, counting back from today or yesterday)
  const consistencyMetrics = useMemo(() => {
    const today = new Date();
    let currentStreak = 0;
    let checkCursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const todayDoneCount = (state.dailyChecks[getDateKey(checkCursor)] || []).length;
    if (todayDoneCount === 0) {
      checkCursor = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    }

    while (true) {
      const key = getDateKey(checkCursor);
      const count = (state.dailyChecks[key] || []).length;
      if (count > 0) {
        currentStreak += 1;
        checkCursor = new Date(
          checkCursor.getFullYear(),
          checkCursor.getMonth(),
          checkCursor.getDate() - 1
        );
      } else {
        break;
      }
    }

    const totalActiveDays = Object.values(state.dailyChecks).filter(
      (arr) => Array.isArray(arr) && arr.length > 0
    ).length;

    const totalCompletedChecks = Object.values(state.dailyChecks).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    );

    const activeIn14Days = last14Days.filter(
      (d) => (state.dailyChecks[d.key] || []).length > 0
    ).length;

    return {
      currentStreak,
      totalActiveDays,
      totalCompletedChecks,
      activeIn14Days,
    };
  }, [state.dailyChecks, last14Days]);

  const toggleHabitOnDate = (habitId: string, dateKey: string) => {
    setState((prev) => {
      const currentList = prev.dailyChecks[dateKey] || [];
      const exists = currentList.includes(habitId);
      const updatedList = exists
        ? currentList.filter((id) => id !== habitId)
        : [...currentList, habitId];

      return {
        ...prev,
        dailyChecks: {
          ...prev.dailyChecks,
          [dateKey]: updatedList,
        },
      };
    });
  };

  const handleAddCustomHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newHabitLabel.trim();
    if (!label) return;
    const rule = newHabitRule.trim() || 'Dilakukan rutin setiap hari walau ringan';
    const newHabit: IstiqomahHabit = {
      id: `habit-custom-${Date.now()}`,
      label,
      minimalRule: rule,
      category: 'Ibadah',
    };
    setState((prev) => ({
      ...prev,
      habits: [...prev.habits, newHabit],
    }));
    setNewHabitLabel('');
    setNewHabitRule('');
  };

  const handleRemoveCustomHabit = (habitId: string) => {
    setState((prev) => {
      const nextChecks: Record<string, string[]> = {};
      for (const [k, ids] of Object.entries(prev.dailyChecks)) {
        nextChecks[k] = ids.filter((id) => id !== habitId);
      }
      return {
        ...prev,
        habits: prev.habits.filter((h) => h.id !== habitId),
        dailyChecks: nextChecks,
      };
    });
  };

  const handleResetProgress = () => {
    setState((prev) => ({
      ...prev,
      dailyChecks: {},
    }));
  };

  return (
    <div className="space-y-8">
      {/* Editorial Hero Header */}
      <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border border-emerald-700/40 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium">
          <span>Kaidah Hikmah Ulama</span>
          <span aria-hidden="true">·</span>
          <span>Al-Istiqâmah Khairun min Alfi Karâmah</span>
          <span aria-hidden="true">·</span>
          <span>Disiplin Amal Kontinu</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight text-balance">
              Istiqomah Lebih Baik dari 1.000 Karomah
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              Para ulama menegaskan bahwa <strong className="text-amber-300">keistiqomahan</strong> dalam menunaikan ketaatan, menjauhi maksiat, dan menjaga akhlaq jauh lebih mulia daripada seribu keajaiban kasat mata. Sebab keajaiban sejati adalah ketika hati dan amal seorang mukmin tetap lurus di jalan Allah sepanjang hayat.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {onOpenKhatamTracker && (
                <button
                  type="button"
                  onClick={onOpenKhatamTracker}
                  className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Istiqomah Tilawah 30 Juz</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              {onSelectTab && (
                <button
                  type="button"
                  onClick={() => onSelectTab('sholawat')}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Heart className="w-4 h-4 text-amber-400" />
                  <span>Target Sholawat Harian</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950/90 border border-emerald-700/40 space-y-3 text-center">
            <div className="text-xs text-emerald-400 font-semibold">
              Kaidah Agung Para Ulama Salaf
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-2xl sm:text-3xl text-amber-200 leading-loose"
            >
              الِاسْتِقَامَةُ خَيْرٌ مِنْ أَلْفِ كَرَامَةٍ
            </p>
            <p className="text-xs text-emerald-300/90 italic">
              Al-Istiqāmah khairun min alfi karāmah
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pt-2 border-t border-slate-800">
              &ldquo;Istiqomah (konsisten dalam ketaatan kepada Allah) itu lebih baik daripada seribu karomah.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Daily Istiqomah Consistency Tracker (Adwamuha wa in qalla) */}
      <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Pelacak Istiqomah Harian (Kontinu Walau Sedikit)</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              Latih amalan kecil yang terjaga setiap hari. Pilih tanggal di kalender 14 hari atau langsung centang komitmen hari ini.
            </p>
          </div>

          {consistencyMetrics.totalCompletedChecks > 0 && (
            <button
              type="button"
              onClick={handleResetProgress}
              className="px-3.5 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 flex items-center gap-1.5 transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Catatan</span>
            </button>
          )}
        </div>

        {/* 4 Consistency KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Rangkaian Istiqomah</div>
            <div className="text-2xl font-extrabold font-mono text-amber-300 tabular-nums">
              {consistencyMetrics.currentStreak} Hari
            </div>
            <div className="text-[11px] text-slate-400">Berturut-turut beramal</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Capaian Tanggal Dipilih</div>
            <div className="text-2xl font-extrabold font-mono text-emerald-400 tabular-nums">
              {selectedDayPct}%
            </div>
            <div className="text-[11px] text-slate-400 tabular-nums">
              {selectedDayChecked.length} / {state.habits.length} amalan
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Konsistensi 14 Hari</div>
            <div className="text-2xl font-extrabold font-mono text-white tabular-nums">
              {consistencyMetrics.activeIn14Days} / 14 Hari
            </div>
            <div className="text-[11px] text-slate-400">Hari aktif tercatat</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Total Amal Tercatat</div>
            <div className="text-2xl font-extrabold font-mono text-white tabular-nums">
              {consistencyMetrics.totalCompletedChecks}x
            </div>
            <div className="text-[11px] text-slate-400 tabular-nums">
              Across {consistencyMetrics.totalActiveDays} hari
            </div>
          </div>
        </div>

        {/* 14-Day Calendar Selector */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Rekam Jejak 14 Hari Terakhir</span>
            </span>
            <span className="text-slate-400 tabular-nums">
              Tanggal aktif:{' '}
              <strong className="text-emerald-300">
                {selectedDateKey === todayKey ? `Hari Ini (${selectedDateKey})` : selectedDateKey}
              </strong>
            </span>
          </div>

          <div className="grid grid-cols-7 md:grid-cols-14 gap-2">
            {last14Days.map((day) => {
              const checkedCount = (state.dailyChecks[day.key] || []).length;
              const isAllDone = state.habits.length > 0 && checkedCount >= state.habits.length;
              const isSelected = day.key === selectedDateKey;

              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => setSelectedDateKey(day.key)}
                  className={`p-2 rounded-xl border text-center transition-colors flex flex-col items-center gap-1 ${
                    isSelected
                      ? 'bg-emerald-600/20 border-emerald-400 text-white'
                      : isAllDone
                      ? 'bg-emerald-950/40 border-emerald-700/50 text-emerald-200'
                      : checkedCount > 0
                      ? 'bg-amber-950/30 border-amber-700/40 text-amber-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px]">{day.shortDay}</span>
                  <span className="text-xs font-bold font-mono tabular-nums">{day.dayNum}</span>
                  <span className="text-[10px] font-mono tabular-nums text-emerald-300">
                    {checkedCount}/{state.habits.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Habit Check-in List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {state.habits.map((habit) => {
            const isChecked = selectedDayChecked.includes(habit.id);
            const isCustom = habit.id.startsWith('habit-custom-');

            return (
              <div
                key={habit.id}
                className={`p-4 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                  isChecked
                    ? 'bg-emerald-950/35 border-emerald-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleHabitOnDate(habit.id, selectedDateKey)}
                  aria-pressed={isChecked}
                  className="flex items-start gap-3 text-left flex-1 min-w-0"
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
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[11px] font-medium text-amber-300">
                      {habit.category} · {habit.minimalRule}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {habit.label}
                    </div>
                  </div>
                </button>

                {isCustom && (
                  <button
                    type="button"
                    onClick={() => handleRemoveCustomHabit(habit.id)}
                    aria-label={`Hapus target istiqomah ${habit.label}`}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-900 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Add Custom Light Daily Habit */}
        <form
          onSubmit={handleAddCustomHabit}
          className="p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
        >
          <div className="md:col-span-5 space-y-1">
            <label htmlFor="custom-habit-label" className="block text-[11px] font-medium text-slate-400">
              Tambah Amalan Istiqomah Pribadi (Ringan &amp; Kontinu)
            </label>
            <input
              id="custom-habit-label"
              type="text"
              value={newHabitLabel}
              onChange={(e) => setNewHabitLabel(e.target.value)}
              placeholder="Contoh: Sholat Dhuha 2 Rakaat atau Istighfar 100x"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="md:col-span-4 space-y-1">
            <label htmlFor="custom-habit-rule" className="block text-[11px] font-medium text-slate-400">
              Takaran Ringan Harian (Opsional)
            </label>
            <input
              id="custom-habit-rule"
              type="text"
              value={newHabitRule}
              onChange={(e) => setNewHabitRule(e.target.value)}
              placeholder="Contoh: 5 menit setiap pagi"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Target</span>
            </button>
          </div>
        </form>
      </section>

      {/* Section 2: Why Istiqomah Outweighs 1,000 Karomah */}
      <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="space-y-1 pb-4 border-b border-slate-800">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Mengapa Istiqomah Mengungguli 1.000 Karomah</span>
          </h4>
          <p className="text-xs sm:text-sm text-slate-400">
            Pilih aspek perbandingan untuk memahami perbedaan antara disiplin syariat yang kontinu dengan jebakan mengejar sensasi keajaiban.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih aspek perbandingan Istiqomah vs Karomah">
          {COMPARISON_PILLARS.map((pillar) => {
            const isSelected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-emerald-600 border-emerald-500 text-slate-950'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {pillar.aspect}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-700/40 space-y-2">
            <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Kekuatan Istiqomah</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {activePillar.whyIstiqomahWins}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Jebakan Mentalitas 1.000 Karomah</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activePillar.karomahTrap}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Penerapan di Islamicity</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activePillar.islamicityPractice}
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Dalil Al-Qur'an & Hadis Shahih */}
      <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="space-y-1 pb-4 border-b border-slate-800">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400 shrink-0" />
            <span>Landasan Al-Qur&apos;an &amp; Hadis tentang Keutamaan Istiqomah</span>
          </h4>
          <p className="text-xs sm:text-sm text-slate-400">
            Rujukan wahyu yang meneguhkan nilai keteguhan amal di atas keajaiban sesaat.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih dalil istiqomah">
          {ISTIQOMAH_DALIL.map((dalil) => {
            const isActive = dalil.id === activeDalil.id;
            return (
              <button
                key={dalil.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDalilId(dalil.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500 border-amber-400 text-slate-950'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {dalil.reference}
              </button>
            );
          })}
        </div>

        <article className="p-5 sm:p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <div className="text-xs font-semibold text-amber-300">{activeDalil.reference}</div>
              <h5 className="text-base sm:text-lg font-bold text-white mt-0.5">
                {activeDalil.title}
              </h5>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-emerald-950/25 border border-emerald-800/35 space-y-3">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-right text-xl sm:text-2xl text-amber-200 leading-loose"
            >
              {activeDalil.arabic}
            </p>
            <p className="text-xs text-emerald-300/90 italic">{activeDalil.transliteration}</p>
            <p className="text-sm text-slate-200 leading-relaxed pt-2 border-t border-emerald-900/40">
              &ldquo;{activeDalil.translation}&rdquo;
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <strong className="text-white">Pelajaran Utama: </strong>
            {activeDalil.lesson}
          </p>

          {onSelectTab && (
            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectTab('jadwal-sholat')}
                className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Jadwal Sholat Tepat Waktu</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('zakat-qris')}
                className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>Infaq &amp; Zakat Terencana</span>
              </button>
            </div>
          )}
        </article>
      </section>
    </div>
  );
};
