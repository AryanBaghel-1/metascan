import { PdfMetadata } from '../types/metadata';

/**
 * Extracts metadata from a PDF file.
 * Returns a promise resolving to PdfMetadata.
 * Throws an error if the PDF is corrupted or invalid.
 */
export async function extractPdfMetadata(file: File): Promise<PdfMetadata> {
  try {
    // Dynamically import pdfjs-dist on client side to avoid SSR build failures.
    const pdfjsLib = await import('pdfjs-dist');
    
    // Initialize PDFJS worker on the client side
    if (typeof window !== 'undefined' && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
      const version = pdfjsLib.version || '6.1.200';
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;
    }

    const arrayBuffer = await file.arrayBuffer();
    
    // Load the PDF document
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    // Page count
    const numPages = pdf.numPages;

    // Retrieve metadata (like creator, version)
    let pdfVersion = undefined;
    try {
      const meta = await pdf.getMetadata();
      if (meta && meta.info && (meta.info as any).PDFFormatVersion) {
        pdfVersion = String((meta.info as any).PDFFormatVersion);
      }
    } catch (e) {
      console.warn("Failed to retrieve document metadata from pdfjs getMetadata:", e);
    }

    // Fallback: If metadata didn't expose the format version, read it from header bytes
    if (!pdfVersion) {
      try {
        const headerBytes = new Uint8Array(arrayBuffer.slice(0, 15));
        const headerString = new TextDecoder().decode(headerBytes);
        const match = headerString.match(/%PDF-([0-9.]+)/);
        if (match && match[1]) {
          pdfVersion = match[1];
        }
      } catch (e) {
        console.warn("Failed to decode PDF header bytes:", e);
      }
    }

    return {
      numPages,
      pdfVersion: pdfVersion || undefined,
    };
  } catch (err) {
    console.error("Error in extractPdfMetadata:", err);
    throw new Error("Invalid or corrupted PDF file");
  }
}
