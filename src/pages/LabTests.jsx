import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FlaskConical,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Calendar,
  Eye,
  Printer,
  Download,
  FileText,
  TrendingUp,
  History,
  Stethoscope,
  X,
  BarChart3,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';

const LAB_ORDERS_BY_DEFAULT = [
  {
    id: 'LAB-101',
    test: 'Complete Blood Count (CBC)',
    category: 'Hematology',
    specimen: 'EDTA Whole Blood',
    orderDate: '16 Mar 2026',
    sampleDate: '16 Mar 2026',
    status: 'Completed',
    result: 'Abnormal',
    resCls: 'bg-rose-100 text-rose-700',
    iconCls: 'bg-purple-100 text-purple-600',
    range: 'Hb 13.5–17.5 g/dL | WBC 4.0–11.0',
    value: 'Hb 12.1 g/dL (Low), WBC 8.4',
    params: [
      { name: 'Hemoglobin', val: '12.1 g/dL', range: '13.5 – 17.5 g/dL', flag: 'Low' },
      { name: 'WBC Count', val: '8,400 /µL', range: '4,000 – 11,000 /µL', flag: 'Normal' },
      { name: 'Platelets', val: '245,000 /µL', range: '150,000 – 450,000 /µL', flag: 'Normal' },
    ],
  },
  {
    id: 'LAB-102',
    test: 'Lipid Profile',
    category: 'Lipid Panel',
    specimen: 'Fasting Serum',
    orderDate: '16 Mar 2026',
    sampleDate: '16 Mar 2026',
    status: 'Completed',
    result: 'High',
    resCls: 'bg-rose-100 text-rose-700',
    iconCls: 'bg-indigo-100 text-indigo-600',
    range: 'Total < 200 | LDL < 70 mg/dL',
    value: 'TC 248 | LDL 168 mg/dL',
    params: [
      { name: 'Total Cholesterol', val: '248 mg/dL', range: '< 200 mg/dL', flag: 'High' },
      { name: 'LDL Cholesterol', val: '168 mg/dL', range: '< 70 mg/dL (CAD)', flag: 'High' },
      { name: 'HDL Cholesterol', val: '42 mg/dL', range: '> 40 mg/dL', flag: 'Normal' },
      { name: 'Triglycerides', val: '180 mg/dL', range: '< 150 mg/dL', flag: 'High' },
    ],
  },
  {
    id: 'LAB-103',
    test: 'Renal Function Test (RFT)',
    category: 'Renal / Electrolytes',
    specimen: 'Serum',
    orderDate: '14 Mar 2026',
    sampleDate: '14 Mar 2026',
    status: 'Completed',
    result: 'Normal',
    resCls: 'bg-sky-100 text-sky-700',
    iconCls: 'bg-sky-100 text-sky-600',
    range: 'Creatinine 0.7–1.3 mg/dL',
    value: 'Creatinine 0.96 mg/dL, K+ 4.3',
    params: [
      { name: 'Serum Creatinine', val: '0.96 mg/dL', range: '0.7 – 1.3 mg/dL', flag: 'Normal' },
      { name: 'Blood Urea', val: '24 mg/dL', range: '15 – 40 mg/dL', flag: 'Normal' },
      { name: 'Serum Potassium (K+)', val: '4.3 mEq/L', range: '3.5 – 5.1 mEq/L', flag: 'Normal' },
    ],
  },
  {
    id: 'LAB-104',
    test: 'Liver Function Test (LFT)',
    category: 'Hepatic Panel',
    specimen: 'Serum',
    orderDate: '14 Mar 2026',
    sampleDate: '14 Mar 2026',
    status: 'Completed',
    result: 'Normal',
    resCls: 'bg-sky-100 text-sky-700',
    iconCls: 'bg-amber-100 text-amber-600',
    range: 'ALT 7–56 U/L | AST 10–40 U/L',
    value: 'ALT 28 U/L, AST 26 U/L',
    params: [
      { name: 'ALT (SGPT)', val: '28 U/L', range: '7 – 56 U/L', flag: 'Normal' },
      { name: 'AST (SGOT)', val: '26 U/L', range: '10 – 40 U/L', flag: 'Normal' },
      { name: 'Total Bilirubin', val: '0.8 mg/dL', range: '0.2 – 1.2 mg/dL', flag: 'Normal' },
    ],
  },
  {
    id: 'LAB-105',
    test: 'Blood Glucose (FBS/PPBS)',
    category: 'Metabolic',
    specimen: 'Fluoride Plasma',
    orderDate: '12 Mar 2026',
    sampleDate: '12 Mar 2026',
    status: 'Completed',
    result: 'High',
    resCls: 'bg-rose-100 text-rose-700',
    iconCls: 'bg-orange-100 text-orange-600',
    range: 'FBS 70–99 | PPBS < 140 mg/dL',
    value: 'FBS 134 | PPBS 188 mg/dL',
    params: [
      { name: 'Fasting Blood Sugar', val: '134 mg/dL', range: '70 – 99 mg/dL', flag: 'High' },
      { name: 'Post-Prandial (PPBS)', val: '188 mg/dL', range: '< 140 mg/dL', flag: 'High' },
    ],
  },
  {
    id: 'LAB-106',
    test: 'High-Sensitivity Troponin-I',
    category: 'Cardiac Biomarker',
    specimen: 'Serum',
    orderDate: '16 Mar 2026',
    sampleDate: '16 Mar 2026',
    status: 'In Process',
    result: 'Pending',
    resCls: 'bg-amber-100 text-amber-700',
    iconCls: 'bg-rose-100 text-rose-600',
    range: '< 0.040 ng/mL',
    value: 'Processing',
    params: [
      { name: 'hs-Troponin I', val: 'Processing', range: '< 0.040 ng/mL', flag: 'Pending' },
    ],
  },
];

