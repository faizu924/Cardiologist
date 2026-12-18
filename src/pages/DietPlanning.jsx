import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Utensils,
  Flame,
  Scale,
  Ruler,
  Target,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  BarChart3,
  Search,
  Filter,
  Plus,
  Stethoscope,
  Eye,
  Download,
  Leaf,
  X,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';

const WEEKLY_MEAL_PLANS = {
  'Day 1': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🥣', item: 'Oats with fruits + Low-fat milk' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🍎', item: 'Apple + Almonds (5–6)' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🍗', item: 'Brown rice, grilled chicken, vegetables' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🥗', item: 'Sprouts salad + Green tea' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🍲', item: 'Vegetable soup + Whole wheat roti (2)' },
  ],
  'Day 2': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🥑', item: 'Multigrain toast + Avocado + Egg white' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🫐', item: 'Mixed berries + Walnuts (4)' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🐟', item: 'Baked salmon, quinoa & steamed broccoli' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🍵', item: 'Roasted makhana + Herbal tea' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🥣', item: 'Moong dal khichdi + Cucumber raita' },
  ],
  'Day 3': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🌾', item: 'Dalia porridge + Chia seeds' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🍊', item: 'Orange + Flaxseed mix' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🥗', item: 'Chickpea & grilled veggies bowl' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🥕', item: 'Carrot sticks + Hummus' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🐟', item: 'Grilled fish + Sautéed spinach' },
  ],
  'Day 4': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🥞', item: 'Oats & besan chilla + Mint chutney' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🍐', item: 'Pear + Unsalted pistachios' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🍲', item: 'Whole wheat roti (2), palak dal & salad' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🍵', item: 'Green tea + Roasted chana' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🥗', item: 'Clear lentil soup + Steamed veggies' },
  ],
  'Day 5': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🍌', item: 'Overnight oats + Banana + Walnuts' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🍉', item: 'Papaya bowl (1 cup)' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🍗', item: 'Herb chicken breast, sweet potato & greens' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🥛', item: 'Low-fat buttermilk + Pumpkin seeds' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🍲', item: 'Vegetable stew + Brown rice (small)' },
  ],
  'Day 6': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🥣', item: 'Idli (3) + Sambar (low salt)' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🍇', item: 'Pomegranate + Almonds (5)' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🐟', item: 'Grilled mackerel, millet roti & beans' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🥗', item: 'Boiled corn & bell pepper chaat' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🥣', item: 'Tomato basil soup + Multigrain toast' },
  ],
  'Day 7': [
    { slot: 'Breakfast', time: '7:00 – 8:00 AM', icon: '🍓', item: 'Greek yogurt + Berries + Oats' },
    { slot: 'Mid-Morning', time: '10:30 AM', icon: '🥥', item: 'Coconut water + Soaked almonds' },
    { slot: 'Lunch', time: '1:00 – 2:00 PM', icon: '🥗', item: 'Mediterranean quinoa & olive oil bowl' },
    { slot: 'Evening', time: '4:30 – 5:00 PM', icon: '🍵', item: 'Chamomile tea + Whole grain crackers' },
    { slot: 'Dinner', time: '7:30 – 8:30 PM', icon: '🍲', item: 'Stir-fried tofu & broccoli + Roti (2)' },
  ],
};

