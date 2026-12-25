import { describe, it, expect, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { mergePDFs } from '@/lib/pdf/processors/merge';
import { splitPDF } from '@/lib/pdf/processors/split';
import { compressPDF } from '@/lib/pdf/processors/compress';
import { imagesToPDF } from '@/lib/pdf/processors/image-to-pdf';

function makeFileWithArrayBuffer(bytes: Uint8Array, name: string, type: string): File {
  const file = new File([bytes as unknown as BlobPart], name, { type });
  Object.defineProperty(file, 'arrayBuffer', {
    value: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  });
  return file;
}

async function createSamplePdfFile(name: string, pageCount: number): Promise<File> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    const page = doc.addPage([300, 400]);
    page.drawText(`${name} - Page ${i + 1}`, { x: 24, y: 350, size: 14 });
  }
  const bytes = await doc.save();
  return makeFileWithArrayBuffer(bytes, name, 'application/pdf');
}

// Valid minimal 1x1 JPEG image
const TINY_JPEG_BYTES = new Uint8Array([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x01, 0x00, 0x48,
  0x00, 0x48, 0x00, 0x00, 0xff, 0xdb, 0x00, 0x43, 0x00, 0x03, 0x02, 0x02, 0x03, 0x02, 0x02, 0x03,
  0x03, 0x03, 0x03, 0x04, 0x03, 0x03, 0x04, 0x05, 0x08, 0x05, 0x05, 0x04, 0x04, 0x05, 0x0a, 0x07,
  0x07, 0x06, 0x08, 0x0c, 0x0a, 0x0c, 0x0c, 0x0b, 0x0a, 0x0b, 0x0b, 0x0d, 0x0e, 0x12, 0x10, 0x0d,
  0x0e, 0x11, 0x0e, 0x0b, 0x0b, 0x10, 0x16, 0x10, 0x11, 0x13, 0x14, 0x15, 0x15, 0x15, 0x0c, 0x0f,
  0x17, 0x18, 0x16, 0x14, 0x18, 0x12, 0x14, 0x15, 0x14, 0xff, 0xc0, 0x00, 0x0b, 0x08, 0x00, 0x01,
  0x00, 0x01, 0x01, 0x01, 0x11, 0x00, 0xff, 0xc4, 0x00, 0x14, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00,
  0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x09, 0xff, 0xc4, 0x00, 0x14,
  0x10, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
  0x00, 0x00, 0xff, 0xda, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00, 0xd2, 0xcf, 0x20, 0xff,
  0xd9,
]);

async function blobToUint8Array(blob: Blob): Promise<Uint8Array> {
  if (typeof blob.arrayBuffer === 'function') {
    return new Uint8Array(await blob.arrayBuffer());
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
}

describe('Core PDF Tools End-to-End (merge, split, compress, jpg-to-pdf)', () => {
  it('merges two PDFs into a 5-page PDF', async () => {
    const a = await createSamplePdfFile('a.pdf', 2);
    const b = await createSamplePdfFile('b.pdf', 3);
    const output = await mergePDFs([a, b]);

    expect(output.success, output.error?.message).toBe(true);
    expect(output.result).toBeInstanceOf(Blob);
    const bytes = await blobToUint8Array(output.result as Blob);
    const mergedDoc = await PDFDocument.load(bytes);
    expect(mergedDoc.getPageCount()).toBe(5);
  });

  it('splits a 4-page PDF into requested page range', async () => {
    const doc = await createSamplePdfFile('four.pdf', 4);
    const output = await splitPDF(doc, { ranges: [{ start: 1, end: 2 }] });

    expect(output.success, output.error?.message).toBe(true);
    const res = Array.isArray(output.result) ? output.result[0] : (output.result as Blob);
    const bytes = await blobToUint8Array(res);
    const splitDoc = await PDFDocument.load(bytes);
    expect(splitDoc.getPageCount()).toBe(2);
  });

  it('compresses a PDF via standard worker pipeline and ships worker runtime assets', async () => {
    // Verify browser compression worker & WASM runtime assets exist
    expect(existsSync(join(process.cwd(), 'public', 'workers', 'compress.worker.js'))).toBe(true);
    expect(existsSync(join(process.cwd(), 'public', 'coherentpdf.browser.min.js'))).toBe(true);
    expect(existsSync(join(process.cwd(), 'public', 'pymupdf-wasm', 'pymupdf.js'))).toBe(true);

    const doc = await createSamplePdfFile('sample.pdf', 3);
    const origBytes = await doc.arrayBuffer();

    // Provide a standards-compliant Worker shim in jsdom that compresses with pdf-lib object streams
    const OriginalWorker = globalThis.Worker;
    class MockCompressWorker {
      onmessage: ((e: MessageEvent) => void) | null = null;
      onerror: ((e: ErrorEvent) => void) | null = null;
      async postMessage(payload: { pdfData: ArrayBuffer }) {
        const loaded = await PDFDocument.load(payload.pdfData);
        const outBytes = await loaded.save({ useObjectStreams: true });
        const buf = outBytes.buffer.slice(outBytes.byteOffset, outBytes.byteOffset + outBytes.byteLength);
        this.onmessage?.({
          data: { status: 'success', pdfBytes: buf, originalSize: origBytes.byteLength, compressedSize: outBytes.byteLength },
        } as MessageEvent);
      }
      terminate() {}
    }

    vi.stubGlobal('Worker', MockCompressWorker);
    try {
      const output = await compressPDF(doc, { algorithm: 'standard', quality: 'medium' });
      expect(output.success, output.error?.message).toBe(true);
      expect(output.result).toBeInstanceOf(Blob);
      const bytes = await blobToUint8Array(output.result as Blob);
      const compressedDoc = await PDFDocument.load(bytes);
      expect(compressedDoc.getPageCount()).toBe(3);
    } finally {
      vi.stubGlobal('Worker', OriginalWorker);
    }
  });

  it('converts a JPG image into a valid 1-page PDF', async () => {
    const jpg = makeFileWithArrayBuffer(TINY_JPEG_BYTES, 'photo.jpg', 'image/jpeg');
    const output = await imagesToPDF([jpg], { pageSize: 'A4', orientation: 'portrait' });

    expect(output.success, output.error?.message).toBe(true);
    expect(output.result).toBeInstanceOf(Blob);
    const bytes = await blobToUint8Array(output.result as Blob);
    const imgDoc = await PDFDocument.load(bytes);
    expect(imgDoc.getPageCount()).toBe(1);
  });
});
