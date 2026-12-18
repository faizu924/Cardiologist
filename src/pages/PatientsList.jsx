import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeartPulse,
  Bed,
  Stethoscope,
  Calendar,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  FileText,
  History,
  Activity,
  FlaskConical,
  Pill,
  Pencil,
  Check,
  UserCheck,
  FolderOpen,
  Scale,
  Ruler,
  Heart,
  CheckCircle2,
  ClipboardList,
  Plus,
  X,
  BarChart3,
  Eye,
  Download,
  Printer,
  AlertTriangle,
  Clock,
  Upload,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize2,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';

const SUB_TABS = [
  'Overview',
  'Clinical Journey',
  'Vitals & Trends',
  'Investigations',
  'Procedures',
  'Medications',
  'Documents',
];

const STATUS_CYCLE = ['Active', 'In Patient', 'Follow-up', 'Active', 'Active', 'Active', 'Follow-up', 'Active'];

const AVATAR_COLORS = [
  'bg-sky-100 text-sky-700',
  'bg-purple-100 text-purple-700',
  'bg-blue-100 text-blue-700',
  'bg-amber-100 text-amber-700',
  'bg-slate-100 text-slate-700',
  'bg-teal-100 text-teal-700',
  'bg-rose-100 text-rose-700',
  'bg-emerald-100 text-emerald-700',
];

