import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const COLORS = {
  consultation: '#00E5FF',
  surgery: '#CC0000',
  administration: '#F59E0B',
  advance: '#22C55E',
  gray: '#9CA3AF',
};

const MARCH_DAYS = [
  { day: 27, outside: true, arcs: [] },
  { day: 28, outside: true, arcs: [] },
  { day: 29, outside: true, arcs: [{ color: 'consultation', start: 180, end: 290 }] },
  { day: 1, outside: false, arcs: [] },
  { day: 2, outside: false, arcs: [{ color: 'advance', start: 270, end: 90 }] },
  { day: 3, outside: false, arcs: [{ color: 'gray', start: 250, end: 110 }] },
  { day: 4, outside: false, arcs: [{ color: 'gray', start: 260, end: 130 }] },
  { day: 5, outside: false, arcs: [{ color: 'advance', start: 0, end: 359 }] },
  { day: 6, outside: false, arcs: [] },
  { day: 7, outside: false, arcs: [{ color: 'gray', start: 0, end: 359 }], light: true },
  { day: 8, outside: false, arcs: [{ color: 'advance', start: 0, end: 359 }] },
  { day: 9, outside: false, arcs: [{ color: 'advance', start: 0, end: 359 }] },
  { day: 10, outside: false, arcs: [] },
  { day: 11, outside: false, arcs: [{ color: 'advance', start: 0, end: 359 }] },
  { day: 12, outside: false, arcs: [{ color: 'advance', start: 0, end: 359 }] },
  { day: 13, outside: false, arcs: [] },
  {
    day: 14,
    outside: false,
    arcs: [
      { color: 'administration', start: 10, end: 110 },
      { color: 'consultation', start: 115, end: 320 },
    ],
  },
  { day: 15, outside: false, arcs: [] },
  { day: 16, outside: false, arcs: [], today: true },
  {
    day: 17,
    outside: false,
    arcs: [
      { color: 'surgery', start: 0, end: 110 },
      { color: 'consultation', start: 115, end: 355 },
    ],
  },
  { day: 18, outside: false, arcs: [] },
  {
    day: 19,
    outside: false,
    arcs: [
      { color: 'administration', start: 260, end: 60 },
      { color: 'consultation', start: 65, end: 255 },
    ],
  },
  {
    day: 20,
    outside: false,
    arcs: [
      { color: 'surgery', start: 10, end: 250 },
      { color: 'consultation', start: 255, end: 359 },
    ],
  },
  { day: 21, outside: false, arcs: [] },
  {
    day: 22,
    outside: false,
    arcs: [
      { color: 'administration', start: 100, end: 280 },
      { color: 'consultation', start: 140, end: 340 },
    ],
  },
  {
    day: 23,
    outside: false,
    arcs: [
      { color: 'consultation', start: 340, end: 165 },
      { color: 'surgery', start: 170, end: 335 },
    ],
  },
  {
    day: 24,
    outside: false,
    arcs: [
      { color: 'administration', start: 60, end: 175 },
      { color: 'consultation', start: 180, end: 55 },
    ],
  },
  {
    day: 25,
    outside: false,
    arcs: [
      { color: 'administration', start: 60, end: 175 },
      { color: 'consultation', start: 180, end: 55 },
    ],
  },
  {
    day: 26,
    outside: false,
    arcs: [
      { color: 'surgery', start: 330, end: 110 },
      { color: 'consultation', start: 115, end: 325 },
    ],
  },
  { day: 27, outside: false, arcs: [] },
  { day: 28, outside: false, arcs: [] },
  { day: 29, outside: false, arcs: [{ color: 'consultation', start: 180, end: 310 }] },
  {
    day: 30,
    outside: false,
    arcs: [
      { color: 'administration', start: 95, end: 175 },
      { color: 'consultation', start: 180, end: 350 },
    ],
  },
  { day: 31, outside: false, arcs: [{ color: 'advance', start: 0, end: 359 }] },
  { day: 1, outside: true, arcs: [] },
];

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleInRadians),
    y: cy + r * Math.sin(angleInRadians),
  };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  if (endAngle - startAngle >= 359) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const diff = (endAngle - startAngle + 360) % 360;
  const largeArcFlag = diff <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

