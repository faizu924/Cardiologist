import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  HOSPITAL_CONFIG,
  formatReportFilename,
  recordReportAuditEvent,
} from './hospitalConfig';

export async function generateAndDownloadReportPDF(report, rawPatient) {
  if (!report) {
    throw new Error('Cannot generate PDF: Missing report data.');
  }

  // For real uploaded files with an object/file URL, download the original file directly
  if (report.isUploadedDocument && report.fileUrl) {
    const a = document.createElement('a');
    a.href = report.fileUrl;
    a.download = formatReportFilename(report.slug, rawPatient);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    recordReportAuditEvent({
      action: 'DOWNLOAD_ORIGINAL_DOCUMENT',
      reportType: report.type,
      patientId: rawPatient?.id,
      reportNumber: report.reportNumber,
    });
    return;
  }

  const orientation = report.landscape ? 'landscape' : 'portrait';
  const doc = new jsPDF({ orientation, unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 13;
  const contentWidth = pageWidth - margin * 2;

  let y = margin;

  // --- HOSPITAL HEADER ---
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(margin, y, contentWidth, 24, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(0, 139, 139);
  doc.text('BloomLife Hospital', margin + 4, y + 7);

  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  doc.text(HOSPITAL_CONFIG.department, margin + 4, y + 12.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Address: ${HOSPITAL_CONFIG.address}  |  Tel: ${HOSPITAL_CONFIG.phone}  |  Email: ${HOSPITAL_CONFIG.email}`,
    margin + 4,
    y + 18.5
  );

  // Right side: Report No & Generated At
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`Report No: ${report.reportNumber}`, pageWidth - margin - 4, y + 7, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Generated: ${report.generatedAt}`, pageWidth - margin - 4, y + 12.5, { align: 'right' });

  y += 28;

  // --- REPORT TITLE ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(report.title, pageWidth / 2, y + 4, { align: 'center' });
  y += 9;

  // --- PATIENT INFORMATION BOX ---
  const p = report.patient || {};
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 8.5,
      cellPadding: 2.2,
      textColor: [30, 41, 59],
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
    },
    body: [
      ['Patient Name', p.name || 'Not Available', 'UHID', p.uhid || 'Not Recorded'],
      ['Age / Gender', `${p.age || 'Not Recorded'} / ${p.gender || 'Not Recorded'}`, 'Visit ID / OPD-IPD', `${p.visitId || 'N/A'} (${p.opdIpdNo || 'N/A'})`],
      ['Consulting Doctor', p.consultingDoctor || 'Dr. Smith', 'Department', p.department || 'Cardiology'],
      ['Visit Date', p.visitDate || 'Not Recorded', 'Report Date', p.reportDate || 'Not Recorded'],
    ],
    columnStyles: {
      0: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 32 },
      1: { cellWidth: contentWidth / 2 - 32 },
      2: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 34 },
      3: { cellWidth: contentWidth / 2 - 34 },
    },
  });

  y = doc.lastAutoTable.finalY + 6;

  // --- SECTIONS ---
  for (const section of report.sections || []) {
    if (y > pageHeight - 38) {
      doc.addPage();
      y = margin;
    }

    // Section Heading
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 6.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(section.heading.toUpperCase(), margin + 2.5, y + 4.5);
    y += 8;

    if (section.type === 'keyValue') {
      autoTable(doc, {
        startY: y,
        margin: { left: margin, right: margin },
        theme: 'grid',
        styles: {
          fontSize: 8.5,
          cellPadding: 2.2,
          textColor: [30, 41, 59],
          lineColor: [226, 232, 240],
          lineWidth: 0.2,
        },
        body: section.rows || [],
        columnStyles: {
          0: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 52 },
        },
      });
      y = doc.lastAutoTable.finalY + 5;
    } else if (section.type === 'table') {
      autoTable(doc, {
        startY: y,
        margin: { left: margin, right: margin },
        theme: 'grid',
        head: [section.headers || []],
        body: section.rows || [],
        styles: {
          fontSize: 8.2,
          cellPadding: 2.2,
          textColor: [30, 41, 59],
          lineColor: [203, 213, 225],
          lineWidth: 0.2,
        },
        headStyles: {
          fillColor: [241, 245, 249],
          textColor: [15, 23, 42],
          fontStyle: 'bold',
        },
        showHead: 'everyPage',
      });
      y = doc.lastAutoTable.finalY + 5;
    } else if (section.type === 'bullets') {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(30, 41, 59);
      for (const item of section.items || []) {
        const lines = doc.splitTextToSize(`•  ${item}`, contentWidth - 4);
        if (y + lines.length * 4.5 > pageHeight - 28) {
          doc.addPage();
          y = margin;
        }
        doc.text(lines, margin + 2, y + 3);
        y += lines.length * 4.5 + 1;
      }
      y += 3;
    } else if (section.type === 'chart') {
      const boxH = 26;
      if (y + boxH > pageHeight - 30) {
        doc.addPage();
        y = margin;
      }
      doc.setDrawColor(203, 213, 225);
      doc.setFillColor(255, 250, 250);
      doc.rect(margin, y, contentWidth, boxH, 'FD');

      // Draw crisp vector waveform / trend line
      doc.setDrawColor(2, 132, 199);
      doc.setLineWidth(0.5);
      const pts = section.chartType === 'ecg'
        ? [13, 13, 11, 13, 13, 16, 4, 21, 13, 13, 10, 13, 13, 13, 11, 13, 13, 16, 4, 21, 13, 13, 10, 13]
        : [10, 12, 14, 12, 11, 13, 11, 10, 12, 11, 13, 11];
      const stepX = (contentWidth - 8) / (pts.length - 1);
      for (let i = 0; i < pts.length - 1; i++) {
        doc.line(margin + 4 + i * stepX, y + pts[i], margin + 4 + (i + 1) * stepX, y + pts[i + 1]);
      }
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(
        section.chartType === 'ecg'
          ? '25 mm/s • 10 mm/mV — Representative 12-Lead ECG Trace'
          : `Latest BP: ${section.bpLabel || '138/86'} mmHg  |  HR: ${section.hrLabel || '78 bpm'}`,
        margin + 4,
        y + boxH - 2
      );
      y += boxH + 5;
    }
  }

  // --- SIGNATURE & VERIFICATION BLOCK ---
  if (y > pageHeight - 36) {
    doc.addPage();
    y = margin;
  }
  const f = report.footer || {};
  y += 2;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(`Verification Status: ${f.verificationStatus || 'Pending Verification'}`, margin, y + 3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(`Medical Reg. No: ${f.regNo || 'Not Available'}`, margin, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(f.doctorName || 'Dr. Smith', pageWidth - margin, y + 3, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(f.designation || 'Consultant Cardiologist', pageWidth - margin, y + 8, { align: 'right' });
  doc.text(`Authorized Signature: ${f.signatureLabel || 'Not Available'}`, pageWidth - margin, y + 13, {
    align: 'right',
  });

  // --- PAGE NUMBERS & CONFIDENTIAL FOOTER ON EVERY PAGE ---
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(HOSPITAL_CONFIG.confidentialNotice, margin, pageHeight - 8);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  }

  const filename = formatReportFilename(report.slug, rawPatient);
  doc.save(filename);

  recordReportAuditEvent({
    action: 'DOWNLOAD_PDF',
    reportType: report.type,
    patientId: rawPatient?.id,
    reportNumber: report.reportNumber,
  });

  return filename;
}