export default function DietPlanning() {
  const navigate = useNavigate();
  const { appointments, selectedPatientId, setSelectedPatientId } = useDashboard();
  const { openReportPreview, downloadReportPDF } = useReport();

  const [selectedPatient, setSelectedPatient] = useState(selectedPatientId || 'p3');
  const [patientSearch, setPatientSearch] = useState('');
  const [activeDay, setActiveDay] = useState('Day 1');
  const [planDuration, setPlanDuration] = useState('7 Days');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [notes, setNotes] = useState([]);
  const [noteInput, setNoteInput] = useState('');

  const filteredPatients = appointments.filter(
    (p) =>
      p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.uhid.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const patient = appointments.find((p) => p.id === selectedPatient) || appointments[2] || appointments[0];
  const prefix = patient.gender === 'Female' ? 'Mrs.' : 'Mr.';

  const currentMeals = WEEKLY_MEAL_PLANS[activeDay] || WEEKLY_MEAL_PLANS['Day 1'];

  const buildDietReportPayload = () => ({
    id: `DIET-${patient.id.toUpperCase()}`,
    title: `Cardiac Diet Plan (${planDuration} — ${activeDay})`,
    target: patient.visit,
    calories: '~ 1,900 kcal/day',
    sodium: '≤ 5 g salt/day (< 2,000 mg Na)',
    assignedTo: [patient.name],
    meals: currentMeals.map((m) => `${m.slot} (${m.time}): ${m.item}`),
  });

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-[22px] font-bold text-slate-900">Diet Planning</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Create, manage and track personalized cardiac diet plans.
        </p>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: 12 Patients */}
        <div className="lg:col-span-4 xl:col-span-3 bg-white rounded-[22px] p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={patientSearch}
                onChange={(e) => setPatientSearch(e.target.value)}
                placeholder="Search patient..."
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-[#0284C7] focus:bg-white"
              />
            </div>
            <button className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-500">
              <Filter className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-xs font-semibold text-slate-500 px-1">
            {filteredPatients.length} Patients
          </div>

          <div className="space-y-2 max-h-[650px] overflow-y-auto pr-0.5">
            {filteredPatients.slice(0, 8).map((p) => {
              const isSelected = p.id === patient.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPatient(p.id);
                    setSelectedPatientId(p.id);
                  }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-2xl text-left transition-all border card-hover ${
                    isSelected
                      ? 'bg-[#EAF6FD] border-[#7DD3FC] shadow-2xs'
                      : 'bg-slate-50/60 border-transparent hover:bg-slate-100/70'
                  }`}
                >
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-slate-800 truncate">{p.name}</div>
                    <div className="text-[10.5px] text-slate-500 truncate">UHID: {p.uhid}</div>
                    <div className="text-[10px] text-slate-400">
                      {p.age} Y / {p.gender}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Panel */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-[22px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 space-y-5">
          {/* Patient Header */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <img
                src={patient.avatar}
                alt={patient.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-100 shrink-0"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {prefix} {patient.name}
                </h2>
                <div className="text-xs text-slate-500 mt-0.5">
                  UHID: <strong className="text-slate-700">{patient.uhid}</strong> &nbsp;|&nbsp;{' '}
                  {patient.age} Years, {patient.gender}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-semibold">
                    {patient.visit}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-semibold">
                    Hypertension
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    LVEF {patient.lvef}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => navigate(`/patient-records/${patient.id}`)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Start Consultation</span>
              </button>
              <button
                onClick={() =>
                  openReportPreview({
                    type: 'DIET_REPORT',
                    patient,
                    data: { plan: buildDietReportPayload() },
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Diet Report</span>
              </button>
              <button
                onClick={() =>
                  downloadReportPDF({
                    type: 'DIET_REPORT',
                    patient,
                    data: { plan: buildDietReportPayload() },
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
              <button
                onClick={() => setShowNoteModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Note</span>
              </button>
            </div>
          </div>

          {/* 5 Pastel KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
            {[
              { label: 'BMI', val: '26.3', badge: 'Overweight', bg: 'bg-[#FFFBEB] border-amber-100', iconBg: 'bg-amber-100 text-amber-600', icon: BarChart3 },
              { label: 'Weight', val: '76 kg', bg: 'bg-[#F0F7FF] border-sky-100', iconBg: 'bg-sky-100 text-[#0284C7]', icon: Scale },
              { label: 'Height', val: '170 cm', bg: 'bg-[#EEF2FF] border-indigo-100', iconBg: 'bg-indigo-100 text-indigo-600', icon: Ruler },
              { label: 'Daily Calorie Target', val: '~ 1,900 kcal', bg: 'bg-[#FAF5FF] border-purple-100', iconBg: 'bg-purple-100 text-purple-600', icon: Flame },
              { label: 'Diet Type', val: 'Cardiac Diet', bg: 'bg-[#F0FDF4] border-emerald-100', iconBg: 'bg-emerald-100 text-emerald-600', icon: Leaf },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className={`rounded-2xl p-3.5 border ${kpi.bg} flex items-center gap-3 card-hover`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${kpi.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-medium text-slate-500 truncate">{kpi.label}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-base font-extrabold text-slate-900 truncate">{kpi.val}</span>
                      {kpi.badge && (
                        <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[9px] font-bold">
                          {kpi.badge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Middle 3-Column Bento Grid: Diet Goals | Daily Meal Plan | Nutrition Summary */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
            {/* Diet Goals (3 cols) */}
            <div className="xl:col-span-3 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3 card-hover">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Target className="w-4 h-4 text-[#0284C7]" />
                <span>Diet Goals</span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                {[
                  'Control blood pressure',
                  'Lower LDL cholesterol',
                  'Maintain healthy weight',
                  'Support heart recovery',
                  'Improve overall heart health',
                ].map((goal) => (
                  <li key={goal} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Daily Meal Plan (6 cols) */}
            <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3.5 card-hover">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Utensils className="w-4 h-4 text-[#0284C7]" />
                  <span>Daily Meal Plan</span>
                </div>
                <select
                  value={planDuration}
                  onChange={(e) => setPlanDuration(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-1 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#0284C7]"
                >
                  <option>7 Days</option>
                  <option>14 Days</option>
                  <option>30 Days</option>
                </select>
              </div>

              {/* 7-Day Selector Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {Object.keys(WEEKLY_MEAL_PLANS).map((day) => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      activeDay === day
                        ? 'bg-[#0284C7] text-white shadow-2xs'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {/* 5 Meal Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {currentMeals.map((meal) => (
                  <div
                    key={meal.slot}
                    className="bg-white rounded-xl p-2.5 border border-slate-100 text-center flex flex-col justify-between card-hover"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-slate-800">{meal.slot}</div>
                      <div className="text-[9.5px] text-slate-400">{meal.time}</div>
                      <div className="w-12 h-12 rounded-full bg-[#F8FAFC] border border-slate-100 flex items-center justify-center text-2xl mx-auto my-2">
                        {meal.icon}
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-600 leading-snug">{meal.item}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrition Summary (3 cols) */}
            <div className="xl:col-span-3 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3 card-hover">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <BarChart3 className="w-4 h-4 text-[#0284C7]" />
                <span>Nutrition Summary (Daily)</span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#0284C7" strokeWidth="4" strokeDasharray="44 88" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#22C55E" strokeWidth="4" strokeDasharray="18 88" strokeDashoffset="-44" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="22 88" strokeDashoffset="-62" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#9333EA" strokeWidth="4" strokeDasharray="4 88" strokeDashoffset="-84" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-extrabold text-slate-900">1,900</span>
                    <span className="text-[8.5px] text-slate-400">kcal</span>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5 text-[10.5px]">
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-slate-600">
                      <span className="w-2 h-2 rounded-full bg-[#0284C7]" /> Carbs
                    </span>
                    <strong className="text-slate-800">50%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-slate-600">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E]" /> Protein
                    </span>
                    <strong className="text-slate-800">20%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-slate-600">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" /> Fats
                    </span>
                    <strong className="text-slate-800">25%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-slate-600">
                      <span className="w-2 h-2 rounded-full bg-[#9333EA]" /> Fiber
                    </span>
                    <strong className="text-slate-800">5%</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Recommended Foods | Follow-up & Monitoring | Dietary Restrictions */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
            {/* Recommended Foods (5 cols) */}
            <div className="xl:col-span-5 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3 card-hover">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span>Recommended Foods</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { icon: '🌾', title: 'Whole Grains', sub: 'Oats, Brown Rice' },
                  { icon: '🍎', title: 'Fruits', sub: 'Apple, Berries' },
                  { icon: '🥦', title: 'Vegetables', sub: 'Greens, Carrot' },
                  { icon: '🐟', title: 'Lean Protein', sub: 'Chicken, Fish' },
                  { icon: '🥜', title: 'Healthy Fats', sub: 'Nuts, Olive Oil' },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="bg-[#EEF9F2] rounded-xl p-2 border border-emerald-100 text-center card-hover"
                  >
                    <div className="text-2xl mb-1">{f.icon}</div>
                    <div className="text-[10.5px] font-bold text-slate-800 leading-tight">{f.title}</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">{f.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Follow-up & Monitoring (4 cols) */}
            <div className="xl:col-span-4 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3 card-hover">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Calendar className="w-4 h-4 text-[#0284C7]" />
                <span>Follow-up &amp; Monitoring</span>
              </div>
              <div className="bg-white rounded-xl p-3 border border-slate-100 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <Calendar className="w-3.5 h-3.5 text-[#0284C7]" /> Next Review
                  </span>
                  <strong className="text-slate-900">20 Dec 2026</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Plan Duration
                  </span>
                  <strong className="text-slate-900">{planDuration}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <BarChart3 className="w-3.5 h-3.5 text-emerald-600" /> Compliance
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[11px]">
                    Good (85%)
                  </span>
                </div>
              </div>
            </div>

            {/* Dietary Restrictions (3 cols) */}
            <div className="xl:col-span-3 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-2.5 card-hover">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <XCircle className="w-4 h-4 text-rose-500" />
                <span>Dietary Restrictions</span>
              </div>
              <ul className="space-y-2 text-[11px] text-slate-700">
                {[
                  'Avoid high salt (≤ 5 g/day)',
                  'Limit saturated and trans fats',
                  'Avoid deep-fried and processed foods',
                  'Reduce added sugars',
                  'Limit red meat and high-fat dairy',
                ].map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {notes.length > 0 && (
            <div className="bg-emerald-50/70 rounded-xl p-3 border border-emerald-100 text-xs space-y-1">
              <div className="font-bold text-emerald-900">Dietitian / Doctor Notes</div>
              {notes.map((n, i) => (
                <div key={i} className="text-slate-700">• {n}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Add Diet Plan Note</h3>
              <button onClick={() => setShowNoteModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteInput.trim()) return;
                setNotes((prev) => [noteInput.trim(), ...prev]);
                setNoteInput('');
                setShowNoteModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <textarea
                required
                rows={3}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Enter nutrition or fluid restriction note..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Save Note
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
