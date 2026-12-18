import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  RefreshCw,
  Search,
  Filter,
  Plus,
  Eye,
  Printer,
  Pencil,
  Stethoscope,
  FileText,
  ClipboardList,
  X,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';

const DEFAULT_SCHEDULE = [
  {
    id: 'FU-201',
    date: '20 Dec 2026',
    time: '10:00 AM',
    type: 'Routine',
    typeCls: 'bg-purple-100 text-purple-700',
    reason: 'Post-PCI review & vitals check',
    status: 'Upcoming',
    summary: 'Scheduled post-PCI review, ECG & lipid check.',
  },
  {
    id: 'FU-202',
    date: '15 Sep 2026',
    time: '10:30 AM',
    type: 'Routine',
    typeCls: 'bg-purple-100 text-purple-700',
    reason: 'Symptoms review, medication check',
    status: 'Completed',
    summary: 'Patient stable. BP controlled. Continue current medications.',
  },
  {
    id: 'FU-203',
    date: '10 Jun 2026',
    time: '11:00 AM',
    type: 'Post-Procedure',
    typeCls: 'bg-sky-100 text-sky-700',
    reason: 'Post-stent follow-up & ECG',
    status: 'Completed',
    summary: 'Post-stent evaluation. No complications. ECG normal.',
  },
  {
    id: 'FU-204',
    date: '05 Apr 2026',
    time: '09:45 AM',
    type: 'Routine',
    typeCls: 'bg-purple-100 text-purple-700',
    reason: 'BP and lipid profile review',
    status: 'Completed',
    summary: 'Lipid profile improved. Diet and exercise advised.',
  },
  {
    id: 'FU-205',
    date: '15 Jan 2026',
    time: '09:30 AM',
    type: 'Initial',
    typeCls: 'bg-indigo-100 text-indigo-700',
    reason: 'Initial cardiac consultation',
    status: 'Completed',
    summary: 'Baseline cardiac evaluation and diagnostic workup.',
  },
];

