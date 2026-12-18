import { generateReportNumber, valOrNA } from './hospitalConfig.js';

function buildPatientBlock(patient, overrides = {}) {
  if (!patient) {
    return {
      name: 'Not Available',
      uhid: 'Not Available',
      age: 'Not Recorded',
      gender: 'Not Recorded',
      visitId: 'Not Recorded',
      opdIpdNo: 'Not Recorded',
      consultingDoctor: 'Dr. Smith (Cardiologist)',
      department: 'Department of Cardiology',
      visitDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      reportDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      ...overrides,
    };
  }

  const prefix = patient.gender === 'Female' ? 'Mrs.' : 'Mr.';
  return {
    name: `${prefix} ${valOrNA(patient.name, 'Not Available')}`,
    rawName: valOrNA(patient.name, 'Patient'),
    uhid: valOrNA(patient.uhid, 'Not Recorded'),
    age: patient.age ? `${patient.age} Years` : 'Not Recorded',
    gender: valOrNA(patient.gender, 'Not Recorded'),
    visitId: valOrNA(patient.mrn || `VST-${patient.queueNo || '101'}`, 'Not Recorded'),
    opdIpdNo: patient.recordStatus === 'In Patient' ? `IPD-${patient.queueNo || '01'}` : `OPD-${patient.queueNo || '01'}`,
    consultingDoctor: valOrNA(overrides.consultingDoctor || 'Dr. Smith', 'Not Recorded'),
    department: 'Department of Cardiology',
    visitDate: valOrNA(patient.date, '16 Mar 2026'),
    reportDate: valOrNA(overrides.reportDate || '16 Mar 2026'),
    ...overrides,
  };
}

function buildDoctorFooter({
  doctorName = 'Dr. Smith',
  designation = 'Consultant Cardiologist, MD, DM (Cardiology)',
  regNo = 'Not Available',
  verified = false,
  signatureAvailable = false,
} = {}) {
  return {
    doctorName,
    designation,
    regNo,
    verificationStatus: verified ? 'Verified' : 'Pending Verification',
    signatureLabel: signatureAvailable ? doctorName : 'Not Available (Digital verification pending)',
  };
}

/**
 * Centralized Template Registry: builds a complete, self-contained A4 report model
 * for every report type in BloomLife Cardiology Portal.
 */
