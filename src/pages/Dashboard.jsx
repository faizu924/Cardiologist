import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ChevronDown,
  Plus,
  Check,
  Coffee,
  Building2,
  Asterisk,
  FileText,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';
import CalendarWidget from '../components/CalendarWidget';
import {
  SCHEDULE_DATA,
  PATIENTS_OVERVIEW_DATA,
} from '../data/cardiologyData';

const STAT_PILLS = [
  { label: 'New Patients', value: '07', pct: '55%', barColor: 'bg-[#4F46E5]' },
  { label: 'Follow ups', value: '15', pct: '72%', barColor: 'bg-[#14B8A6]' },
  { label: 'Referred', value: '11', pct: '60%', barColor: 'bg-[#F59E0B]' },
  { label: 'Online / Onsite', value: '07/14', pct: '50%', barColor: 'bg-[#22C55E]' },
  { label: 'IP Patients', value: '12', pct: '68%', barColor: 'bg-[#EC4899]' },
];

const RING_STYLES = {
  consultation: 'border-2 border-[#06B6D4] text-slate-700',
  surgery: 'border-2 border-[#DC2626] text-slate-700',
  administration: 'border-2 border-[#F59E0B] text-slate-700',
  advance: 'border-2 border-[#22C55E] text-slate-700',
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { appointments, setSelectedPatientId } = useDashboard();
  const { openReportPreview } = useReport();

  const [highlightedId, setHighlightedId] = useState('p3');
  const [selectedCalDay, setSelectedCalDay] = useState(22);
  const [scheduleTab, setScheduleTab] = useState('Yearly');
  const [overviewPeriod, setOverviewPeriod] = useState('Today');
  const [completedOnline, setCompletedOnline] = useState({ break: true });

  const topFive = appointments.slice(0, 5);
  const ongoingPatient = appointments.find((a) => a.status === 'Ongoing') || appointments[1];
  const nextPatient = appointments.find((a) => a.status === 'Upcoming' && a.id !== ongoingPatient?.id) || appointments[3];

  const handleOpenPatient = (id) => {
    setSelectedPatientId(id);
    navigate(`/patient-records/${id}`);
  };

  return (
    <div className="space-y-5">
      {/* Greeting & Live Queue Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-1">
        <div>
          <div className="flex items-center gap-2.5 text-sm">
            <span className="font-semibold text-[#C26A5A]">Monday, March 16, 2026</span>
            <span className="text-slate-400 text-xs">10:05 am</span>
          </div>
          <h1 className="text-[19px] font-semibold text-slate-700 mt-0.5">
            Good Morning, Dr. Smith
          </h1>
        </div>

        {/* Center Live Status Pill */}
        <div className="bg-white rounded-2xl px-6 py-3 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-wrap items-center gap-6 lg:gap-10">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#0891B2]">Current patient :</span>
            <div>
              <div className="text-sm font-bold text-slate-800">{ongoingPatient?.name || 'Robertson'}</div>
              <div className="text-[11px] text-slate-400">{ongoingPatient?.visit || 'Post-PCI Follow-up'}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#DB2777]">Next patient :</span>
            <div>
              <div className="text-sm font-bold text-slate-800">{nextPatient?.name || 'Emma wilson'}</div>
              <div className="text-[11px] text-slate-400">{nextPatient?.visit || '2D Echo & ECG'}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-600">Waiting Patients :</span>
            <span className="text-base font-bold text-rose-500">20+</span>
          </div>
        </div>

        {/* Doctor Badge */}
        <div className="bg-white rounded-2xl px-5 py-2.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-slate-100 flex items-center gap-3 self-start lg:self-auto">
          <div className="w-9 h-9 rounded-xl bg-cyan-50 flex items-center justify-center text-[#0284C7]">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-800">Dr. Smith</div>
            <div className="text-[11px] text-slate-400">Cardiologist</div>
          </div>
        </div>
      </div>

      {/* Row 1: Today's Appointments + Calendar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Today's Appointments */}
        <div className="xl:col-span-7 bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100">
          <h2 className="text-[20px] font-bold text-slate-800 mb-4">Today’s Appointments</h2>

          {/* 5 Mini Stat Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-2">
            {STAT_PILLS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl px-3 py-2.5 border border-slate-100 shadow-xs card-hover cursor-default"
              >
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[11px] font-medium text-slate-600 truncate">
                    {stat.label}
                  </span>
                  <span className="text-[11px] font-bold text-slate-800">{stat.value}</span>
                </div>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${stat.barColor}`}
                    style={{ width: stat.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end mb-3">
            <button
              onClick={() => navigate('/appointments')}
              className="text-xs font-medium text-slate-500 hover:text-[#0284C7] transition-colors"
            >
              View all ›
            </button>
          </div>

          {/* 5 Patient Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 justify-items-center">
            {topFive.map((patient) => {
              const isHighlighted = highlightedId === patient.id;
              return (
                <div key={patient.id} className="flex flex-col items-center w-full max-w-[146px]">
                  {/* Priority Badge */}
                  <div className="h-6 flex items-center justify-center mb-1.5">
                    {patient.priority === 'High' && (
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-[#DC2626] text-white shadow-xs">
                        High
                      </span>
                    )}
                    {patient.priority === 'Medium' && (
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-[#EAB308] text-white shadow-xs">
                        Medium
                      </span>
                    )}
                    {patient.priority === 'Low' && (
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-[#22C55E] text-white shadow-xs">
                        Low
                      </span>
                    )}
                  </div>

                  {/* Card (Slimmer width, taller portrait height, centered face) */}
                  <div
                    onClick={() => setHighlightedId(patient.id)}
                    onDoubleClick={() => handleOpenPatient(patient.id)}
                    className={`w-full rounded-2xl px-2.5 py-5 min-h-[198px] flex flex-col items-center justify-center text-center cursor-pointer border card-hover ${
                      isHighlighted
                        ? 'bg-[#BFE6F9] border-[#7DD3FC] shadow-sm'
                        : 'bg-white border-slate-100 hover:border-[#7DD3FC]'
                    }`}
                  >
                    <img
                      src={patient.avatar}
                      alt={patient.name}
                      className="w-16 h-16 rounded-full object-cover object-top mx-auto mb-3 ring-2 ring-white shadow-xs shrink-0"
                    />
                    <div className="text-[13px] font-bold text-slate-800 truncate w-full">
                      {patient.name}
                    </div>
                    <div
                      className={`text-[10.5px] font-medium truncate w-full mt-1 ${
                        isHighlighted ? 'text-[#0284C7]' : 'text-slate-500'
                      }`}
                    >
                      {patient.visit}
                    </div>
                    <div className="text-[9.5px] text-slate-400 mt-1.5">
                      Age : {patient.age}/ {patient.gender}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5 truncate w-full">
                      {patient.uhid}
                    </div>
                  </div>

                  <div className="text-[11px] font-medium text-slate-600 mt-2.5">
                    {patient.status === 'Ongoing' ? 'Ongoing' : patient.time}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calendar Card */}
        <div className="xl:col-span-5">
          <CalendarWidget
            selectedCalDay={selectedCalDay}
            onSelectDay={setSelectedCalDay}
          />
        </div>
      </div>

      {/* Row 2: Online Appointments (Right-aligned or full-width) + Schedule + Patients Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Schedule Card */}
        <div className="xl:col-span-7 bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-[16px] font-bold text-slate-800">Schedule</h3>
              <p className="text-xs text-slate-400">Take a look to your schedule for this year</p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl">
                {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setScheduleTab(tab)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      scheduleTab === tab
                        ? 'bg-[#D1FAE5] text-[#059669]'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button
                onClick={() =>
                  openReportPreview({
                    type: 'DASHBOARD_REPORT',
                    data: {
                      dateRange: `${scheduleTab} Summary — March 2026`,
                      totalConsultations: appointments.length,
                      completedCount: appointments.filter((a) => a.status === 'Completed').length,
                      pendingCount: appointments.filter((a) => a.status !== 'Completed').length,
                      activityRows: SCHEDULE_DATA[scheduleTab].map((r) => ({
                        category: r.title,
                        count: r.visits,
                        notes: `${r.label} (${r.sub})`,
                      })),
                    },
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
                title="Preview Dashboard Summary Report"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Report</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 border border-slate-100 rounded-2xl p-4">
            {SCHEDULE_DATA[scheduleTab].map((row) => (
              <div key={row.label} className="grid grid-cols-12 items-center gap-3">
                <div className="col-span-3 sm:col-span-2 text-xs font-medium text-slate-500">
                  {row.label}
                </div>
                <div className="col-span-9 sm:col-span-10 bg-slate-50/70 border border-slate-100 rounded-lg p-1">
                  <div
                    className={`${row.color} ${row.border} border-l-4 rounded-md px-3 py-1.5 flex items-center justify-between text-slate-800 transition-all duration-500 hover:brightness-95 hover:scale-[1.01] cursor-pointer`}
                    style={{ width: `${row.pct}%` }}
                  >
                    <div className="flex items-center gap-3 truncate">
                      <span className="text-xs font-bold truncate">{row.title}</span>
                      <span className="text-[10.5px] text-slate-700/80 hidden sm:inline">
                        {row.visits}
                      </span>
                    </div>
                    <span className="text-[10.5px] text-slate-700/80 hidden md:inline">
                      {row.sub}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Online Appointments Card */}
        <div className="xl:col-span-5 bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-[16px] font-bold text-slate-800">Online appointments</h3>
            <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
              <span>• 18 Scheduled</span>
              <span>• 06 Completed</span>
              <span>• 12 Pending</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-3">
            <span className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
              {selectedCalDay}
            </span>
            <span className="text-xs font-medium text-slate-600">Sunday, March</span>
          </div>

          <div className="space-y-2.5">
            {/* Cardiogram */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-[#EFFAF6] border border-[#D1FAE5] card-hover cursor-pointer">
              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    setCompletedOnline((prev) => ({ ...prev, cardio: !prev.cardio }))
                  }
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    completedOnline.cardio
                      ? 'bg-[#10B981] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {completedOnline.cardio ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                <div>
                  <div className="text-sm font-bold text-[#047857]">Cardiogram</div>
                  <div className="text-[11px] text-slate-500">ECG & Echo Board</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-500">9:30 - 10:00</span>
                <div className="w-8 h-8 rounded-full bg-slate-200/70 flex items-center justify-center text-slate-600">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Break */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/70 border border-slate-100 card-hover cursor-pointer">
              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    setCompletedOnline((prev) => ({ ...prev, break: !prev.break }))
                  }
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    completedOnline.break
                      ? 'bg-[#10B981] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {completedOnline.break ? <Check className="w-4 h-4" /> : <Coffee className="w-4 h-4" />}
                </button>
                <span
                  className={`text-sm font-semibold ${
                    completedOnline.break ? 'line-through text-slate-400' : 'text-slate-700'
                  }`}
                >
                  Break
                </span>
              </div>
              <span className="text-xs text-slate-400">45 mins</span>
            </div>

            {/* Team meeting */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/70 border border-slate-100 card-hover cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                  <Asterisk className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-slate-700">Heart Team meeting</span>
              </div>
              <div className="flex -space-x-2 items-center">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
                  alt=""
                  className="w-6 h-6 rounded-full ring-2 ring-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face"
                  alt=""
                  className="w-6 h-6 rounded-full ring-2 ring-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face"
                  alt=""
                  className="w-6 h-6 rounded-full ring-2 ring-white object-cover"
                />
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  +10
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Patients Overview Bar Chart */}
      <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[16px] font-bold text-slate-800">Patients Overview</h3>
          <div className="relative">
            <select
              value={overviewPeriod}
              onChange={(e) => setOverviewPeriod(e.target.value)}
              className="appearance-none bg-white border border-slate-200 rounded-xl px-4 py-1.5 pr-8 text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none focus:border-[#06B6D4]"
            >
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 items-end">
          {/* Y Axis */}
          <div className="col-span-2 sm:col-span-1 flex flex-col justify-between h-44 text-[11px] font-semibold text-slate-500 pb-6">
            <span>140</span>
            <span>105</span>
            <span>70</span>
            <span>35</span>
            <span>0</span>
            <span>No</span>
          </div>

          {/* Bars */}
          <div className="col-span-10 sm:col-span-11 flex items-end justify-around gap-3 h-44 border-b border-slate-100 pb-2">
            {PATIENTS_OVERVIEW_DATA[overviewPeriod].map((bar) => {
              const heightPct = Math.max(12, Math.round((bar.value / 140) * 100));
              return (
                <div key={bar.time} className="flex flex-col items-center flex-1 max-w-[90px] h-full justify-end">
                  <span className="px-2 py-0.5 rounded-full border border-slate-200 text-[10px] font-semibold text-slate-500 mb-1.5 bg-white">
                    {bar.value}
                  </span>
                  <div
                    className={`w-full rounded-t-xl transition-all duration-500 cursor-pointer hover:-translate-y-1 ${
                      bar.active
                        ? 'bg-[#06F0FF] glow-bar-active'
                        : 'bg-[#D6F9FA] hover:bg-[#06F0FF] hover:shadow-[0_0_18px_rgba(6,232,249,0.4)]'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span
                    className={`text-[11px] mt-2 whitespace-nowrap ${
                      bar.active ? 'font-bold text-[#0284C7]' : 'text-slate-500'
                    }`}
                  >
                    {bar.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-5 text-[11px] font-medium text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4]" /> Consultation
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" /> Cath / Surgery
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" /> Administration
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" /> Advance
          </span>
        </div>
      </div>
    </div>
  );
}