export default function PatientsList() {
  const navigate = useNavigate();
  const { appointments, selectedPatientId, setSelectedPatientId } = useDashboard();
  const { openReportPreview, printReportNow, downloadReportPDF } = useReport();

  const [selectedId, setSelectedId] = useState(selectedPatientId || 'p3'); // Robertson selected by default
  const [search, setSearch] = useState('');
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('Overview');
  const [page, setPage] = useState(1);
  const [showAddConsultModal, setShowAddConsultModal] = useState(false);
  const [customConsults, setCustomConsults] = useState([]);
  const [consultForm, setConsultForm] = useState({ title: '', note: '' });
  const [vitalsRange, setVitalsRange] = useState('7 Days');
  const [showAddVitalsModal, setShowAddVitalsModal] = useState(false);
  const [customVitals, setCustomVitals] = useState([]);
  const [vitalsForm, setVitalsForm] = useState({ bp: '136/84', hr: '76', spo2: '99', weight: '75.5', remarks: '' });
  const [invFilter, setInvFilter] = useState('All');
  const [selectedInvId, setSelectedInvId] = useState('inv1');
  const [showReqInvModal, setShowReqInvModal] = useState(false);
  const [customInvs, setCustomInvs] = useState([]);
  const [invForm, setInvForm] = useState({ name: 'NT-proBNP', category: 'Lab Test' });
  const [selectedProcId, setSelectedProcId] = useState('proc1');
  const [procSubTab, setProcSubTab] = useState('Procedure Details');
  const [showAddProcModal, setShowAddProcModal] = useState(false);
  const [customProcs, setCustomProcs] = useState([]);
  const [procForm, setProcForm] = useState({ title: '', sub: '', date: '16 Mar 2026' });
  const [showAddMedModal, setShowAddMedModal] = useState(false);
  const [customMeds, setCustomMeds] = useState([]);
  const [medForm, setMedForm] = useState({ name: '', strength: '10 mg', freq: '1 tablet once daily', duration: 'Long term' });
  const [docCategory, setDocCategory] = useState('All Documents');
  const [docSearch, setDocSearch] = useState('');
  const [selectedDocId, setSelectedDocId] = useState('doc1');
  const [docZoom, setDocZoom] = useState(100);
  const [showUploadDocModal, setShowUploadDocModal] = useState(false);
  const [customDocs, setCustomDocs] = useState([]);
  const [docForm, setDocForm] = useState({ name: '', type: 'Lab' });

  const enrichedPatients = appointments.map((apt, idx) => ({
    ...apt,
    recordStatus: STATUS_CYCLE[idx % STATUS_CYCLE.length],
    weight: apt.gender === 'Female' ? '64 kg' : '76 kg',
    height: apt.gender === 'Female' ? '162 cm' : '170 cm',
    diagnosis:
      apt.id === 'p3'
        ? 'Coronary Artery Disease (CAD)'
        : apt.id === 'p2'
        ? 'Post-PCI (LAD Stent) / Cardio-OB'
        : apt.visit,
    otherConditions:
      apt.id === 'p3'
        ? 'Hypertension, Hyperlipidemia'
        : 'Dyslipidemia, Stage 1 HTN',
    procedureHistory:
      apt.id === 'p3' || apt.id === 'p2'
        ? 'PCI with LAD Stent (Jan 2025)'
        : 'Baseline 2D Echo & 12-Lead ECG',
    riskFactors:
      apt.id === 'p3'
        ? 'HTN, Diabetes, Former Smoker'
        : apt.riskTags?.join(', ') || 'Hypertension',
  }));

  const filtered = enrichedPatients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.uhid.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) ||
      p.visit.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.recordStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selected =
    enrichedPatients.find((p) => p.id === selectedId) || enrichedPatients[2] || enrichedPatients[0];

  const prefix = selected.gender === 'Female' ? 'Mrs.' : 'Mr.';

  const statusBadgeClass = (st) => {
    if (st === 'In Patient') return 'bg-[#DBEAFE] text-[#1D4ED8]';
    if (st === 'Follow-up') return 'bg-[#FEF3C7] text-[#B45309]';
    if (st === 'Discharged') return 'bg-slate-100 text-slate-600';
    return 'bg-[#DCFCE7] text-[#15803D]';
  };

  const handleStartConsultation = () => {
    setSelectedPatientId(selected.id);
    navigate(`/patient-records/${selected.id}`, {
      state: { from: '/patients', backLabel: 'Patient Records' },
    });
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-[22px] font-bold text-slate-900">Patient Records</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage complete cardiac patient records, history, investigations and treatment journey.
        </p>
      </div>

      {/* Main Split View: Left Patient List + Right Detail Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: Patient List (1,248) */}
        <div className="lg:col-span-4 xl:col-span-3 bg-white rounded-[22px] p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Stethoscope className="w-4 h-4 text-[#0284C7]" />
              <span>Patient List (1,248)</span>
            </div>
            <button
              onClick={() => setShowFilterBar((v) => !v)}
              className={`p-1.5 rounded-lg transition-colors ${
                showFilterBar ? 'bg-[#DFF1FD] text-[#0284C7]' : 'text-slate-400 hover:bg-slate-100'
              }`}
              title="Filter by status"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>

          {showFilterBar && (
            <div className="flex flex-wrap gap-1.5 px-1">
              {['All', 'Active', 'In Patient', 'Follow-up'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold transition-colors ${
                    statusFilter === st
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name / UHID / Phone..."
              className="w-full bg-slate-50 border border-slate-200/80 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#06B6D4] focus:bg-white"
            />
          </div>

          <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-0.5">
            {filtered.slice(0, 8).map((p, idx) => {
              const isSelected = p.id === selected.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedId(p.id);
                    setSelectedPatientId(p.id);
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl text-left transition-all border ${
                    isSelected
                      ? 'bg-[#DFF1FD]/80 border-[#7DD3FC] shadow-2xs'
                      : 'bg-transparent border-transparent hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isSelected
                          ? 'bg-[#0284C7] text-white'
                          : AVATAR_COLORS[idx % AVATAR_COLORS.length]
                      }`}
                    >
                      {p.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-slate-800 truncate">{p.name}</div>
                      <div className="text-[10.5px] text-slate-500 truncate">{p.visit}</div>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${statusBadgeClass(
                      p.recordStatus
                    )}`}
                  >
                    {p.recordStatus}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => setPage(num)}
                  className={`w-6 h-6 rounded-lg text-[11px] font-semibold transition-colors ${
                    page === num
                      ? 'bg-[#0284C7] text-white'
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  {num}
                </button>
              ))}
              <span className="px-1 text-slate-400">...</span>
              <span className="text-[11px] font-semibold text-slate-600">125</span>
            </div>
            <button
              onClick={() => setPage((p) => Math.min(125, p + 1))}
              className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Panel: Selected Patient Record Detail */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-[22px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 space-y-5">
          {/* Patient Header + Action Buttons */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <img
                src={selected.avatar}
                alt={selected.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-100 shadow-xs shrink-0"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {prefix} {selected.name}
                </h2>
                <div className="text-xs text-slate-500 mt-0.5">
                  UHID: <strong className="text-slate-700">{selected.uhid}</strong>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-600">
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#0284C7]" />
                    {selected.age} Years
                  </span>
                  <span className="flex items-center gap-1">
                    <Scale className="w-3.5 h-3.5 text-slate-400" />
                    {selected.weight}
                  </span>
                  <span className="flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5 text-slate-400" />
                    {selected.height}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold border border-rose-100">
                    <Heart className="w-3 h-3" />
                    {selected.diagnosis}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleStartConsultation}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View EMR</span>
              </button>
              <button
                onClick={() =>
                  openReportPreview({
                    type: 'PATIENT_OVERVIEW',
                    patient: selected,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Report</span>
              </button>
              <button
                onClick={() => setActiveTab('Clinical Journey')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
              >
                <History className="w-3.5 h-3.5" />
                <span>Previous Visits</span>
              </button>
            </div>
          </div>

          {/* 7 Inner Sub-Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {SUB_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-[#DFF1FD] text-[#0284C7]'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'Overview' && (
            <div className="space-y-4">
              {/* Row 1: Key Information + Latest Vitals */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-3">
                    <span className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center text-xs">
                      i
                    </span>
                    <span>Key Information</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="grid grid-cols-12 gap-2">
                      <span className="col-span-5 text-slate-500">Primary Diagnosis</span>
                      <span className="col-span-7 font-bold text-slate-800">
                        {selected.diagnosis}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-2">
                      <span className="col-span-5 text-slate-500">Other Conditions</span>
                      <span className="col-span-7 font-semibold text-slate-700">
                        {selected.otherConditions}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-2">
                      <span className="col-span-5 text-slate-500">Procedure History</span>
                      <span className="col-span-7 font-semibold text-slate-700">
                        {selected.procedureHistory}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-5 text-slate-500">Allergies</span>
                      <span className="col-span-7">
                        {selected.allergy && selected.allergy !== 'None' ? (
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-semibold text-[11px]">
                            {selected.allergy}
                          </span>
                        ) : (
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold text-[11px]">
                            No Known Drug Allergies (NKDA)
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-2">
                      <span className="col-span-5 text-slate-500">Risk Factors</span>
                      <span className="col-span-7 font-semibold text-slate-700">
                        {selected.riskFactors}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Latest Vitals */}
                <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <Activity className="w-4 h-4 text-[#0284C7]" />
                      <span>Latest Vitals</span>
                    </div>
                    <span className="text-[11px] text-slate-400">(Today, 10:30 AM)</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="bg-[#FFF1F2] border border-rose-100 rounded-xl p-3">
                      <div className="text-[10.5px] font-semibold text-rose-700">BP</div>
                      <div className="text-base font-extrabold text-slate-900 mt-1">
                        {selected.bp}
                      </div>
                      <div className="text-[10px] text-slate-500">mmHg</div>
                    </div>

                    <div className="bg-[#EFF6FF] border border-blue-100 rounded-xl p-3">
                      <div className="text-[10.5px] font-semibold text-blue-700">Heart Rate</div>
                      <div className="text-base font-extrabold text-slate-900 mt-1">
                        {selected.hr.replace(' bpm', '')}
                      </div>
                      <div className="text-[10px] text-slate-500">bpm</div>
                    </div>

                    <div className="bg-[#ECFDF5] border border-emerald-100 rounded-xl p-3">
                      <div className="text-[10.5px] font-semibold text-emerald-700">SpO₂</div>
                      <div className="text-base font-extrabold text-slate-900 mt-1">98</div>
                      <div className="text-[10px] text-slate-500">%</div>
                    </div>

                    <div className="bg-[#F5F3FF] border border-purple-100 rounded-xl p-3">
                      <div className="text-[10.5px] font-semibold text-purple-700">LVEF</div>
                      <div className="text-base font-extrabold text-slate-900 mt-1">
                        {selected.lvef}
                      </div>
                      <div className="text-[10px] text-slate-500">(Echo)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Cardiac Clinical Journey + Recent Investigations */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-slate-800">
                      Cardiac Clinical Journey
                    </span>
                    <button
                      onClick={() => setActiveTab('Clinical Journey')}
                      className="text-xs font-semibold text-[#0284C7] hover:underline"
                    >
                      View Full Journey →
                    </button>
                  </div>

                  <div className="relative flex items-start justify-between pt-2">
                    <div className="absolute left-6 right-6 top-5 h-1 bg-gradient-to-r from-emerald-400 via-sky-400 to-purple-300 rounded-full" />
                    {[
                      { label: 'Initial Visit', date: '12 Jan 2025', done: true },
                      { label: 'ECG', date: '14 Jan 2025', done: true },
                      { label: 'Echo', date: '16 Jan 2025', done: true },
                      { label: 'PCI (Stent)', date: '20 Jan 2025', done: true },
                      { label: 'Follow-up', date: '16 Mar 2026', done: false },
                    ].map((step) => (
                      <div
                        key={step.label}
                        className="relative z-10 flex flex-col items-center text-center w-1/5"
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center border-2 bg-white mb-2 ${
                            step.done
                              ? 'border-emerald-500 text-emerald-600'
                              : 'border-purple-500 text-purple-600'
                          }`}
                        >
                          {step.done ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                          )}
                        </div>
                        <div className="text-[11px] font-bold text-slate-800">{step.label}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{step.date}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Investigations */}
                <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <FlaskConical className="w-4 h-4 text-[#0284C7]" />
                      <span>Recent Investigations</span>
                    </div>
                    <button
                      onClick={() => setActiveTab('Investigations')}
                      className="text-xs font-semibold text-[#0284C7] hover:underline"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    {[
                      { name: 'ECG', date: '16 Mar 2026', badge: 'Normal sinus rhythm', cls: 'bg-emerald-100 text-emerald-700' },
                      { name: 'Echocardiogram', date: '10 Mar 2026', badge: `LVEF ${selected.lvef}`, cls: 'bg-emerald-100 text-emerald-700' },
                      { name: 'Lipid Profile', date: '10 Mar 2026', badge: 'LDL ↑ 132 mg/dL', cls: 'bg-rose-100 text-rose-700' },
                      { name: 'Troponin (I)', date: '10 Mar 2026', badge: 'Negative', cls: 'bg-emerald-100 text-emerald-700' },
                    ].map((inv) => (
                      <div
                        key={inv.name}
                        className="flex items-center justify-between py-1 border-b border-slate-100 last:border-0"
                      >
                        <span className="font-bold text-slate-800 w-32">{inv.name}</span>
                        <span className="text-slate-400">{inv.date}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${inv.cls}`}>
                          {inv.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 3: Next Follow-up + Current Medications */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                <div className="xl:col-span-5 bg-[#F0F9FF] rounded-2xl p-4 border border-sky-100 flex items-center justify-between gap-3 card-hover">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#0284C7] flex items-center justify-center shadow-2xs shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Next Follow-up
                      </div>
                      <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                        24 Mar 2026, 10:00 AM
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Post-treatment review &amp; BP monitoring
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('/follow-ups')}
                    className="p-2 rounded-lg hover:bg-white text-slate-500 transition-colors"
                    title="Edit follow-up"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>

                <div className="xl:col-span-7 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <Pill className="w-4 h-4 text-[#0284C7]" />
                      <span>Current Medications (4)</span>
                    </div>
                    <button
                      onClick={() => setActiveTab('Medications')}
                      className="text-xs font-semibold text-[#0284C7] hover:underline"
                    >
                      View / Edit →
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { name: 'Aspirin 75 mg', freq: 'OD' },
                      { name: 'Atorvastatin 20 mg', freq: 'OD' },
                      { name: 'Telmisartan 40 mg', freq: 'OD' },
                      { name: 'Metoprolol 50 mg', freq: 'BD' },
                    ].map((med) => (
                      <div
                        key={med.name}
                        className="bg-white rounded-xl p-2.5 border border-slate-200/70"
                      >
                        <div className="text-xs font-bold text-slate-800 truncate">{med.name}</div>
                        <div className="text-[10.5px] text-slate-400 mt-0.5">{med.freq}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* OTHER 6 INTERACTIVE TABS */}
          {/* TAB 2: CLINICAL JOURNEY (Matches Reference Image) */}
          {activeTab === 'Clinical Journey' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-[17px] font-bold text-slate-900">Clinical Journey</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Complete timeline of patient&apos;s cardiac care, key events, and clinical progress.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      openReportPreview({
                        type: 'CLINICAL_JOURNEY',
                        patient: selected,
                        data: { consultations: customConsults.length ? customConsults : undefined },
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Report</span>
                  </button>
                  <button
                    onClick={() =>
                      downloadReportPDF({
                        type: 'CLINICAL_JOURNEY',
                        patient: selected,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>

              {/* 6-Node Horizontal Cardiac Timeline */}
              <div className="bg-[#FAFBFD] rounded-2xl p-5 border border-slate-100 overflow-x-auto">
                <div className="min-w-[640px] relative flex items-start justify-between pt-2">
                  <div className="absolute left-10 right-10 top-7 h-[2px] bg-slate-200 z-0" />
                  {[
                    {
                      label: 'Initial Consultation',
                      date: '12 Jan 2026',
                      bg: 'bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0]',
                      icon: UserCheck,
                    },
                    {
                      label: 'ECG',
                      date: '14 Jan 2026',
                      bg: 'bg-[#F3E8FF] text-[#9333EA] border-[#E9D5FF]',
                      icon: Activity,
                    },
                    {
                      label: 'Echocardiogram',
                      date: '16 Jan 2026',
                      bg: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
                      icon: HeartPulse,
                    },
                    {
                      label: 'Angioplasty',
                      date: '20 Jan 2026',
                      bg: 'bg-[#FFEDD5] text-[#EA580C] border-[#FED7AA]',
                      icon: Pill,
                    },
                    {
                      label: 'Hospitalization',
                      date: '20 – 22 Jan 2026',
                      bg: 'bg-[#FCE7F3] text-[#DB2777] border-[#FBCFE8]',
                      icon: Bed,
                    },
                    {
                      label: 'Follow-up',
                      date: '16 Mar 2026',
                      bg: 'bg-[#ECFCCB] text-[#65A30D] border-[#D9F99D]',
                      icon: CheckCircle2,
                    },
                  ].map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.label}
                        className="relative z-10 flex flex-col items-center text-center w-1/6 px-1"
                      >
                        <div
                          className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shadow-2xs mb-2.5 ${node.bg}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="text-xs font-bold text-slate-800">{node.label}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{node.date}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom 2 Columns: Consultation History + Diagnosis & Clinical Progress */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                {/* Left: Consultation History */}
                <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-5 border border-slate-100 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">Consultation History</h4>
                    <button
                      onClick={() => setShowAddConsultModal(true)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Consultation</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      ...customConsults,
                      {
                        date: '16 Mar 2026',
                        time: '10:45 AM',
                        title: 'Follow-up Consultation',
                        note: 'Post-PCI review, clinically stable',
                      },
                      {
                        date: '20 Jan 2026',
                        time: '02:30 PM',
                        title: 'Post-Procedure Review',
                        note: 'Post-angioplasty assessment, no complications',
                      },
                      {
                        date: '14 Jan 2026',
                        time: '11:15 AM',
                        title: 'Investigation Review',
                        note: 'ECG – ST-T changes, Echo advised',
                      },
                      {
                        date: '12 Jan 2026',
                        time: '09:30 AM',
                        title: 'Initial Consultation',
                        note: 'Recurrent chest pain on exertion, risk assessment done',
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-xl p-3 border border-slate-100 flex items-center justify-between gap-3 card-hover"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div className="shrink-0 w-24">
                            <div className="text-xs font-bold text-slate-800">{item.date}</div>
                            <div className="text-[10.5px] text-slate-400">{item.time}</div>
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-800 truncate">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{item.note}</div>
                          </div>
                        </div>
                        <button
                          onClick={handleStartConsultation}
                          className="px-3.5 py-1 rounded-lg bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold shrink-0 transition-colors"
                        >
                          View
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Diagnosis & Clinical Progress */}
                <div className="xl:col-span-6 bg-[#FAFBFD] rounded-2xl p-5 border border-slate-100 space-y-4">
                  <h4 className="text-sm font-bold text-slate-900">
                    Diagnosis &amp; Clinical Progress
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl p-3.5 border border-slate-100 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                        <Stethoscope className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-500">Primary Diagnosis</div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5">
                          {selected.diagnosis}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-3.5 border border-slate-100 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
                        <ClipboardList className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-500">Additional Diagnosis</div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5">
                          {selected.otherConditions}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clinical Progress Green Card */}
                  <div className="bg-[#EEF9F2] rounded-2xl p-4 border border-[#D1FAE5] space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <BarChart3 className="w-4 h-4 text-[#16A34A]" />
                      <span>Clinical Progress</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-1.5 shrink-0" />
                        <span>Post-PCI status – good recovery.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-1.5 shrink-0" />
                        <span>Symptoms significantly improved, no current chest pain.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-1.5 shrink-0" />
                        <span>Blood pressure and lipid levels under control with medication.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-1.5 shrink-0" />
                        <span>Advised continued medication, cardiac rehabilitation and lifestyle modification.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VITALS & TRENDS (Matches Reference Image) */}
          {activeTab === 'Vitals & Trends' && (
            <div className="space-y-5">
              {/* Header + Time Range Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-[17px] font-bold text-slate-900">Vitals &amp; Trends</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Latest vital signs with historical trends and clinical range.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
                    {['7 Days', '30 Days', '3 Months', '6 Months', '1 Year'].map((rng) => (
                      <button
                        key={rng}
                        onClick={() => setVitalsRange(rng)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                          vitalsRange === rng
                            ? 'bg-[#DFF1FD] text-[#0284C7] shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {rng}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() =>
                      openReportPreview({
                        type: 'VITALS_TRENDS',
                        patient: selected,
                        data: { range: vitalsRange, vitalsHistory: customVitals.length ? customVitals : undefined },
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-[11px] font-semibold"
                    title="Preview Vitals Report"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Report</span>
                  </button>
                  <button
                    onClick={() =>
                      downloadReportPDF({
                        type: 'VITALS_TRENDS',
                        patient: selected,
                        data: { range: vitalsRange },
                      })
                    }
                    className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-500 hover:bg-slate-100"
                    title="Download Vitals PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 6 Pastel Vital Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
                {[
                  {
                    title: 'Blood Pressure',
                    val: selected.bp,
                    unit: 'mmHg',
                    delta: '▼ -4 / -2',
                    deltaCls: 'bg-emerald-100 text-emerald-700',
                    sub: 'vs. last visit',
                    bg: 'bg-[#FFF5F6] border-rose-100',
                    iconBg: 'bg-rose-100 text-rose-600',
                    icon: HeartPulse,
                  },
                  {
                    title: 'Heart Rate',
                    val: selected.hr.replace(' bpm', ''),
                    unit: 'bpm',
                    delta: '▼ -6 bpm',
                    deltaCls: 'bg-emerald-100 text-emerald-700',
                    sub: 'vs. last visit',
                    bg: 'bg-[#F0F7FF] border-blue-100',
                    iconBg: 'bg-blue-100 text-blue-600',
                    icon: Heart,
                  },
                  {
                    title: 'SpO₂',
                    val: '98',
                    unit: '%',
                    delta: '— 0%',
                    deltaCls: 'bg-slate-100 text-slate-600',
                    sub: 'vs. last visit',
                    bg: 'bg-[#F0FDF4] border-emerald-100',
                    iconBg: 'bg-emerald-100 text-emerald-600',
                    icon: Activity,
                  },
                  {
                    title: 'Resp. Rate',
                    val: '18',
                    unit: '/min',
                    delta: '— 0 /min',
                    deltaCls: 'bg-slate-100 text-slate-600',
                    sub: 'vs. last visit',
                    bg: 'bg-[#FAF5FF] border-purple-100',
                    iconBg: 'bg-purple-100 text-purple-600',
                    icon: Stethoscope,
                  },
                  {
                    title: 'Weight',
                    val: selected.weight.replace(' kg', '.0'),
                    unit: 'kg',
                    delta: '▼ -1.5 kg',
                    deltaCls: 'bg-emerald-100 text-emerald-700',
                    sub: 'vs. last visit',
                    bg: 'bg-[#FFFBEB] border-amber-100',
                    iconBg: 'bg-amber-100 text-amber-600',
                    icon: Scale,
                  },
                  {
                    title: 'LVEF (Echo)',
                    val: selected.lvef.replace('%', ''),
                    unit: '%',
                    delta: '— 0%',
                    deltaCls: 'bg-slate-100 text-slate-600',
                    sub: 'vs. last echo',
                    bg: 'bg-[#F0FDFA] border-teal-100',
                    iconBg: 'bg-teal-100 text-teal-600',
                    icon: HeartPulse,
                  },
                ].map((v) => {
                  const Icon = v.icon;
                  return (
                    <div key={v.title} className={`rounded-2xl p-3.5 border ${v.bg} card-hover`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${v.iconBg}`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[11px] font-semibold text-slate-600 truncate">
                          {v.title}
                        </span>
                      </div>
                      <div className="text-lg font-extrabold text-slate-900">
                        {v.val}{' '}
                        <span className="text-[11px] font-medium text-slate-500">{v.unit}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[9.5px] font-bold ${v.deltaCls}`}
                        >
                          {v.delta}
                        </span>
                        <span className="text-[9.5px] text-slate-400 truncate">{v.sub}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Charts Row: Blood Pressure Trend + Heart Rate Trend + Other Trends */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                {/* Blood Pressure Trend */}
                <div className="xl:col-span-5 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-800">Blood Pressure Trend</span>
                    <div className="flex items-center gap-3 text-[10.5px] font-semibold text-slate-600">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#0284C7]" /> Systolic
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#7C3AED]" /> Diastolic
                      </span>
                    </div>
                  </div>

                  <svg viewBox="0 0 360 140" className="w-full h-36 overflow-visible">
                    <defs>
                      <linearGradient id="sysFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0284C7" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 45, 70, 95, 120].map((y) => (
                      <line key={y} x1="25" y1={y} x2="330" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                    ))}
                    <text x="4" y="24" fontSize="9" fill="#94A3B8">160</text>
                    <text x="4" y="49" fontSize="9" fill="#94A3B8">140</text>
                    <text x="4" y="74" fontSize="9" fill="#94A3B8">120</text>
                    <text x="4" y="99" fontSize="9" fill="#94A3B8">100</text>
                    <text x="4" y="124" fontSize="9" fill="#94A3B8">70</text>

                    {/* Systolic Area + Line */}
                    <path
                      d="M35,45 L83,49 L131,56 L179,51 L227,48 L275,54 L323,46 L323,120 L35,120 Z"
                      fill="url(#sysFill)"
                    />
                    <path
                      d="M35,45 L83,49 L131,56 L179,51 L227,48 L275,54 L323,46"
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="2.2"
                    />
                    {[
                      [35, 45], [83, 49], [131, 56], [179, 51], [227, 48], [275, 54], [323, 46],
                    ].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="3" fill="#fff" stroke="#0284C7" strokeWidth="2" />
                    ))}
                    <rect x="328" y="37" width="28" height="16" rx="4" fill="#0284C7" />
                    <text x="342" y="48" fontSize="9" fontWeight="bold" fill="#fff" textAnchor="middle">
                      138
                    </text>

                    {/* Diastolic Line */}
                    <path
                      d="M35,96 L83,99 L131,102 L179,100 L227,97 L275,103 L323,101"
                      fill="none"
                      stroke="#7C3AED"
                      strokeWidth="2"
                    />
                    {[
                      [35, 96], [83, 99], [131, 102], [179, 100], [227, 97], [275, 103], [323, 101],
                    ].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="2.8" fill="#fff" stroke="#7C3AED" strokeWidth="2" />
                    ))}
                    <rect x="328" y="92" width="24" height="16" rx="4" fill="#7C3AED" />
                    <text x="340" y="103" fontSize="9" fontWeight="bold" fill="#fff" textAnchor="middle">
                      86
                    </text>

                    {['10 Mar', '11 Mar', '12 Mar', '13 Mar', '14 Mar', '15 Mar', '16 Mar'].map((d, i) => (
                      <text key={d} x={35 + i * 48} y="136" fontSize="8.5" fill="#64748B" textAnchor="middle">
                        {d}
                      </text>
                    ))}
                  </svg>
                </div>

                {/* Heart Rate Trend */}
                <div className="xl:col-span-4 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="text-xs font-bold text-slate-800 mb-3">Heart Rate Trend</div>
                  <svg viewBox="0 0 300 140" className="w-full h-36 overflow-visible">
                    <defs>
                      <linearGradient id="hrFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#16A34A" stopOpacity="0.20" />
                        <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 45, 70, 95, 120].map((y) => (
                      <line key={y} x1="25" y1={y} x2="280" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                    ))}
                    <text x="4" y="24" fontSize="9" fill="#94A3B8">100</text>
                    <text x="4" y="49" fontSize="9" fill="#94A3B8">90</text>
                    <text x="4" y="74" fontSize="9" fill="#94A3B8">80</text>
                    <text x="4" y="99" fontSize="9" fill="#94A3B8">70</text>
                    <text x="4" y="124" fontSize="9" fill="#94A3B8">60</text>

                    <path
                      d="M35,68 L74,84 L113,84 L152,79 L191,88 L230,78 L269,77 L269,120 L35,120 Z"
                      fill="url(#hrFill)"
                    />
                    <path
                      d="M35,68 L74,84 L113,84 L152,79 L191,88 L230,78 L269,77"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="2.2"
                    />
                    {[
                      [35, 68], [74, 84], [113, 84], [152, 79], [191, 88], [230, 78], [269, 77],
                    ].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="3" fill="#fff" stroke="#16A34A" strokeWidth="2" />
                    ))}
                    <rect x="242" y="54" width="46" height="16" rx="4" fill="#16A34A" />
                    <text x="265" y="65" fontSize="8.5" fontWeight="bold" fill="#fff" textAnchor="middle">
                      78 bpm
                    </text>

                    {['10 Mar', '11 Mar', '12 Mar', '13 Mar', '14 Mar', '15 Mar', '16 Mar'].map((d, i) => (
                      <text key={d} x={35 + i * 39} y="136" fontSize="8" fill="#64748B" textAnchor="middle">
                        {d}
                      </text>
                    ))}
                  </svg>
                </div>

                {/* Other Trends Sparklines */}
                <div className="xl:col-span-3 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="text-xs font-bold text-slate-800 mb-3">Other Trends</div>
                  <div className="space-y-3">
                    {[
                      { label: 'SpO₂', val: '98 %', color: '#0EA5E9', path: 'M0,12 L15,10 L30,13 L45,9 L60,10' },
                      { label: 'Weight', val: '76.0 kg', color: '#F59E0B', path: 'M0,6 L15,8 L30,9 L45,11 L60,13' },
                      { label: 'BMI', val: '25.7 kg/m²', color: '#8B5CF6', path: 'M0,7 L15,9 L30,10 L45,11 L60,12' },
                      { label: 'LVEF', val: `${selected.lvef}`, color: '#10B981', path: 'M0,13 L15,11 L30,9 L45,8 L60,6' },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-600 font-medium w-14">{row.label}</span>
                        <span className="font-bold text-slate-900 text-right">{row.val}</span>
                        <svg width="64" height="18" viewBox="0 0 60 18" className="shrink-0">
                          <path d={row.path} fill="none" stroke={row.color} strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vitals History Table */}
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-slate-900">Vitals History</h4>
                  <button
                    onClick={() => setShowAddVitalsModal(true)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Vitals</span>
                  </button>
                </div>

                <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                        <th className="py-2.5 px-3">Date &amp; Time</th>
                        <th className="py-2.5 px-3">BP (mmHg)</th>
                        <th className="py-2.5 px-3">HR (bpm)</th>
                        <th className="py-2.5 px-3">SpO₂ (%)</th>
                        <th className="py-2.5 px-3">RR (/min)</th>
                        <th className="py-2.5 px-3">Weight (kg)</th>
                        <th className="py-2.5 px-3">BMI (kg/m²)</th>
                        <th className="py-2.5 px-3">LVEF (%)</th>
                        <th className="py-2.5 px-3">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {[
                        ...customVitals,
                        {
                          dt: '16 Mar 2026, 10:45 AM',
                          bp: selected.bp,
                          hr: selected.hr.replace(' bpm', ''),
                          spo2: '98',
                          rr: '18',
                          wt: '76.0',
                          bmi: '25.7',
                          lvef: selected.lvef.replace('%', ''),
                          remarks: 'Clinically stable, no chest pain.',
                        },
                        {
                          dt: '20 Jan 2026, 02:30 PM',
                          bp: '142 / 88',
                          hr: '84',
                          spo2: '98',
                          rr: '18',
                          wt: '77.5',
                          bmi: '26.1',
                          lvef: '55',
                          remarks: 'Post-angioplasty review.',
                        },
                        {
                          dt: '14 Jan 2026, 11:15 AM',
                          bp: '146 / 90',
                          hr: '88',
                          spo2: '97',
                          rr: '20',
                          wt: '77.8',
                          bmi: '26.2',
                          lvef: '55',
                          remarks: 'On treatment, advised BP monitoring.',
                        },
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/70">
                          <td className="py-2.5 px-3 font-medium text-slate-700 whitespace-nowrap">
                            {row.dt}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">{row.bp}</td>
                          <td className="py-2.5 px-3">{row.hr}</td>
                          <td className="py-2.5 px-3">{row.spo2}</td>
                          <td className="py-2.5 px-3">{row.rr}</td>
                          <td className="py-2.5 px-3">{row.wt}</td>
                          <td className="py-2.5 px-3">{row.bmi}</td>
                          <td className="py-2.5 px-3">{row.lvef}</td>
                          <td className="py-2.5 px-3 text-slate-500">{row.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: INVESTIGATIONS (Matches Reference Image) */}
          {activeTab === 'Investigations' && (() => {
            const baseInvs = [
              ...customInvs,
              {
                id: 'inv1',
                name: 'ECG (12-Lead)',
                cat: 'Cardiac Test',
                reqOn: '16 Mar 2026',
                resOn: '16 Mar 2026',
                status: 'Completed',
                result: 'Abnormal',
                resCls: 'bg-rose-100 text-rose-700',
                reportTime: '16 Mar 2026, 10:42 AM',
                reportedBy: 'Dr. Ravi Kumar (Cardiology)',
                findings: [
                  'Sinus rhythm, HR ~ 78 bpm.',
                  'ST-T changes in leads II, III, aVF suggestive of inferior ischemia.',
                  'No acute arrhythmia noted.',
                ],
              },
              {
                id: 'inv2',
                name: 'Echocardiogram (2D Echo)',
                cat: 'Imaging',
                reqOn: '14 Mar 2026',
                resOn: '14 Mar 2026',
                status: 'Completed',
                result: `LVEF ${selected.lvef}`,
                resCls: 'bg-sky-100 text-sky-700',
                reportTime: '14 Mar 2026, 03:15 PM',
                reportedBy: 'Dr. Meera Nair (Echo Lab)',
                findings: [
                  `Left ventricular ejection fraction (LVEF) ${selected.lvef}.`,
                  'Mild anterior wall hypokinesia; normal valve morphology.',
                  'No pericardial effusion or intracardiac thrombus.',
                ],
              },
              {
                id: 'inv3',
                name: 'Lipid Profile',
                cat: 'Lab Test',
                reqOn: '12 Mar 2026',
                resOn: '12 Mar 2026',
                status: 'Completed',
                result: 'High',
                resCls: 'bg-rose-100 text-rose-700',
                reportTime: '12 Mar 2026, 09:20 AM',
                reportedBy: 'BloomLife Central Lab',
                findings: [
                  'LDL Cholesterol: 132 mg/dL (Target < 70 mg/dL for CAD).',
                  'Total Cholesterol: 204 mg/dL; HDL: 42 mg/dL.',
                  'Triglycerides: 158 mg/dL.',
                ],
              },
              {
                id: 'inv4',
                name: 'Hs-Troponin I',
                cat: 'Lab Test',
                reqOn: '12 Mar 2026',
                resOn: '12 Mar 2026',
                status: 'Completed',
                result: 'Normal',
                resCls: 'bg-sky-100 text-sky-700',
                reportTime: '12 Mar 2026, 09:45 AM',
                reportedBy: 'BloomLife Central Lab',
                findings: [
                  'High-Sensitivity Troponin-I: 0.015 ng/mL (< 0.040 ng/mL).',
                  'No evidence of acute myocardial necrosis.',
                ],
              },
              {
                id: 'inv5',
                name: 'TMT (Stress Test)',
                cat: 'Cardiac Test',
                reqOn: '10 Mar 2026',
                resOn: '—',
                status: 'Scheduled',
                result: '—',
                resCls: 'bg-slate-100 text-slate-500',
                reportTime: 'Scheduled — 24 Mar 2026',
                reportedBy: 'Cardiac Stress Suite',
                findings: [
                  'Bruce protocol treadmill test scheduled prior to next review.',
                  'Hold beta-blocker 24 hours before test if clinically cleared.',
                ],
              },
              {
                id: 'inv6',
                name: 'Holter Monitoring (24 hr)',
                cat: 'Cardiac Test',
                reqOn: '05 Mar 2026',
                resOn: '07 Mar 2026',
                status: 'Completed',
                result: 'Normal',
                resCls: 'bg-sky-100 text-sky-700',
                reportTime: '07 Mar 2026, 11:00 AM',
                reportedBy: 'Dr. Ravi Kumar (Cardiology)',
                findings: [
                  'Average HR 72 bpm (min 54 bpm, max 114 bpm).',
                  'No sustained ventricular tachycardia or atrial fibrillation.',
                ],
              },
            ];

            const filteredInvs = baseInvs.filter((item) => {
              if (invFilter === 'All') return true;
              if (invFilter === 'Cardiac Tests') return item.cat === 'Cardiac Test';
              if (invFilter === 'Lab Tests') return item.cat === 'Lab Test';
              if (invFilter === 'Imaging') return item.cat === 'Imaging';
              return item.cat === 'Other';
            });

            const activeInv = baseInvs.find((i) => i.id === selectedInvId) || baseInvs[0];

            return (
              <div className="space-y-4">
                {/* Header + Request Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900">Investigations</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      All laboratory, cardiac and imaging investigations with results and trends.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowReqInvModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors self-start sm:self-auto"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Request Investigation</span>
                  </button>
                </div>

                {/* 5 Pastel Summary KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
                  {[
                    { label: 'Total Investigations', val: `${24 + customInvs.length}`, bg: 'bg-[#F0F7FF] border-sky-100', iconBg: 'bg-sky-100 text-[#0284C7]', icon: FlaskConical },
                    { label: 'Completed', val: '18', bg: 'bg-[#F0FDF4] border-emerald-100', iconBg: 'bg-emerald-100 text-emerald-600', icon: CheckCircle2 },
                    { label: 'In Process', val: '03', bg: 'bg-[#FFFBEB] border-amber-100', iconBg: 'bg-amber-100 text-amber-600', icon: Clock },
                    { label: 'Scheduled', val: `${customInvs.length ? `0${2 + customInvs.length}` : '02'}`, bg: 'bg-[#FAF5FF] border-purple-100', iconBg: 'bg-purple-100 text-purple-600', icon: Calendar },
                    { label: 'Abnormal Results', val: '04', bg: 'bg-[#FFF5F6] border-rose-100', iconBg: 'bg-rose-100 text-rose-600', icon: AlertTriangle },
                  ].map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                      <div key={kpi.label} className={`rounded-2xl p-3.5 border ${kpi.bg} flex items-center gap-3 card-hover`}>
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${kpi.iconBg}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="text-[11px] font-medium text-slate-500">{kpi.label}</div>
                          <div className="text-lg font-extrabold text-slate-900">{kpi.val}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Category Pills + Date Filter */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { key: 'All', label: `All (${24 + customInvs.length})` },
                      { key: 'Cardiac Tests', label: 'Cardiac Tests (6)' },
                      { key: 'Lab Tests', label: 'Lab Tests (10)' },
                      { key: 'Imaging', label: 'Imaging (4)' },
                      { key: 'Other', label: 'Other (4)' },
                    ].map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setInvFilter(tab.key)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          invFilter === tab.key
                            ? 'bg-[#DFF1FD] text-[#0284C7]'
                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-600">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Last 6 Months</span>
                  </div>
                </div>

                {/* 2-Column Split: Left Table + Right Investigation Report */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
                  {/* Left Table */}
                  <div className="xl:col-span-7 bg-[#FAFBFD] rounded-2xl border border-slate-100 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200/70 text-slate-500 font-semibold">
                          <th className="py-3 px-3.5">Investigation</th>
                          <th className="py-3 px-2.5">Requested On</th>
                          <th className="py-3 px-2.5">Result On</th>
                          <th className="py-3 px-2.5">Status</th>
                          <th className="py-3 px-2.5">Result</th>
                          <th className="py-3 px-2.5"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredInvs.map((row) => {
                          const isSelected = row.id === activeInv.id;
                          return (
                            <tr
                              key={row.id}
                              onClick={() => setSelectedInvId(row.id)}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? 'bg-[#F0F9FF]' : 'hover:bg-slate-50/80'
                              }`}
                            >
                              <td className="py-3 px-3.5">
                                <div className="font-bold text-slate-800">{row.name}</div>
                                <div className="text-[10.5px] text-slate-400">{row.cat}</div>
                              </td>
                              <td className="py-3 px-2.5 text-slate-600 whitespace-nowrap">{row.reqOn}</td>
                              <td className="py-3 px-2.5 text-slate-600 whitespace-nowrap">{row.resOn}</td>
                              <td className="py-3 px-2.5">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                                    row.status === 'Completed'
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : 'bg-purple-100 text-purple-700'
                                  }`}
                                >
                                  {row.status}
                                </span>
                              </td>
                              <td className="py-3 px-2.5">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${row.resCls}`}>
                                  {row.result}
                                </span>
                              </td>
                              <td className="py-3 px-2.5 text-right">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedInvId(row.id);
                                    openReportPreview({
                                      type: 'INVESTIGATION_REPORT',
                                      patient: selected,
                                      data: { investigation: row },
                                    });
                                  }}
                                  className="w-7 h-7 rounded-lg bg-[#E0F2FE] text-[#0284C7] inline-flex items-center justify-center hover:bg-[#BAE6FD]"
                                  title="View Investigation Report"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Right Panel: Investigation Report */}
                  <div className="xl:col-span-5 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">Investigation Report</h4>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            downloadReportPDF({
                              type: 'INVESTIGATION_REPORT',
                              patient: selected,
                              data: { investigation: activeInv },
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E0F2FE] text-[#0284C7] text-[11px] font-semibold hover:bg-[#BAE6FD]"
                        >
                          <Download className="w-3 h-3" /> Download PDF
                        </button>
                        <button
                          onClick={() =>
                            printReportNow({
                              type: 'INVESTIGATION_REPORT',
                              patient: selected,
                              data: { investigation: activeInv },
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-[11px] font-semibold hover:bg-slate-50"
                        >
                          <Printer className="w-3 h-3" /> Print
                        </button>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-3.5 border border-slate-100 flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                          <HeartPulse className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{activeInv.name}</div>
                          <div className="text-[10.5px] text-slate-400">
                            Report Date: {activeInv.reportTime}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${activeInv.resCls}`}>
                          Result: {activeInv.result}
                        </span>
                        <div className="text-[10px] text-slate-400 mt-1">{activeInv.reportedBy}</div>
                      </div>
                    </div>

                    {/* Real 12-Lead ECG / Echo Image */}
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                      <img
                        src={
                          activeInv.name.toLowerCase().includes('echo')
                            ? '/images/imaging/echo-a4c.jpg'
                            : '/images/imaging/ecg-12lead.jpg'
                        }
                        alt={activeInv.name}
                        className="w-full h-24 object-cover"
                      />
                    </div>

                    {/* Key Findings */}
                    <div className="bg-[#EEF6FD] rounded-xl p-3.5 border border-sky-100">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2">
                        <FileText className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>Key Findings</span>
                      </div>
                      <ul className="space-y-1 text-[11px] text-slate-700">
                        {activeInv.findings.map((f, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 5: PROCEDURES (Matches Reference Image) */}
          {activeTab === 'Procedures' && (() => {
            const procedures = [
              ...customProcs,
              {
                id: 'proc1',
                date: '20 Jan 2026',
                title: 'Coronary Angioplasty (PCI)',
                sub: 'LAD Stent Placement',
                status: 'Completed',
                type: 'Percutaneous Coronary Intervention (PCI)',
                indication: 'Significant LAD stenosis (80%)',
                access: 'Right Radial Artery',
                duration: '45 mins',
                intervention: 'Drug Eluting Stent (DES) – LAD',
                operator: 'Dr. Ravi Kumar (Interventional Cardiologist)',
                findings: [
                  'LAD – 80% stenosis',
                  'LCX – Mild (30%)',
                  'RCA – Normal',
                  'LV Function – Preserved',
                ],
                stent: {
                  brand: 'XIENCE Sierra Everolimus-Eluting Stent',
                  size: '3.0 × 28 mm (Proximal LAD)',
                  pressure: '14 atm post-dilation with NC balloon',
                  flow: 'TIMI-3 distal flow achieved',
                },
                outcome: 'Uncomplicated radial PCI. Zero residual stenosis; patient mobilized after 4 hours.',
                followUp: '12-month DAPT (Aspirin 75 mg + Ticagrelor 90 mg BD). Repeat 2D Echo in 12 weeks.',
              },
              {
                id: 'proc2',
                date: '14 Jan 2026',
                title: 'Coronary Angiography',
                sub: 'Significant LAD stenosis (80%)',
                status: 'Completed',
                type: 'Diagnostic Coronary Angiography (CAG)',
                indication: 'Exertional angina & positive ECG changes',
                access: 'Right Radial Artery (6F Sheath)',
                duration: '25 mins',
                intervention: 'Diagnostic contrast imaging',
                operator: 'Dr. Ravi Kumar (Interventional Cardiologist)',
                findings: [
                  'LMCA – Normal bifurcation',
                  'Proximal LAD – 80% discrete lesion',
                  'LCX – 30% non-obstructive plaque',
                  'RCA – Dominant, normal caliber',
                ],
                stent: {
                  brand: 'N/A (Diagnostic Study)',
                  size: '6F Radial Tiger Catheter',
                  pressure: 'LVEDP 12 mmHg',
                  flow: 'Advised ad-hoc / staged PCI to LAD',
                },
                outcome: 'Diagnostic angiogram completed safely; single-vessel CAD confirmed.',
                followUp: 'Scheduled for elective LAD PCI on 20 Jan 2026.',
              },
              {
                id: 'proc3',
                date: '10 Mar 2024',
                title: 'Diagnostic Cardiac Catheterization',
                sub: 'Coronary evaluation – CAD',
                status: 'Completed',
                type: 'Baseline Hemodynamic Cath Study',
                indication: 'Risk stratification & LV pressure check',
                access: 'Right Radial Artery',
                duration: '30 mins',
                intervention: 'Hemodynamic pressure assessment',
                operator: 'Dr. Smith (Cardiology)',
                findings: [
                  'Normal aortic & LV systolic pressures',
                  'Mildly elevated LVEDP (14 mmHg)',
                  'No significant valvular gradient',
                  'LV Function – Preserved (LVEF 58%)',
                ],
                stent: {
                  brand: 'N/A (Hemodynamic Assessment)',
                  size: '5F Pigtail Catheter',
                  pressure: 'Aorta 132/82 mmHg',
                  flow: 'Normal cardiac output',
                },
                outcome: 'Baseline hemodynamics within acceptable limits; medical therapy optimized.',
                followUp: 'Annual clinical & echocardiographic follow-up.',
              },
            ];

            const activeProc = procedures.find((p) => p.id === selectedProcId) || procedures[0];

            return (
              <div className="space-y-4">
                {/* Header + Add Procedure */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900">Procedures</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      All cardiac procedures, intervention details, and outcomes.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddProcModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors self-start sm:self-auto"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Procedure</span>
                  </button>
                </div>

                {/* 4 Pastel Summary KPI Cards */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                  {[
                    { label: 'Total Procedures', val: `0${procedures.length}`, bg: 'bg-[#F0F7FF] border-sky-100', iconBg: 'bg-sky-100 text-[#0284C7]', icon: HeartPulse },
                    { label: 'Completed', val: `0${procedures.length}`, bg: 'bg-[#F0FDF4] border-emerald-100', iconBg: 'bg-emerald-100 text-emerald-600', icon: CheckCircle2 },
                    { label: 'Last Procedure', val: activeProc.date, bg: 'bg-[#FFFBEB] border-amber-100', iconBg: 'bg-amber-100 text-amber-600', icon: Calendar },
                    { label: 'Current Status', val: 'Post-PCI (Stable)', bg: 'bg-[#FAF5FF] border-purple-100', iconBg: 'bg-purple-100 text-purple-600', icon: Pill },
                  ].map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                      <div key={kpi.label} className={`rounded-2xl p-3.5 border ${kpi.bg} flex items-center gap-3 card-hover`}>
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${kpi.iconBg}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-slate-500">{kpi.label}</div>
                          <div className="text-base font-extrabold text-slate-900 truncate">{kpi.val}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 2-Column Split: Left Procedure History + Right Detail Panel */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
                  {/* Left: Procedure History */}
                  <div className="xl:col-span-5 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                    <h4 className="text-sm font-bold text-slate-900">Procedure History</h4>

                    <div className="relative space-y-3 pl-4">
                      <div className="absolute left-[7px] top-4 bottom-4 w-[1.5px] bg-slate-200" />
                      {procedures.map((proc) => {
                        const isSelected = proc.id === activeProc.id;
                        return (
                          <div
                            key={proc.id}
                            onClick={() => setSelectedProcId(proc.id)}
                            className={`relative rounded-xl p-3 border cursor-pointer transition-all flex items-center justify-between gap-2.5 ${
                              isSelected
                                ? 'bg-[#EAF6FD] border-[#7DD3FC] shadow-2xs'
                                : 'bg-white border-slate-100 hover:border-slate-200'
                            }`}
                          >
                            <span
                              className={`w-2.5 h-2.5 rounded-full absolute -left-[13px] top-1/2 -translate-y-1/2 ring-4 ring-[#FAFBFD] ${
                                isSelected ? 'bg-[#0284C7]' : 'bg-white border-2 border-slate-300'
                              }`}
                            />
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="text-[11px] font-bold text-slate-600 w-14 shrink-0 leading-tight">
                                {proc.date}
                              </div>
                              <span className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                                <HeartPulse className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 truncate">{proc.title}</div>
                                <div className="text-[10.5px] text-slate-500 truncate">{proc.sub}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-semibold">
                                {proc.status}
                              </span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Selected Procedure Detail Card */}
                  <div className="xl:col-span-7 bg-[#FAFBFD] rounded-2xl p-4 sm:p-5 border border-slate-100 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100">
                          <HeartPulse className="w-5 h-5" />
                        </span>
                        <div>
                          <h4 className="text-base font-bold text-slate-900">{activeProc.title}</h4>
                          <div className="text-xs text-slate-500">{activeProc.sub}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10.5px] font-semibold">
                          {activeProc.status}
                        </span>
                        <div className="text-[11px] text-slate-500 mt-1">{activeProc.date}</div>
                      </div>
                    </div>

                    {/* 4 Inner Sub-Tabs */}
                    <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200/70 pb-2.5">
                      {['Procedure Details', 'Stent Details', 'Outcome', 'Follow-up Plan'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setProcSubTab(tab)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                            procSubTab === tab
                              ? 'bg-[#DFF1FD] text-[#0284C7]'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    {procSubTab === 'Procedure Details' && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        {/* Left Info Table */}
                        <div className="md:col-span-7 bg-white rounded-xl p-3.5 border border-slate-100 space-y-2 text-[11.5px]">
                          <div className="text-xs font-bold text-slate-800 mb-2">
                            Procedure Information
                          </div>
                          {[
                            ['Procedure Type', activeProc.type],
                            ['Indication', activeProc.indication],
                            ['Access Site', activeProc.access],
                            ['Procedure Date', activeProc.date],
                            ['Duration', activeProc.duration],
                            ['Intervention', activeProc.intervention],
                            ['Operator', activeProc.operator],
                          ].map(([k, v]) => (
                            <div key={k} className="grid grid-cols-12 gap-1.5">
                              <span className="col-span-5 text-slate-500">{k}</span>
                              <span className="col-span-7 font-semibold text-slate-800">: {v}</span>
                            </div>
                          ))}
                        </div>

                        {/* Right Angiography Findings */}
                        <div className="md:col-span-5 bg-white rounded-xl p-3.5 border border-slate-100 flex flex-col justify-between space-y-3">
                          <div className="text-xs font-bold text-slate-800">
                            Angiography Findings (Pre-PCI)
                          </div>

                          <div className="flex items-center gap-3">
                            {/* Coronary Angiogram Frame */}
                            <div className="w-24 h-24 rounded-xl bg-slate-900 border border-slate-300 relative overflow-hidden shrink-0">
                              <img
                                src="/images/imaging/coronary-angio.jpg"
                                alt="Coronary Angiography"
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <ul className="space-y-1 text-[10.5px] text-slate-700">
                              {activeProc.findings.map((f, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1 shrink-0" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            onClick={() =>
                              openReportPreview({
                                type: 'PROCEDURE_REPORT',
                                patient: selected,
                                data: { procedure: activeProc },
                              })
                            }
                            className="w-full py-1.5 rounded-lg bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
                          >
                            View Full Report
                          </button>
                        </div>
                      </div>
                    )}

                    {procSubTab === 'Stent Details' && (
                      <div className="bg-white rounded-xl p-4 border border-slate-100 space-y-2 text-xs">
                        <div className="font-bold text-slate-800 mb-2">Device &amp; Deployment Specs</div>
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 text-slate-500">Stent / Catheter</span>
                          <span className="col-span-8 font-semibold text-slate-800">: {activeProc.stent.brand}</span>
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 text-slate-500">Dimensions</span>
                          <span className="col-span-8 font-semibold text-slate-800">: {activeProc.stent.size}</span>
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 text-slate-500">Inflation / Pressure</span>
                          <span className="col-span-8 font-semibold text-slate-800">: {activeProc.stent.pressure}</span>
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 text-slate-500">Final Flow</span>
                          <span className="col-span-8 font-semibold text-emerald-700">: {activeProc.stent.flow}</span>
                        </div>
                      </div>
                    )}

                    {procSubTab === 'Outcome' && (
                      <div className="bg-white rounded-xl p-4 border border-slate-100 text-xs text-slate-700 leading-relaxed">
                        <div className="font-bold text-slate-800 mb-1.5">Procedural Outcome</div>
                        <p>{activeProc.outcome}</p>
                      </div>
                    )}

                    {procSubTab === 'Follow-up Plan' && (
                      <div className="bg-white rounded-xl p-4 border border-slate-100 text-xs text-slate-700 leading-relaxed">
                        <div className="font-bold text-slate-800 mb-1.5">Post-Procedure Care Plan</div>
                        <p>{activeProc.followUp}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 6: MEDICATIONS (Matches Reference Image) */}
          {activeTab === 'Medications' && (() => {
            const meds = [
              { name: 'Aspirin', strength: '75 mg', freq: '1 tablet once daily', route: 'Oral', duration: 'Long term', status: 'Active' },
              { name: 'Clopidogrel', strength: '75 mg', freq: '1 tablet once daily', route: 'Oral', duration: '12 months', status: 'Active' },
              { name: 'Atorvastatin', strength: '40 mg', freq: '1 tablet at bedtime', route: 'Oral', duration: 'Long term', status: 'Active' },
              { name: 'Metoprolol', strength: '50 mg', freq: '1 tablet twice daily', route: 'Oral', duration: 'Long term', status: 'Active' },
              { name: 'Ramipril', strength: '5 mg', freq: '1 tablet once daily', route: 'Oral', duration: 'Long term', status: 'Active' },
              ...customMeds,
            ];

            const hasAllergy = selected.allergy && selected.allergy !== 'None';

            return (
              <div className="space-y-4">
                {/* Header + Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900">Medications</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Current and previous prescriptions, dosage details, and medication history.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowAddMedModal(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Medication</span>
                    </button>
                    <button
                      onClick={() =>
                        downloadReportPDF({
                          type: 'MEDICATION_REPORT',
                          patient: selected,
                          data: { medications: meds },
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                    <button
                      onClick={() =>
                        printReportNow({
                          type: 'PRESCRIPTION_REPORT',
                          patient: selected,
                          data: { medications: meds },
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Prescription</span>
                    </button>
                  </div>
                </div>

                {/* 2-Column Split */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
                  {/* Left 8 Cols: Current Medications + Prescription History */}
                  <div className="xl:col-span-8 space-y-4">
                    {/* Current Medications */}
                    <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <Pill className="w-4 h-4" />
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            Current Medications ({meds.length})
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10.5px] font-semibold">
                          Active Treatment
                        </span>
                      </div>

                      <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                              <th className="py-2.5 px-3">#</th>
                              <th className="py-2.5 px-3">Medication</th>
                              <th className="py-2.5 px-3">Strength</th>
                              <th className="py-2.5 px-3">Dosage &amp; Frequency</th>
                              <th className="py-2.5 px-3">Route</th>
                              <th className="py-2.5 px-3">Duration</th>
                              <th className="py-2.5 px-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {meds.map((m, i) => (
                              <tr key={`${m.name}-${i}`} className="hover:bg-slate-50/70">
                                <td className="py-2.5 px-3 text-slate-400 font-medium">{i + 1}</td>
                                <td className="py-2.5 px-3 font-bold text-slate-800">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Pill className="w-3.5 h-3.5 text-[#0284C7]" />
                                    {m.name}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-slate-700 font-semibold">{m.strength}</td>
                                <td className="py-2.5 px-3 text-slate-600">{m.freq}</td>
                                <td className="py-2.5 px-3 text-slate-600">{m.route}</td>
                                <td className="py-2.5 px-3 text-slate-600">{m.duration}</td>
                                <td className="py-2.5 px-3">
                                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10.5px] font-semibold">
                                    {m.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Prescription History */}
                    <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                            <FileText className="w-4 h-4" />
                          </span>
                          <span className="text-sm font-bold text-slate-900">Prescription History</span>
                        </div>
                        <button
                          onClick={handleStartConsultation}
                          className="px-3 py-1 rounded-lg bg-[#E0F2FE] text-[#0284C7] text-[11px] font-semibold hover:bg-[#BAE6FD]"
                        >
                          View All
                        </button>
                      </div>

                      <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                              <th className="py-2.5 px-3">Date</th>
                              <th className="py-2.5 px-3">Prescription Details</th>
                              <th className="py-2.5 px-3">Prescribed By</th>
                              <th className="py-2.5 px-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { date: '20 Jan 2026', detail: 'Post-PCI medication adjustment', doc: 'Dr. Ravi Kumar' },
                              { date: '14 Jan 2026', detail: 'Lipid control & BP management', doc: 'Dr. Ravi Kumar' },
                              { date: '12 Dec 2025', detail: 'Follow-up – continue same medications', doc: 'Dr. Ravi Kumar' },
                            ].map((rx) => (
                              <tr key={rx.date} className="hover:bg-slate-50/70">
                                <td className="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5 text-purple-500" />
                                    {rx.date}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-slate-700">{rx.detail}</td>
                                <td className="py-2.5 px-3 text-slate-500">{rx.doc}</td>
                                <td className="py-2.5 px-3 text-right whitespace-nowrap">
                                  <button
                                    onClick={() =>
                                      openReportPreview({
                                        type: 'PRESCRIPTION_REPORT',
                                        patient: selected,
                                        data: { rxDate: rx.date, prescribedBy: rx.doc, medications: meds },
                                      })
                                    }
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E0F2FE] text-[#0284C7] text-[11px] font-semibold mr-1.5 hover:bg-[#BAE6FD]"
                                  >
                                    <Eye className="w-3 h-3" /> View
                                  </button>
                                  <button
                                    onClick={() =>
                                      downloadReportPDF({
                                        type: 'PRESCRIPTION_REPORT',
                                        patient: selected,
                                        data: { rxDate: rx.date, prescribedBy: rx.doc, medications: meds },
                                      })
                                    }
                                    className="p-1.5 rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 inline-flex"
                                    title="Download Prescription PDF"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Right 4 Cols: Allergies & Alerts + Medication Adherence */}
                  <div className="xl:col-span-4 space-y-4">
                    {/* Allergies & Alerts */}
                    <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <AlertTriangle className="w-4 h-4 text-rose-500" />
                        <span>Allergies &amp; Alerts</span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="bg-white rounded-xl p-2.5 border border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-slate-600 font-medium">Drug Allergies</span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                              hasAllergy
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {hasAllergy ? selected.allergy : 'No known drug allergies'}
                          </span>
                        </div>
                        <div className="bg-white rounded-xl p-2.5 border border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-slate-600 font-medium">Food Allergies</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-semibold">
                            None reported
                          </span>
                        </div>
                        <div className="bg-white rounded-xl p-2.5 border border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-slate-600 font-medium">Adverse Reactions</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10.5px] font-semibold">
                            No previous reactions
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Medication Adherence */}
                    <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <BarChart3 className="w-4 h-4 text-[#0284C7]" />
                        <span>Medication Adherence</span>
                      </div>

                      <div className="bg-white rounded-xl p-4 border border-slate-100 flex items-center justify-between gap-4">
                        {/* SVG Donut Ring */}
                        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                            <circle cx="18" cy="18" r="14" fill="none" stroke="#E2E8F0" strokeWidth="3.5" />
                            <circle
                              cx="18"
                              cy="18"
                              r="14"
                              fill="none"
                              stroke="#22C55E"
                              strokeWidth="3.5"
                              strokeDasharray="81 88"
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-lg font-extrabold text-slate-900">92%</span>
                            <span className="text-[9.5px] text-slate-400">Adherence</span>
                          </div>
                        </div>

                        <div className="flex-1 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-slate-600">
                              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Doses Taken
                            </span>
                            <strong className="text-slate-900">276</strong>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-slate-600">
                              <span className="w-2 h-2 rounded-full bg-slate-300" /> Missed Doses
                            </span>
                            <strong className="text-slate-900">24</strong>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-slate-600">
                              <Calendar className="w-3 h-3 text-purple-500" /> Adherence Rate
                            </span>
                            <strong className="text-slate-900">92%</strong>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#EEF9F2] border border-[#D1FAE5] rounded-xl px-3 py-2 flex items-center gap-2 text-[11px] font-semibold text-emerald-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Good adherence to prescribed medications.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 7: DOCUMENTS (Matches Reference Image) */}
          {activeTab === 'Documents' && (() => {
            const docs = [
              ...customDocs,
              {
                id: 'doc1',
                name: 'Coronary Angioplasty Report',
                type: 'Procedure',
                cat: 'Procedure Reports',
                typeCls: 'bg-emerald-100 text-emerald-700',
                date: '20 Jan 2026',
                size: '2.4 MB',
                details: [
                  ['Procedure', 'Percutaneous Coronary Intervention (PCI)'],
                  ['Access Site', 'Right Radial Artery'],
                  ['Target Vessel', 'Left Anterior Descending (LAD)'],
                  ['Intervention', 'Drug Eluting Stent (DES) – 3.0 × 28 mm'],
                  ['Procedure Time', '45 minutes'],
                  ['Outcome', 'Successful, no immediate complications'],
                ],
                impressions: [
                  'Significant LAD stenosis (~80%) successfully treated with DES.',
                  'Good final angiographic result with TIMI III flow.',
                  'Patient hemodynamically stable.',
                ],
              },
              {
                id: 'doc2',
                name: 'Echocardiogram Report',
                type: 'Imaging',
                cat: 'Imaging Reports',
                typeCls: 'bg-purple-100 text-purple-700',
                date: '16 Mar 2026',
                size: '1.8 MB',
                details: [
                  ['Modality', '2D Transthoracic Echocardiography'],
                  ['LVEF', `${selected.lvef} (Preserved / Mildly Reduced)`],
                  ['Wall Motion', 'Mild anterior wall hypokinesia'],
                  ['Valves', 'No significant stenosis or regurgitation'],
                ],
                impressions: [
                  `LVEF ${selected.lvef}, stable compared to prior study.`,
                  'No pericardial effusion or intracardiac thrombus.',
                ],
              },
              {
                id: 'doc3',
                name: 'ECG Report (12-Lead)',
                type: 'Imaging',
                cat: 'Imaging Reports',
                typeCls: 'bg-purple-100 text-purple-700',
                date: '14 Jan 2026',
                size: '1.2 MB',
                details: [
                  ['Rhythm', 'Normal Sinus Rhythm'],
                  ['Heart Rate', `${selected.hr}`],
                  ['Intervals', 'PR 160 ms, QRS 88 ms, QTc 420 ms'],
                ],
                impressions: [
                  'Sinus rhythm without acute ST-segment elevation.',
                  'Mild T-wave flattening noted in inferior leads.',
                ],
              },
              {
                id: 'doc4',
                name: 'Lipid Profile Report',
                type: 'Lab',
                cat: 'Lab Reports',
                typeCls: 'bg-sky-100 text-sky-700',
                date: '12 Jan 2026',
                size: '780 KB',
                details: [
                  ['Total Cholesterol', '204 mg/dL'],
                  ['LDL Cholesterol', '132 mg/dL (Target < 70 mg/dL)'],
                  ['HDL Cholesterol', '42 mg/dL'],
                  ['Triglycerides', '158 mg/dL'],
                ],
                impressions: [
                  'Elevated LDL-C for secondary CAD prevention.',
                  'Advised high-intensity statin therapy.',
                ],
              },
              {
                id: 'doc5',
                name: 'Discharge Summary (PCI)',
                type: 'Discharge',
                cat: 'Discharge Summary',
                typeCls: 'bg-lime-100 text-lime-700',
                date: '22 Jan 2026',
                size: '1.9 MB',
                details: [
                  ['Admission', '20 Jan 2026 – 22 Jan 2026'],
                  ['Ward', 'Cardiac Intensive Care Unit (CICU)'],
                  ['Discharge Status', 'Stable, ambulatory'],
                ],
                impressions: [
                  'Discharged on Dual Antiplatelet Therapy (DAPT) & Statin.',
                  'Follow-up scheduled in 2 weeks.',
                ],
              },
              {
                id: 'doc6',
                name: 'Cardiology Consultation Note',
                type: 'Consultation',
                cat: 'Consultation Notes',
                typeCls: 'bg-indigo-100 text-indigo-700',
                date: '20 Jan 2026',
                size: '420 KB',
                details: [
                  ['Chief Complaint', selected.visit],
                  ['Vitals', `BP ${selected.bp} mmHg, HR ${selected.hr}`],
                  ['Plan', 'Continue medical therapy & cardiac rehab'],
                ],
                impressions: [
                  'Clinically stable with good symptom relief.',
                ],
              },
              {
                id: 'doc7',
                name: 'Medication Summary',
                type: 'Prescription',
                cat: 'Prescription',
                typeCls: 'bg-amber-100 text-amber-700',
                date: '20 Jan 2026',
                size: '320 KB',
                details: [
                  ['Antiplatelets', 'Aspirin 75 mg OD + Clopidogrel 75 mg OD'],
                  ['Statin', 'Atorvastatin 40 mg HS'],
                  ['Beta-blocker', 'Metoprolol 50 mg BD'],
                ],
                impressions: [
                  'Adherence verified at 92%; no adverse drug reactions.',
                ],
              },
            ];

            const categories = [
              { label: 'All Documents', count: 28 + customDocs.length },
              { label: 'Consultation Notes', count: 5 },
              { label: 'Lab Reports', count: 7 },
              { label: 'Imaging Reports', count: 5 },
              { label: 'Procedure Reports', count: 3 },
              { label: 'Prescription', count: 4 },
              { label: 'Discharge Summary', count: 2 },
              { label: 'Consent Forms', count: 1 },
              { label: 'Others', count: 1 },
            ];

            const filteredDocs = docs.filter((d) => {
              const matchCat = docCategory === 'All Documents' || d.cat === docCategory;
              const matchSearch =
                d.name.toLowerCase().includes(docSearch.toLowerCase()) ||
                d.type.toLowerCase().includes(docSearch.toLowerCase());
              return matchCat && matchSearch;
            });

            const activeDoc = docs.find((d) => d.id === selectedDocId) || docs[0];

            return (
              <div className="space-y-4">
                {/* Header + Search + Upload */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900">Documents</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      All patient documents, reports, images and records in one place.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        value={docSearch}
                        onChange={(e) => setDocSearch(e.target.value)}
                        placeholder="Search documents..."
                        className="bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#06B6D4] focus:bg-white w-48"
                      />
                    </div>
                    <button
                      onClick={() => setShowUploadDocModal(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Document</span>
                    </button>
                  </div>
                </div>

                {/* 3-Column Split */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
                  {/* Left: Document Categories */}
                  <div className="xl:col-span-3 bg-[#FAFBFD] rounded-2xl p-3.5 border border-slate-100 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 px-2 pb-2 border-b border-slate-100">
                      <FolderOpen className="w-4 h-4 text-[#0284C7]" />
                      <span>Document Categories</span>
                    </div>

                    {categories.map((c) => {
                      const isActive = docCategory === c.label;
                      return (
                        <button
                          key={c.label}
                          onClick={() => setDocCategory(c.label)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-[#DFF1FD] text-[#0284C7] font-semibold'
                              : 'text-slate-600 hover:bg-white'
                          }`}
                        >
                          <span className="truncate">{c.label}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isActive ? 'bg-[#0284C7] text-white' : 'bg-slate-200/70 text-slate-600'
                            }`}
                          >
                            {c.count < 10 ? `0${c.count}` : c.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Center: Documents Table */}
                  <div className="xl:col-span-5 bg-[#FAFBFD] rounded-2xl p-3.5 border border-slate-100 space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-sm font-bold text-slate-900">
                        {docCategory} ({filteredDocs.length})
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200/70">
                        Sort by: Latest
                      </span>
                    </div>

                    <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                            <th className="py-2.5 px-2.5">Document Name</th>
                            <th className="py-2.5 px-2">Type</th>
                            <th className="py-2.5 px-2">Date</th>
                            <th className="py-2.5 px-2">Size</th>
                            <th className="py-2.5 px-2 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredDocs.map((doc) => {
                            const isSelected = doc.id === activeDoc.id;
                            return (
                              <tr
                                key={doc.id}
                                onClick={() => setSelectedDocId(doc.id)}
                                className={`cursor-pointer transition-colors ${
                                  isSelected ? 'bg-[#F0F9FF]' : 'hover:bg-slate-50/80'
                                }`}
                              >
                                <td className="py-2.5 px-2.5 font-bold text-slate-800">
                                  <div className="flex items-center gap-2">
                                    <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[8.5px] font-extrabold shrink-0">
                                      PDF
                                    </span>
                                    <span className="line-clamp-1">{doc.name}</span>
                                  </div>
                                </td>
                                <td className="py-2.5 px-2">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${doc.typeCls}`}>
                                    {doc.type}
                                  </span>
                                </td>
                                <td className="py-2.5 px-2 text-slate-500 whitespace-nowrap text-[11px]">
                                  {doc.date}
                                </td>
                                <td className="py-2.5 px-2 text-slate-400 whitespace-nowrap text-[11px]">
                                  {doc.size}
                                </td>
                                <td className="py-2.5 px-2 text-right whitespace-nowrap">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedDocId(doc.id);
                                      openReportPreview({
                                        type: 'UPLOADED_DOCUMENT',
                                        patient: selected,
                                        data: { doc },
                                      });
                                    }}
                                    className="p-1 rounded-md bg-[#E0F2FE] text-[#0284C7] mr-1 inline-flex hover:bg-[#BAE6FD]"
                                    title="View Document"
                                  >
                                    <Eye className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      downloadReportPDF({
                                        type: 'UPLOADED_DOCUMENT',
                                        patient: selected,
                                        data: { doc },
                                      });
                                    }}
                                    className="p-1 rounded-md bg-slate-100 text-slate-600 inline-flex hover:bg-slate-200"
                                    title="Download Document"
                                  >
                                    <Download className="w-3 h-3" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right: Document Preview */}
                  <div className="xl:col-span-4 bg-[#FAFBFD] rounded-2xl p-3.5 border border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">Document Preview</span>
                      <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                    </div>

                    {/* Preview Toolbar */}
                    <div className="bg-white rounded-xl px-3 py-1.5 border border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                      <span className="font-semibold">1 / 3</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setDocZoom((z) => Math.max(80, z - 10))} className="hover:text-slate-900">
                          <ZoomOut className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold">{docZoom}%</span>
                        <button onClick={() => setDocZoom((z) => Math.min(120, z + 10))} className="hover:text-slate-900">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setDocZoom(100)}
                          className="hover:text-slate-900"
                          title="Reset Zoom"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            printReportNow({
                              type: 'UPLOADED_DOCUMENT',
                              patient: selected,
                              data: { doc: activeDoc },
                            })
                          }
                          className="hover:text-slate-900"
                          title="Print Document"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            downloadReportPDF({
                              type: 'UPLOADED_DOCUMENT',
                              patient: selected,
                              data: { doc: activeDoc },
                            })
                          }
                          className="hover:text-slate-900"
                          title="Download Document"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* PDF Sheet Preview */}
                    <div
                      className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs space-y-3 transition-transform origin-top"
                      style={{ transform: `scale(${docZoom / 100})` }}
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <div>
                          <div className="text-xs font-extrabold text-[#008B8B]">
                            Bloom<span className="text-[#D9468F]">Life</span>{' '}
                            <span className="text-slate-500 font-semibold">HOSPITAL</span>
                          </div>
                          <div className="text-[8.5px] tracking-widest text-slate-400">
                            CARDIOLOGY PORTAL
                          </div>
                        </div>
                        <div className="text-right text-[11px] font-bold text-slate-800">
                          {activeDoc.name}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-600 bg-slate-50/70 p-2 rounded-lg">
                        <div>Patient: <strong className="text-slate-800">{prefix} {selected.name}</strong></div>
                        <div>Date: <strong className="text-slate-800">{activeDoc.date}</strong></div>
                        <div>UHID: <strong className="text-slate-800">{selected.uhid}</strong></div>
                        <div>Doctor: <strong className="text-slate-800">Dr. Ravi Kumar</strong></div>
                      </div>

                      <div className="space-y-1">
                        <div className="bg-[#EAF6FD] text-[#0284C7] text-[10px] font-bold px-2.5 py-1 rounded">
                          Report Details
                        </div>
                        <div className="space-y-1 pt-1 text-[10px]">
                          {activeDoc.details.map(([k, v]) => (
                            <div key={k} className="grid grid-cols-12 gap-1">
                              <span className="col-span-5 text-slate-500">{k}</span>
                              <span className="col-span-7 font-semibold text-slate-800">: {v}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="bg-[#EEF9F2] text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded">
                          Impression
                        </div>
                        <ul className="space-y-1 pt-1 text-[10px] text-slate-700">
                          {activeDoc.impressions.map((imp, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <Check className="w-3 h-3 text-emerald-600 mt-0.5 shrink-0" />
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2 border-t border-slate-100 text-right text-[9.5px]">
                        <div className="font-bold text-slate-800">Dr. Ravi Kumar</div>
                        <div className="text-slate-400">Consultant Cardiologist</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Add Consultation Modal */}
      {showAddConsultModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Add Consultation Entry</h3>
              <button
                onClick={() => setShowAddConsultModal(false)}
                className="p-1 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!consultForm.title.trim()) return;
                setCustomConsults((prev) => [
                  {
                    date: '16 Mar 2026',
                    time: '11:50 AM',
                    title: consultForm.title.trim(),
                    note: consultForm.note.trim() || 'Cardiology follow-up recorded',
                  },
                  ...prev,
                ]);
                setConsultForm({ title: '', note: '' });
                setShowAddConsultModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <input
                required
                value={consultForm.title}
                onChange={(e) => setConsultForm({ ...consultForm, title: e.target.value })}
                placeholder="Consultation title (e.g. Echo Review)"
                className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#06B6D4]"
              />
              <textarea
                rows={3}
                value={consultForm.note}
                onChange={(e) => setConsultForm({ ...consultForm, note: e.target.value })}
                placeholder="Clinical note..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#06B6D4]"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Save Consultation
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Add Vitals Modal */}
      {showAddVitalsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Record New Vitals</h3>
              <button onClick={() => setShowAddVitalsModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCustomVitals((prev) => [
                  {
                    dt: '16 Mar 2026, 11:55 AM',
                    bp: vitalsForm.bp,
                    hr: vitalsForm.hr,
                    spo2: vitalsForm.spo2,
                    rr: '18',
                    wt: vitalsForm.weight,
                    bmi: '25.5',
                    lvef: selected.lvef.replace('%', ''),
                    remarks: vitalsForm.remarks || 'Recorded during OPD visit.',
                  },
                  ...prev,
                ]);
                setShowAddVitalsModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  value={vitalsForm.bp}
                  onChange={(e) => setVitalsForm({ ...vitalsForm, bp: e.target.value })}
                  placeholder="BP (138/86)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
                <input
                  value={vitalsForm.hr}
                  onChange={(e) => setVitalsForm({ ...vitalsForm, hr: e.target.value })}
                  placeholder="HR (78)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
                <input
                  value={vitalsForm.spo2}
                  onChange={(e) => setVitalsForm({ ...vitalsForm, spo2: e.target.value })}
                  placeholder="SpO2 (98)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
                <input
                  value={vitalsForm.weight}
                  onChange={(e) => setVitalsForm({ ...vitalsForm, weight: e.target.value })}
                  placeholder="Weight (76.0)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
              </div>
              <input
                value={vitalsForm.remarks}
                onChange={(e) => setVitalsForm({ ...vitalsForm, remarks: e.target.value })}
                placeholder="Remarks..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Save Vitals
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Request Investigation Modal */}
      {showReqInvModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Request Investigation</h3>
              <button onClick={() => setShowReqInvModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCustomInvs((prev) => [
                  {
                    id: `inv-${Date.now()}`,
                    name: invForm.name,
                    cat: invForm.category,
                    reqOn: '16 Mar 2026',
                    resOn: '—',
                    status: 'Scheduled',
                    result: '—',
                    resCls: 'bg-slate-100 text-slate-500',
                    reportTime: 'Requested — 16 Mar 2026',
                    reportedBy: 'Pending Lab / Suite',
                    findings: ['Investigation requested and queued for processing.'],
                  },
                  ...prev,
                ]);
                setShowReqInvModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <select
                value={invForm.name}
                onChange={(e) => setInvForm({ ...invForm, name: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>NT-proBNP</option>
                <option>CT Coronary Angiogram</option>
                <option>D-Dimer</option>
                <option>2D Stress Echocardiogram</option>
              </select>
              <select
                value={invForm.category}
                onChange={(e) => setInvForm({ ...invForm, category: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>Lab Test</option>
                <option>Cardiac Test</option>
                <option>Imaging</option>
              </select>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Add Procedure Modal */}
      {showAddProcModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Add Cardiac Procedure</h3>
              <button onClick={() => setShowAddProcModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!procForm.title.trim()) return;
                setCustomProcs((prev) => [
                  {
                    id: `proc-${Date.now()}`,
                    date: procForm.date || '16 Mar 2026',
                    title: procForm.title.trim(),
                    sub: procForm.sub.trim() || 'Interventional Cardiology',
                    status: 'Completed',
                    type: procForm.title.trim(),
                    indication: 'Clinical cardiology indication',
                    access: 'Right Radial Artery',
                    duration: '40 mins',
                    intervention: procForm.sub.trim() || 'Standard protocol',
                    operator: 'Dr. Ravi Kumar',
                    findings: ['Procedure completed without complications.'],
                    stent: { brand: 'Standard DES', size: '3.0 × 24 mm', pressure: '12 atm', flow: 'TIMI-3' },
                    outcome: 'Completed successfully; patient stable.',
                    followUp: 'Continue prescribed cardiac regimen.',
                  },
                  ...prev,
                ]);
                setProcForm({ title: '', sub: '', date: '16 Mar 2026' });
                setShowAddProcModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <input
                required
                value={procForm.title}
                onChange={(e) => setProcForm({ ...procForm, title: e.target.value })}
                placeholder="Procedure title (e.g. Pacemaker Implant)"
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <input
                value={procForm.sub}
                onChange={(e) => setProcForm({ ...procForm, sub: e.target.value })}
                placeholder="Details (e.g. Dual Chamber DDD)"
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Save Procedure
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Add Medication Modal */}
      {showAddMedModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Add Cardiac Medication</h3>
              <button onClick={() => setShowAddMedModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!medForm.name.trim()) return;
                setCustomMeds((prev) => [
                  {
                    name: medForm.name.trim(),
                    strength: medForm.strength,
                    freq: medForm.freq,
                    route: 'Oral',
                    duration: medForm.duration,
                    status: 'Active',
                  },
                  ...prev,
                ]);
                setMedForm({ name: '', strength: '10 mg', freq: '1 tablet once daily', duration: 'Long term' });
                setShowAddMedModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <input
                required
                value={medForm.name}
                onChange={(e) => setMedForm({ ...medForm, name: e.target.value })}
                placeholder="Medication name (e.g. Rosuvastatin)"
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  value={medForm.strength}
                  onChange={(e) => setMedForm({ ...medForm, strength: e.target.value })}
                  placeholder="Strength (10 mg)"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
                <input
                  value={medForm.duration}
                  onChange={(e) => setMedForm({ ...medForm, duration: e.target.value })}
                  placeholder="Duration"
                  className="border border-slate-200 rounded-xl px-3 py-2"
                />
              </div>
              <input
                value={medForm.freq}
                onChange={(e) => setMedForm({ ...medForm, freq: e.target.value })}
                placeholder="Dosage & Frequency"
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Save Medication
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Upload Document Modal */}
      {showUploadDocModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Upload Cardiac Document</h3>
              <button onClick={() => setShowUploadDocModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!docForm.name.trim()) return;
                setCustomDocs((prev) => [
                  {
                    id: `doc-${Date.now()}`,
                    name: docForm.name.trim(),
                    type: docForm.type,
                    cat: `${docForm.type} Reports`,
                    typeCls: 'bg-sky-100 text-sky-700',
                    date: '16 Mar 2026',
                    size: '1.1 MB',
                    details: [
                      ['Document', docForm.name.trim()],
                      ['Category', docForm.type],
                      ['Uploaded By', 'Dr. Smith'],
                    ],
                    impressions: ['Uploaded to patient cardiology record.'],
                  },
                  ...prev,
                ]);
                setDocForm({ name: '', type: 'Lab' });
                setShowUploadDocModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <input
                required
                value={docForm.name}
                onChange={(e) => setDocForm({ ...docForm, name: e.target.value })}
                placeholder="Document title (e.g. Holter Summary)"
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              />
              <select
                value={docForm.type}
                onChange={(e) => setDocForm({ ...docForm, type: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>Lab</option>
                <option>Imaging</option>
                <option>Procedure</option>
                <option>Prescription</option>
              </select>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0284C7] text-white font-semibold"
              >
                Upload Document
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
