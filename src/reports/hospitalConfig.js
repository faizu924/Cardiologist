export const HOSPITAL_CONFIG = {
  name: 'BloomLife Hospital',
  department: 'Department of Cardiology',
  portalName: 'Cardiology Portal',
  // Do not invent hospital contact info when not configured in backend/app config
  address: 'Not Available in System Config',
  phone: 'Not Available',
  email: 'Not Available',
  confidentialNotice:
    'CONFIDENTIAL MEDICAL DOCUMENT — For authorized clinical use only. Unauthorized disclosure is prohibited.',
};

const REPORT_AUDIT_LOG = [];

export function recordReportAuditEvent({ action, reportType, patientId, reportNumber }) {
  const entry = {
    id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    action,
    reportType,
    patientId: patientId || 'N/A',
    reportNumber: reportNumber || 'N/A',
  };
  REPORT_AUDIT_LOG.unshift(entry);
  try {
    sessionStorage.setItem('bloomlife_report_audit', JSON.stringify(REPORT_AUDIT_LOG.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
  return entry;
}

export function getReportAuditLog() {
  return REPORT_AUDIT_LOG;
}

export function valOrNA(value, fallback = 'Not Recorded') {
  if (value === undefined || value === null || value === '') return fallback;
  return String(value);
}

export function generateReportNumber(prefix = 'CR') {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `BL-${prefix}-${y}${m}${d}-${rand}`;
}

export function formatReportFilename(reportSlug, patient, dateStr) {
  const cleanSlug = (reportSlug || 'Medical_Report').replace(/[^a-zA-Z0-9]+/g, '_');
  const uhidSuffix = patient?.uhid
    ? `BL${patient.uhid.replace(/[^0-9]/g, '').slice(-4)}`
    : patient?.id
    ? String(patient.id).toUpperCase()
    : 'GENERAL';
  const datePart = dateStr || new Date().toISOString().slice(0, 10);
  return `BloomLife_${cleanSlug}_${uhidSuffix}_${datePart}.pdf`;
}
