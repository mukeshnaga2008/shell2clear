import { ExperimentalLabRecord } from '../types';

/**
 * Downloads a string as a CSV file to the user's browser
 */
export function downloadCSV(filename: string, csvContent: string) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Converts array of experimental records to CSV string
 */
export function exportLabRecordsToCSV(records: ExperimentalLabRecord[]): string {
  const headers = [
    'Sample ID',
    'Batch ID',
    'Timestamp',
    'Effluent Source',
    'Chitosan Dosage (mg/L)',
    'Initial pH',
    'Final pH',
    'Initial Turbidity (NTU)',
    'Final Turbidity (NTU)',
    'Turbidity Removal (%)',
    'Initial Colour (Hazen)',
    'Final Colour (Hazen)',
    'Colour Removal (%)',
    'Settling Time (min)',
    'Initial COD (mg/L)',
    'Final COD (mg/L)',
    'Operator',
    'Notes'
  ];

  const rows = records.map(r => [
    r.sampleId,
    r.batchId,
    r.timestamp,
    `"${r.effluentSource.replace(/"/g, '""')}"`,
    r.chitosanDosageMgL,
    r.initialPh,
    r.finalPh,
    r.initialTurbidityNtu,
    r.finalTurbidityNtu,
    r.turbidityRemovalPercent,
    r.initialColourHazen,
    r.finalColourHazen,
    r.colourRemovalPercent,
    r.settlingTimeMin,
    r.codInitialMgL ?? '',
    r.codFinalMgL ?? '',
    `"${r.operator.replace(/"/g, '""')}"`,
    `"${(r.notes || '').replace(/"/g, '""')}"`
  ]);

  return [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
}

export interface CSVParseResult {
  records: ExperimentalLabRecord[];
  errors: string[];
}

/**
 * Parses and validates uploaded CSV file containing experimental lab data.
 */
export function parseLabRecordsCSV(csvText: string): CSVParseResult {
  const lines = csvText.trim().split(/\r?\n/).filter(line => line.trim().length > 0);
  const errors: string[] = [];
  const records: ExperimentalLabRecord[] = [];

  if (lines.length < 2) {
    errors.push('CSV file is empty or missing data rows.');
    return { records, errors };
  }

  // Header row
  const headerLine = lines[0].toLowerCase();
  const requiredKeywords = ['sample', 'chitosan', 'turbidity', 'ph'];
  for (const kw of requiredKeywords) {
    if (!headerLine.includes(kw)) {
      errors.push(`Missing expected column keyword: "${kw}" in CSV header.`);
    }
  }

  if (errors.length > 0) {
    return { records, errors };
  }

  // Parse rows
  for (let i = 1; i < lines.length; i++) {
    const rawLine = lines[i];
    // Regex to split by comma outside quotes
    const values = rawLine.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(v => v.replace(/^"|"$/g, '').trim());

    if (values.length < 9) {
      errors.push(`Row ${i + 1}: Insufficient columns (found ${values.length}, expected at least 9).`);
      continue;
    }

    const sampleId = values[0] || `SMP-${Date.now()}-${i}`;
    const batchId = values[1] || 'BATCH-EXP';
    const timestamp = values[2] || new Date().toISOString();
    const effluentSource = values[3] || 'Textile Effluent';
    const dosage = parseFloat(values[4]);
    const initPh = parseFloat(values[5]);
    const finalPh = parseFloat(values[6]);
    const initTurb = parseFloat(values[7]);
    const finalTurb = parseFloat(values[8]);

    if (isNaN(dosage) || isNaN(initPh) || isNaN(finalPh) || isNaN(initTurb) || isNaN(finalTurb)) {
      errors.push(`Row ${i + 1}: Invalid numerical data for dosage, pH, or turbidity.`);
      continue;
    }

    const turbRemoval = initTurb > 0 ? Number((((initTurb - finalTurb) / initTurb) * 100).toFixed(2)) : 0;
    const initCol = parseFloat(values[10]) || 400;
    const finalCol = parseFloat(values[11]) || 80;
    const colRemoval = initCol > 0 ? Number((((initCol - finalCol) / initCol) * 100).toFixed(2)) : 0;
    const settlingTime = parseFloat(values[13]) || 30;

    records.push({
      id: `imp-${Date.now()}-${i}`,
      sampleId,
      batchId,
      timestamp,
      effluentSource,
      chitosanDosageMgL: dosage,
      initialPh: initPh,
      finalPh: finalPh,
      initialTurbidityNtu: initTurb,
      finalTurbidityNtu: finalTurb,
      turbidityRemovalPercent: turbRemoval,
      initialColourHazen: initCol,
      finalColourHazen: finalCol,
      colourRemovalPercent: colRemoval,
      settlingTimeMin: settlingTime,
      operator: values[16] || 'Imported Analyst',
      notes: values[17] || 'Imported via CSV',
      isVerified: true,
    });
  }

  return { records, errors };
}
