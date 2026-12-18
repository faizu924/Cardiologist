import { useState } from 'react';
import {
  X,
  Printer,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Scan,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { ReportDocumentView } from './ReportComponents';

export default function ReportPreviewModal({
  report,
  onClose,
  onPrint,
  onDownloadPDF,
  isDownloading,
  error,
}) {
  const [zoom, setZoom] = useState(0.85);
  const [fullscreen, setFullscreen] = useState(false);
  const [page, setPage] = useState(1);

  if (!report) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5">
      <div
        className={`bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden transition-all ${
          fullscreen ? 'w-full h-full rounded-none' : 'w-full max-w-[1120px] h-[92vh]'
        }`}
      >
        {/* Top Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                {report.title}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DFF1FD] text-[#0284C7] text-[10.5px] font-semibold">
                {report.type.replace(/_/g, ' ')}
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Patient: <strong className="text-slate-700">{report.patient?.name}</strong> • Report No:{' '}
              <strong className="text-slate-700">{report.reportNumber}</strong>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Page Nav */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 rounded-xl px-2 py-1 text-xs font-semibold text-slate-600">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1 hover:text-slate-900"
                title="Previous Page"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-1">Page {page}</span>
              <button
                onClick={() => setPage((p) => p + 1)}
                className="p-1 hover:text-slate-900"
                title="Next Page"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-1 bg-slate-100 rounded-xl px-2 py-1 text-xs font-semibold text-slate-600">
              <button
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
                className="p-1 hover:text-slate-900"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="w-11 text-center">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
                className="p-1 hover:text-slate-900"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setZoom(0.85)}
                className="px-1.5 py-0.5 rounded hover:bg-white text-[11px]"
                title="Fit to Page"
              >
                <Scan className="w-3.5 h-3.5 inline mr-0.5" />
                Fit
              </button>
            </div>

            {/* Fullscreen */}
            <button
              onClick={() => setFullscreen((f) => !f)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
              title="Toggle Fullscreen"
            >
              {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Print */}
            <button
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            {/* Download PDF */}
            <button
              disabled={isDownloading}
              onClick={onDownloadPDF}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white text-xs font-semibold transition-colors"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="px-5 py-2.5 bg-rose-50 border-b border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Soft Light-Grey Preview Canvas with White A4 Document */}
        <div className="flex-1 overflow-auto bg-[#E2E8F0] p-6 sm:p-8 flex justify-center items-start">
          {report.isUploadedDocument && report.fileUrl ? (
            <div className="bg-white rounded-xl shadow-lg p-3 w-full max-w-[900px] h-[75vh] flex flex-col">
              {report.mimeType?.startsWith('image/') ? (
                <img
                  src={report.fileUrl}
                  alt={report.title}
                  className="max-h-full max-w-full object-contain mx-auto"
                />
              ) : (
                <iframe
                  src={report.fileUrl}
                  title={report.title}
                  className="w-full h-full border-0 rounded"
                />
              )}
            </div>
          ) : (
            <div
              className="origin-top transition-transform duration-150"
              style={{ transform: `scale(${zoom})`, marginBottom: `${(zoom - 1) * 280}px` }}
            >
              <ReportDocumentView report={report} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