export default function FollowUps() {
  const navigate = useNavigate();
  const { appointments, selectedPatientId, setSelectedPatientId } = useDashboard();
  const { openReportPreview, printReportNow } = useReport();

  const [selectedPatient, setSelectedPatient] = useState(selectedPatientId || 'p3');
  const [patientSearch, setPatientSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Follow-ups');
  const [schedule, setSchedule] = useState(DEFAULT_SCHEDULE);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [schedForm, setSchedForm] = useState({
    date: '28 Dec 2026',
    time: '10:30 AM',
    type: 'Routine',
    reason: '',
  });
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

  const filteredSchedule = schedule.filter((item) => {
    if (statusFilter === 'All Follow-ups') return true;
    return item.status === statusFilter;
  });

  const completedCount = schedule.filter((s) => s.status === 'Completed').length;
  const upcomingCount = schedule.filter((s) => s.status === 'Upcoming').length;
  const nextUpcoming = schedule.find((s) => s.status === 'Upcoming') || schedule[0];

  const toggleStatus = (id) => {
    setSchedule((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Completed' ? 'Upcoming' : 'Completed' }
          : item
      )
    );
  };

  const toReportFollowUp = (item) => ({
    id: item.id,
    patient: patient.name,
    reason: item.reason,
    risk: patient.priority || 'Medium',
    adherence: '92%',
    due: `${item.date}, ${item.time}`,
    status: item.status,
  });

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    setSchedule((prev) => [
      {
        id: `FU-${210 + prev.length}`,
        date: schedForm.date,
        time: schedForm.time,
        type: schedForm.type,
        typeCls: schedForm.type === 'Post-Procedure' ? 'bg-sky-100 text-sky-700' : 'bg-purple-100 text-purple-700',
        reason: schedForm.reason.trim() || 'Cardiology follow-up & vitals check',
        status: 'Upcoming',
        summary: 'Scheduled follow-up consultation.',
      },
      ...prev,
    ]);
    setSchedForm({ date: '28 Dec 2026', time: '10:30 AM', type: 'Routine', reason: '' });
    setShowScheduleModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-[22px] font-bold text-slate-900">Follow-ups</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Track, schedule and manage patient follow-up visits and care plans.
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

          <div className="space-y-2 max-h-[640px] overflow-y-auto pr-0.5">
            {filteredPatients.slice(0, 8).map((p) => {
              const isSelected = p.id === patient.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPatient(p.id);
                    setSelectedPatientId(p.id);
                  }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-2xl text-left transition-all border ${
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
                onClick={() => setShowNoteModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Note</span>
              </button>
            </div>
          </div>

          {/* 4 Pastel Summary KPI Cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            {[
              { label: 'Total Follow-ups', val: `${schedule.length + 1}`, bg: 'bg-[#F0F7FF] border-sky-100', iconBg: 'bg-sky-100 text-[#0284C7]', icon: Calendar },
              { label: 'Completed', val: `${completedCount + 1}`, bg: 'bg-[#F0FDF4] border-emerald-100', iconBg: 'bg-emerald-100 text-emerald-600', icon: CheckCircle2 },
              { label: 'Upcoming', val: `${upcomingCount}`, bg: 'bg-[#F5F3FF] border-purple-100', iconBg: 'bg-purple-100 text-purple-600', icon: Clock },
              { label: 'Overdue', val: '0', bg: 'bg-[#FFF5F6] border-rose-100', iconBg: 'bg-rose-100 text-rose-600', icon: RefreshCw },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className={`rounded-2xl p-3.5 border ${kpi.bg} flex items-center gap-3 card-hover`}>
                  <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${kpi.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">{kpi.label}</div>
                    <div className="text-xl font-extrabold text-slate-900">{kpi.val}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2-Column Split Below */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            {/* Left 8 Cols: Follow-up Schedule + Follow-up Timeline */}
            <div className="xl:col-span-8 space-y-4">
              {/* Follow-up Schedule */}
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Calendar className="w-4 h-4 text-[#0284C7]" />
                    <span>Follow-up Schedule</span>
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#0284C7]"
                  >
                    <option>All Follow-ups</option>
                    <option>Upcoming</option>
                    <option>Completed</option>
                  </select>
                </div>

                <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Follow-up Date</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Reason / Notes</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSchedule.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50/70">
                          <td className="py-2.5 px-3 text-slate-400 font-medium">{idx + 1}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-800 whitespace-nowrap">
                            {item.date}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${item.typeCls}`}>
                              {item.type}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">{item.reason}</td>
                          <td className="py-2.5 px-3">
                            <button
                              onClick={() => toggleStatus(item.id)}
                              title="Click to toggle status"
                              className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                                item.status === 'Completed'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-sky-100 text-sky-700'
                              }`}
                            >
                              {item.status}
                            </button>
                          </td>
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            <button
                              onClick={() =>
                                openReportPreview({
                                  type: 'FOLLOWUP_REPORT',
                                  patient,
                                  data: { followUp: toReportFollowUp(item) },
                                })
                              }
                              className="p-1.5 rounded-lg bg-[#E0F2FE] text-[#0284C7] mr-1 inline-flex hover:bg-[#BAE6FD]"
                              title="View Follow-up Report"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => toggleStatus(item.id)}
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 mr-1 inline-flex hover:bg-slate-200"
                              title="Toggle Completed"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() =>
                                printReportNow({
                                  type: 'FOLLOWUP_REPORT',
                                  patient,
                                  data: { followUp: toReportFollowUp(item) },
                                })
                              }
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 inline-flex hover:bg-slate-200"
                              title="Print Follow-up Report"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Follow-up Timeline */}
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Stethoscope className="w-4 h-4 text-[#0284C7]" />
                  <span>Follow-up Timeline</span>
                </div>

                <div className="relative space-y-2.5 pl-6">
                  <div className="absolute left-[11px] top-4 bottom-4 w-[1.5px] bg-emerald-200" />
                  {schedule
                    .filter((s) => s.status === 'Completed')
                    .slice(0, 3)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="relative bg-white rounded-xl p-3 border border-slate-100 flex items-center justify-between gap-3 card-hover"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center absolute -left-[22px] top-1/2 -translate-y-1/2 ring-4 ring-[#FAFBFD]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xs font-bold text-slate-800 whitespace-nowrap">
                            {item.date}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-semibold shrink-0">
                            Completed
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-800 truncate">
                              {item.type} Follow-up
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{item.summary}</div>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            openReportPreview({
                              type: 'FOLLOWUP_REPORT',
                              patient,
                              data: { followUp: toReportFollowUp(item) },
                            })
                          }
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-[#E0F2FE] text-slate-500 hover:text-[#0284C7] shrink-0"
                          title="View Report"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Next Follow-up + Follow-up Plan */}
            <div className="xl:col-span-4 space-y-4">
              {/* Next Follow-up */}
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3 card-hover">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Calendar className="w-4 h-4 text-[#0284C7]" />
                  <span>Next Follow-up</span>
                </div>

                <div className="bg-white rounded-xl p-3.5 border border-slate-100 space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>{nextUpcoming.date} (Sunday)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{nextUpcoming.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-3.5 h-3.5 text-slate-400" />
                    <span>{nextUpcoming.type} Follow-up</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>{nextUpcoming.reason}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowScheduleModal(true)}
                  className="w-full py-2.5 rounded-xl bg-[#5EEAD4] hover:bg-[#2DD4BF] text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Schedule Follow-up</span>
                </button>
              </div>

              {/* Follow-up Plan */}
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3 card-hover">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ClipboardList className="w-4 h-4 text-[#0284C7]" />
                  <span>Follow-up Plan</span>
                </div>

                <ul className="bg-white rounded-xl p-3.5 border border-slate-100 space-y-2.5 text-xs text-slate-700">
                  {[
                    `Next visit on ${nextUpcoming.date}`,
                    'Review vitals, ECG and lipid profile',
                    'Assess symptom progress',
                    'Continue current medication',
                    'Reinforce diet and lifestyle modifications',
                  ].map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {notes.length > 0 && (
            <div className="bg-sky-50/70 rounded-xl p-3 border border-sky-100 text-xs space-y-1">
              <div className="font-bold text-sky-900">Follow-up Notes</div>
              {notes.map((n, i) => (
                <div key={i} className="text-slate-700">• {n}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Schedule Follow-up Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Schedule Follow-up — {patient.name}</h3>
              <button onClick={() => setShowScheduleModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleScheduleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  value={schedForm.date}
                  onChange={(e) => setSchedForm({ ...schedForm, date: e.target.value })}
                  placeholder="Date (28 Dec 2026)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
                <input
                  value={schedForm.time}
                  onChange={(e) => setSchedForm({ ...schedForm, time: e.target.value })}
                  placeholder="Time (10:30 AM)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
              </div>
              <select
                value={schedForm.type}
                onChange={(e) => setSchedForm({ ...schedForm, type: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>Routine</option>
                <option>Post-Procedure</option>
                <option>Initial</option>
              </select>
              <input
                value={schedForm.reason}
                onChange={(e) => setSchedForm({ ...schedForm, reason: e.target.value })}
                placeholder="Reason / Notes..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold"
              >
                Save Follow-up
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Add Follow-up Note</h3>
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
                placeholder="Enter follow-up note..."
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
