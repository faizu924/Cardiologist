import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Scan,
  HeartPulse,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Filter,
  Plus,
  Eye,
  Printer,
  Download,
  Stethoscope,
  FileText,
  Columns2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';

const IMAGING_STUDIES_DATA = [
  {
    id: 'IMG-2026-0142',
    modality: 'Echocardiogram (2D Echo)',
    date: '16 Mar 2026',
    time: '11:30 AM',
    status: 'Completed',
    findingsFlag: 'Abnormal',
    flagCls: 'bg-rose-100 text-rose-700',
    iconBg: 'bg-purple-100 text-purple-600',
    lvef: '52%',
    keyFindings: [
      ['LVEF', '52 %'],
      ['LV Function', 'Mildly Reduced'],
      ['Regional Wall Motion', 'Inferior Wall Hypokinesia'],
      ['Valvular Status', 'Mild MR'],
      ['Pericardial Effusion', 'Not Seen'],
    ],
    finding: 'Mild LV systolic dysfunction (LVEF ~52%) with inferior wall hypokinesia. Mild MR.',
    viewType: 'echo',
  },
  {
    id: 'IMG-2026-0138',
    modality: 'ECG (12-Lead)',
    date: '14 Mar 2026',
    time: '09:45 AM',
    status: 'Completed',
    findingsFlag: 'Normal',
    flagCls: 'bg-sky-100 text-sky-700',
    iconBg: 'bg-rose-100 text-rose-600',
    lvef: 'HR 76 bpm',
    keyFindings: [
      ['Rhythm', 'Normal Sinus Rhythm'],
      ['Heart Rate', '76 bpm'],
      ['PR / QRS', '158 ms / 86 ms'],
      ['ST-T Segment', 'No acute ST elevation'],
      ['QTc Interval', '418 ms'],
    ],
    finding: 'Normal sinus rhythm at 76 bpm. No acute ischemic ST-T changes.',
    viewType: 'ecg',
  },
  {
    id: 'IMG-2026-0131',
    modality: 'CT Coronary Angiography',
    date: '10 Mar 2026',
    time: '02:15 PM',
    status: 'Completed',
    findingsFlag: 'Significant',
    flagCls: 'bg-rose-100 text-rose-700',
    iconBg: 'bg-blue-100 text-blue-600',
    lvef: 'Calcium 142',
    keyFindings: [
      ['LAD', 'Patent proximal stent'],
      ['LCX', 'Mild 30% non-calcified plaque'],
      ['RCA', 'Moderate 50% mid-segment narrowing'],
      ['Calcium Score', '142 Agatston units'],
      ['Aorta', 'Normal caliber'],
    ],
    finding: 'Patent LAD stent; moderate mid-RCA stenosis (50%). Recommend medical optimization.',
    viewType: 'ct',
  },
  {
    id: 'IMG-2026-0124',
    modality: 'Cardiac MRI',
    date: '02 Mar 2026',
    time: '04:00 PM',
    status: 'In Process',
    findingsFlag: '—',
    flagCls: 'bg-slate-100 text-slate-500',
    iconBg: 'bg-pink-100 text-pink-600',
    lvef: 'Pending',
    keyFindings: [
      ['Protocol', 'Late Gadolinium Enhancement (LGE)'],
      ['Viability', 'Awaiting radiologist sign-off'],
      ['Acquisition', 'Completed without contrast reaction'],
    ],
    finding: 'Scan acquired; final myocardial viability quantification in progress.',
    viewType: 'echo',
  },
  {
    id: 'IMG-2026-0119',
    modality: 'Chest X-Ray',
    date: '28 Feb 2026',
    time: '10:10 AM',
    status: 'Completed',
    findingsFlag: 'Normal',
    flagCls: 'bg-sky-100 text-sky-700',
    iconBg: 'bg-cyan-100 text-cyan-600',
    lvef: 'CTR 0.46',
    keyFindings: [
      ['Cardiothoracic Ratio', '0.46 (Normal)'],
      ['Lung Fields', 'Clear bilaterally'],
      ['Pleural Spaces', 'No effusion'],
      ['Mediastinum', 'Normal contour'],
    ],
    finding: 'Normal cardiothoracic ratio; clear lung fields with no pulmonary congestion.',
    viewType: 'ct',
  },
];

