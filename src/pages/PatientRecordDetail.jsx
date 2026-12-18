import { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  HeartPulse,
  ClipboardCheck,
  Info,
  Scan,
  ShieldCheck,
  TrendingUp,
  Stethoscope,
  Calendar,
  FlaskConical,
  FileText,
  Heart,
  Droplets,
  Pill,
  AlertTriangle,
  Clock,
  Send,
  Plus,
  X,
  ArrowLeft,
  User,
  MessageSquare,
  Eye,
  Download,
  Printer,
  Check,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';
import VitalDetailsModal from '../components/VitalDetailsModal';
import {
  LaboratoryModal,
  RadiologyModal,
  PrescriptionModal,
  VisitSummaryModal,
  HigherAlertsModal,
} from '../components/EmrDetailModals';

const ANTENATAL_STEPS = [
  { label: 'Early Heartbeat', week: '6W', icon: HeartPulse, done: true },
  { label: 'End of 1st Trimester', week: '12W', icon: ClipboardCheck, done: true },
  { label: 'Start of 2nd Trimester', week: '14W', icon: Info, done: true },
  { label: 'Fetal Echo / Anomaly Scan', week: '18W', icon: Scan, done: true },
  { label: 'Cardiac Viability Milestone', week: '24W', icon: ShieldCheck, done: true },
  { label: 'Growth & Cardio Monitoring', week: '32W', icon: TrendingUp, done: false },
  { label: 'Delivery Prep Phase', week: '36W', icon: Stethoscope, done: false },
];

const CONSULTATION_CARDS = [
  { date: '05 Jan 2026', title: 'Initial Consultation', sub: 'Routine checkup', badge: 'Completed', badgeCls: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-200', dotBg: 'bg-[#10B981]', icon: User },
  { date: '02 Feb 2026', title: 'Follow-up', sub: 'Progress reviewed', badge: 'Completed', badgeCls: 'bg-rose-50 text-rose-500', border: 'border-rose-200', dotBg: 'bg-[#EC4899]', icon: Heart },
  { date: '03 Mar 2026', title: 'Lab Test', sub: 'Lipids & Troponin', badge: 'Completed', badgeCls: 'bg-violet-50 text-violet-600', border: 'border-violet-200', dotBg: 'bg-[#7C3AED]', icon: FlaskConical },
  { date: '12 Mar 2026', title: 'Report Review', sub: 'Echo discussed', badge: 'Reviewed', badgeCls: 'bg-amber-50 text-amber-600', border: 'border-amber-200', dotBg: 'bg-[#F59E0B]', icon: FileText },
  { date: '16 Mar 2026', title: 'Treatment Plan', sub: 'Medication advised', badge: 'Active', badgeCls: 'bg-blue-50 text-blue-600', border: 'border-blue-200', dotBg: 'bg-[#2563EB]', icon: Pill },
  { date: '26 Mar 2026', title: 'Next Appointment', sub: 'Review visit', badge: 'Upcoming', badgeCls: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-200', dotBg: 'bg-[#16A34A]', icon: Scan },
];

export default function PatientRecordDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { appointments, selectedPatientId, setSelectedPatientId, alerts, setAlerts, addAlert } = useDashboard();
  const { openReportPreview, printReportNow, downloadReportPDF } = useReport();

  const backTo = location.state?.from || '/patients';
  const backLabel = location.state?.backLabel || 'Patient Records';

  const targetId = id || selectedPatientId || 'p1';
  const patient = appointments.find((a) => a.id === targetId) || appointments[0];
  const isPregnant = Boolean(patient.isPregnant && patient.gender === 'Female');
  const prefix = patient.gender === 'Female' ? 'Mrs.' : 'Mr.';

  // Interactive EMR State
  const [vitals, setVitals] = useState({
    bp: patient.bp || '136/86',
    hr: (patient.hr || '76').replace(' bpm', ''),
    weight: isPregnant ? '71.4' : '72.0',
    temp: isPregnant ? '28' : '98.6',
    bmi: isPregnant ? '27.9' : '23.4',
    spo2: isPregnant ? '+9.2' : '99',
  });

  const [labs, setLabs] = useState([
    { name: isPregnant ? 'Complete Blood Count (CBC)' : 'Troponin-I (hs-cTnI)', note: '0.018 ng/mL — Normal cardiac biomarker baseline.', checked: true },
    { name: 'Lipid Profile (LDL-C)', note: 'Measure LDL-C, HDL & triglycerides for cardiovascular risk.', checked: true },
    { name: 'NT-proBNP & HbA1c', note: 'Screen heart failure strain and 3-month glycaemic control.', checked: false },
  ]);

  const [radiology, setRadiology] = useState([
    { name: '12-Lead ECG', checked: true, src: '/images/imaging/ecg-12lead.jpg' },
    { name: '2D Echocardiogram', checked: true, src: '/images/imaging/echo-a4c.jpg' },
    { name: 'Coronary Angiography', checked: false, src: '/images/imaging/coronary-angio.jpg' },
  ]);

  const [rxMeds, setRxMeds] = useState(
    isPregnant
      ? [
          { drug: 'Labetalol', dose: '100 mg', freq: 'BD', duration: 'Continue', note: 'Pregnancy-safe beta-blocker' },
          { drug: 'Low-Dose Aspirin', dose: '75 mg', freq: 'OD', duration: 'Continue', note: 'Cardio-protective' },
          { drug: 'Iron + Calcium', dose: '1 tab', freq: 'OD', duration: 'Continue', note: 'Maternal support' },
        ]
      : [
          { drug: 'Atorvastatin', dose: '40 mg', freq: 'OD', duration: 'Continue', note: 'Plaque stabilization & LDL control' },
          { drug: 'Clopidogrel + Aspirin', dose: '75 mg', freq: 'OD', duration: '12 months', note: 'Antiplatelet therapy' },
          { drug: 'Metoprolol Succinate', dose: '25 mg', freq: 'BD', duration: 'Continue', note: 'Rate control & protection' },
        ]
  );

  const [careCheck, setCareCheck] = useState(
    isPregnant
      ? [
          { name: '1st Trimester', checked: true },
          { name: '2nd Trimester', checked: true },
          { name: '3rd Trimester', checked: false },
        ]
      : [
          { name: 'Influenza Vaccine', checked: true },
          { name: 'Pneumococcal (PCV)', checked: true },
          { name: 'Cardiac Rehab Program', checked: false },
        ]
  );

  const [assessment, setAssessment] = useState('');
  const [advice, setAdvice] = useState('');
  const [nextVisitText, setNextVisitText] = useState('26 Mar 2026 • Follow-up');
  const [moveToReferral, setMoveToReferral] = useState(false);

  // Modals: 'consultation' | 'vitals' | 'lab' | 'radiology' | 'prescription' | 'alert' | null
  const [activeModal, setActiveModal] = useState(null);
  const [newAlert, setNewAlert] = useState({ title: '', description: '', severity: 'high' });
  const [newLabName, setNewLabName] = useState('');
  const [newRadName, setNewRadName] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Nurse', text: 'Vitals updated and 12-lead ECG uploaded for review.' },
  ]);
  const [msgInput, setMsgInput] = useState('');
  const [savedToast, setSavedToast] = useState('');

  const showToast = (msg) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2600);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), sender: 'Dr. Smith', text: msgInput.trim() }]);
    setMsgInput('');
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (!newAlert.title.trim()) return;
    addAlert(newAlert);
    setNewAlert({ title: '', description: '', severity: 'high' });
    setActiveModal(null);
  };

  const handleSaveConsultation = () => {
    setActiveModal(null);
    showToast('Consultation saved to patient EMR record.');
  };

  const toPrescriptionMeds = () =>
    rxMeds.map((m) => ({
      name: m.drug,
      strength: m.dose,
      freq: m.freq,
      route: 'Oral',
      duration: m.duration,
      food: m.note || 'As directed',
    }));

  return (
    <div className="space-y-5">
      {/* Top Bar: Back + Toast + EMR Report */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            setSelectedPatientId(patient.id);
            navigate(backTo);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0284C7] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>

        {savedToast && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <Check className="w-3.5 h-3.5" />
            <span>{savedToast}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={() => openReportPreview({ type: 'PATIENT_OVERVIEW', patient })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview EMR Report</span>
          </button>
          <button
            onClick={() => downloadReportPDF({ type: 'PATIENT_OVERVIEW', patient })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Patient Header Card */}
      <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F1F5F9] flex items-center justify-center text-xl font-bold text-slate-700 shrink-0">
            {patient.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{patient.name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-1">
              <span>{patient.age} yrs – {patient.dob}</span>
              <span>MRN <strong className="text-slate-700">{patient.mrn}</strong></span>
              <span>Blood group <strong className="text-slate-700">{patient.bloodGroup}</strong></span>
              <span className="font-semibold text-slate-700">{patient.phone}</span>
            </div>
          </div>
        </div>

        {isPregnant ? (
          <div className="flex flex-wrap items-center gap-6 justify-between xl:justify-end">
            <div className="flex items-center gap-6 text-center">
              <div><div className="text-xl font-bold text-[#0F766E]">3</div><div className="text-[10px] font-semibold tracking-wider text-slate-400">GRAV</div></div>
              <div><div className="text-xl font-bold text-[#0F766E]">1</div><div className="text-[10px] font-semibold tracking-wider text-slate-400">PARA</div></div>
              <div><div className="text-xl font-bold text-[#0F766E]">1</div><div className="text-[10px] font-semibold tracking-wider text-slate-400">ABOR</div></div>
              <div><div className="text-xl font-bold text-[#0F766E]">1</div><div className="text-[10px] font-semibold tracking-wider text-slate-400">LIVING</div></div>
            </div>
            <div className="flex flex-col gap-1.5 items-end">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-100">• Pregnant – 28w 3d</span>
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-100">• Cardio-OB High-risk</span>
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-rose-100/70 text-rose-700">• Allergy: Penicillin</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-6 text-center">
            <div><div className="text-lg font-bold text-[#0F766E]">{patient.lvef}</div><div className="text-[10px] font-semibold tracking-wider text-slate-400">LVEF</div></div>
            <div><div className="text-lg font-bold text-[#0F766E]">{patient.nyha.replace('Class ', '')}</div><div className="text-[10px] font-semibold tracking-wider text-slate-400">NYHA</div></div>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#DFF1FD] text-[#0284C7]">• {patient.visit}</span>
          </div>
        )}
      </div>

      {/* Antenatal Timeline (Pregnant Female Only) */}
      {isPregnant && (
        <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <span className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">
              Antenatal &amp; Cardio-OB Timeline
            </span>
            <div className="text-xs text-slate-500 font-medium">
              LMP <strong className="text-slate-800">17 Dec 2024</strong> – EDD{' '}
              <strong className="text-slate-800">23 Sep 2025</strong> –{' '}
              <strong className="text-[#831843]">28w 3d</strong>
            </div>
          </div>
          <div className="relative pt-4 pb-2 overflow-x-auto">
            <div className="min-w-[720px] relative px-4">
              <div className="h-2.5 w-full rounded-full bg-[#EFECE6] relative overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-[#2E8B75] via-[#6D4C6B] to-[#8E2A5C]" style={{ width: '68%' }} />
              </div>
              <div className="absolute -top-3 left-[67%] -translate-x-1/2 flex flex-col items-center">
                <span className="bg-[#7C1D4B] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md shadow-xs">TODAY – 28w</span>
              </div>
              <div className="grid grid-cols-7 gap-2 -mt-4 relative z-10">
                {ANTENATAL_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.label} className="flex flex-col items-center text-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 shadow-xs mb-2 bg-white ${step.done ? 'border-[#2E8B75] text-[#2E8B75]' : 'border-amber-400 text-amber-500'}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-[11px] font-bold text-slate-800">{step.week}</div>
                      <div className="text-[10.5px] font-medium text-slate-500 leading-tight mt-0.5">{step.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Balanced 3-Column Clinical Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Clickable Vitals -> Clickable Laboratory -> Clickable Prescription */}
        <div className="lg:col-span-3 space-y-5">
          {/* VITALS - TODAY (Clickable -> Vitals & Trends Popup) */}
          <div
            onClick={() => setActiveModal('vitals')}
            title="Click to edit Vitals & view Trends"
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-[#7DD3FC]"
          >
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Vitals – Today</span>
              <span className="text-[10.5px] text-[#0284C7] font-semibold">Edit / Trends ›</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50/80 rounded-xl p-3">
                <div className="text-[10.5px] text-slate-500">Blood pressure</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">{vitals.bp}</div>
                <div className="text-[10px] text-slate-400">mmHg</div>
              </div>
              <div className="bg-slate-50/80 rounded-xl p-3">
                <div className="text-[10.5px] text-slate-500">{isPregnant ? 'Fetal heart rate' : 'Pulse / HR'}</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">
                  {vitals.hr} <span className="text-[10px] font-normal text-slate-400">bpm</span>
                </div>
              </div>
              <div className="bg-slate-50/80 rounded-xl p-3">
                <div className="text-[10.5px] text-slate-500">Weight</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">
                  {vitals.weight} <span className="text-[10px] font-normal text-slate-400">kg</span>
                </div>
              </div>
              <div className="bg-slate-50/80 rounded-xl p-3">
                <div className="text-[10.5px] text-slate-500">{isPregnant ? 'Fundal height' : 'Temperature'}</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">
                  {vitals.temp} <span className="text-[10px] font-normal text-slate-400">{isPregnant ? 'cm' : '°F'}</span>
                </div>
              </div>
              <div className="bg-slate-50/80 rounded-xl p-3">
                <div className="text-[10.5px] text-slate-500">BMI</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">{vitals.bmi}</div>
              </div>
              <div className="bg-slate-50/80 rounded-xl p-3">
                <div className="text-[10.5px] text-slate-500">{isPregnant ? 'Wt. gain' : 'SpO2'}</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">
                  {vitals.spo2} <span className="text-[10px] font-normal text-slate-400">{isPregnant ? 'kg' : '%'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* LABORATORY (Clickable -> Lab Popup) */}
          <div
            onClick={() => setActiveModal('lab')}
            title="Click to manage Laboratory tests"
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-[#7DD3FC]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Laboratory</h3>
              <span className="text-[10.5px] text-[#0284C7] font-semibold">Manage ›</span>
            </div>
            <div className="space-y-4">
              {labs.map((lab, idx) => (
                <div key={lab.name} className="flex items-start gap-3">
                  {idx === 0 ? (
                    <Droplets className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                  ) : idx === 1 ? (
                    <FlaskConical className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  ) : (
                    <FileText className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <div className="text-xs font-bold text-slate-800">{lab.name}</div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{lab.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PRESCRIPTION (Clickable -> Prescription Popup) */}
          <div
            onClick={() => setActiveModal('prescription')}
            title="Click to edit Prescription"
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-[#7DD3FC]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Prescription</h3>
              <span className="text-[10.5px] text-[#0284C7] font-semibold">Edit / Rx ›</span>
            </div>
            <div className="space-y-4">
              {rxMeds.map((m, idx) => (
                <div key={m.drug + idx} className="flex items-start gap-3">
                  <Pill className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      {m.drug} {m.dose} {m.freq}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{m.note || m.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: Clickable Today Consultation Form -> Consultation Timeline -> Next Appointment + Nurse Messenger */}
        <div className="lg:col-span-6 space-y-5">
          {/* TODAY CONSULTATION FORM (Clickable box + "Today's Consultation" button) */}
          <div
            onClick={() => setActiveModal('consultation')}
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-[#7DD3FC]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">
                Today Consultation Form
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal('consultation');
                }}
                className="px-3.5 py-1.5 rounded-full bg-[#38BDF8] hover:bg-[#0284C7] text-white text-[11px] font-semibold transition-colors shadow-2xs"
              >
                Today&apos;s Consultation
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400">Patient</div>
                  <div className="font-bold text-slate-800 truncate">{prefix} {patient.name}</div>
                  <div className="text-[9.5px] text-slate-400 truncate">UHID : {patient.uhid}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400">Doctor</div>
                  <div className="font-bold text-slate-800 truncate">Dr. Smith</div>
                  <div className="text-[9.5px] text-slate-400 truncate">MD, DM (Cardio)</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400">Appointments</div>
                  <div className="font-bold text-slate-800 truncate">{patient.time}</div>
                  <div className="text-[9.5px] text-slate-400 truncate">{patient.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <HeartPulse className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400">Consultation Type</div>
                  <div className="font-bold text-slate-800 truncate">{patient.visit}</div>
                  <div className="text-[9.5px] text-slate-400 truncate">OPD Consultation</div>
                </div>
              </div>
            </div>
          </div>

          {/* CONSULTATION TIMELINE */}
          <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 space-y-4">
            <div>
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Consultation Timeline</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Your consultation visiting history</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {CONSULTATION_CARDS.map((card) => (
                <div key={card.title} className={`rounded-2xl p-2.5 border ${card.border} text-center flex flex-col justify-between bg-white card-hover`}>
                  <div>
                    <div className="text-[9.5px] font-semibold text-slate-500">{card.date}</div>
                    <div className="text-[11.5px] font-bold text-slate-800 mt-1 leading-tight">{card.title}</div>
                    <div className="text-[9.5px] text-slate-400 mt-1">{card.sub}</div>
                  </div>
                  <div className="mt-2.5">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-semibold ${card.badgeCls}`}>{card.badge}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative flex items-center justify-around py-1">
              <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[1.5px] bg-slate-200 z-0" />
              {CONSULTATION_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className={`relative z-10 w-8 h-8 rounded-full ${card.dotBg} text-white flex items-center justify-center shadow-xs ring-4 ring-white`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
              <div className="bg-slate-50 rounded-xl p-2.5 flex items-center gap-2"><Calendar className="w-4 h-4 text-emerald-600 shrink-0" /><div><div className="text-xs font-bold text-slate-800">06</div><div className="text-[9.5px] text-slate-500">Total Visit</div></div></div>
              <div className="bg-slate-50 rounded-xl p-2.5 flex items-center gap-2"><Stethoscope className="w-4 h-4 text-rose-500 shrink-0" /><div><div className="text-xs font-bold text-slate-800">04</div><div className="text-[9.5px] text-slate-500">Doctor Consultation</div></div></div>
              <div className="bg-slate-50 rounded-xl p-2.5 flex items-center gap-2"><FlaskConical className="w-4 h-4 text-violet-600 shrink-0" /><div><div className="text-xs font-bold text-slate-800">{labs.length}</div><div className="text-[9.5px] text-slate-500">Lab Tests</div></div></div>
              <div className="bg-slate-50 rounded-xl p-2.5 flex items-center gap-2"><FileText className="w-4 h-4 text-amber-500 shrink-0" /><div><div className="text-xs font-bold text-slate-800">01</div><div className="text-[9.5px] text-slate-500">Report Reviewed</div></div></div>
              <div className="col-span-2 sm:col-span-1 bg-[#E6F9EE] rounded-xl p-2.5 flex items-center gap-1.5"><Heart className="w-4 h-4 text-emerald-600 shrink-0" /><span className="text-[9.5px] font-medium text-emerald-800 leading-tight">We are with you at every step of heart care</span></div>
            </div>
          </div>

          {/* NEXT APPOINTMENT + NURSE / TEAM MESSENGER */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover">
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-3">Next Appointment</h3>
              <div className="bg-[#EEF7F3] rounded-2xl p-8 text-center">
                <div className="text-xl font-bold text-slate-900">{nextVisitText}</div>
                <div className="text-xs text-slate-500 mt-1">Follow-up – 10:00 AM – Room 2</div>
                <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-semibold">• 2D Echo + Lipid recheck</span>
              </div>
            </div>

            <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col justify-between card-hover">
              <div>
                <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-3 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#0284C7]" /> Nurse &amp; Care Messenger
                </h3>
                <div className="bg-[#F5F7F9] rounded-2xl p-3 min-h-[120px] max-h-36 overflow-y-auto space-y-2 mb-3">
                  {messages.map((m) => (
                    <div key={m.id} className="bg-white rounded-xl px-3 py-2 text-xs text-slate-700 border border-slate-100 shadow-2xs">
                      <span className="font-bold text-[#0284C7]">{m.sender}: </span>{m.text}
                    </div>
                  ))}
                </div>
              </div>
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <input
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder="Message nurse or care team..."
                  className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#06B6D4] focus:bg-white"
                />
                <button type="submit" className="p-2 rounded-xl bg-[#0284C7] text-white hover:bg-[#0369A1] transition-colors">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Higher Alerts -> Visit Summary -> Clickable Radiology / Cardiac Imaging */}
        <div className="lg:col-span-3 space-y-5">
          <div
            onClick={() => setActiveModal('alert')}
            title="Click to manage Higher Alerts"
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-rose-200"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Higher Alerts</h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal('alert');
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#38BDF8] hover:bg-[#0284C7] text-white text-[11px] font-semibold transition-colors"
              >
                <Plus className="w-3 h-3" /> Add Alert
              </button>
            </div>
            <div className="space-y-2.5">
              {alerts.map((al) => (
                <div key={al.id} className={`p-3 rounded-xl border ${al.severity === 'high' ? 'bg-rose-50/80 border-rose-200' : 'bg-amber-50/80 border-amber-200'}`}>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    {al.severity === 'high' ? <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" /> : <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                    <span>{al.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{al.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            onClick={() => setActiveModal('visitSummary')}
            title="Click to open Visit Summary"
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-[#7DD3FC]"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Visit Summary</h3>
              <span className="text-[10.5px] text-[#0284C7] font-semibold">See details ›</span>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>{isPregnant ? 'FETAL & MATERNAL ECHO' : '12-LEAD ECG & ECHO'}</span>
                  <span className="text-slate-400 font-normal">16.03.2026</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {assessment || (isPregnant
                    ? 'Maternal LVEF 46% stable; fetal cardiac rhythm regular at 148 bpm.'
                    : 'Sinus rhythm 76 bpm, no acute ST-T changes; LVEF preserved.')}
                </p>
              </div>
            </div>
          </div>

          {/* RADIOLOGY / CARDIAC IMAGING (Clickable -> Radiology Popup) */}
          <div
            onClick={() => setActiveModal('radiology')}
            title="Click to open Radiology & Cardiac Imaging"
            className="bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 card-hover cursor-pointer hover:border-[#7DD3FC]"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Radiology / Cardiac Imaging</h3>
              <span className="text-[10.5px] text-[#0284C7] font-semibold">Open ›</span>
            </div>
            <div className="text-xs font-bold text-slate-800">Impression</div>
            <p className="text-[11px] text-slate-500 mt-1 mb-3 leading-relaxed">
              No acute ischemic abnormality. Advise lifestyle modification and lipid control.
            </p>
            <div className="grid grid-cols-3 gap-2 text-center">
              {radiology.slice(0, 3).map((item) => (
                <div key={item.name} className="group">
                  <div className="h-14 rounded-xl bg-slate-900 overflow-hidden border border-slate-700 group-hover:border-cyan-400 transition-colors">
                    <img src={item.src} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 font-medium truncate">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          1. TODAY'S CONSULTATION FORM MODAL (Matches Image 3)
         ===================================================================== */}
      {activeModal === 'consultation' && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl w-full max-w-[960px] max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-7 animate-card-expand">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Today&apos;s consultation form</h2>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400">
                  16 Mar 2026 &nbsp;•&nbsp; {patient.visit} &nbsp;•&nbsp; Visit #9
                </span>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
              {/* Left Main Form */}
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <div className="text-[10.5px] font-bold tracking-widest text-slate-400 uppercase mb-2">
                    Vitals Recorded Today
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <input value={vitals.bp} onChange={(e) => setVitals({ ...vitals, bp: e.target.value })} placeholder="BP (136/86)" className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0F766E]" />
                    <input value={vitals.weight} onChange={(e) => setVitals({ ...vitals, weight: e.target.value })} placeholder="Weight (kg)" className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0F766E]" />
                    <input value={vitals.hr} onChange={(e) => setVitals({ ...vitals, hr: e.target.value })} placeholder="HR (bpm)" className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0F766E]" />
                    <input value={vitals.spo2} onChange={(e) => setVitals({ ...vitals, spo2: e.target.value })} placeholder="SpO2 (%)" className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0F766E]" />
                  </div>
                </div>

                <div>
                  <div className="text-[10.5px] font-bold tracking-widest text-slate-400 uppercase mb-2">
                    Assessment / Diagnosis
                  </div>
                  <textarea
                    rows={3}
                    value={assessment}
                    onChange={(e) => setAssessment(e.target.value)}
                    placeholder="e.g. Stable CAD, BP controlled on current therapy, no exertional angina or dyspnea..."
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0F766E]"
                  />
                </div>

                <div>
                  <div className="text-[10.5px] font-bold tracking-widest text-slate-400 uppercase mb-2">
                    Medications Prescribed Today
                  </div>
                  <div className="grid grid-cols-12 gap-2 text-[9.5px] font-bold text-slate-400 uppercase px-1 mb-1">
                    <span className="col-span-4">Drug</span>
                    <span className="col-span-2">Dose</span>
                    <span className="col-span-3">Frequency</span>
                    <span className="col-span-3">Duration</span>
                  </div>
                  <div className="space-y-2">
                    {rxMeds.map((m, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2">
                        <input
                          value={m.drug}
                          onChange={(e) => {
                            const copy = [...rxMeds];
                            copy[idx].drug = e.target.value;
                            setRxMeds(copy);
                          }}
                          className="col-span-4 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                        />
                        <input
                          value={m.dose}
                          onChange={(e) => {
                            const copy = [...rxMeds];
                            copy[idx].dose = e.target.value;
                            setRxMeds(copy);
                          }}
                          className="col-span-2 border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-800"
                        />
                        <input
                          value={m.freq}
                          onChange={(e) => {
                            const copy = [...rxMeds];
                            copy[idx].freq = e.target.value;
                            setRxMeds(copy);
                          }}
                          className="col-span-3 border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-800"
                        />
                        <input
                          value={m.duration}
                          onChange={(e) => {
                            const copy = [...rxMeds];
                            copy[idx].duration = e.target.value;
                            setRxMeds(copy);
                          }}
                          className="col-span-3 border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-800"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <button
                      type="button"
                      onClick={() => setRxMeds([...rxMeds, { drug: 'New Medicine', dose: '10 mg', freq: 'OD', duration: '30 days', note: 'As directed' }])}
                      className="px-3 py-1.5 rounded-lg bg-[#E6F4F1] text-[#0F766E] text-xs font-semibold hover:bg-[#CCEBE4]"
                    >
                      + Add medication
                    </button>
                    <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                      <input type="checkbox" checked={moveToReferral} onChange={(e) => setMoveToReferral(e.target.checked)} className="rounded border-slate-300" />
                      <span>Move to Referral</span>
                    </label>
                  </div>
                </div>

                <div>
                  <div className="text-[10.5px] font-bold tracking-widest text-slate-400 uppercase mb-2">
                    Advice / Notes
                  </div>
                  <textarea
                    rows={2}
                    value={advice}
                    onChange={(e) => setAdvice(e.target.value)}
                    placeholder="Low-sodium diet, warning signs, cardiac rehab, follow-up instructions..."
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0F766E]"
                  />
                </div>

                <div>
                  <div className="text-[10.5px] font-bold tracking-widest text-slate-400 uppercase mb-2">
                    Next Visit
                  </div>
                  <input
                    value={nextVisitText}
                    onChange={(e) => setNextVisitText(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>

              {/* Right Sidebar: Lab + Radiology + Care + Save/Print Rx */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                <div className="bg-[#F5F7F6] rounded-2xl p-4 space-y-5 border border-slate-100">
                  <div>
                    <div className="text-[10.5px] font-bold tracking-widest text-slate-500 uppercase mb-2.5">Laboratory</div>
                    <div className="space-y-2 text-xs">
                      {labs.map((l, i) => (
                        <label key={l.name} className="flex items-center gap-2.5 cursor-pointer py-0.5 border-b border-dashed border-slate-200 pb-1.5">
                          <input
                            type="checkbox"
                            checked={l.checked}
                            onChange={() => {
                              const copy = [...labs];
                              copy[i].checked = !copy[i].checked;
                              setLabs(copy);
                            }}
                            className="accent-[#0F766E] w-4 h-4 rounded"
                          />
                          <span className="text-slate-700 font-medium">{l.name}</span>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-1.5 mt-2.5">
                      <input
                        value={newLabName}
                        onChange={(e) => setNewLabName(e.target.value)}
                        placeholder="Add test..."
                        className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-[11px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newLabName.trim()) return;
                          setLabs([...labs, { name: newLabName.trim(), note: 'Ordered in consultation.', checked: true }]);
                          setNewLabName('');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#E6F4F1] text-[#0F766E] text-[11px] font-semibold"
                      >
                        + Add test
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10.5px] font-bold tracking-widest text-slate-500 uppercase mb-2.5">Radiology</div>
                    <div className="space-y-2 text-xs">
                      {radiology.map((r, i) => (
                        <label key={r.name} className="flex items-center gap-2.5 cursor-pointer py-0.5 border-b border-dashed border-slate-200 pb-1.5">
                          <input
                            type="checkbox"
                            checked={r.checked}
                            onChange={() => {
                              const copy = [...radiology];
                              copy[i].checked = !copy[i].checked;
                              setRadiology(copy);
                            }}
                            className="accent-[#0F766E] w-4 h-4 rounded"
                          />
                          <span className="text-slate-700 font-medium">{r.name}</span>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-1.5 mt-2.5">
                      <input
                        value={newRadName}
                        onChange={(e) => setNewRadName(e.target.value)}
                        placeholder="Add scan..."
                        className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-[11px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newRadName.trim()) return;
                          setRadiology([...radiology, { name: newRadName.trim(), checked: true, src: '/images/imaging/echo-a4c.jpg' }]);
                          setNewRadName('');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#E6F4F1] text-[#0F766E] text-[11px] font-semibold"
                      >
                        + Add Radiology
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10.5px] font-bold tracking-widest text-slate-500 uppercase mb-2.5">
                      {isPregnant ? 'Trimester / Vaccine' : 'Preventive Care'}
                    </div>
                    <div className="space-y-2 text-xs">
                      {careCheck.map((c, i) => (
                        <label key={c.name} className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={c.checked}
                            onChange={() => {
                              const copy = [...careCheck];
                              copy[i].checked = !copy[i].checked;
                              setCareCheck(copy);
                            }}
                            className="accent-[#0F766E] w-4 h-4 rounded"
                          />
                          <span className="text-slate-700 font-medium">{c.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={handleSaveConsultation}
                    className="flex-1 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white text-xs font-bold shadow-xs"
                  >
                    Save to record
                  </button>
                  <button
                    onClick={() =>
                      printReportNow({
                        type: 'PRESCRIPTION_REPORT',
                        patient,
                        data: {
                          medications: toPrescriptionMeds(),
                          instructions: advice || 'Continue prescribed medications and monitor BP daily.',
                          followUpDate: nextVisitText,
                        },
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
                  >
                    Print Rx
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          2. VITAL DETAILS POPUP MODAL (Matches Video Recording)
         ===================================================================== */}
      {activeModal === 'vitals' && (
        <VitalDetailsModal
          patient={patient}
          vitals={vitals}
          isPregnant={isPregnant}
          onClose={() => setActiveModal(null)}
          onOpenReport={() => {
            setActiveModal(null);
            openReportPreview({ type: 'VITALS_TRENDS', patient });
          }}
        />
      )}

      {/* =====================================================================
          3. LABORATORY TEST POPUP MODAL (Image 1)
         ===================================================================== */}
      {activeModal === 'lab' && (
        <LaboratoryModal
          patient={patient}
          onClose={() => setActiveModal(null)}
          onOpenReport={() => {
            setActiveModal(null);
            openReportPreview({
              type: 'LAB_REPORT',
              patient,
              data: {
                tests: labs.map((l, i) => ({
                  id: `LAB-${101 + i}`,
                  patient: patient.name,
                  uhid: patient.uhid,
                  test: l.name,
                  category: 'Cardiology Lab',
                  result: l.note,
                  range: 'Lab Reference',
                  status: 'Completed',
                  date: '16 Mar 2026',
                })),
              },
            });
          }}
        />
      )}

      {/* =====================================================================
          6. VISIT SUMMARY POPUP MODAL (Image 3)
         ===================================================================== */}
      {activeModal === 'visitSummary' && (
        <VisitSummaryModal
          patient={patient}
          vitals={vitals}
          assessment={assessment}
          onClose={() => setActiveModal(null)}
          onPrint={() =>
            printReportNow({
              type: 'CLINICAL_JOURNEY',
              patient,
            })
          }
        />
      )}

      {/* =====================================================================
          4. RADIOLOGY / CARDIAC IMAGING POPUP MODAL (BloomLife Unified Style)
         ===================================================================== */}
      {activeModal === 'radiology' && (
        <RadiologyModal
          patient={patient}
          radiology={radiology}
          onClose={() => setActiveModal(null)}
          onPrint={() =>
            printReportNow({
              type: 'IMAGING_REPORT',
              patient,
              data: {
                study: {
                  id: 'IMG-0142',
                  patient: patient.name,
                  modality: '2D Echocardiogram & 12-Lead ECG',
                  date: '16 Mar 2026',
                  lvef: patient.lvef,
                  finding: 'Sinus rhythm; preserved LVEF.',
                  status: 'Reviewed',
                },
              },
            })
          }
        />
      )}

      {/* =====================================================================
          5. PRESCRIPTION POPUP MODAL (BloomLife Unified Style)
         ===================================================================== */}
      {activeModal === 'prescription' && (
        <PrescriptionModal
          patient={patient}
          rxMeds={rxMeds}
          onClose={() => setActiveModal(null)}
          onPrint={() =>
            printReportNow({
              type: 'PRESCRIPTION_REPORT',
              patient,
              data: { medications: toPrescriptionMeds() },
            })
          }
        />
      )}

      {/* =====================================================================
          7. HIGHER ALERTS MODAL (Image 4)
         ===================================================================== */}
      {activeModal === 'alert' && (
        <HigherAlertsModal
          patient={patient}
          alerts={alerts}
          setAlerts={setAlerts}
          onAddAlert={addAlert}
          onClose={() => setActiveModal(null)}
          onPrint={() =>
            printReportNow({
              type: 'PATIENT_OVERVIEW',
              patient,
            })
          }
        />
      )}
    </div>
  );
}
