import { PDFDocument } from 'pdf-lib';

/**
 * Reads a File object and returns its ArrayBuffer.
 * @param {File} file 
 * @returns {Promise<ArrayBuffer>}
 */
const readFileAsArrayBuffer = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Merges multiple PDF files and inserts blank pages between them.
 * @param {File[]} files - Array of PDF File objects.
 * @param {number} blankPagesCount - Number of blank pages to insert between documents.
 * @returns {Promise<string>} - A URL representing the merged PDF Blob.
 */
export const mergePdfs = async (files, blankPagesCount = 1) => {
  if (!files || files.length === 0) return null;

  try {
    // Create a new blank document for the final output
    const mergedPdf = await PDFDocument.create();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileBuffer = await readFileAsArrayBuffer(file);
      
      // Load the current PDF document
      const currentPdf = await PDFDocument.load(fileBuffer);
      const pageIndices = currentPdf.getPageIndices();

      // Copy all pages from current document to the merged document
      const copiedPages = await mergedPdf.copyPages(currentPdf, pageIndices);
      
      let lastPageDimensions = { width: 595.28, height: 841.89 }; // Default A4
      
      copiedPages.forEach((page) => {
        mergedPdf.addPage(page);
        lastPageDimensions = page.getSize();
      });

      // Add blank pages if it's not the last document in the queue
      if (i < files.length - 1 && blankPagesCount > 0) {
        for (let j = 0; j < blankPagesCount; j++) {
          mergedPdf.addPage([lastPageDimensions.width, lastPageDimensions.height]);
        }
      }
    }

    // Serialize the merged PDF to a Uint8Array
    const mergedPdfBytes = await mergedPdf.save();

    // Create a Blob and Object URL
    const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Error merging PDFs:', error);
    throw error;
  }
};
