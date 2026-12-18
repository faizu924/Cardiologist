import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, X, FileText } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useReport } from '../context/ReportContext';

export default function Appointments() {
  const navigate = useNavigate();
  const { appointments, updateAppointmentStatus, setSelectedPatientId } = useDashboard();
  const { openReportPreview } = useReport();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [activeListId, setActiveListId] = useState('p2');
  const [selectedCardId, setSelectedCardId] = useState(null);

  const filtered = appointments.filter((apt) => {
    const matchesSearch =
      apt.name.toLowerCase().includes(search.toLowerCase()) ||
      apt.visit.toLowerCase().includes(search.toLowerCase()) ||
      apt.uhid.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'All Status' ||
      apt.status === statusFilter ||
      apt.priority === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort completed/not came to the end like in the screen recording
  const sorted = [...filtered].sort((a, b) => {
    const aDone = a.status === 'Completed' || a.status === 'Not came';
    const bDone = b.status === 'Completed' || b.status === 'Not came';
    if (aDone && !bDone) return 1;
    if (!aDone && bDone) return -1;
    return a.queueNo - b.queueNo;
  });

  const openPatientRecord = (id) => {
    setSelectedPatientId(id);
    navigate(`/patient-records/${id}`, {
      state: { from: '/appointments', backLabel: 'Appointments' },
    });
  };

  const getStatusTextColor = (status) => {
    if (status === 'Completed') return 'text-emerald-600';
    if (status === 'Ongoing') return 'text-rose-500';
    if (status === 'Not came') return 'text-slate-500';
    return 'text-amber-500';
  };

  return (
    <div className="space-y-4">
      <h1 className="text-[22px] font-bold text-slate-800">Appointments List</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Patient List Sidebar */}
        <div className="lg:col-span-3 bg-white rounded-[22px] p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100">
          <h2 className="text-sm font-bold text-slate-800 mb-3 px-1">Patient List</h2>
          <div className="space-y-2 max-h-[650px] overflow-y-auto pr-1">
            {sorted.map((patient) => {
              const isSelected = activeListId === patient.id;
              return (
                <button
                  key={patient.id}
                  onClick={() => {
                    setActiveListId(patient.id);
                    setSelectedCardId(patient.id);
                  }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all duration-200 border hover:translate-x-1 ${
                    isSelected
                      ? 'bg-[#E6F9EE] border-[#86EFAC] shadow-xs'
                      : 'bg-slate-50/70 border-transparent hover:bg-slate-100/90'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#22C55E] text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {patient.queueNo}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-slate-800 truncate">
                      {patient.name}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{patient.visit}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Grid with In-Place 3-Column Card Expansion */}
        <div className="lg:col-span-9 bg-white rounded-[22px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100 space-y-5">
          {/* Search + Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient..."
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#06B6D4] focus:bg-white transition-colors"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 pr-9 text-sm font-medium text-slate-700 cursor-pointer focus:outline-none focus:border-[#06B6D4] hover:bg-slate-100 transition-colors"
              >
                <option>All Status</option>
                <option>Ongoing</option>
                <option>Upcoming</option>
                <option>Completed</option>
                <option>Not came</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 6-Column Grid where Clicked Card Expands In-Place to 3 Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4 items-start">
            {sorted.map((patient) => {
              const isCompleted = patient.status === 'Completed';
              const isNotCame = patient.status === 'Not came';
              const isExpanded = selectedCardId === patient.id;
              const displayStatus =
                patient.status === 'Upcoming' ? 'Scheduled' : patient.status;

              if (isExpanded) {
                return (
                  <div
                    key={patient.id}
                    className="col-span-2 sm:col-span-3 flex flex-col animate-card-expand"
                  >
                    {/* Priority Badge */}
                    <div className="h-6 flex items-center justify-start pl-14 mb-1">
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

                    {/* Expanded In-Place Card (Matches Video Frames 31, 32, 36) */}
                    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-[0_14px_38px_rgba(15,23,42,0.10)] flex flex-col sm:flex-row gap-4 items-stretch">
                      {/* Left Photo Column */}
                      <div className="flex flex-col items-center justify-center sm:w-[155px] shrink-0 bg-slate-50/70 rounded-xl p-3 border border-slate-100">
                        <img
                          src={patient.avatar}
                          alt={patient.name}
                          className={`w-32 h-40 rounded-xl object-cover shadow-xs mb-2.5 ${
                            isCompleted ? 'grayscale' : ''
                          }`}
                        />
                        <div className="text-[15px] font-bold text-slate-800 text-center">
                          {patient.name}
                        </div>
                        <div
                          className={`text-xs font-semibold mt-0.5 ${getStatusTextColor(
                            patient.status
                          )}`}
                        >
                          {displayStatus}
                        </div>
                      </div>

                      {/* Right Details Table Column */}
                      <div className="flex-1 flex flex-col justify-between relative min-w-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCardId(null);
                          }}
                          className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center absolute top-0 right-0 hover:bg-slate-700 hover:scale-105 transition-all"
                          title="Close"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        <div>
                          <div className="flex items-center gap-2 mb-2.5 pr-8">
                            <span className="text-sm font-bold text-slate-800 truncate">
                              {patient.name}
                            </span>
                            <span
                              className={`text-xs font-semibold ${getStatusTextColor(
                                patient.status
                              )}`}
                            >
                              {displayStatus}
                            </span>
                          </div>

                          <div className="divide-y divide-slate-100 text-xs">
                            <div className="py-1.5 grid grid-cols-12">
                              <span className="col-span-5 text-slate-500">1. Name</span>
                              <span className="col-span-7 font-semibold text-slate-800 truncate">
                                : {patient.name}
                              </span>
                            </div>
                            <div className="py-1.5 grid grid-cols-12">
                              <span className="col-span-5 text-slate-500">2. Appointment date</span>
                              <span className="col-span-7 font-semibold text-slate-800">
                                : {patient.date}
                              </span>
                            </div>
                            <div className="py-1.5 grid grid-cols-12">
                              <span className="col-span-5 text-slate-500">3. Age</span>
                              <span className="col-span-7 font-semibold text-slate-800">
                                : {patient.age}
                              </span>
                            </div>
                            <div className="py-1.5 grid grid-cols-12">
                              <span className="col-span-5 text-slate-500">4. Patient visit</span>
                              <span className="col-span-7 font-semibold text-slate-800 truncate">
                                : {patient.visit}
                              </span>
                            </div>
                            <div className="py-1.5 grid grid-cols-12">
                              <span className="col-span-5 text-slate-500">5. Status</span>
                              <span className="col-span-7 font-semibold text-slate-800">
                                : {displayStatus}
                              </span>
                            </div>
                            <div className="py-1.5 grid grid-cols-12">
                              <span className="col-span-5 text-slate-500">6. Action</span>
                              <span className="col-span-7">
                                :{' '}
                                <button
                                  onClick={() => openPatientRecord(patient.id)}
                                  className="text-[#0284C7] font-semibold hover:underline"
                                >
                                  View
                                </button>
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center flex-wrap gap-2 mt-3 pt-1">
                          {isCompleted || isNotCame ? (
                            <button
                              onClick={() => updateAppointmentStatus(patient.id, 'Upcoming')}
                              className="px-4 py-1.5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold transition-all hover:scale-105"
                            >
                              Undo
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => updateAppointmentStatus(patient.id, 'Completed')}
                                className="px-4 py-1.5 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-semibold transition-all hover:scale-105 shadow-xs"
                              >
                                Complete
                              </button>
                              <button
                                onClick={() => updateAppointmentStatus(patient.id, 'Not came')}
                                className="px-4 py-1.5 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-semibold transition-all hover:scale-105"
                              >
                                Not came
                              </button>
                            </>
                          )}
                          <button
                            onClick={() =>
                              openReportPreview({
                                type: 'APPOINTMENT_REPORT',
                                patient,
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-all"
                          >
                            <FileText className="w-3 h-3" />
                            <span>Report</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={patient.id} className="flex flex-col items-center">
                  <div className="h-6 flex items-center justify-center mb-1">
                    {patient.priority === 'High' && (
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-[#DC2626] text-white">
                        High
                      </span>
                    )}
                    {patient.priority === 'Medium' && (
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-[#EAB308] text-white">
                        Medium
                      </span>
                    )}
                    {patient.priority === 'Low' && (
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-semibold bg-[#22C55E] text-white">
                        Low
                      </span>
                    )}
                  </div>

                  <div
                    onClick={() => {
                      setActiveListId(patient.id);
                      setSelectedCardId(patient.id);
                    }}
                    className={`w-full rounded-2xl p-3 text-center cursor-pointer border card-hover ${
                      isCompleted || isNotCame
                        ? 'bg-slate-100 border-slate-200 opacity-65'
                        : 'bg-white border-slate-100 hover:border-[#7DD3FC]'
                    }`}
                  >
                    <img
                      src={patient.avatar}
                      alt={patient.name}
                      className={`w-14 h-14 rounded-full object-cover mx-auto mb-2.5 ring-2 ring-white ${
                        isCompleted ? 'grayscale' : ''
                      }`}
                    />
                    <div className="text-[13px] font-bold text-slate-800 truncate">
                      {patient.name}
                    </div>
                    <div className="text-[10.5px] text-slate-500 truncate mt-0.5">
                      {patient.visit}
                    </div>
                    <div className="text-[9.5px] text-slate-400 mt-1">
                      Age : {patient.age}/ {patient.gender}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5 truncate">
                      {patient.uhid}
                    </div>

                    {patient.checkedIn && !isCompleted && (
                      <div className="mt-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[9.5px] font-semibold">
                          Check in
                        </span>
                      </div>
                    )}
                    {isCompleted && (
                      <div className="mt-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[9.5px] font-semibold">
                          Completed
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`text-[11px] font-medium mt-2 ${
                      isCompleted
                        ? 'text-slate-400'
                        : patient.status === 'Ongoing'
                        ? 'text-[#0284C7] font-semibold'
                        : 'text-slate-600'
                    }`}
                  >
                    {patient.status === 'Completed'
                      ? 'Completed'
                      : patient.status === 'Ongoing'
                      ? 'Ongoing'
                      : patient.time}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
