import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { buildReportDocument } from '../reports/ReportTemplateRegistry';
import { generateAndDownloadReportPDF } from '../reports/ReportPDFService';
import { recordReportAuditEvent } from '../reports/hospitalConfig';
import { ReportDocumentView } from '../reports/ReportComponents';
import ReportPreviewModal from '../reports/ReportPreviewModal';

const ReportContext = createContext(null);

export function ReportProvider({ children }) {
  const [previewState, setPreviewState] = useState(null); // { report, rawPatient }
  const [printReport, setPrintReport] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState(null);

  const openReportPreview = ({ type, patient, data }) => {
    try {
      setError(null);
      const report = buildReportDocument({ type, patient, data });
      setPreviewState({ report, rawPatient: patient });
      recordReportAuditEvent({
        action: 'VIEW_REPORT',
        reportType: type,
        patientId: patient?.id,
        reportNumber: report.reportNumber,
      });
    } catch (err) {
      setError(err.message || 'Unable to open report preview.');
    }
  };

  const triggerIsolatedPrint = (report, rawPatient) => {
    if (!report) return;
    setPrintReport(report);
    recordReportAuditEvent({
      action: 'PRINT_REPORT',
      reportType: report.type,
      patientId: rawPatient?.id,
      reportNumber: report.reportNumber,
    });
    // Wait for portal render, then invoke browser print on the isolated A4 container
    setTimeout(() => {
      window.print();
    }, 120);
  };

  const printReportNow = ({ type, patient, data }) => {
    try {
      setError(null);
      const report = buildReportDocument({ type, patient, data });
      triggerIsolatedPrint(report, patient);
    } catch (err) {
      setError(err.message || 'Unable to print report.');
    }
  };

  const downloadReportPDF = async ({ type, patient, data, existingReport }) => {
    try {
      setError(null);
      setIsDownloading(true);
      const report = existingReport || buildReportDocument({ type, patient, data });
      await generateAndDownloadReportPDF(report, patient);
    } catch (err) {
      setError(err.message || 'PDF generation failed. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <ReportContext.Provider
      value={{
        openReportPreview,
        printReportNow,
        downloadReportPDF,
        isDownloading,
        error,
      }}
    >
      {children}

      {/* Centered A4 Preview Modal */}
      {previewState && (
        <ReportPreviewModal
          report={previewState.report}
          isDownloading={isDownloading}
          error={error}
          onClose={() => {
            setPreviewState(null);
            setError(null);
          }}
          onPrint={() => triggerIsolatedPrint(previewState.report, previewState.rawPatient)}
          onDownloadPDF={() =>
            downloadReportPDF({
              existingReport: previewState.report,
              patient: previewState.rawPatient,
            })
          }
        />
      )}

      {/* Isolated Print-Only Portal (Hidden on Screen, Exclusively Printed on @media print) */}
      {printReport &&
        createPortal(
          <div id="bloomlife-print-root" className="hidden print:block bg-white text-slate-900">
            <ReportDocumentView report={printReport} />
          </div>,
          document.body
        )}
    </ReportContext.Provider>
  );
}

export function useReport() {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error('useReport must be used within ReportProvider');
  return ctx;
}
