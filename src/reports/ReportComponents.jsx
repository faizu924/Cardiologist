import { HOSPITAL_CONFIG } from './hospitalConfig';

export function ReportHeader({ report }) {
  return (
    <div className="border border-slate-300 bg-slate-50/70 rounded-md p-4 mb-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <svg width="42" height="38" viewBox="0 0 64 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 5C27.5 13 27.5 22 32 30C36.5 22 36.5 13 32 5Z" fill="#D9468F" />
            <path d="M21 10C18.5 18 22 26 29 30C27 21 24.5 14 21 10Z" fill="#D9468F" />
            <path d="M43 10C45.5 18 42 26 35 30C37 21 39.5 14 43 10Z" fill="#D9468F" />
            <path d="M8 24C7.5 34 14 44 26 47.5C28.5 48.2 30.5 50 31.5 52C26 49 20 45 15 39C11 34 9 29 8 24Z" fill="#008B8B" />
            <path d="M56 24C56.5 34 50 44 38 47.5C35.5 48.2 33.5 50 32.5 52C38 49 44 45 49 39C53 34 55 29 56 24Z" fill="#008B8B" />
          </svg>
          <div>
            <div className="text-[18px] font-extrabold tracking-tight leading-none">
              <span className="text-[#008B8B]">Bloom</span>
              <span className="text-[#D9468F]">Life</span>{' '}
              <span className="text-slate-700 font-bold">Hospital</span>
            </div>
            <div className="text-[11px] font-bold text-slate-700 mt-0.5">
              {HOSPITAL_CONFIG.department}
            </div>
            <div className="text-[9.5px] text-slate-500 mt-1">
              Address: {HOSPITAL_CONFIG.address} &nbsp;|&nbsp; Tel: {HOSPITAL_CONFIG.phone} &nbsp;|&nbsp; Email: {HOSPITAL_CONFIG.email}
            </div>
          </div>
        </div>

        <div className="text-right text-[10px] text-slate-600 shrink-0">
          <div className="font-bold text-slate-900 text-[11px]">
            Report No: {report.reportNumber}
          </div>
          <div className="mt-0.5">Generated: {report.generatedAt}</div>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-200 text-center">
        <h1 className="text-[15px] font-bold text-slate-900 uppercase tracking-wide">
          {report.title}
        </h1>
      </div>
    </div>
  );
}