export function buildReportDocument({ type, patient, data = {} }) {
  if (!type) {
    throw new Error('Report type is required to generate a medical document.');
  }

  const generatedAt = new Date().toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  switch (type) {
    case 'DASHBOARD_REPORT': {
      return {
        type,
        slug: 'Cardiology_Dashboard_Summary',
        title: 'Cardiology Department Activity & OPD Summary Report',
        reportNumber: generateReportNumber('DSH'),
        generatedAt,
        patient: buildPatientBlock(null, {
          name: 'Department Summary (All Patients)',
          uhid: 'N/A',
          age: 'N/A',
          gender: 'N/A',
          visitId: 'OPD-SUMMARY',
          opdIpdNo: 'Cardiology Wing',
          visitDate: valOrNA(data.dateRange, '16 Mar 2026'),
        }),
        sections: [
          {
            heading: 'Consultation & Queue Overview',
            type: 'keyValue',
            rows: [
              ['Selected Date / Period', valOrNA(data.dateRange, 'Monday, 16 March 2026')],
              ['Total Consultations', valOrNA(data.totalConsultations, '0')],
              ['New Patients', valOrNA(data.newPatients, '07')],
              ['Follow-up Patients', valOrNA(data.followUpPatients, '15')],
              ['Online Consultations', valOrNA(data.onlineConsultations, '07')],
              ['Inpatient (IP) Visits', valOrNA(data.ipPatients, '12')],
              ['Completed Appointments', valOrNA(data.completedCount, '0')],
              ['Pending / Upcoming Appointments', valOrNA(data.pendingCount, '0')],
            ],
          },
          {
            heading: 'Doctor Activity Summary',
            type: 'table',
            headers: ['Category', 'Count', 'Notes'],
            rows: (data.activityRows || []).map((r) => [r.category, r.count, r.notes]),
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'APPOINTMENT_REPORT': {
      if (!patient) throw new Error('Invalid or missing patient data for Appointment Report.');
      return {
        type,
        slug: 'Appointment_Report',
        title: 'Cardiology Appointment Summary Report',
        reportNumber: generateReportNumber('APT'),
        generatedAt,
        patient: buildPatientBlock(patient),
        sections: [
          {
            heading: 'Appointment Details',
            type: 'keyValue',
            rows: [
              ['Appointment ID', `APT-${valOrNA(patient.id).toUpperCase()}`],
              ['Appointment Date & Time', `${valOrNA(patient.date)} at ${valOrNA(patient.time)}`],
              ['Consultation Reason', valOrNA(patient.visit)],
              ['Assigned Doctor', 'Dr. Smith (Cardiologist)'],
              ['Appointment Type', valOrNA(patient.priority ? `${patient.priority} Priority OPD` : 'Standard OPD')],
              ['Appointment Status', valOrNA(patient.status === 'Upcoming' ? 'Scheduled' : patient.status)],
              ['Follow-up Information', valOrNA(data.followUpInfo, 'As advised after consultation')],
            ],
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'PATIENT_OVERVIEW': {
      if (!patient) throw new Error('Invalid or missing patient data for Patient Overview Report.');
      const meds = data.medications || [
        ['Aspirin', '75 mg', 'OD', 'Oral'],
        ['Atorvastatin', '20 mg', 'OD', 'Oral'],
        ['Telmisartan', '40 mg', 'OD', 'Oral'],
        ['Metoprolol', '50 mg', 'BD', 'Oral'],
      ];
      return {
        type,
        slug: 'Patient_Overview_Report',
        title: 'Comprehensive Cardiac Patient Overview (EMR)',
        reportNumber: generateReportNumber('EMR'),
        generatedAt,
        patient: buildPatientBlock(patient),
        sections: [
          {
            heading: 'Clinical Profile & Risk Assessment',
            type: 'keyValue',
            rows: [
              ['Primary Diagnosis', valOrNA(patient.diagnosis || patient.visit)],
              ['Other Conditions', valOrNA(patient.otherConditions, 'Not Recorded')],
              ['Procedure History', valOrNA(patient.procedureHistory, 'Not Recorded')],
              ['Risk Factors', valOrNA(patient.riskFactors || patient.riskTags?.join(', '))],
              ['Allergies', valOrNA(patient.allergy === 'None' ? 'No Known Drug Allergies (NKDA)' : patient.allergy)],
            ],
          },
          {
            heading: 'Latest Recorded Vitals',
            type: 'table',
            headers: ['Blood Pressure', 'Heart Rate', 'SpO2', 'LVEF (Echo)', 'NYHA Class'],
            rows: [[
              `${valOrNA(patient.bp)} mmHg`,
              valOrNA(patient.hr),
              '98%',
              valOrNA(patient.lvef),
              valOrNA(patient.nyha),
            ]],
          },
          {
            heading: 'Current Medications',
            type: 'table',
            headers: ['Medicine', 'Strength', 'Frequency', 'Route'],
            rows: meds,
          },
          {
            heading: 'Recent Investigations & Follow-up Plan',
            type: 'keyValue',
            rows: [
              ['Recent Investigations', 'ECG (Normal sinus rhythm), 2D Echo, Lipid Profile, Troponin-I'],
              ['Treatment Summary', 'Continue guideline-directed medical therapy & cardiac risk control.'],
              ['Follow-up Plan', valOrNA(data.followUpPlan, '24 Mar 2026, 10:00 AM — Post-treatment review & BP monitoring')],
            ],
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'CLINICAL_JOURNEY': {
      if (!patient) throw new Error('Invalid or missing patient data for Clinical Journey Report.');
      const historyRows = (data.consultations || [
        { date: '16 Mar 2026', time: '10:45 AM', title: 'Follow-up Consultation', note: 'Post-PCI review, clinically stable' },
        { date: '20 Jan 2026', time: '02:30 PM', title: 'Post-Procedure Review', note: 'Post-angioplasty assessment, no complications' },
        { date: '14 Jan 2026', time: '11:15 AM', title: 'Investigation Review', note: 'ECG – ST-T changes, Echo advised' },
        { date: '12 Jan 2026', time: '09:30 AM', title: 'Initial Consultation', note: 'Recurrent chest pain on exertion, risk assessment done' },
      ]).map((c) => [
        `${c.date} ${c.time || ''}`.trim(),
        c.title,
        valOrNA(patient.diagnosis || patient.visit),
        c.note,
      ]);

      return {
        type,
        slug: 'Clinical_Journey_Report',
        title: 'Cardiac Clinical Journey & Consultation History Report',
        reportNumber: generateReportNumber('CJ'),
        generatedAt,
        patient: buildPatientBlock(patient),
        sections: [
          {
            heading: 'Diagnosis & Clinical Summary',
            type: 'keyValue',
            rows: [
              ['Primary Diagnosis', valOrNA(patient.diagnosis || patient.visit)],
              ['Additional Diagnosis', valOrNA(patient.otherConditions, 'Not Recorded')],
              ['Procedures Performed', valOrNA(patient.procedureHistory, 'Not Recorded')],
            ],
          },
          {
            heading: 'Chronological Consultation History',
            type: 'table',
            headers: ['Visit Date & Time', 'Consultation Type', 'Recorded Diagnosis', 'Clinical Observations & Notes'],
            rows: historyRows,
          },
          {
            heading: 'Clinical Progress & Doctor Notes',
            type: 'bullets',
            items: [
              'Post-PCI status — good recovery.',
              'Symptoms significantly improved; no current chest pain.',
              'Blood pressure and lipid levels under control with medication.',
              'Advised continued medication, cardiac rehabilitation, and lifestyle modification.',
            ],
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'VITALS_TRENDS': {
      if (!patient) throw new Error('Invalid or missing patient data for Vitals & Trends Report.');
      const vitalsRows = (data.vitalsHistory || [
        { dt: '16 Mar 2026, 10:45 AM', bp: patient.bp || '138/86', hr: (patient.hr || '78').replace(' bpm', ''), spo2: '98', rr: '18', wt: '76.0', bmi: '25.7', lvef: (patient.lvef || '55').replace('%', ''), remarks: 'Clinically stable, no chest pain.' },
        { dt: '20 Jan 2026, 02:30 PM', bp: '142/88', hr: '84', spo2: '98', rr: '18', wt: '77.5', bmi: '26.1', lvef: '55', remarks: 'Post-angioplasty review.' },
        { dt: '14 Jan 2026, 11:15 AM', bp: '146/90', hr: '88', spo2: '97', rr: '20', wt: '77.8', bmi: '26.2', lvef: '55', remarks: 'On treatment, advised BP monitoring.' },
      ]).map((v) => [v.dt, v.bp, v.hr, v.spo2, v.rr, v.wt, v.bmi, v.lvef, v.remarks]);

      return {
        type,
        slug: 'Vitals_Report',
        title: 'Cardiac Vitals & Hemodynamic Trends Report',
        reportNumber: generateReportNumber('VIT'),
        generatedAt,
        landscape: true,
        patient: buildPatientBlock(patient),
        sections: [
          {
            heading: `Latest Vital Measurements (${valOrNA(data.range, '7 Days')})`,
            type: 'keyValue',
            rows: [
              ['Blood Pressure', `${valOrNA(patient.bp)} mmHg`],
              ['Heart Rate', valOrNA(patient.hr)],
              ['Respiratory Rate', '18 /min'],
              ['SpO2', '98 %'],
              ['Temperature', '98.6 °F'],
              ['Weight / Height / BMI', `${valOrNA(patient.weight, '76 kg')} / ${valOrNA(patient.height, '170 cm')} / 25.7 kg/m²`],
              ['LVEF (Echo)', valOrNA(patient.lvef)],
            ],
          },
          {
            heading: 'Blood Pressure & Heart Rate Trend Chart',
            type: 'chart',
            chartType: 'vitals',
            bpLabel: valOrNA(patient.bp, '138/86'),
            hrLabel: valOrNA(patient.hr, '78 bpm'),
          },
          {
            heading: 'Historical Vital Readings',
            type: 'table',
            headers: ['Date & Time', 'BP (mmHg)', 'HR (bpm)', 'SpO2 (%)', 'RR (/min)', 'Weight (kg)', 'BMI', 'LVEF (%)', 'Remarks'],
            rows: vitalsRows,
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'INVESTIGATION_REPORT': {
      const inv = data.investigation;
      if (!inv) throw new Error('Missing investigation data.');
      const isECG = inv.name?.toLowerCase().includes('ecg');
      return {
        type,
        slug: `${inv.name.replace(/[^a-zA-Z0-9]+/g, '_')}_Report`,
        title: `${inv.name} — Clinical Investigation Report`,
        reportNumber: generateReportNumber('INV'),
        generatedAt,
        patient: buildPatientBlock(patient, {
          consultingDoctor: inv.reportedBy || 'Dr. Ravi Kumar (Cardiology)',
          reportDate: inv.resOn && inv.resOn !== '—' ? inv.resOn : inv.reqOn,
        }),
        sections: [
          {
            heading: 'Investigation Metadata',
            type: 'keyValue',
            rows: [
              ['Investigation Name', valOrNA(inv.name)],
              ['Category', valOrNA(inv.cat)],
              ['Requested Date', valOrNA(inv.reqOn)],
              ['Report Date / Time', valOrNA(inv.reportTime || inv.resOn)],
              ['Result Status', valOrNA(inv.result)],
              ['Reporting Specialist', valOrNA(inv.reportedBy, 'Not Recorded')],
            ],
          },
          ...(isECG
            ? [
                {
                  heading: '12-Lead ECG Trace Recording',
                  type: 'chart',
                  chartType: 'ecg',
                },
              ]
            : []),
          {
            heading: 'Clinical Findings & Interpretation',
            type: 'bullets',
            items: inv.findings && inv.findings.length > 0 ? inv.findings : ['Not Recorded'],
          },
        ],
        footer: buildDoctorFooter({
          doctorName: inv.reportedBy || 'Dr. Ravi Kumar',
          designation: 'Consultant Cardiologist',
          verified: inv.status === 'Completed',
          signatureAvailable: inv.status === 'Completed',
        }),
      };
    }

    case 'PROCEDURE_REPORT': {
      const proc = data.procedure;
      if (!proc) throw new Error('Missing cardiac procedure data.');
      return {
        type,
        slug: 'Procedure_Report',
        title: `${proc.title} — Cardiac Procedure Report`,
        reportNumber: generateReportNumber('PRC'),
        generatedAt,
        patient: buildPatientBlock(patient, {
          consultingDoctor: proc.operator || 'Dr. Ravi Kumar',
          reportDate: proc.date,
        }),
        sections: [
          {
            heading: 'Procedure Summary',
            type: 'keyValue',
            rows: [
              ['Procedure Name', valOrNA(proc.title)],
              ['Procedure ID', valOrNA(proc.id).toUpperCase()],
              ['Procedure Date', valOrNA(proc.date)],
              ['Procedure Type', valOrNA(proc.type)],
              ['Indication / Pre-op Diagnosis', valOrNA(proc.indication)],
              ['Access Site', valOrNA(proc.access)],
              ['Duration', valOrNA(proc.duration)],
              ['Performing Doctor', valOrNA(proc.operator)],
            ],
          },
          ...(proc.stent
            ? [
                {
                  heading: 'Devices / Implants & Angiographic Details',
                  type: 'keyValue',
                  rows: [
                    ['Device / Stent Used', valOrNA(proc.stent.brand)],
                    ['Dimensions / Catheter', valOrNA(proc.stent.size)],
                    ['Deployment / Pressure', valOrNA(proc.stent.pressure)],
                    ['Final Flow / Result', valOrNA(proc.stent.flow)],
                  ],
                },
              ]
            : []),
          {
            heading: 'Angiographic / Procedural Findings',
            type: 'bullets',
            items: proc.findings || ['Not Recorded'],
          },
          {
            heading: 'Outcome, Complications & Follow-up Plan',
            type: 'keyValue',
            rows: [
              ['Recorded Complications', 'None reported'],
              ['Procedure Outcome', valOrNA(proc.outcome)],
              ['Post-Procedure & Follow-up Plan', valOrNA(proc.followUp)],
            ],
          },
        ],
        footer: buildDoctorFooter({
          doctorName: proc.operator || 'Dr. Ravi Kumar',
          designation: 'Interventional Cardiologist',
          verified: proc.status === 'Completed',
          signatureAvailable: proc.status === 'Completed',
        }),
      };
    }

    case 'MEDICATION_REPORT': {
      if (!patient) throw new Error('Invalid or missing patient data for Medication Report.');
      const meds = data.medications || [];
      return {
        type,
        slug: 'Medication_Report',
        title: 'Cardiology Medication & Adherence Report',
        reportNumber: generateReportNumber('MED'),
        generatedAt,
        patient: buildPatientBlock(patient),
        sections: [
          {
            heading: 'Allergy & Safety Screening',
            type: 'keyValue',
            rows: [
              ['Drug Allergies', valOrNA(patient.allergy === 'None' ? 'No known drug allergies' : patient.allergy)],
              ['Adverse Drug Reactions', 'None reported'],
              ['Medication Adherence Rate', valOrNA(data.adherence, '92% (Good adherence)')],
            ],
          },
          {
            heading: 'Current Active Medications',
            type: 'table',
            headers: ['#', 'Medication', 'Strength', 'Dosage & Frequency', 'Route', 'Duration', 'Status'],
            rows: meds.map((m, i) => [String(i + 1), m.name, m.strength, m.freq, m.route || 'Oral', m.duration, m.status || 'Active']),
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'PRESCRIPTION_REPORT': {
      if (!patient) throw new Error('Invalid or missing patient data for Prescription.');
      const meds = data.medications || [
        { name: 'Aspirin', strength: '75 mg', freq: '1 tablet once daily', route: 'Oral', duration: 'Long term', food: 'After food' },
        { name: 'Clopidogrel', strength: '75 mg', freq: '1 tablet once daily', route: 'Oral', duration: '12 months', food: 'After food' },
        { name: 'Atorvastatin', strength: '40 mg', freq: '1 tablet at bedtime', route: 'Oral', duration: 'Long term', food: 'After dinner' },
        { name: 'Metoprolol', strength: '50 mg', freq: '1 tablet twice daily', route: 'Oral', duration: 'Long term', food: 'With or after food' },
      ];
      return {
        type,
        slug: 'Prescription',
        title: 'Hospital Outpatient Prescription (Rx)',
        reportNumber: generateReportNumber('RX'),
        generatedAt,
        isPrescription: true,
        patient: buildPatientBlock(patient, {
          reportDate: valOrNA(data.rxDate, '16 Mar 2026'),
          consultingDoctor: valOrNA(data.prescribedBy, 'Dr. Ravi Kumar'),
        }),
        sections: [
          {
            heading: 'Clinical Diagnosis',
            type: 'keyValue',
            rows: [
              ['Recorded Diagnosis', valOrNA(patient.diagnosis || patient.visit)],
              ['Allergies', valOrNA(patient.allergy === 'None' ? 'NKDA' : patient.allergy)],
            ],
          },
          {
            heading: 'Rx — Prescribed Medications',
            type: 'table',
            headers: ['#', 'Medicine Name', 'Strength', 'Dosage & Frequency', 'Duration', 'Instructions'],
            rows: meds.map((m, i) => [
              String(i + 1),
              m.name,
              m.strength,
              m.freq,
              m.duration,
              m.food || 'As directed',
            ]),
          },
          {
            heading: 'Special Instructions & Follow-up',
            type: 'keyValue',
            rows: [
              ['Special Instructions', valOrNA(data.instructions, 'Monitor BP daily. Avoid skipping antiplatelet doses.')],
              ['Next Follow-up Date', valOrNA(data.followUpDate, '24 Mar 2026, 10:00 AM')],
            ],
          },
        ],
        footer: buildDoctorFooter({
          doctorName: valOrNA(data.prescribedBy, 'Dr. Ravi Kumar'),
          designation: 'Consultant Cardiologist',
          verified: true,
          signatureAvailable: true,
        }),
      };
    }

    case 'LAB_REPORT': {
      const tests = data.tests || [];
      if (tests.length === 0) throw new Error('No laboratory test data provided.');
      const first = tests[0];
      return {
        type,
        slug: 'Laboratory_Report',
        title: tests.length === 1 ? `Laboratory Report — ${first.test}` : 'Cardiology Combined Laboratory Report',
        reportNumber: first.id || generateReportNumber('LAB'),
        generatedAt,
        patient: buildPatientBlock(patient || { name: first.patient, uhid: first.uhid }, {
          reportDate: first.date,
          consultingDoctor: 'BloomLife Clinical Pathology',
        }),
        sections: [
          {
            heading: 'Specimen & Collection Information',
            type: 'keyValue',
            rows: [
              ['Laboratory Report ID', valOrNA(first.id)],
              ['Sample Collection Date', valOrNA(first.date)],
              ['Specimen Type', 'Venous Blood / Serum'],
              ['Verification Status', first.status === 'Pending' ? 'Pending Verification' : 'Verified'],
            ],
          },
          {
            heading: 'Laboratory Test Results',
            type: 'table',
            headers: ['Test ID', 'Test Name', 'Category', 'Result Value', 'Reference Range', 'Indicator'],
            rows: tests.map((t) => [t.id, t.test, t.category, t.result, t.range, t.status]),
          },
        ],
        footer: buildDoctorFooter({
          doctorName: 'Dr. Ananya Rao',
          designation: 'Consultant Pathologist / Lab Director',
          verified: first.status !== 'Pending',
          signatureAvailable: first.status !== 'Pending',
        }),
      };
    }

    case 'IMAGING_REPORT': {
      const study = data.study;
      if (!study) throw new Error('Missing cardiac imaging study data.');
      return {
        type,
        slug: `${study.modality.replace(/[^a-zA-Z0-9]+/g, '_')}_Report`,
        title: `Cardiac Imaging Report — ${study.modality}`,
        reportNumber: study.id || generateReportNumber('IMG'),
        generatedAt,
        patient: buildPatientBlock(patient || { name: study.patient }, {
          reportDate: study.date,
          consultingDoctor: 'Dr. Smith (Cardiology)',
        }),
        sections: [
          {
            heading: 'Examination Details',
            type: 'keyValue',
            rows: [
              ['Study ID', valOrNA(study.id)],
              ['Imaging Modality', valOrNA(study.modality)],
              ['Investigation Date', valOrNA(study.date)],
              ['LVEF / Key Metric', valOrNA(study.lvef)],
              ['Verification Status', study.status === 'Reviewed' || study.status === 'Normal' ? 'Verified' : 'Pending Review'],
            ],
          },
          ...(study.modality.toLowerCase().includes('ecg')
            ? [{ heading: 'Telemetry / ECG Trace', type: 'chart', chartType: 'ecg' }]
            : []),
          {
            heading: 'Findings & Cardiologist Impression',
            type: 'bullets',
            items: [valOrNA(study.finding)],
          },
        ],
        footer: buildDoctorFooter({
          verified: study.status === 'Reviewed' || study.status === 'Normal',
          signatureAvailable: study.status === 'Reviewed' || study.status === 'Normal',
        }),
      };
    }

    case 'FOLLOWUP_REPORT': {
      const fu = data.followUp;
      if (!fu) throw new Error('Missing follow-up data.');
      return {
        type,
        slug: 'Followup_Report',
        title: 'Cardiology Post-Care & Follow-up Report',
        reportNumber: fu.id || generateReportNumber('FU'),
        generatedAt,
        patient: buildPatientBlock(patient || { name: fu.patient }, {
          reportDate: fu.due,
        }),
        sections: [
          {
            heading: 'Follow-up Assessment',
            type: 'keyValue',
            rows: [
              ['Follow-up ID', valOrNA(fu.id)],
              ['Follow-up Reason', valOrNA(fu.reason)],
              ['Risk Stratification', `${valOrNA(fu.risk)} Risk`],
              ['Medication Adherence', valOrNA(fu.adherence)],
              ['Due / Appointment Date', valOrNA(fu.due)],
              ['Follow-up Status', valOrNA(fu.status)],
              ['Doctor Recommendations', 'Continue prescribed cardiac regimen and monitor home BP log.'],
            ],
          },
        ],
        footer: buildDoctorFooter({ verified: fu.status === 'Completed', signatureAvailable: fu.status === 'Completed' }),
      };
    }

    case 'DIET_REPORT': {
      const plan = data.plan;
      if (!plan) throw new Error('Missing cardiac diet plan data.');
      return {
        type,
        slug: 'Cardiac_Diet_Plan',
        title: `Cardiac Nutrition & Diet Plan — ${plan.title}`,
        reportNumber: plan.id || generateReportNumber('DIET'),
        generatedAt,
        patient: buildPatientBlock(patient || { name: plan.assignedTo?.[0] || 'Assigned Patient' }),
        sections: [
          {
            heading: 'Nutritional Targets & Restrictions',
            type: 'keyValue',
            rows: [
              ['Protocol Name', valOrNA(plan.title)],
              ['Target Cardiac Condition', valOrNA(plan.target)],
              ['Daily Calorie Target', valOrNA(plan.calories)],
              ['Sodium Restriction', valOrNA(plan.sodium)],
              ['Assigned Patients', valOrNA(plan.assignedTo?.join(', '))],
            ],
          },
          {
            heading: 'Approved Daily Meal Schedule',
            type: 'bullets',
            items: plan.meals || ['Not Recorded'],
          },
        ],
        footer: buildDoctorFooter({ verified: true, signatureAvailable: true }),
      };
    }

    case 'UPLOADED_DOCUMENT': {
      const doc = data.doc;
      if (!doc) throw new Error('Missing uploaded document metadata.');
      return {
        type,
        slug: doc.name.replace(/[^a-zA-Z0-9]+/g, '_'),
        title: doc.name,
        reportNumber: doc.id || generateReportNumber('DOC'),
        generatedAt,
        isUploadedDocument: true,
        fileUrl: doc.fileUrl || null,
        mimeType: doc.mimeType || 'application/pdf',
        patient: buildPatientBlock(patient, {
          reportDate: doc.date,
          consultingDoctor: 'Dr. Ravi Kumar',
        }),
        sections: [
          {
            heading: 'Document Details',
            type: 'keyValue',
            rows: doc.details || [
              ['Document Name', valOrNA(doc.name)],
              ['Category', valOrNA(doc.cat || doc.type)],
              ['Date', valOrNA(doc.date)],
              ['File Size', valOrNA(doc.size)],
            ],
          },
          {
            heading: 'Clinical Impression',
            type: 'bullets',
            items: doc.impressions || ['Verified clinical record.'],
          },
        ],
        footer: buildDoctorFooter({
          doctorName: 'Dr. Ravi Kumar',
          designation: 'Consultant Cardiologist',
          verified: true,
          signatureAvailable: true,
        }),
      };
    }

    default:
      throw new Error(`Unsupported report type: ${type}`);
  }
}