export default function Imaging() {
  const navigate = useNavigate();
  const { appointments, selectedPatientId, setSelectedPatientId } = useDashboard();
  const { openReportPreview, printReportNow, downloadReportPDF } = useReport();

  const [selectedPatient, setSelectedPatient] = useState(selectedPatientId || 'p3');
  const [patientSearch, setPatientSearch] = useState('');
  const [imgTab, setImgTab] = useState('Imaging Orders');
  const [testSearch, setTestSearch] = useState('');
  const [selectedStudyId, setSelectedStudyId] = useState(IMAGING_STUDIES_DATA[0].id);
  const [activeThumb, setActiveThumb] = useState(0);
  const [customStudies, setCustomStudies] = useState([]);
  const [showReqModal, setShowReqModal] = useState(false);
  const [reqForm, setReqForm] = useState({ modality: '2D Stress Echocardiogram' });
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

  const allStudies = [...customStudies, ...IMAGING_STUDIES_DATA];
  const filteredStudies = allStudies.filter((s) =>
    s.modality.toLowerCase().includes(testSearch.toLowerCase())
  );
  const activeStudy = allStudies.find((s) => s.id === selectedStudyId) || allStudies[0];

  const toReportStudy = (st) => ({
    id: st.id,
    patient: patient.name,
    modality: st.modality,
    date: `${st.date}, ${st.time}`,
    lvef: st.lvef,
    finding: st.finding,
    status: st.status === 'Completed' ? 'Reviewed' : 'Pending Review',
  });

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    const newStudy = {
      id: `IMG-2026-0${150 + customStudies.length}`,
      modality: reqForm.modality,
      date: '16 Mar 2026',
      time: '12:30 PM',
      status: 'In Process',
      findingsFlag: '—',
      flagCls: 'bg-slate-100 text-slate-500',
      iconBg: 'bg-sky-100 text-sky-600',
      lvef: 'Pending',
      keyFindings: [['Status', 'Scheduled & queued for imaging suite']],
      finding: `${reqForm.modality} ordered and awaiting acquisition.`,
      viewType: 'echo',
    };
    setCustomStudies((prev) => [newStudy, ...prev]);
    setSelectedStudyId(newStudy.id);
    setShowReqModal(false);
  };

  const IMAGING_THUMBNAILS = [
    { label: 'Echo A4C', src: '/images/imaging/echo-a4c.jpg' },
    { label: 'Color Doppler', src: '/images/imaging/doppler-color.jpg' },
    { label: '12-Lead ECG', src: '/images/imaging/ecg-12lead.jpg' },
    { label: 'Coronary Angio', src: '/images/imaging/coronary-angio.jpg' },
  ];

  const renderViewportGraphic = (study) => {
    const defaultSrc =
      study.viewType === 'ecg'
        ? '/images/imaging/ecg-12lead.jpg'
        : study.viewType === 'ct'
        ? '/images/imaging/coronary-angio.jpg'
        : '/images/imaging/echo-a4c.jpg';

    const src = activeThumb > 0 ? IMAGING_THUMBNAILS[activeThumb].src : defaultSrc;

    return (
      <img
        src={src}
        alt={study.modality}
        className="w-full h-48 object-cover rounded-lg border border-slate-800"
      />
    );
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-[22px] font-bold text-slate-900">Imaging</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage and review cardiac imaging studies (Echo, ECG, CT, MRI, X-Ray, etc.).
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
              { label: 'Total Imaging', val: `${14 + customStudies.length}`, bg: 'bg-[#F0F7FF] border-sky-100', iconBg: 'bg-sky-100 text-[#0284C7]', icon: Scan },
              { label: 'Completed', val: '12', bg: 'bg-[#F0FDF4] border-emerald-100', iconBg: 'bg-emerald-100 text-emerald-600', icon: CheckCircle2 },
              { label: 'In Process', val: `0${1 + customStudies.length}`, bg: 'bg-[#EEF2FF] border-indigo-100', iconBg: 'bg-indigo-100 text-indigo-600', icon: Clock },
              { label: 'Abnormal Findings', val: '03', bg: 'bg-[#FFF5F6] border-rose-100', iconBg: 'bg-rose-100 text-rose-600', icon: AlertTriangle },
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

          {/* 4 Inner Sub-Tabs + Search + Request Imaging */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: 'Imaging Orders', label: `Imaging Orders (${14 + customStudies.length})`, icon: Scan },
                { key: 'Reports & Findings', label: 'Reports & Findings', icon: FileText },
                { key: 'Image Viewer', label: 'Image Viewer', icon: Activity },
                { key: 'Compare Studies', label: 'Compare Studies', icon: Columns2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = imgTab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setImgTab(t.key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#DFF1FD] text-[#0284C7] shadow-2xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={testSearch}
                  onChange={(e) => setTestSearch(e.target.value)}
                  placeholder="Search imaging test..."
                  className="bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs w-44 focus:outline-none focus:border-[#0284C7] focus:bg-white"
                />
              </div>
              <button
                onClick={() => setShowReqModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D1FAE5] hover:bg-[#A7F3D0] text-[#047857] text-xs font-semibold shadow-2xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Request Imaging</span>
              </button>
            </div>
          </div>

          {/* SUB-TAB 1: IMAGING ORDERS */}
          {imgTab === 'Imaging Orders' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
              {/* Left 5 Cols: Imaging Table */}
              <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200/80 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-semibold">
                      <th className="py-2.5 px-2.5">#</th>
                      <th className="py-2.5 px-2">Imaging Test</th>
                      <th className="py-2.5 px-2">Order Date</th>
                      <th className="py-2.5 px-2">Status</th>
                      <th className="py-2.5 px-2">Findings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudies.map((st, idx) => {
                      const isSel = st.id === activeStudy.id;
                      return (
                        <tr
                          key={st.id}
                          onClick={() => {
                            setSelectedStudyId(st.id);
                            setActiveThumb(0);
                          }}
                          className={`cursor-pointer transition-colors ${
                            isSel ? 'bg-[#F0F9FF]' : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="py-3 px-2.5 text-slate-400 font-medium">{idx + 1}</td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${st.iconBg}`}>
                                <HeartPulse className="w-3.5 h-3.5" />
                              </span>
                              <span className="font-bold text-slate-800 leading-tight">{st.modality}</span>
                            </div>
                          </td>
                          <td className="py-3 px-2 text-slate-600 whitespace-nowrap text-[11px]">{st.date}</td>
                          <td className="py-3 px-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${
                                st.status === 'Completed'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {st.status}
                            </span>
                          </td>
                          <td className="py-3 px-2">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${st.flagCls}`}>
                              {st.findingsFlag}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Right 7 Cols: Selected Study Viewer & Key Findings */}
              <div className="xl:col-span-7 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0">
                      <HeartPulse className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{activeStudy.modality}</div>
                      <div className="text-[11px] text-slate-500">Report ID: {activeStudy.id}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                        activeStudy.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {activeStudy.status}
                    </span>
                    <div className="text-[10.5px] text-slate-400 mt-1">
                      {activeStudy.date}, {activeStudy.time}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
                  {/* Dark Ultrasound / ECG Viewport + Thumbnails */}
                  <div className="md:col-span-7 flex flex-col justify-between space-y-2.5">
                    <div className="rounded-xl bg-slate-950 p-3 border border-slate-800 relative overflow-hidden">
                      <div className="flex items-center justify-between text-[9.5px] text-slate-400 font-mono mb-1">
                        <span>Echo SS-1 • 50Hz</span>
                        <span>TIS0.6 MI 1.2</span>
                      </div>
                      {renderViewportGraphic(activeStudy)}
                      <div className="flex items-center justify-between text-[10px] text-cyan-400 font-mono mt-1">
                        <span>{activeStudy.lvef}</span>
                        <span>HR {patient.hr}</span>
                      </div>
                    </div>

                    {/* 4 Thumbnails */}
                    <div className="flex items-center justify-between gap-2">
                      <button
                        onClick={() => setActiveThumb((t) => Math.max(0, t - 1))}
                        className="p-1 text-slate-400 hover:text-slate-700"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-4 gap-2 flex-1">
                        {IMAGING_THUMBNAILS.map((thumb, idx) => (
                          <button
                            key={thumb.label}
                            onClick={() => setActiveThumb(idx)}
                            className={`h-11 rounded-lg overflow-hidden relative border-2 transition-all ${
                              activeThumb === idx ? 'border-[#0284C7] scale-105' : 'border-slate-700 opacity-75 hover:opacity-100'
                            }`}
                            title={thumb.label}
                          >
                            <img src={thumb.src} alt={thumb.label} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => setActiveThumb((t) => Math.min(3, t + 1))}
                        className="p-1 text-slate-400 hover:text-slate-700"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Key Findings + Impression + Report Actions */}
                  <div className="md:col-span-5 flex flex-col justify-between space-y-2.5">
                    <div className="bg-[#EEF6FD] rounded-xl p-3 border border-sky-100 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <FileText className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>Key Findings</span>
                      </div>
                      <div className="space-y-1 text-[10.5px]">
                        {activeStudy.keyFindings.map(([k, v]) => (
                          <div key={k} className="grid grid-cols-12 gap-1">
                            <span className="col-span-6 text-slate-600">{k}</span>
                            <span className="col-span-6 font-bold text-slate-900">: {v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#EEF9F2] rounded-xl p-3 border border-emerald-100 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                        <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Impression</span>
                      </div>
                      <p className="text-[10.5px] text-slate-700 leading-relaxed">{activeStudy.finding}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      <button
                        onClick={() =>
                          openReportPreview({
                            type: 'IMAGING_REPORT',
                            patient,
                            data: { study: toReportStudy(activeStudy) },
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#E0E7FF] hover:bg-[#C7D2FE] text-[#4338CA] text-[10.5px] font-semibold"
                      >
                        <Eye className="w-3 h-3" /> View
                      </button>
                      <button
                        onClick={() =>
                          printReportNow({
                            type: 'IMAGING_REPORT',
                            patient,
                            data: { study: toReportStudy(activeStudy) },
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#F3E8FF] hover:bg-[#E9D5FF] text-[#7E22CE] text-[10.5px] font-semibold"
                      >
                        <Printer className="w-3 h-3" /> Print
                      </button>
                      <button
                        onClick={() =>
                          downloadReportPDF({
                            type: 'IMAGING_REPORT',
                            patient,
                            data: { study: toReportStudy(activeStudy) },
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#D1FAE5] hover:bg-[#A7F3D0] text-[#047857] text-[10.5px] font-semibold"
                      >
                        <Download className="w-3 h-3" /> PDF
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: REPORTS & FINDINGS */}
          {imgTab === 'Reports & Findings' && (
            <div className="space-y-3">
              {filteredStudies.map((st) => (
                <div
                  key={st.id}
                  className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {st.modality} <span className="text-xs font-normal text-slate-400">({st.id})</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{st.finding}</p>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {st.date}, {st.time} • {st.lvef}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() =>
                        openReportPreview({
                          type: 'IMAGING_REPORT',
                          patient,
                          data: { study: toReportStudy(st) },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-[#DFF1FD] text-[#0284C7] text-xs font-semibold"
                    >
                      View Report
                    </button>
                    <button
                      onClick={() =>
                        downloadReportPDF({
                          type: 'IMAGING_REPORT',
                          patient,
                          data: { study: toReportStudy(st) },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold"
                    >
                      Download PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SUB-TAB 3: IMAGE VIEWER */}
          {imgTab === 'Image Viewer' && (
            <div className="bg-slate-950 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-cyan-400">
                <span className="font-bold">DICOM / TELEMETRY VIEWER — {activeStudy.modality}</span>
                <div className="flex items-center gap-3">
                  <span className="text-slate-300">{activeStudy.date}</span>
                  <button
                    onClick={() =>
                      openReportPreview({
                        type: 'IMAGING_REPORT',
                        patient,
                        data: { study: toReportStudy(activeStudy) },
                      })
                    }
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-semibold"
                  >
                    View Report
                  </button>
                </div>
              </div>

              <div className="w-full bg-black rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
                <img
                  src={
                    activeThumb > 0
                      ? IMAGING_THUMBNAILS[activeThumb].src
                      : activeStudy.viewType === 'ecg'
                      ? '/images/imaging/ecg-12lead.jpg'
                      : activeStudy.viewType === 'ct'
                      ? '/images/imaging/coronary-angio.jpg'
                      : '/images/imaging/echo-a4c.jpg'
                  }
                  alt={activeStudy.modality}
                  className="w-full h-[360px] sm:h-[440px] object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-300">{activeStudy.finding}</div>
                <div className="flex items-center gap-2 shrink-0">
                  {IMAGING_THUMBNAILS.map((thumb, idx) => (
                    <button
                      key={thumb.label}
                      onClick={() => setActiveThumb(idx)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                        activeThumb === idx
                          ? 'bg-[#0284C7] text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {thumb.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 4: COMPARE STUDIES */}
          {imgTab === 'Compare Studies' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-2">
                <div className="text-xs font-bold text-[#0284C7]">Current Study — 16 Mar 2026</div>
                <div className="text-sm font-bold text-slate-900">2D Echocardiogram</div>
                <div className="text-xs text-slate-600">LVEF: <strong>52%</strong> (Improved +6%)</div>
                <div className="text-xs text-slate-600">Wall Motion: Mild inferior hypokinesia</div>
              </div>
              <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-2">
                <div className="text-xs font-bold text-slate-500">Prior Study — 10 Jan 2026</div>
                <div className="text-sm font-bold text-slate-900">2D Echocardiogram (Pre-PCI)</div>
                <div className="text-xs text-slate-600">LVEF: <strong>46%</strong></div>
                <div className="text-xs text-slate-600">Wall Motion: Moderate anterior &amp; inferior hypokinesia</div>
              </div>
            </div>
          )}

          {notes.length > 0 && (
            <div className="bg-sky-50/70 rounded-xl p-3 border border-sky-100 text-xs space-y-1">
              <div className="font-bold text-sky-900">Imaging Notes</div>
              {notes.map((n, i) => (
                <div key={i} className="text-slate-700">• {n}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Request Imaging Modal */}
      {showReqModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Request Cardiac Imaging — {patient.name}</h3>
              <button onClick={() => setShowReqModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleRequestSubmit} className="space-y-3 text-xs">
              <select
                value={reqForm.modality}
                onChange={(e) => setReqForm({ modality: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>2D Stress Echocardiogram</option>
                <option>12-Lead Resting ECG</option>
                <option>CT Coronary Angiography</option>
                <option>Cardiac MRI</option>
                <option>Chest X-Ray (PA View)</option>
              </select>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold"
              >
                Submit Imaging Order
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
              <h3 className="text-sm font-bold text-slate-800">Add Imaging Note</h3>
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
                placeholder="Enter cardiologist imaging note..."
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
