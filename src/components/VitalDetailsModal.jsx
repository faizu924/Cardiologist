import { useState } from 'react';
import {
  HeartPulse,
  Heart,
  Activity,
  Scale,
  Thermometer,
  BarChart3,
  Wind,
  Calendar,
  Clock,
  ShieldCheck,
  ArrowLeft,
  X,
} from 'lucide-react';

export default function VitalDetailsModal({ patient, vitals, isPregnant, onClose, onOpenReport }) {
  const [mode, setMode] = useState('Present'); // 'Previous' | 'Present' | 'Compare'

  const vitalItems = [
    {
      key: 'bp',
      name: 'Blood Pressure (BP)',
      desc: 'Recorded blood pressure measurement.',
      icon: Heart,
      iconCls: 'bg-rose-50 text-rose-500',
      presentVal: vitals.bp,
      prevVal: '124/82',
      unit: 'mmHg',
      valColor: 'text-[#B91C1C]',
      change: '+4/+2 mmHg',
      presentStatus: 'Normal',
      prevStatus: 'Normal',
      chartPts: 'M15,42 L95,46 L175,40 L255,36',
    },
    {
      key: 'hr',
      name: isPregnant ? 'Fetal Heart Rate' : 'Heart Rate (Pulse)',
      desc: 'Recorded heart rate measurement.',
      icon: Activity,
      iconCls: 'bg-sky-50 text-sky-600',
      presentVal: isPregnant ? '148' : vitals.hr,
      prevVal: isPregnant ? '144' : '82',
      unit: 'bpm',
      valColor: 'text-[#0284C7]',
      change: isPregnant ? '+4 bpm' : '-6 bpm',
      presentStatus: 'Normal',
      prevStatus: 'Normal',
      chartPts: 'M15,34 L95,38 L175,40 L255,32',
    },
    {
      key: 'weight',
      name: 'Weight',
      desc: 'Recorded body weight.',
      icon: Scale,
      iconCls: 'bg-emerald-50 text-emerald-600',
      presentVal: vitals.weight,
      prevVal: '73.5',
      unit: 'kg',
      valColor: 'text-[#15803D]',
      change: '-1.5 kg',
      presentStatus: 'Normal',
      prevStatus: 'Normal',
      chartPts: 'M15,28 L95,32 L175,36 L255,40',
    },
    {
      key: 'temp',
      name: isPregnant ? 'Fundal Height' : 'Temperature',
      desc: isPregnant ? 'Recorded fundal height measurement.' : 'Recorded body temperature.',
      icon: Thermometer,
      iconCls: 'bg-amber-50 text-amber-600',
      presentVal: vitals.temp,
      prevVal: isPregnant ? '26' : '98.4',
      unit: isPregnant ? 'cm' : '°F',
      valColor: 'text-[#C2410C]',
      change: isPregnant ? '+2 cm' : '+0.2 °F',
      presentStatus: 'Normal',
      prevStatus: 'Normal',
      chartPts: 'M15,36 L95,35 L175,36 L255,34',
    },
    {
      key: 'bmi',
      name: 'BMI',
      desc: 'Body mass index calculation.',
      icon: BarChart3,
      iconCls: 'bg-purple-50 text-purple-600',
      presentVal: vitals.bmi,
      prevVal: '24.2',
      unit: '',
      valColor: 'text-[#9333EA]',
      change: '-0.8',
      presentStatus: Number(vitals.bmi) > 25 ? 'Critical' : 'Normal',
      prevStatus: 'Normal',
      chartPts: 'M15,30 L95,32 L175,35 L255,38',
    },
    {
      key: 'spo2',
      name: isPregnant ? 'Weight Gain' : 'SpO2',
      desc: isPregnant ? 'Recorded maternal weight gain.' : 'Recorded oxygen saturation.',
      icon: Wind,
      iconCls: 'bg-teal-50 text-teal-600',
      presentVal: vitals.spo2,
      prevVal: isPregnant ? '+8.0' : '98',
      unit: isPregnant ? 'kg' : '%',
      valColor: 'text-[#0D9488]',
      change: isPregnant ? '+1.2 kg' : '+1 %',
      presentStatus: 'Normal',
      prevStatus: 'Normal',
      chartPts: 'M15,36 L95,34 L175,32 L255,30',
    },
  ];

  const dateLabel = mode === 'Previous' ? '05 Sep 2025' : '16 Mar 2026';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl w-full max-w-[920px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-card-expand">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">Vital Details</h2>
              <p className="text-xs text-slate-500">
                Track and monitor all vital signs for this patient.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMode('Previous')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                mode === 'Previous'
                  ? 'bg-slate-800 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              onClick={() => setMode('Present')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                mode === 'Present'
                  ? 'bg-[#DFF1FD] text-[#0284C7] shadow-2xs border border-[#BAE6FD]'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Present</span>
            </button>
            <button
              onClick={() => setMode('Compare')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                mode === 'Compare'
                  ? 'bg-[#F3E8FF] text-[#7C3AED] shadow-2xs border border-[#DDD6FE]'
                  : 'bg-purple-50/70 text-purple-700 hover:bg-purple-100/70'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Compare</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 ml-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Patient Bar + Mode Banner */}
        <div className="px-6 pt-4 pb-2 space-y-2.5 bg-[#FAFBFD] border-b border-slate-100 shrink-0">
          <div className="bg-white rounded-2xl px-4 py-3 border border-slate-100 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 font-bold text-sm flex items-center justify-center">
                {patient.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{patient.name}</div>
                <div className="text-[11px] text-slate-500">
                  UHID: {patient.uhid} | Age: {patient.age} Y | Gender: {patient.gender}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] font-semibold text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Latest: {dateLabel}
              </span>
              <span className="px-3 py-1 rounded-xl bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                6 readings
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl px-4 py-2 border border-slate-100 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0284C7]">
              {mode === 'Present' && 'Present visit – Current vital readings and latest trend.'}
              {mode === 'Previous' && 'Previous visit readings | 05 Sep 2025'}
              {mode === 'Compare' && 'Comparing previous record with latest record'}
            </span>
            {mode === 'Compare' && (
              <div className="flex items-center gap-4 text-[11px] font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#0284C7] inline-block" /> Previous
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#9333EA] inline-block" /> Latest
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Scrollable Vital Cards */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3.5 bg-[#F8FAFC]">
          {vitalItems.map((item) => {
            const Icon = item.icon;
            const displayVal = mode === 'Previous' ? item.prevVal : item.presentVal;
            const statusText = mode === 'Previous' ? item.prevStatus : item.presentStatus;

            return (
              <div
                key={item.key}
                className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.iconCls}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.name}</div>
                    <div className="text-[11px] text-slate-500">{item.desc}</div>
                  </div>
                </div>

                {mode === 'Compare' ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-6 grid grid-cols-3 gap-2">
                      <div className="bg-[#FAFBFD] rounded-xl p-3 border border-slate-100 text-center">
                        <div className="text-[10px] text-slate-400">Latest</div>
                        <div className={`text-base font-extrabold mt-1 ${item.valColor}`}>
                          {item.presentVal}
                        </div>
                        <div className="text-[9.5px] text-slate-400">16 Mar</div>
                      </div>
                      <div className="bg-[#FAFBFD] rounded-xl p-3 border border-slate-100 text-center">
                        <div className="text-[10px] text-slate-400">Previous</div>
                        <div className="text-base font-extrabold text-slate-700 mt-1">
                          {item.prevVal}
                        </div>
                        <div className="text-[9.5px] text-slate-400">05 Sep</div>
                      </div>
                      <div className="bg-[#FAFBFD] rounded-xl p-3 border border-slate-100 text-center">
                        <div className="text-[10px] text-slate-400">Change</div>
                        <div className="text-sm font-extrabold text-emerald-600 mt-1">
                          {item.change}
                        </div>
                        <div className="text-[9.5px] text-slate-400">Latest vs prev</div>
                      </div>
                    </div>

                    <div className="md:col-span-6 bg-[#FAFBFD] rounded-xl p-3 border border-slate-100 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10.5px] font-bold text-slate-700">
                        <span>{item.name} Trend</span>
                        <div className="flex gap-1.5">
                          <span className="px-2 py-0.5 rounded bg-[#0284C7] text-white text-[9.5px]">
                            {item.prevVal} {item.unit}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#DC2626] text-white text-[9.5px]">
                            {item.presentVal} {item.unit}
                          </span>
                        </div>
                      </div>
                      <svg viewBox="0 0 270 55" className="w-full h-12 mt-1">
                        <path d={item.chartPts} fill="none" stroke="#9333EA" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-[#FAFBFD] rounded-xl p-3.5 border border-slate-100 text-center">
                      <div className="text-[11px] text-slate-500">
                        {mode === 'Previous' ? 'Previous reading' : 'Latest reading'}
                      </div>
                      <div className={`text-2xl font-extrabold mt-1 ${item.valColor}`}>
                        {displayVal}{' '}
                        <span className="text-xs font-semibold text-slate-500">{item.unit}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1">{dateLabel}</div>
                    </div>

                    <div className="bg-[#FAFBFD] rounded-xl p-3.5 border border-slate-100 text-center flex flex-col items-center justify-center">
                      <div className="text-[11px] text-slate-500 mb-1.5">Clinical status</div>
                      <span
                        className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                          statusText === 'Critical'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-[#DFF1FD] text-[#0284C7]'
                        }`}
                      >
                        {statusText}
                      </span>
                      <div className="text-[10px] text-slate-400 mt-1.5">{dateLabel}</div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400">
                  <Clock className="w-3 h-3" />
                  <span>Last recorded: {dateLabel}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span>
              {mode === 'Compare'
                ? 'Blue: previous | Purple: latest'
                : `${mode} visit | Normal / Critical status`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenReport}
              className="px-4 py-2 rounded-xl bg-[#DFF1FD] hover:bg-[#BAE6FD] text-[#0284C7] text-xs font-semibold transition-colors"
            >
              View Report
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-bold shadow-xs transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