export function ReportPatientDetails({ patient }) {
  if (!patient) return null;
  const rows = [
    ['Patient Name', patient.name, 'UHID', patient.uhid],
    ['Age / Gender', `${patient.age} / ${patient.gender}`, 'Visit ID / OPD-IPD', `${patient.visitId} (${patient.opdIpdNo})`],
    ['Consulting Doctor', patient.consultingDoctor, 'Department', patient.department],
    ['Visit Date', patient.visitDate, 'Report Date', patient.reportDate],
  ];

  return (
    <table className="w-full border-collapse border border-slate-300 text-[11px] mb-4">
      <tbody>
        {rows.map(([l1, v1, l2, v2], idx) => (
          <tr key={idx} className="border-b border-slate-300">
            <td className="bg-slate-100 font-bold text-slate-700 px-2.5 py-1.5 border-r border-slate-300 w-[18%]">
              {l1}
            </td>
            <td className="px-2.5 py-1.5 text-slate-900 border-r border-slate-300 w-[32%] font-medium">
              {v1}
            </td>
            <td className="bg-slate-100 font-bold text-slate-700 px-2.5 py-1.5 border-r border-slate-300 w-[20%]">
              {l2}
            </td>
            <td className="px-2.5 py-1.5 text-slate-900 w-[30%] font-medium">
              {v2}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ReportTable({ headers, rows }) {
  return (
    <table className="w-full border-collapse border border-slate-300 text-[10.5px]">
      <thead>
        <tr className="bg-slate-100 border-b border-slate-300">
          {headers.map((h) => (
            <th key={h} className="text-left font-bold text-slate-800 px-2.5 py-1.5 border-r border-slate-300 last:border-r-0">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-slate-200 last:border-b-0 report-keep-together">
            {r.map((cell, j) => (
              <td key={j} className="px-2.5 py-1.5 text-slate-800 border-r border-slate-200 last:border-r-0">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ReportContent({ sections }) {
  return (
    <div className="space-y-4">
      {sections.map((sec) => (
        <div key={sec.heading} className="report-keep-together">
          <div className="bg-slate-100 border border-slate-300 border-b-0 px-2.5 py-1 text-[11px] font-bold text-slate-800 uppercase tracking-wider">
            {sec.heading}
          </div>

          {sec.type === 'keyValue' && (
            <table className="w-full border-collapse border border-slate-300 text-[11px]">
              <tbody>
                {sec.rows.map(([k, v], i) => (
                  <tr key={i} className="border-b border-slate-200 last:border-b-0">
                    <td className="bg-slate-50 font-semibold text-slate-700 px-2.5 py-1.5 border-r border-slate-300 w-[32%]">
                      {k}
                    </td>
                    <td className="px-2.5 py-1.5 text-slate-900">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {sec.type === 'table' && <ReportTable headers={sec.headers} rows={sec.rows} />}

          {sec.type === 'bullets' && (
            <div className="border border-slate-300 px-3.5 py-2.5 text-[11px] text-slate-800 space-y-1">
              {sec.items.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}

          {sec.type === 'chart' && (
            <div className="border border-slate-300 p-3 bg-white">
              {sec.chartType === 'ecg' ? (
                <div>
                  <svg viewBox="0 0 540 80" className="w-full h-20 bg-[#FFF5F6] border border-rose-200">
                    <defs>
                      <pattern id="repEcgGrid" width="12" height="12" patternUnits="userSpaceOnUse">
                        <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#FECDD3" strokeWidth="0.6" />
                      </pattern>
                    </defs>
                    <rect width="540" height="80" fill="url(#repEcgGrid)" />
                    <path
                      d="M0,45 L35,45 L42,40 L49,45 L58,45 L63,54 L70,12 L77,64 L83,45 L100,45 L109,38 L118,45 L155,45 L162,40 L169,45 L178,45 L183,54 L190,12 L197,64 L203,45 L220,45 L229,38 L238,45 L275,45 L282,40 L289,45 L298,45 L303,54 L310,12 L317,64 L323,45 L340,45 L349,38 L358,45 L395,45 L402,40 L409,45 L418,45 L423,54 L430,12 L437,64 L443,45 L460,45 L469,38 L478,45 L540,45"
                      fill="none"
                      stroke="#1E293B"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <div className="text-[9.5px] text-slate-500 mt-1">
                    25 mm/s • 10 mm/mV — Standard 12-Lead ECG Rhythm Strip
                  </div>
                </div>
              ) : (
                <div>
                  <svg viewBox="0 0 540 90" className="w-full h-24 bg-slate-50 border border-slate-200">
                    <path
                      d="M30,30 L110,34 L190,40 L270,35 L350,32 L430,38 L510,30"
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M30,65 L110,68 L190,71 L270,69 L350,66 L430,72 L510,70"
                      fill="none"
                      stroke="#7C3AED"
                      strokeWidth="2"
                    />
                  </svg>
                  <div className="text-[9.5px] text-slate-600 mt-1 flex justify-between">
                    <span>Systolic / Diastolic BP Trend (Latest: {sec.bpLabel} mmHg)</span>
                    <span>Latest Heart Rate: {sec.hrLabel}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function ReportSignature({ footer }) {
  return (
    <div className="mt-6 pt-4 border-t border-slate-300 flex items-start justify-between gap-4 text-[10.5px] report-keep-together">
      <div className="text-slate-700 space-y-0.5">
        <div>
          <strong>Verification Status:</strong>{' '}
          <span className={footer.verificationStatus === 'Verified' ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
            {footer.verificationStatus}
          </span>
        </div>
        <div>Medical Reg. No: {footer.regNo}</div>
      </div>

      <div className="text-right text-slate-800 space-y-0.5">
        <div className="font-bold text-slate-900">{footer.doctorName}</div>
        <div className="text-slate-600">{footer.designation}</div>
        <div className="text-slate-500 pt-1">Authorized Signature: {footer.signatureLabel}</div>
      </div>
    </div>
  );
}

export function ReportFooter({ pageLabel = 'Page 1 of 1' }) {
  return (
    <div className="mt-5 pt-2.5 border-t border-slate-200 flex items-center justify-between text-[9px] text-slate-500">
      <span>{HOSPITAL_CONFIG.confidentialNotice}</span>
      <span className="font-semibold shrink-0 ml-4">{pageLabel}</span>
    </div>
  );
}

export function ReportDocumentView({ report }) {
  if (!report) return null;
  return (
    <div
      className={`bg-white text-slate-900 mx-auto shadow-md border border-slate-200 ${
        report.landscape ? 'w-[270mm] min-h-[190mm]' : 'w-[210mm] min-h-[297mm]'
      } p-[13mm] flex flex-col justify-between`}
    >
      <div>
        <ReportHeader report={report} />
        <ReportPatientDetails patient={report.patient} />
        <ReportContent sections={report.sections} />
      </div>
      <div>
        <ReportSignature footer={report.footer} />
        <ReportFooter />
      </div>
    </div>
  );
}