function getDayBreakdown(day) {
  if (day === 20) {
    return {
      consultation: { total: 15, completed: 11, pending: 4 },
      surgery: { total: 2, completed: 2, pending: 0 },
      administration: { total: 0, completed: 0, pending: 0 },
      advance: { total: 0, completed: 0, pending: 0 },
    };
  }
  const cTotal = 8 + (day % 9);
  const cComp = Math.max(1, cTotal - 3);
  const sTotal = day % 3 === 0 ? 2 : day % 5 === 0 ? 1 : 0;
  const aTotal = day % 4 === 0 ? 3 : 0;
  const adTotal = day % 2 === 0 ? 4 : 1;
  return {
    consultation: { total: cTotal, completed: cComp, pending: cTotal - cComp },
    surgery: { total: sTotal, completed: sTotal, pending: 0 },
    administration: { total: aTotal, completed: Math.max(0, aTotal - 1), pending: aTotal > 0 ? 1 : 0 },
    advance: { total: adTotal, completed: adTotal, pending: 0 },
  };
}

const CATEGORIES = [
  { key: 'consultation', label: 'Consultation', dot: 'bg-[#00E5FF]' },
  { key: 'surgery', label: 'Surgery', dot: 'bg-[#CC0000]' },
  { key: 'administration', label: 'Administration', dot: 'bg-[#F59E0B]' },
  { key: 'advance', label: 'Advance', dot: 'bg-[#22C55E]' },
];

