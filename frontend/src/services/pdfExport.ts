import { jsPDF } from 'jspdf';
import { HealthRecord } from '../types/health';

/**
 * Exports Personal Health Notebook records to a formatted PDF.
 * Triggered ONLY by explicit user action (Export PDF or Share with Physician).
 */
export function exportHealthRecordsToPdf(
  records: HealthRecord[],
  options: { physicianShare?: boolean; patientLabel?: string } = {}
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 48;

  // Header
  doc.setFillColor(6, 78, 59); // Deep Emerald
  doc.rect(0, 0, pageWidth, 84, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('Swasth Saathi Voice — Health Notebook Export', 40, 38);
  doc.setFontSize(10);
  doc.text(
    options.physicianShare
      ? `Prepared for Physician Review • ${options.patientLabel || 'Demo Patient'}`
      : `Personal Health Summary • Generated ${new Date().toLocaleString()}`,
    40,
    58
  );

  y = 110;
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(9);
  doc.text(
    'Disclaimer: Informational health log only. Not a confirmed medical diagnosis or prescription.',
    40,
    y
  );
  y += 24;

  if (records.length === 0) {
    doc.setFontSize(12);
    doc.text('No health records selected for export.', 40, y);
  } else {
    records.forEach((rec, index) => {
      if (y > 720) {
        doc.addPage();
        y = 48;
      }

      doc.setDrawColor(209, 250, 229);
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(36, y - 12, pageWidth - 72, 118, 6, 6, 'FD');

      doc.setFontSize(11);
      doc.setTextColor(6, 78, 59);
      const tag = rec.isSample ? '[SAMPLE DATA]' : '[USER RECORD]';
      doc.text(
        `${index + 1}. ${rec.symptoms.join(', ') || 'General Check-in'}  •  Triage: ${rec.triageCategory}  ${tag}`,
        46,
        y + 6
      );

      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(
        `Date: ${new Date(rec.timestamp).toLocaleString()} | Severity: ${rec.severity} | Duration: ${rec.duration} | Lang: ${rec.language.toUpperCase()}`,
        46,
        y + 22
      );

      const transcriptLines = doc.splitTextToSize(`Transcript: "${rec.transcript}"`, pageWidth - 96);
      doc.text(transcriptLines.slice(0, 2), 46, y + 38);

      const recLines = doc.splitTextToSize(`Guidance: ${rec.recommendation}`, pageWidth - 96);
      doc.text(recLines.slice(0, 3), 46, y + 66);

      y += 132;
    });
  }

  const filename = options.physicianShare
    ? 'swasth-saathi-physician-summary.pdf'
    : 'swasth-saathi-health-notebook.pdf';
  doc.save(filename);
}
