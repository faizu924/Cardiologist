import { useState } from 'react';
import {
  Pill,
  FlaskConical,
  Scan,
  User,
  Calendar,
  Stethoscope,
  FileText,
  Printer,
  X,
  Bell,
  Search,
  Activity,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  HeartPulse,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  ArrowUpCircle,
  Trash2,
  Plus,
} from 'lucide-react';

function ModalShell({
  icon: Icon,
  subtitle,
  patient,
  dateLabel,
  doctorLabel,
  docIdLabel,
  docIdVal,
  mode,
  setMode,
  onClose,
  printLabel,
  onPrint,
  children,
  adviceItems,
}) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl w-full max-w-[920px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-card-expand">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">BloomLife Hospital</h2>
              <div className="text-xs font-semibold text-[#0284C7]">{subtitle}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100 rounded-full p-1">
              {['Previous', 'Present'].map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    mode === m
                      ? 'bg-[#5BB3D9] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          <div className="bg-[#FAFBFD] rounded-2xl px-4 py-3 border border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-bold text-slate-900 truncate">{patient.name}</div>
                <div className="text-[10.5px] text-slate-500 truncate">
                  UHID: {patient.uhid} | {patient.gender} | {patient.age} Years
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10.5px] text-slate-400">Date</div>
                <div className="font-bold text-slate-800">{dateLabel}</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Stethoscope className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10.5px] text-slate-400">{doctorLabel}</div>
                <div className="font-bold text-slate-800">Dr. Smith</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10.5px] text-slate-400">{docIdLabel}</div>
                <div className="font-bold text-slate-800">{docIdVal}</div>
              </div>
            </div>
          </div>

          {children}

          <div className="bg-[#F0F9FF] rounded-2xl p-4 border border-sky-100 flex flex-col sm:flex-row sm:items-center gap-4 text-xs">
            <div className="flex items-center gap-2 font-bold text-slate-800 shrink-0 w-36">
              <FileText className="w-4 h-4 text-[#0284C7]" />
              <span>Advice / Notes</span>
            </div>
            <ul className="space-y-1 text-slate-700">
              {adviceItems.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2.5 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            Close
          </button>
          <button
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5BB3D9] hover:bg-[#3A9EC9] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{printLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   IMAGE 1: LABORATORY TEST MODAL (9-Parameter Grid + Previous/Present/Compare)
   ============================================================================ */
export function LaboratoryModal({ patient, onClose, onOpenReport }) {
  const [mode, setMode] = useState('Present'); // 'Previous' | 'Present' | 'Compare'
  const [filter, setFilter] = useState('All'); // 'All' | 'Abnormal' | 'Normal'
  const [search, setSearch] = useState('');

  const params = [
    { name: 'hs-Troponin I', val: '0.048', prev: '0.021', unit: 'ng/mL', ref: 'Ref: < 0.040', status: 'High' },
    { name: 'LDL Cholesterol', val: '132', prev: '148', unit: 'mg/dL', ref: 'Ref: < 70', status: 'High' },
    { name: 'Total Cholesterol', val: '192', prev: '214', unit: 'mg/dL', ref: 'Ref: < 200', status: 'Normal' },
    { name: 'HDL Cholesterol', val: '46', prev: '42', unit: 'mg/dL', ref: 'Ref: > 40', status: 'Normal' },
    { name: 'NT-proBNP', val: '94', prev: '112', unit: 'pg/mL', ref: 'Ref: < 125', status: 'Normal' },
    { name: 'Hemoglobin (Hb)', val: '13.8', prev: '13.4', unit: 'g/dL', ref: 'Ref: 12.0 - 15.5', status: 'Normal' },
    { name: 'WBC Count', val: '7.1', prev: '7.4', unit: '10^3/µL', ref: 'Ref: 4.5 - 11.0', status: 'Normal' },
    { name: 'Platelet Count', val: '215', prev: '220', unit: '10^3/µL', ref: 'Ref: 150 - 400', status: 'Normal' },
    { name: 'INR', val: '1.08', prev: '1.12', unit: 'ratio', ref: 'Ref: 0.8 - 1.2', status: 'Normal' },
  ];

  const abnormalCount = params.filter((p) => p.status !== 'Normal').length;
  const normalCount = params.filter((p) => p.status === 'Normal').length;

  const filtered = params.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'All' ||
      (filter === 'Abnormal' && p.status !== 'Normal') ||
      (filter === 'Normal' && p.status === 'Normal');
    return matchSearch && matchFilter;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl w-full max-w-[960px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-card-expand">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7]" />
            <h2 className="text-base font-bold text-slate-900">Laboratory Test</h2>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
              <Bell className="w-4 h-4" />
            </button>
            <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white text-xs font-bold flex items-center justify-center">
              {patient.name.charAt(0).toUpperCase()}
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Patient & Panel Strip + Previous/Present/Compare */}
          <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 truncate">{patient.name}</div>
                  <div className="text-[10.5px] text-slate-500 truncate">
                    UHID: {patient.uhid} | {patient.gender} | {patient.age} Years
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                  <FlaskConical className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-bold text-slate-900">Cardiac Biomarker &amp; Lipid Panel</div>
                  <div className="text-[10.5px] text-slate-500">Blood (EDTA / Serum)</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:justify-end">
                <Calendar className="w-4 h-4 text-[#0F766E] shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400">Report Date</div>
                  <div className="font-bold text-slate-800">
                    {mode === 'Previous' ? '12 Jan 2026, 09:15 AM' : '15 Mar 2026, 08:50 AM'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center bg-slate-100 rounded-xl p-1">
                {['Previous', 'Present'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`px-3.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      mode === m ? 'bg-[#0284C7] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setMode('Compare')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  mode === 'Compare'
                    ? 'bg-[#F3E8FF] text-[#7C3AED] border-[#DDD6FE]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Compare</span>
              </button>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <FlaskConical className="w-4 h-4 text-[#0284C7]" />
              <span>Test Parameters</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={onOpenReport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold shadow-2xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Present Report</span>
              </button>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search parameters..."
                  className="bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs w-40 focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              {[
                { key: 'All', label: `All (${params.length})` },
                { key: 'Abnormal', label: `Abnormal (${abnormalCount})` },
                { key: 'Normal', label: `Normal (${normalCount})` },
              ].map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    filter === f.key
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Parameter Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {filtered.map((pm) => {
              const isHigh = pm.status !== 'Normal';
              const shownVal = mode === 'Previous' ? pm.prev : pm.val;
              return (
                <div
                  key={pm.name}
                  className={`rounded-2xl p-3.5 border transition-all card-hover ${
                    isHigh
                      ? 'bg-[#FFF5F6] border-rose-200'
                      : 'bg-white border-slate-200/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">
                      {pm.name}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 text-[10px] font-bold shrink-0 ${
                        isHigh ? 'text-rose-600' : 'text-emerald-600'
                      }`}
                    >
                      {isHigh ? <AlertCircle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                      {pm.status}
                    </span>
                  </div>

                  <div className={`text-xl font-extrabold ${isHigh ? 'text-rose-600' : 'text-slate-900'}`}>
                    {shownVal}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{pm.unit}</div>

                  {mode === 'Compare' ? (
                    <div className="text-[9.5px] text-purple-700 font-semibold mt-1.5">
                      Prev: {pm.prev} → Now: {pm.val}
                    </div>
                  ) : (
                    <div className="text-[9.5px] text-slate-400 mt-1.5">{pm.ref}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span>Laboratory test parameters</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   IMAGE 2: PRESCRIPTION MODAL
   ============================================================================ */
export function PrescriptionModal({ patient, rxMeds, onClose, onPrint }) {
  const [mode, setMode] = useState('Present');
  const prevMeds = [
    { drug: 'Aspirin', dose: '75 mg', freq: '0 - 1 - 0', subFreq: '(Afternoon)', duration: '30 Days', note: 'Take after lunch.' },
    { drug: 'Atorvastatin', dose: '20 mg', freq: '0 - 0 - 1', subFreq: '(Night)', duration: '30 Days', note: 'Take at bedtime.' },
  ];

  const rows =
    mode === 'Previous'
      ? prevMeds
      : rxMeds.map((m) => ({
          drug: m.drug,
          dose: m.dose,
          freq: m.freq === 'BD' ? '1 - 0 - 1' : '1 - 0 - 0',
          subFreq: m.freq === 'BD' ? '(Morning - Evening)' : '(OD Morning)',
          duration: m.duration,
          note: m.note || 'Take after food.',
        }));

  return (
    <ModalShell
      icon={Pill}
      subtitle="Prescription"
      patient={patient}
      dateLabel={mode === 'Previous' ? '12 Jan 2026' : '16.03.2026'}
      doctorLabel="Prescribed By"
      docIdLabel="Prescription ID"
      docIdVal={mode === 'Previous' ? 'RX-0418' : 'RX-0520'}
      mode={mode}
      setMode={setMode}
      onClose={onClose}
      printLabel="Print Prescription"
      onPrint={onPrint}
      adviceItems={[
        'Follow the dosage and timing written above.',
        'Avoid NSAIDs, alcohol, and unprescribed herbal supplements.',
        'Take medicines as instructed by Dr. Smith.',
      ]}
    >
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#67B5D9] text-white font-semibold">
              <th className="py-3 px-3.5">S.No</th>
              <th className="py-3 px-3.5">Medicine / Supplement</th>
              <th className="py-3 px-3.5">Dosage</th>
              <th className="py-3 px-3.5">Frequency</th>
              <th className="py-3 px-3.5">Duration</th>
              <th className="py-3 px-3.5">Instructions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-slate-50/70">
                <td className="py-3.5 px-3.5 font-semibold text-slate-600">{i + 1}</td>
                <td className="py-3.5 px-3.5">
                  <div className="font-bold text-slate-900">{r.drug}</div>
                  <div className="text-[10.5px] text-slate-400 mt-0.5">{r.note}</div>
                </td>
                <td className="py-3.5 px-3.5 font-semibold text-slate-800">{r.dose}</td>
                <td className="py-3.5 px-3.5">
                  <div className="font-bold text-slate-800">{r.freq}</div>
                  <div className="text-[10px] text-slate-400">{r.subFreq}</div>
                </td>
                <td className="py-3.5 px-3.5 font-semibold text-slate-700">{r.duration}</td>
                <td className="py-3.5 px-3.5 text-slate-700">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModalShell>
  );
}

/* ============================================================================
   IMAGE 3: VISIT SUMMARY MODAL
   ============================================================================ */
export function VisitSummaryModal({ patient, vitals, assessment, onClose, onPrint }) {
  const visits = [
    {
      title: 'LAD PCI Follow-up',
      note: assessment || 'Clinically stable; no chest pain or dyspnea on exertion.',
      date: '03 Mar 2026',
    },
    {
      title: '2D Echo & Lipid Check',
      note: `LVEF ${patient.lvef}; continued Atorvastatin 40mg & DAPT maintenance.`,
      date: '02 Feb 2026',
    },
    {
      title: 'Initial Cardiac Review',
      note: 'Baseline 12-lead ECG and echocardiogram reviewed.',
      date: '05 Jan 2026',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl w-full max-w-[760px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-card-expand">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">Visit Summary</h2>
              <p className="text-xs text-slate-500">Patient consultation overview</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* 4 Metadata Fields */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pb-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Visit Date</div>
                <div className="font-bold text-slate-800">{patient.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Visit Type</div>
                <div className="font-bold text-slate-800 truncate">{patient.visit}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Attending Doctor</div>
                <div className="font-bold text-slate-800">Dr. Smith</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Department</div>
                <div className="font-bold text-slate-800">Cardiology</div>
              </div>
            </div>
          </div>

          {/* Visit Summary List */}
          <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <ClipboardList className="w-4 h-4 text-[#0284C7]" />
              <span>Visit Summary</span>
            </div>

            <div className="divide-y divide-slate-100">
              {visits.map((v) => (
                <div key={v.title} className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                      <Stethoscope className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{v.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{v.note}</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 whitespace-nowrap">{v.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Context */}
          <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <HeartPulse className="w-4 h-4 text-[#0284C7]" />
              <span>Clinical Context</span>
            </div>
            <p className="text-[11.5px] text-slate-600 leading-relaxed">
              <strong>Primary Cardiac Diagnosis:</strong> {patient.visit} •{' '}
              <strong>Vitals:</strong> BP {vitals.bp} mmHg, HR {vitals.hr} bpm, LVEF {patient.lvef}. Next
              scheduled review on <strong>26 Mar 2026</strong>.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2.5 shrink-0">
          <button
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Summary</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   RADIOLOGY MODAL
   ============================================================================ */
export function RadiologyModal({ patient, radiology, onClose, onPrint }) {
  const [mode, setMode] = useState('Present');
  const rows = radiology.map((r, i) => ({
    name: r.name,
    src: r.src,
    finding:
      i === 0
        ? 'Sinus rhythm 76 bpm, no acute ST elevation'
        : i === 1
        ? `LVEF ${patient.lvef}, normal valve morphology`
        : 'Patent LAD stent; TIMI-3 distal flow',
    status: mode === 'Previous' ? 'Prior Study' : 'Reviewed',
  }));

  return (
    <ModalShell
      icon={Scan}
      subtitle="Radiology & Cardiac Imaging"
      patient={patient}
      dateLabel={mode === 'Previous' ? '14 Jan 2026' : '16 Mar 2026'}
      doctorLabel="Reported By"
      docIdLabel="Imaging ID"
      docIdVal={mode === 'Previous' ? 'IMG-0118' : 'IMG-0142'}
      mode={mode}
      setMode={setMode}
      onClose={onClose}
      printLabel="Print Imaging Report"
      onPrint={onPrint}
      adviceItems={[
        'No acute ischemic abnormality on resting 12-lead ECG.',
        `Preserved left ventricular function (LVEF ${patient.lvef}); continue routine follow-up.`,
      ]}
    >
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#67B5D9] text-white font-semibold">
              <th className="py-3 px-3.5">S.No</th>
              <th className="py-3 px-3.5">Scan Preview</th>
              <th className="py-3 px-3.5">Modality</th>
              <th className="py-3 px-3.5">Key Findings &amp; Impression</th>
              <th className="py-3 px-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-slate-50/70">
                <td className="py-3.5 px-3.5 font-semibold text-slate-600">{i + 1}</td>
                <td className="py-3.5 px-3.5">
                  <img src={r.src} alt={r.name} className="w-16 h-11 rounded-lg object-cover border border-slate-200" />
                </td>
                <td className="py-3.5 px-3.5 font-bold text-slate-900">{r.name}</td>
                <td className="py-3.5 px-3.5 text-slate-700">{r.finding}</td>
                <td className="py-3.5 px-3.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10.5px] font-semibold">
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModalShell>
  );
}

/* ============================================================================
   HIGHER ALERTS MODAL (Image 4)
   ============================================================================ */
export function HigherAlertsModal({ patient, alerts, setAlerts, onAddAlert, onClose, onPrint }) {
  const [filter, setFilter] = useState('All'); // 'All' | 'Critical' | 'Warning' | 'Info'
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', severity: 'high' });

  const criticalCount = alerts.filter((a) => a.severity === 'high').length;
  const warningCount = alerts.filter((a) => a.severity === 'medium').length;
  const infoCount = alerts.filter((a) => a.severity === 'info').length;
  const ackCount = alerts.filter((a) => a.acknowledged).length;

  const filtered = alerts.filter((a) => {
    if (filter === 'Critical') return a.severity === 'high';
    if (filter === 'Warning') return a.severity === 'medium';
    if (filter === 'Info') return a.severity === 'info';
    return true;
  });

  const toggleAck = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: !a.acknowledged } : a))
    );
  };

  const escalateToCritical = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, severity: 'high' } : a))
    );
  };

  const dismissAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAddAlert({ ...form, acknowledged: false });
    setForm({ title: '', description: '', severity: 'high' });
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl w-full max-w-[820px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-card-expand">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">Higher Alerts</h2>
              <p className="text-xs text-slate-500">
                Cardiac red-flag warnings, precautions &amp; active clinical escalations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Alert</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* 4 Metadata Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pb-1">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Patient</div>
                <div className="font-bold text-slate-800">{patient.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] text-slate-400">Primary Cardiac Diagnosis</div>
                <div className="font-bold text-slate-800 truncate">{patient.visit}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Critical Flags</div>
                <div className="font-bold text-rose-600">{criticalCount} Critical</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400">Reviewed</div>
                <div className="font-bold text-slate-800">
                  {ackCount} / {alerts.length} Acknowledged
                </div>
              </div>
            </div>
          </div>

          {/* Inline Add Alert Form */}
          {showAddForm && (
            <form onSubmit={handleCreate} className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Alert title..."
                  className="sm:col-span-2 bg-white border border-slate-200 rounded-xl px-3 py-2"
                />
                <select
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value })}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2"
                >
                  <option value="high">Critical Red Flag</option>
                  <option value="medium">Warning Monitor</option>
                  <option value="info">Clinical Precaution</option>
                </select>
              </div>
              <div className="flex gap-2">
                <input
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Clinical instruction or escalation criteria..."
                  className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0284C7] text-white font-semibold">
                  Save
                </button>
              </div>
            </form>
          )}

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'All', label: `All (${alerts.length})` },
              { key: 'Critical', label: `Critical (${criticalCount})` },
              { key: 'Warning', label: `Warning (${warningCount})` },
              { key: 'Info', label: `Info (${infoCount})` },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  filter === f.key
                    ? 'bg-[#0284C7] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Alert Cards */}
          <div className="space-y-3">
            {filtered.map((al) => {
              const isHigh = al.severity === 'high';
              const isMed = al.severity === 'medium';

              return (
                <div
                  key={al.id}
                  className={`rounded-2xl p-4 border space-y-3 transition-all ${
                    isHigh
                      ? 'bg-[#FFF5F6] border-rose-200'
                      : isMed
                      ? 'bg-[#FFFBEB] border-amber-200'
                      : 'bg-[#F0FDFA] border-teal-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isHigh
                          ? 'bg-rose-100 text-rose-600'
                          : isMed
                          ? 'bg-amber-100 text-amber-600'
                          : 'bg-teal-100 text-teal-600'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{al.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[9.5px] font-extrabold uppercase tracking-wide text-white ${
                            isHigh ? 'bg-[#DC2626]' : isMed ? 'bg-[#F59E0B]' : 'bg-[#0D9488]'
                          }`}
                        >
                          {isHigh
                            ? 'CRITICAL RED FLAG'
                            : isMed
                            ? 'WARNING MONITOR'
                            : 'CLINICAL PRECAUTION'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{al.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      onClick={() => toggleAck(al.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors ${
                        al.acknowledged
                          ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{al.acknowledged ? 'Acknowledged' : 'Acknowledge'}</span>
                    </button>

                    {!isHigh && (
                      <button
                        onClick={() => escalateToCritical(al.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-[11px] font-semibold"
                      >
                        <ArrowUpCircle className="w-3.5 h-3.5" />
                        <span>Escalate to Critical</span>
                      </button>
                    )}

                    <button
                      onClick={() => dismissAlert(al.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-[11px] font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Resolve &amp; Dismiss</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2.5 shrink-0">
          <button
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Alerts</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