export default function CalendarWidget({ selectedCalDay, onSelectDay }) {
  const [monthIdx, setMonthIdx] = useState(2); // 2 = March
  const [openDate, setOpenDate] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const MONTHS = ['January', 'February', 'March', 'April', 'May'];
  const currentMonth = MONTHS[monthIdx];

  const handleDayClick = (item) => {
    if (item.outside) return;
    onSelectDay(item.day);
    setOpenDate(item.day);
    setActiveCategory('consultation');
  };

  const breakdown = openDate ? getDayBreakdown(openDate) : null;
  const totalCompleted = breakdown
    ? Object.values(breakdown).reduce((acc, v) => acc + v.completed, 0)
    : 0;
  const totalPending = breakdown
    ? Object.values(breakdown).reduce((acc, v) => acc + v.pending, 0)
    : 0;
  const totalAll = totalCompleted + totalPending;

  const activeCatMeta = CATEGORIES.find((c) => c.key === activeCategory);
  const activeCatData = breakdown && activeCategory ? breakdown[activeCategory] : null;

  const fmt = (n) => (n < 10 && n > 0 ? `0${n}` : `${n}`);

  return (
    <div className="relative bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col justify-between h-full">
      {/* Floating Left Popover (Image 2 left side) */}
      {openDate && activeCategory && activeCatData && activeCatMeta && (
        <div className="hidden lg:block absolute right-[102%] top-[34%] z-30 w-[340px] animate-card-expand">
          <div className="relative bg-[#E2E4E7] rounded-2xl p-5 shadow-[0_18px_40px_rgba(15,23,42,0.16)] border border-slate-300/70">
            {/* Right-pointing speech arrow */}
            <div className="w-4 h-4 bg-[#E2E4E7] border-r border-t border-slate-300/70 rotate-45 absolute -right-2 top-1/2 -translate-y-1/2" />

            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-300">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[14px] font-bold text-slate-900 whitespace-nowrap">
                  {openDate} {currentMonth} 2026
                </span>
                <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-800 truncate">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${activeCatMeta.dot}`} />
                  {activeCatMeta.label} Details
                </span>
              </div>
              <button
                onClick={() => setActiveCategory(null)}
                className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 hover:bg-slate-700 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            <div className="pt-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                <span>
                  {fmt(activeCatData.total)} {activeCatMeta.label}
                </span>
              </div>

              <div className="space-y-1.5 pl-1 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>Completed Patients : {fmt(activeCatData.completed)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>Pending Patients : {fmt(activeCatData.pending)}</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>Total Patients : {fmt(activeCatData.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => {
              setMonthIdx((i) => Math.max(0, i - 1));
              setOpenDate(null);
            }}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-bold text-slate-800">{currentMonth}</span>
          <button
            onClick={() => {
              setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1));
              setOpenDate(null);
            }}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 text-center mb-3">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={i} className="text-xs font-bold text-slate-700 py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Either Date Summary Panel (Image 2) OR Calendar Day Grid (Image 1) */}
        {openDate && breakdown ? (
          <div className="bg-[#F7F9FA] rounded-2xl p-4 border border-slate-200/80 shadow-xs mb-4 animate-card-expand">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-[15px] font-bold text-slate-900">
                {openDate} {currentMonth} 2026
              </span>
              <button
                onClick={() => {
                  setOpenDate(null);
                  setActiveCategory(null);
                }}
                className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-700 transition-colors"
                title="Back to calendar"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            <div className="grid grid-cols-12 gap-3 pt-4">
              {/* Left 4 Categories */}
              <div className="col-span-6 space-y-2 border-r border-slate-200 pr-2">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <div
                      key={cat.key}
                      onMouseEnter={() => setActiveCategory(cat.key)}
                      onClick={() => setActiveCategory(cat.key)}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                        isActive
                          ? 'bg-white border border-slate-300 shadow-xs text-slate-900 scale-[1.02]'
                          : 'text-slate-700 hover:bg-white/70 border border-transparent'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${cat.dot}`} />
                      <span>
                        {cat.label} : {fmt(breakdown[cat.key].total)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Right Totals */}
              <div className="col-span-6 flex flex-col justify-between pl-1 text-xs">
                <div className="space-y-2.5 text-slate-700 font-semibold">
                  <div>Completed Patients : {fmt(totalCompleted)}</div>
                  <div>Pending Patients : {fmt(totalPending)}</div>
                </div>
                <div className="text-sm font-bold text-slate-900 pt-3">
                  Total Patients : {fmt(totalAll)}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-y-2.5 text-center mb-4">
            {MARCH_DAYS.map((item, idx) => {
              const isSelected = !item.outside && item.day === selectedCalDay;
              return (
                <div key={idx} className="flex items-center justify-center">
                  <button
                    disabled={item.outside}
                    onClick={() => handleDayClick(item)}
                    className={`relative w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-200 ${
                      item.outside
                        ? 'text-slate-400 cursor-default'
                        : 'text-slate-800 hover:scale-110 hover:bg-slate-50 cursor-pointer'
                    } ${isSelected ? 'bg-[#EAF6FD]' : ''}`}
                  >
                    {/* SVG Multi-Arc Ring */}
                    <svg
                      viewBox="0 0 36 36"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      {item.arcs.length === 0 ? (
                        <circle
                          cx="18"
                          cy="18"
                          r="16"
                          fill="none"
                          stroke={item.light ? '#E5E7EB' : item.today ? '#334155' : '#9CA3AF'}
                          strokeWidth={item.today ? '1.8' : '1.4'}
                        />
                      ) : (
                        item.arcs.map((arc, i) => (
                          <path
                            key={i}
                            d={describeArc(18, 18, 16, arc.start, arc.end)}
                            fill="none"
                            stroke={COLORS[arc.color]}
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        ))
                      )}
                    </svg>
                    <span className="relative z-10">{item.day}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11.5px] font-medium text-slate-700">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF]" /> Consultation
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#CC0000]" /> Surgery
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> Administration
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> Advance
        </span>
      </div>
    </div>
  );
}
