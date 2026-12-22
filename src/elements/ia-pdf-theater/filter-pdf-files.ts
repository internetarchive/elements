import type { PdfSourceFile } from './types';

/**
 * Filters the file list to return only viewable PDF files.
 * Files are returned in natural order (preserves input order).
 *
 * @param files - Array of files from item metadata
 * @returns Array of PDF files in natural order
 */
export function filterPdfFiles(files: PdfSourceFile[]): PdfSourceFile[] {
  return files.filter((file) => {
    const format = file.format?.toLowerCase() ?? '';
    const name = file.name?.toLowerCase() ?? '';

    // Match PDF format or .pdf extension
    return format === 'pdf' || name.endsWith('.pdf');
  });
}

/**
 * Checks if an item has viewable PDF files.
 *
 * @param files - Array of files from item metadata
 * @returns True if the item has at least one PDF file
 */
export function hasPdfFiles(files: PdfSourceFile[]): boolean {
  return filterPdfFiles(files).length > 0;
}

/**
 * Checks if a file is an original PDF (not derived).
 * Matches petabox logic in BookLikeFiles::file_is_original_pdf
 *
 * @param file - File to check
 * @returns True if file is an original PDF
 */
export function isOriginalPdf(file: PdfSourceFile): boolean {
  const source = file.source?.toLowerCase() ?? '';
  const format = file.format?.toLowerCase() ?? '';

  return source.includes('original') && format.includes('pdf');
}

/**
 * Checks if an item has original (non-derived) PDF files.
 *
 * @param files - Array of files from item metadata
 * @returns True if the item has at least one original PDF
 */
export function hasOriginalPdf(files: PdfSourceFile[]): boolean {
  return files.some(isOriginalPdf);
}
