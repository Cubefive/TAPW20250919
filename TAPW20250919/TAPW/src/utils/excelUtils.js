/**
 * Export data to Excel
 * @param {Array} data - The data to export
 * @param {Function} transform - Function to transform each item
 * @param {string} sheetName - Name of the Excel sheet
 * @param {string} fileNamePrefix - Prefix for the file name
 */
export function exportToExcel(data, transform, sheetName, fileNamePrefix) {
  console.log('Starting exportToExcel'); // Debug
  const worksheetData = data.map((item, index) => {
    console.log('Processing item:', item); // Debug
    return transform(item, index);
  });
  console.log('Worksheet data:', worksheetData); // Debug
  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '') + '_' + new Date().toTimeString().slice(0, 5).replace(/:/g, '');
  XLSX.writeFile(workbook, `${fileNamePrefix}_${date}.xlsx`);
  console.log(`Exported ${data.length} items to ${fileNamePrefix}_${date}.xlsx`); // Debug
}

/**
 * Import data from Excel
 * @param {File} file - The Excel file to import
 * @param {Function} transform - Function to transform each row
 * @param {Function} onComplete - Callback with imported data
 * @param {string} storageKey - Key for localStorage
 */
export function importFromExcel(file, transform, onComplete, storageKey) {
  console.log('Starting importFromExcel'); // Debug
  const reader = new FileReader();
  reader.onload = (e) => {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    const importedData = jsonData
      .map((row, index) => transform(row, index))
      .filter(item => item !== null);
    onComplete(importedData);
  };
  reader.readAsArrayBuffer(file);
}