export default function LabTests() {
  const navigate = useNavigate();
  const { appointments, selectedPatientId, setSelectedPatientId, addLabTest } = useDashboard();
  const { openReportPreview, printReportNow, downloadReportPDF } = useReport();

  const [selectedId, setSelectedId] = useState(selectedPatientId || 'p3');
  const [patientSearch, setPatientSearch] = useState('');
  const [labTab, setLabTab] = useState('Lab Orders');
  const [statusFilter, setStatusFilter] = useState('All');
  const [testSearch, setTestSearch] = useState('');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [labNotes, setLabNotes] = useState([]);
  const [noteInput, setNoteInput] = useState('');
  const [customOrders, setCustomOrders] = useState([]);
  const [orderForm, setOrderForm] = useState({
    test: 'NT-proBNP',
    category: 'Heart Failure',
    specimen: 'EDTA Plasma',
  });

  const filteredPatients = appointments.filter(
    (p) =>
      p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.uhid.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const selected = appointments.find((p) => p.id === selectedId) || appointments[2] || appointments[0];
  const prefix = selected.gender === 'Female' ? 'Mrs.' : 'Mr.';

  const allOrders = [...customOrders, ...LAB_ORDERS_BY_DEFAULT];

  const filteredOrders = allOrders.filter((ord) => {
    const matchSearch =
      ord.test.toLowerCase().includes(testSearch.toLowerCase()) ||
      ord.category.toLowerCase().includes(testSearch.toLowerCase());
    const matchStatus =
      statusFilter === 'All' ||
      ord.status === statusFilter ||
      (statusFilter === 'Abnormal' && (ord.result === 'Abnormal' || ord.result === 'High'));
    return matchSearch && matchStatus;
  });

  const toReportTest = (ord) => ({
    id: ord.id,
    patient: selected.name,
    uhid: selected.uhid,
    test: ord.test,
    category: ord.category,
    result: ord.value,
    range: ord.range,
    status: ord.result,
    date: ord.sampleDate,
  });

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    const newOrder = {
      id: `LAB-${110 + customOrders.length}`,
      test: orderForm.test,
      category: orderForm.category,
      specimen: orderForm.specimen,
      orderDate: '16 Mar 2026',
      sampleDate: '16 Mar 2026',
      status: 'In Process',
      result: 'Pending',
      resCls: 'bg-amber-100 text-amber-700',
      iconCls: 'bg-sky-100 text-sky-600',
      range: 'Lab Reference',
      value: 'Pending',
      params: [{ name: orderForm.test, val: 'Pending', range: 'Lab Reference', flag: 'Pending' }],
    };
    setCustomOrders((prev) => [newOrder, ...prev]);
    addLabTest(toReportTest(newOrder));
    setShowOrderModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-[22px] font-bold text-slate-900">Lab Tests</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Order, track and review laboratory investigations.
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
              const isSelected = p.id === selected.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedId(p.id);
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
                src={selected.avatar}
                alt={selected.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-100 shrink-0"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {prefix} {selected.name}
                </h2>
                <div className="text-xs text-slate-500 mt-0.5">
                  UHID: <strong className="text-slate-700">{selected.uhid}</strong> &nbsp;|&nbsp;{' '}
                  {selected.age} Years, {selected.gender}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-semibold">
                    {selected.visit}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-semibold">
                    Hypertension
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    LVEF {selected.lvef}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => navigate(`/patient-records/${selected.id}`)}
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
              <button
                onClick={() =>
                  openReportPreview({
                    type: 'LAB_REPORT',
                    patient: selected,
                    data: { tests: filteredOrders.map(toReportTest) },
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Combined Report</span>
              </button>
            </div>
          </div>

          {/* 4 Pastel Summary KPI Cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            {[
              { label: 'Total Lab Tests', val: `${28 + customOrders.length}`, bg: 'bg-[#F0F7FF] border-sky-100', iconBg: 'bg-sky-100 text-[#0284C7]', icon: FlaskConical },
              { label: 'Completed', val: '22', bg: 'bg-[#F0FDF4] border-emerald-100', iconBg: 'bg-emerald-100 text-emerald-600', icon: CheckCircle2 },
              { label: 'In Process', val: `0${3 + customOrders.length}`, bg: 'bg-[#F5F3FF] border-purple-100', iconBg: 'bg-purple-100 text-purple-600', icon: Clock },
              { label: 'Abnormal Results', val: '05', bg: 'bg-[#FFF5F6] border-rose-100', iconBg: 'bg-rose-100 text-rose-600', icon: AlertTriangle },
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

          {/* 4 Inner Sub-Tabs + Search + Request Lab Test */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: 'Lab Orders', label: `Lab Orders (${28 + customOrders.length})`, icon: FlaskConical },
                { key: 'Results & Reports', label: 'Results & Reports', icon: FileText },
                { key: 'Lab History', label: 'Lab History', icon: History },
                { key: 'Trends', label: 'Trends', icon: TrendingUp },
              ].map((t) => {
                const Icon = t.icon;
                const active = labTab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setLabTab(t.key)}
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
                  placeholder="Search test or profile..."
                  className="bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs w-44 focus:outline-none focus:border-[#0284C7] focus:bg-white"
                />
              </div>
              <button
                onClick={() => setShowOrderModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D1FAE5] hover:bg-[#A7F3D0] text-[#047857] text-xs font-semibold shadow-2xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Request Lab Test</span>
              </button>
            </div>
          </div>

          {/* SUB-TAB 1: LAB ORDERS */}
          {labTab === 'Lab Orders' && (
            <div className="space-y-4">
              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { key: 'All', label: `All (${28 + customOrders.length})` },
                  { key: 'Completed', label: 'Completed (22)' },
                  { key: 'In Process', label: `In Process (${3 + customOrders.length})` },
                  { key: 'Abnormal', label: 'Abnormal (5)' },
                  { key: 'Pending', label: 'Pending (0)' },
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setStatusFilter(f.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      statusFilter === f.key
                        ? 'bg-[#DFF1FD] text-[#0284C7] border border-[#BAE6FD]'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Lab Orders Table */}
              <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200/80">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-semibold">
                      <th className="py-3 px-3">#</th>
                      <th className="py-3 px-3">Test / Profile</th>
                      <th className="py-3 px-3">Order Date</th>
                      <th className="py-3 px-3">Sample Date</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Result</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredOrders.map((ord, idx) => (
                      <tr key={ord.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-3 text-slate-400 font-medium">{idx + 1}</td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2.5">
                            <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${ord.iconCls}`}>
                              <FlaskConical className="w-3.5 h-3.5" />
                            </span>
                            <div>
                              <div className="font-bold text-slate-800">{ord.test}</div>
                              <div className="text-[10.5px] text-slate-400">{ord.category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">{ord.orderDate}</td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">{ord.sampleDate}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                              ord.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${ord.resCls}`}>
                            {ord.result}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right whitespace-nowrap">
                          <button
                            onClick={() =>
                              openReportPreview({
                                type: 'LAB_REPORT',
                                patient: selected,
                                data: { tests: [toReportTest(ord)] },
                              })
                            }
                            className="p-1.5 rounded-lg bg-[#E0F2FE] text-[#0284C7] mr-1 inline-flex hover:bg-[#BAE6FD]"
                            title="View Lab Report"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              printReportNow({
                                type: 'LAB_REPORT',
                                patient: selected,
                                data: { tests: [toReportTest(ord)] },
                              })
                            }
                            className="p-1.5 rounded-lg bg-slate-100 text-slate-600 mr-1 inline-flex hover:bg-slate-200"
                            title="Print Lab Report"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadReportPDF({
                                type: 'LAB_REPORT',
                                patient: selected,
                                data: { tests: [toReportTest(ord)] },
                              })
                            }
                            className="p-1.5 rounded-lg bg-slate-100 text-slate-600 inline-flex hover:bg-slate-200"
                            title="Download Lab PDF"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bottom 2 Cards: Recent Lab Trends + Last Lab Report */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                {/* Recent Lab Trends */}
                <div className="xl:col-span-5 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-[#0284C7]" /> Recent Lab Trends
                    </span>
                    <div className="flex items-center gap-2.5 text-[10px] font-semibold text-slate-600">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#0284C7]" /> Total Chol</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#7C3AED]" /> LDL</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#16A34A]" /> HDL</span>
                    </div>
                  </div>
                  <svg viewBox="0 0 320 115" className="w-full h-28">
                    {[20, 45, 70, 95].map((y) => (
                      <line key={y} x1="25" y1={y} x2="305" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                    ))}
                    <text x="4" y="23" fontSize="8" fill="#94A3B8">300</text>
                    <text x="4" y="48" fontSize="8" fill="#94A3B8">200</text>
                    <text x="4" y="73" fontSize="8" fill="#94A3B8">100</text>
                    <text x="10" y="98" fontSize="8" fill="#94A3B8">0</text>
                    <path d="M35,28 L100,32 L165,36 L230,42 L295,38" fill="none" stroke="#0284C7" strokeWidth="2" />
                    <path d="M35,54 L100,58 L165,60 L230,66 L295,62" fill="none" stroke="#7C3AED" strokeWidth="2" />
                    <path d="M35,84 L100,83 L165,83 L230,82 L295,82" fill="none" stroke="#16A34A" strokeWidth="2" />
                    {["Aug '25", "Sep '25", "Oct '25", "Nov '25", "Dec '25"].map((m, i) => (
                      <text key={m} x={35 + i * 65} y="110" fontSize="8" fill="#64748B" textAnchor="middle">
                        {m}
                      </text>
                    ))}
                  </svg>
                </div>

                {/* Last Lab Report - Lipid Profile */}
                <div className="xl:col-span-7 bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 flex flex-col justify-between space-y-3 card-hover">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        Last Lab Report – Lipid Profile
                      </div>
                      <div className="text-[11px] text-slate-400">16 Mar 2026</div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10.5px] font-semibold">
                      High
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-white rounded-xl p-3 border border-slate-100">
                    <div>
                      <div className="text-[10px] text-slate-500">Total Cholesterol</div>
                      <div className="text-xs font-extrabold text-slate-900 mt-0.5">
                        248 mg/dL <span className="text-rose-600 text-[10px]">↑ High</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500">LDL</div>
                      <div className="text-xs font-extrabold text-slate-900 mt-0.5">
                        168 mg/dL <span className="text-rose-600 text-[10px]">↑ High</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500">HDL</div>
                      <div className="text-xs font-extrabold text-slate-900 mt-0.5">
                        42 mg/dL <span className="text-emerald-600 text-[10px]">✓ Normal</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500">Triglycerides</div>
                      <div className="text-xs font-extrabold text-slate-900 mt-0.5">
                        180 mg/dL <span className="text-rose-600 text-[10px]">↑ High</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl px-3 py-2 border border-slate-100 text-[11px] text-slate-700">
                    <strong>Interpretation:</strong> Elevated total cholesterol and LDL. Continue lipid-lowering therapy and monitor.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: RESULTS & REPORTS */}
          {labTab === 'Results & Reports' && (
            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <div key={ord.id} className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">{ord.test}</div>
                      <div className="text-[11px] text-slate-500">
                        {ord.id} • Specimen: {ord.specimen} • Collected: {ord.sampleDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          openReportPreview({
                            type: 'LAB_REPORT',
                            patient: selected,
                            data: { tests: [toReportTest(ord)] },
                          })
                        }
                        className="px-3 py-1.5 rounded-xl bg-[#E0F2FE] text-[#0284C7] text-xs font-semibold"
                      >
                        View Report
                      </button>
                      <button
                        onClick={() =>
                          downloadReportPDF({
                            type: 'LAB_REPORT',
                            patient: selected,
                            data: { tests: [toReportTest(ord)] },
                          })
                        }
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold"
                      >
                        Download PDF
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold">
                          <th className="py-2 px-3">Parameter</th>
                          <th className="py-2 px-3">Result</th>
                          <th className="py-2 px-3">Reference Range</th>
                          <th className="py-2 px-3">Flag</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {ord.params.map((pm) => (
                          <tr key={pm.name}>
                            <td className="py-2 px-3 font-semibold text-slate-800">{pm.name}</td>
                            <td className="py-2 px-3 font-bold text-slate-900">{pm.val}</td>
                            <td className="py-2 px-3 text-slate-500">{pm.range}</td>
                            <td className="py-2 px-3">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                  pm.flag === 'Normal'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : pm.flag === 'Pending'
                                    ? 'bg-amber-100 text-amber-700'
                                    : 'bg-rose-100 text-rose-700'
                                }`}
                              >
                                {pm.flag}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SUB-TAB 3: LAB HISTORY */}
          {labTab === 'Lab History' && (
            <div className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-2.5">
              {allOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-xl p-3.5 border border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#FFEDD5] text-[#C2410C] font-bold">
                      {ord.orderDate}
                    </span>
                    <div>
                      <div className="font-bold text-slate-800">{ord.test}</div>
                      <div className="text-slate-500">
                        {ord.specimen} • Result: {ord.value}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      openReportPreview({
                        type: 'LAB_REPORT',
                        patient: selected,
                        data: { tests: [toReportTest(ord)] },
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#E0F2FE] text-[#0284C7] font-semibold"
                  >
                    View Report
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* SUB-TAB 4: TRENDS */}
          {labTab === 'Trends' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: 'LDL Cholesterol', current: '168 mg/dL', target: '< 70 mg/dL', trend: '↓ -12 mg/dL vs Oct 2025' },
                { title: 'HbA1c', current: '6.8 %', target: '< 6.5 %', trend: '↓ -0.4% vs Aug 2025' },
                { title: 'Serum Creatinine', current: '0.96 mg/dL', target: '0.7–1.3 mg/dL', trend: 'Stable renal function' },
              ].map((card) => (
                <div key={card.title} className="bg-[#FAFBFD] rounded-2xl p-4 border border-slate-100 space-y-2 card-hover">
                  <div className="text-xs font-bold text-slate-500">{card.title}</div>
                  <div className="text-2xl font-extrabold text-slate-900">{card.current}</div>
                  <div className="text-[11px] text-slate-500">Target: {card.target}</div>
                  <div className="text-[11px] font-semibold text-emerald-600">{card.trend}</div>
                </div>
              ))}
            </div>
          )}

          {labNotes.length > 0 && (
            <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-100 text-xs space-y-1">
              <div className="font-bold text-amber-800">Doctor Lab Notes</div>
              {labNotes.map((n, i) => (
                <div key={i} className="text-slate-700">• {n}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Request Lab Test Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Request Lab Test — {selected.name}</h3>
              <button onClick={() => setShowOrderModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleOrderSubmit} className="space-y-3 text-xs">
              <select
                value={orderForm.test}
                onChange={(e) => setOrderForm({ ...orderForm, test: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>NT-proBNP</option>
                <option>High-Sensitivity Troponin-I</option>
                <option>Lipid Profile (LDL-C / HDL / TG)</option>
                <option>PT / INR Coagulation</option>
                <option>D-Dimer</option>
                <option>HbA1c</option>
              </select>
              <select
                value={orderForm.specimen}
                onChange={(e) => setOrderForm({ ...orderForm, specimen: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                <option>EDTA Plasma</option>
                <option>Fasting Serum</option>
                <option>Citrated Plasma</option>
              </select>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold"
              >
                Submit Lab Order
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
              <h3 className="text-sm font-bold text-slate-800">Add Clinical Lab Note</h3>
              <button onClick={() => setShowNoteModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteInput.trim()) return;
                setLabNotes((prev) => [noteInput.trim(), ...prev]);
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
                placeholder="Enter lab interpretation or follow-up note..."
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
