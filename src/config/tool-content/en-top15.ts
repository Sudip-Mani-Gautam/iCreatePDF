/**
 * Verified SEO content for the top 15 PDF tools (English)
 * Every title, meta description, step, limit, and FAQ is verified against the actual tool implementation.
 */

import type { ToolContent } from '@/types/tool';

export const toolContentEnTop15: Record<string, ToolContent> = {
  'merge-pdf': {
    title: 'Merge PDF',
    seoTitle: 'Merge PDF Online Free — No Upload, No Sign-Up | iCreatePDF',
    metaDescription:
      'Combine multiple PDFs into one file free online. Reorder pages, no upload, no sign-up, no watermark — merging happens privately in your browser.',
    keywords: [
      'merge pdf',
      'combine pdf',
      'merge pdf online free',
      'join pdf files',
      'pdf merger no upload',
    ],
    description: `
      <p><strong>Merge PDF</strong> lets you combine multiple PDF files into a single document directly inside your browser. Whether you are putting together reports, invoices, applications, or study notes, you can drag your files into the exact order you want and download one clean PDF in seconds.</p>
      <p>Because merging runs locally on your device, your original text, images, and links stay sharp with no recompression and no watermark added. You can also keep existing bookmarks from your source files.</p>
    `,
    howToTitle: 'How to Merge PDFs',
    howToUse: [
      {
        step: 1,
        title: 'Add your PDF files',
        description:
          'Drag and drop two or more PDFs into the drop zone, or click to pick them from your device.',
      },
      {
        step: 2,
        title: 'Reorder files and options',
        description:
          'Drag files up or down to set the final order, remove any file you do not need, and choose whether to preserve bookmarks.',
      },
      {
        step: 3,
        title: 'Merge and download',
        description:
          'Click Merge PDF to combine everything locally in your browser, then save the merged PDF to your device.',
      },
    ],
    whyNoUpload:
      'Contracts, bank statements, and IDs should not have to travel across third-party servers just to be combined. iCreatePDF merges your PDFs locally inside your browser tab so your files never leave your device.',
    limits: {
      maxFiles: 'Up to 100 PDF files per merge.',
      sizeLimit:
        'No server file size cap. Practical limit depends on your device RAM (most modern laptops handle 100–500 MB smoothly; phones have less browser memory).',
      passwordHandling:
        'If a PDF has an open password, the uploader detects it and prompts you for the password to unlock it locally before merging.',
      qualityNote:
        'Lossless merge — pages, vector text, and embedded images are copied directly without re-encoding or adding watermarks.',
    },
    useCases: [
      {
        title: 'Reports and Proposals',
        description: 'Combine cover sheets, charts, and appendices into one shareable PDF.',
        icon: 'file-text',
      },
      {
        title: 'Applications and Forms',
        description: 'Join resumes, certificates, and supporting documents into a single upload file.',
        icon: 'briefcase',
      },
      {
        title: 'Invoices and Receipts',
        description: 'Group monthly statements and receipts into one organized file for bookkeeping.',
        icon: 'receipt',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer:
          'Yes. Merge PDF is completely free to use with no account, no trial limits, and no paid tier required.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. All merging runs locally inside your web browser. Your PDFs are never sent to our servers or stored online.',
      },
      {
        question: 'Is there a watermark?',
        answer:
          'No. iCreatePDF never adds watermarks, logos, or extra pages to your merged PDF.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. You can merge PDFs on iPhone, iPad, and Android browsers directly. For very large PDFs, a desktop browser with more RAM is faster.',
      },
      {
        question: 'Will merging reduce the quality of my PDF?',
        answer:
          'No. Pages are copied directly from your original files without recompressing images or turning text into images.',
      },
      {
        question: 'Can I merge password-protected PDFs?',
        answer:
          'Yes, as long as you know the password. When you select a password-protected PDF, the tool prompts you to enter the password locally so it can unlock and include the file.',
      },
    ],
  },

  'compress-pdf': {
    title: 'Compress PDF',
    seoTitle: 'Compress PDF Online Free — Reduce PDF Size, No Upload | iCreatePDF',
    metaDescription:
      'Reduce PDF file size free online for email and upload forms. No upload, no sign-up — compression runs privately in your browser.',
    keywords: [
      'compress pdf',
      'reduce pdf file size',
      'compress pdf online free',
      'shrink pdf',
      'pdf compressor no upload',
    ],
    description: `
      <p><strong>Compress PDF</strong> shrinks large PDF files directly in your browser so they fit email attachment limits and online upload portals. You can compress a single file with a live before/after preview or compress up to 10 PDFs in one batch.</p>
      <p>Choose the compression level that fits your document—lighter optimization to preserve maximum detail, or stronger image compression for scans and photo-heavy PDFs. Everything runs locally with no server upload.</p>
    `,
    howToTitle: 'How to Compress a PDF',
    howToUse: [
      {
        step: 1,
        title: 'Select your PDF file(s)',
        description:
          'Drag and drop one or up to 10 PDF files into the tool, or click to browse your device.',
      },
      {
        step: 2,
        title: 'Pick a compression level',
        description:
          'Choose your preferred quality level and options (such as image optimization or removing metadata) and check the preview.',
      },
      {
        step: 3,
        title: 'Compress and download',
        description:
          'Click Compress PDF, review the size reduction, and download your smaller PDF (or a ZIP archive for multiple files).',
      },
    ],
    whyNoUpload:
      'Large PDFs often contain sensitive scans, contracts, or personal records, and uploading them over slow connections wastes time. Running compression locally in your browser keeps your files private and avoids upload wait times.',
    limits: {
      maxFiles: 'Up to 10 PDF files per batch.',
      sizeLimit:
        'No server file size cap. Practical size is limited by your browser RAM (very large multi-hundred-MB scans may take longer on mobile devices).',
      passwordHandling:
        'Encrypted PDFs trigger a local password prompt on selection so they can be unlocked in-browser before compressing.',
      qualityNote:
        'Scanned and image-heavy PDFs shrink the most. Stronger compression lowers image resolution/quality to save space, while already-compact text-only PDFs may shrink only slightly.',
    },
    useCases: [
      {
        title: 'Email Attachments',
        description: 'Reduce oversized PDFs to fit standard 10 MB or 25 MB email attachment caps.',
        icon: 'mail',
      },
      {
        title: 'Online Forms and Portals',
        description: 'Meet strict file size limits on job, visa, tax, and university upload forms.',
        icon: 'globe',
      },
      {
        title: 'Faster Sharing and Storage',
        description: 'Keep archives smaller on your drive and quicker to open on mobile networks.',
        icon: 'hard-drive',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer:
          'Yes. Compress PDF is free with no daily limits, no sign-up, and no paid upgrade needed.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. Compression runs completely inside your browser using local processing. Your PDF never leaves your device.',
      },
      {
        question: 'Is there a watermark?',
        answer:
          'No. Your compressed PDF is clean with zero watermarks added.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. It runs in modern mobile browsers on iOS and Android, though compressing very large multi-page scans works best on desktop.',
      },
      {
        question: 'Why did my PDF shrink a lot (or only a little)?',
        answer:
          'PDFs with high-resolution scans or photos usually shrink dramatically because images can be downsampled and recompressed. Text-only PDFs that are already compressed have much less extra data to remove.',
      },
    ],
  },

  'split-pdf': {
    title: 'Split PDF',
    seoTitle: 'Split PDF Online Free — Extract Pages, No Upload | iCreatePDF',
    metaDescription:
      'Split a PDF into separate files or extract page ranges free online. No upload, no sign-up, no watermark — works privately in your browser.',
    keywords: [
      'split pdf',
      'extract pdf pages',
      'split pdf online free',
      'separate pdf pages',
      'divide pdf no upload',
    ],
    description: `
      <p><strong>Split PDF</strong> separates a multi-page PDF into smaller documents right in your browser. You can enter custom page ranges (like 1-3, 5, 8-12), split every page into its own PDF, split by odd/even pages, split evenly into N parts, split by bookmarks, or click page thumbnails visually.</p>
      <p>Every extracted file keeps the original text sharpness and image quality with no watermarks, and multiple output files can be downloaded individually or together as a ZIP.</p>
    `,
    howToTitle: 'How to Split a PDF',
    howToUse: [
      {
        step: 1,
        title: 'Choose your PDF',
        description:
          'Drop a PDF into the tool or click to select one from your device. Page previews load locally in your browser.',
      },
      {
        step: 2,
        title: 'Select how to split',
        description:
          'Pick a split mode—custom page ranges, visual page selection, every page, even/odd pages, bookmarks, or equal parts.',
      },
      {
        step: 3,
        title: 'Split and download',
        description:
          'Click Split PDF to create the new files locally, then download them individually or as a single ZIP file.',
      },
    ],
    whyNoUpload:
      'Splitting a long contract, medical packet, or financial statement just to pull out two pages should not require sending the whole document to a cloud server. Everything runs in your browser tab.',
    limits: {
      maxFiles: '1 PDF file at a time.',
      sizeLimit:
        'No server size limit; bounded by device RAM. Visual thumbnail previews render up to the first 50 pages for smooth performance, while page-range splitting supports all pages.',
      passwordHandling:
        'Password-protected PDFs can be unlocked locally when you enter the password on upload.',
      qualityNote:
        'Lossless extraction — split pages keep their original fonts, vectors, and image resolution with no re-encoding.',
    },
    useCases: [
      {
        title: 'Extract Signed Pages',
        description: 'Pull out signature pages or specific clauses from long contracts.',
        icon: 'book',
      },
      {
        title: 'Separate Bulk Scans',
        description: 'Break one multi-document scan into individual files for each record.',
        icon: 'copy',
      },
      {
        title: 'Share Selected Slides or Chapters',
        description: 'Send only the relevant section of a handbook or presentation.',
        icon: 'presentation',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer:
          'Yes. Split PDF is 100% free with no account required and no limits on how many times you use it.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. Splitting runs locally in your browser so your document never leaves your computer or phone.',
      },
      {
        question: 'Is there a watermark?',
        answer:
          'No. Extracted PDFs are saved cleanly without any watermark.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. You can split PDFs and download the extracted PDFs or ZIP directly on mobile browsers.',
      },
      {
        question: 'Will splitting lower the quality of my pages?',
        answer:
          'No. Splitting copies the original page content directly without compressing or rasterizing text or images.',
      },
    ],
  },

  'jpg-to-pdf': {
    title: 'JPG to PDF',
    seoTitle: 'JPG to PDF Online Free — Convert Images, No Upload | iCreatePDF',
    metaDescription:
      'Convert JPG images to one PDF free online. Combine multiple photos, reorder pages, no upload and no sign-up — private in-browser conversion.',
    keywords: [
      'jpg to pdf',
      'jpeg to pdf',
      'convert jpg to pdf free',
      'photos to pdf',
      'jpg to pdf no upload',
    ],
    description: `
      <p><strong>JPG to PDF</strong> turns one or many JPEG photos into a single, easy-to-share PDF document right in your browser. Add multiple photos, drag them into the order you want, and choose page size, orientation, and margins before converting.</p>
      <p>Your photos are embedded directly on your device without uploading personal pictures, IDs, or receipts to any remote server.</p>
    `,
    howToTitle: 'How to Convert JPG to PDF',
    howToUse: [
      {
        step: 1,
        title: 'Select your JPG images',
        description:
          'Drag and drop one or up to 100 JPG/JPEG files, or tap to choose photos from your device.',
      },
      {
        step: 2,
        title: 'Arrange order and page settings',
        description:
          'Drag thumbnails to reorder pages, then pick page size (such as A4 or Letter), orientation, and margins.',
      },
      {
        step: 3,
        title: 'Convert and download',
        description:
          'Click Convert to build your PDF locally in seconds and save it straight to your device.',
      },
    ],
    whyNoUpload:
      'Phone scans of IDs, receipts, handwritten notes, and personal photos are deeply private. Converting JPG to PDF inside your browser ensures your images are never uploaded anywhere.',
    limits: {
      maxFiles: 'Up to 100 JPG/JPEG images per conversion.',
      sizeLimit:
        'No server file size cap. Practical limit depends on total image size and available device RAM.',
      passwordHandling:
        'Not applicable for image inputs (use Protect PDF afterward if you want to add a password to the resulting PDF).',
      qualityNote:
        'JPG images are embedded directly without re-encoding loss, scaled cleanly to fit your chosen page size and margins.',
    },
    useCases: [
      {
        title: 'Phone Document Scans',
        description: 'Turn photos of receipts, IDs, or homework into a neat multi-page PDF.',
        icon: 'camera',
      },
      {
        title: 'Photo Sheets and Albums',
        description: 'Package event or project photos into one document that opens everywhere.',
        icon: 'image',
      },
      {
        title: 'Portfolios and Submissions',
        description: 'Combine JPG work samples in exact page order for applications.',
        icon: 'folder',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Convert as many JPGs to PDF as you need for free with no sign-up.',
      },
      {
        question: 'Are my photos uploaded to a server?',
        answer:
          'No. Image conversion happens locally inside your browser; your photos never leave your device.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your generated PDF has zero watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. You can pick JPG photos straight from your phone gallery and save the PDF right back to your device.',
      },
      {
        question: 'Can I reorder photos before creating the PDF?',
        answer:
          'Yes. Drag and drop the image previews to put your pages in the exact order you want before converting.',
      },
    ],
  },

  'pdf-to-docx': {
    title: 'PDF to Word',
    seoTitle: 'PDF to Word Online Free — Convert PDF to DOCX, No Upload | iCreatePDF',
    metaDescription:
      'Convert PDF to editable Word (DOCX) free online while keeping layout. No upload, no sign-up — conversion runs privately in your browser.',
    keywords: [
      'pdf to word',
      'pdf to docx',
      'convert pdf to word free',
      'pdf to word no upload',
      'pdf to editable docx',
    ],
    description: `
      <p><strong>PDF to Word</strong> converts text-based PDF documents into editable Microsoft Word (<code>.docx</code>) files directly inside your browser. Paragraphs, headings, tables, and embedded images are reconstructed locally in a background Web Worker so your browser stays responsive.</p>
      <p>The first conversion downloads the local conversion engine to your browser once; after that, your PDF is converted completely on your device without sending your document to an external server.</p>
    `,
    howToTitle: 'How to Convert PDF to Word',
    howToUse: [
      {
        step: 1,
        title: 'Choose your PDF file',
        description:
          'Drag and drop a PDF into the uploader or click to pick one from your computer or phone.',
      },
      {
        step: 2,
        title: 'Run local conversion',
        description:
          'Click Convert to DOCX. The browser initializes the local conversion worker and converts each page with live progress.',
      },
      {
        step: 3,
        title: 'Download your Word file',
        description:
          'Save the generated .docx file and open it in Microsoft Word, Google Docs, or LibreOffice Writer.',
      },
    ],
    whyNoUpload:
      'Resumes, legal agreements, and internal reports often contain sensitive personal or business data. Running PDF-to-Word conversion inside your browser means the file content never leaves your machine.',
    limits: {
      maxFiles: '1 PDF file at a time.',
      sizeLimit:
        'No server cap; limited by browser RAM. Best suited for standard text PDFs; large documents with many pages take longer because conversion runs locally.',
      passwordHandling:
        'If your PDF requires an open password, enter it in the local unlock prompt before conversion begins.',
      qualityNote:
        'Best results come from native text PDFs. Scanned image-only PDFs need OCR first, and very complex multi-column or magazine layouts may shift slightly in Word.',
    },
    honestNote:
      'Honest note: PDF to Word works best on PDFs that already contain selectable text. Scanned (image-only) PDFs should be run through OCR PDF first, and complex multi-column or heavily stylized layouts may shift slightly when converted to DOCX.',
    useCases: [
      {
        title: 'Update Resumes and Letters',
        description: 'Turn a PDF resume or letter back into a Word document when you no longer have the original.',
        icon: 'file-text',
      },
      {
        title: 'Edit Draft Contracts',
        description: 'Convert text-based agreements to DOCX so you can make tracked edits in Word.',
        icon: 'briefcase',
      },
      {
        title: 'Reuse Reports and Notes',
        description: 'Extract editable text and tables from PDF reports without manual retyping.',
        icon: 'edit-3',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer:
          'Yes. PDF to Word is free to use with no sign-up, no email required, and no subscription.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. The conversion runs locally inside your browser using a WebAssembly Python worker. Your PDF is never uploaded.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your converted DOCX file contains no watermarks or promotional text.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'It works on modern mobile browsers, though desktop browsers are noticeably faster and more reliable for large PDFs because the local conversion runtime uses more memory.',
      },
      {
        question: 'Can it convert scanned PDFs?',
        answer:
          'Scanned PDFs contain page images rather than real text. Run your scan through our OCR PDF tool first to add selectable text, or expect images rather than editable paragraphs.',
      },
      {
        question: 'Will my exact layout stay identical?',
        answer:
          'Standard documents, paragraphs, and simple tables convert cleanly, but complex multi-column layouts, custom fonts, or decorative graphics may shift slightly in Word.',
      },
    ],
  },

  'word-to-pdf': {
    title: 'Word to PDF',
    seoTitle: 'Word to PDF Online Free — Convert DOCX, No Upload | iCreatePDF',
    metaDescription:
      'Convert Word documents (DOCX) to PDF free online with formatting preserved. No upload, no sign-up, no watermark — private browser conversion.',
    keywords: [
      'word to pdf',
      'docx to pdf',
      'convert word to pdf free',
      'doc to pdf online',
      'word to pdf no upload',
    ],
    description: `
      <p><strong>Word to PDF</strong> converts Microsoft Word (<code>.docx</code>, <code>.doc</code>) and OpenDocument (<code>.odt</code>) files into clean, print-ready PDF documents directly in your browser. Headings, tables, margins, and embedded images are preserved locally without sending your document to an external server.</p>
      <p>Use it to lock in formatting before sending resumes, assignments, invoices, or client proposals so they look identical on every screen.</p>
    `,
    howToTitle: 'How to Convert Word to PDF',
    howToUse: [
      {
        step: 1,
        title: 'Select your Word file',
        description:
          'Drag and drop a .docx, .doc, or .odt document into the tool, or click to browse your device.',
      },
      {
        step: 2,
        title: 'Convert locally in your browser',
        description:
          'Click Convert to PDF. The local conversion engine processes your document directly inside your browser.',
      },
      {
        step: 3,
        title: 'Download your PDF',
        description:
          'Save the resulting PDF file immediately, ready for sharing or printing.',
      },
    ],
    whyNoUpload:
      'Word drafts often contain confidential business plans, HR records, or unpublished writing. Converting DOCX to PDF locally keeps every draft completely private on your device.',
    limits: {
      maxFiles: '1 Word document (.docx, .doc, or .odt) at a time.',
      sizeLimit:
        'No server size limit; practical limit depends on device RAM. First run loads the local converter engine once in your browser.',
      passwordHandling:
        'Password-protected Word documents must be unlocked in Word before converting.',
      qualityNote:
        'Preserves document structure, tables, and images cleanly. If your document uses rare desktop-only fonts not installed in the browser engine, fallback fonts may slightly change line wrapping.',
    },
    useCases: [
      {
        title: 'Job Applications and Resumes',
        description: 'Export your Word resume to PDF so spacing never shifts on a recruiter’s computer.',
        icon: 'briefcase',
      },
      {
        title: 'School and University Papers',
        description: 'Turn essays and lab reports into fixed-layout PDFs for online submission.',
        icon: 'book-open',
      },
      {
        title: 'Invoices and Proposals',
        description: 'Share finalized business documents that recipients cannot accidentally edit.',
        icon: 'file-text',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Word to PDF is completely free with no account and no usage limits.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. Conversion happens locally inside your browser—your Word documents are never uploaded.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your converted PDF is completely clean without any watermark.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes, on modern mobile browsers with sufficient memory, though desktop browsers convert large or complex Word files faster.',
      },
      {
        question: 'Which Word formats are supported?',
        answer:
          'The tool accepts .docx, legacy .doc, and OpenDocument .odt files.',
      },
    ],
  },

  'pdf-to-jpg': {
    title: 'PDF to JPG',
    seoTitle: 'PDF to JPG Online Free — Convert PDF Pages to Images | iCreatePDF',
    metaDescription:
      'Convert PDF pages to high-quality JPG images free online. Choose resolution, download pages or ZIP. No upload, no sign-up, fully private.',
    keywords: [
      'pdf to jpg',
      'pdf to jpeg',
      'convert pdf to jpg free',
      'pdf pages to images',
      'pdf to jpg no upload',
    ],
    description: `
      <p><strong>PDF to JPG</strong> renders pages of your PDF document into crisp JPEG images directly in your browser. Choose your preferred image quality/resolution and convert all pages or only the page range you need.</p>
      <p>Download individual JPG images or grab every converted page at once in a single ZIP archive—with zero server uploads and zero watermarks.</p>
    `,
    howToTitle: 'How to Convert PDF to JPG',
    howToUse: [
      {
        step: 1,
        title: 'Upload your PDF',
        description:
          'Drag and drop a PDF file into the drop zone or click to pick one from your device.',
      },
      {
        step: 2,
        title: 'Choose quality and pages',
        description:
          'Select the image resolution/scale and quality setting, and optionally choose specific pages to export.',
      },
      {
        step: 3,
        title: 'Convert and download',
        description:
          'Click Convert to render your pages locally, then download individual JPGs or a single ZIP archive.',
      },
    ],
    whyNoUpload:
      'Converting PDF pages to images happens using your browser’s own rendering engine, so sensitive slides, designs, or certificates never get uploaded to third-party servers.',
    limits: {
      maxFiles: '1 PDF file per conversion.',
      sizeLimit:
        'No server limit; constrained by browser RAM. Exporting dozens of pages at very high DPI uses more memory.',
      passwordHandling:
        'Encrypted PDFs prompt you for the password locally so they can be unlocked in-browser before rendering.',
      qualityNote:
        'Higher resolution settings produce sharper text and graphics with larger JPG files; JPG uses lossy compression (use PDF to PNG if you need lossless images).',
    },
    useCases: [
      {
        title: 'Social Media and Presentations',
        description: 'Turn PDF flyers, infographics, or report charts into JPGs ready to post or embed.',
        icon: 'image',
      },
      {
        title: 'Quick Visual Previews',
        description: 'Share individual document pages in chat apps that preview images better than PDFs.',
        icon: 'share-2',
      },
      {
        title: 'Design Review',
        description: 'Export proofs and mockups as JPGs for quick visual feedback.',
        icon: 'eye',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. PDF to JPG is completely free with no account and no daily cap.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. Every PDF page is rendered to JPG locally inside your browser tab.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. All exported JPG images are completely watermark-free.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. You can convert PDFs to JPGs on iOS and Android browsers and save the images or ZIP file directly.',
      },
      {
        question: 'Can I download all pages at once?',
        answer:
          'Yes. Multi-page PDFs can be downloaded together as a single ZIP archive, or you can save individual page images.',
      },
    ],
  },

  'edit-pdf': {
    title: 'Edit PDF',
    seoTitle: 'Edit PDF Online Free — PDF Editor, No Upload | iCreatePDF',
    metaDescription:
      'Edit PDF text and images online free, directly in your browser. No upload, no sign-up, no watermark — your document never leaves your device.',
    keywords: [
      'edit pdf',
      'pdf editor online free',
      'edit pdf text',
      'free pdf editor no upload',
      'modify pdf in browser',
    ],
    description: `
      <p><strong>Edit PDF</strong> lets you modify existing PDF text, replace or adjust images, and add annotations directly in your browser—no desktop software install and no cloud upload required.</p>
      <p>Click text blocks to update wording, dates, or figures, adjust formatting in the inspector, or switch to annotation mode for highlights, shapes, stamps, and drawings. Save your updated PDF straight back to your device.</p>
    `,
    howToTitle: 'How to Edit a PDF',
    howToUse: [
      {
        step: 1,
        title: 'Open your PDF',
        description:
          'Drag and drop a PDF file into the editor or click to select one from your device.',
      },
      {
        step: 2,
        title: 'Edit text, images, or annotations',
        description:
          'Click existing paragraphs to edit text, replace or adjust images, or switch to annotation mode to draw, highlight, or add stamps.',
      },
      {
        step: 3,
        title: 'Save and download',
        description:
          'Click Save Changes to build your updated PDF locally and download it with no watermark.',
      },
    ],
    whyNoUpload:
      'Documents you need to edit—contracts, invoices, HR letters, and forms—are usually the most private files you handle. Editing them inside your browser keeps the original and edited copies strictly on your device.',
    limits: {
      maxFiles: '1 PDF file open in the editor at a time.',
      sizeLimit:
        'No server limit; depends on browser memory. Very large multi-hundred-page PDFs open faster on desktop browsers.',
      passwordHandling:
        'Password-protected PDFs trigger a local password prompt on load so you can unlock them before editing.',
      qualityNote:
        'Direct text editing works on real text layers. For scanned image-only PDFs, run OCR PDF first or use annotation overlays to cover and add new text.',
    },
    useCases: [
      {
        title: 'Fix Typos and Dates',
        description: 'Correct small text mistakes, names, or prices without going back to the original design file.',
        icon: 'edit-3',
      },
      {
        title: 'Update Logos and Graphics',
        description: 'Swap outdated images or headers directly inside an existing PDF.',
        icon: 'image',
      },
      {
        title: 'Review and Annotate',
        description: 'Add highlights, notes, shapes, and stamps while reviewing drafts.',
        icon: 'check-circle',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer:
          'Yes. Edit PDF is free to use without creating an account, entering a credit card, or hitting export paywalls.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer:
          'No. The entire PDF editor runs locally inside your browser using WebAssembly—your file never leaves your device.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Saved PDFs never include watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes, it runs in mobile browsers, though a larger tablet or desktop screen gives you much more precision for editing text and layouts.',
      },
      {
        question: 'Can I edit text in a scanned PDF?',
        answer:
          'Scanned PDFs store pages as flat images rather than editable text. You can add new text/annotations on top, or run OCR PDF first to recognize the text.',
      },
    ],
  },

  'sign-pdf': {
    title: 'Sign PDF',
    seoTitle: 'Sign PDF Online Free — Add Your Signature, No Upload | iCreatePDF',
    metaDescription:
      'Sign PDF documents free online — draw, type or upload your signature. No upload, no account, no watermark. Private in-browser signing.',
    keywords: [
      'sign pdf',
      'sign pdf online free',
      'add signature to pdf',
      'electronic signature pdf',
      'sign pdf no upload',
    ],
    description: `
      <p><strong>Sign PDF</strong> lets you add your signature to contracts, permission slips, and forms directly in your browser. Draw your signature with a mouse or touchscreen, type your name in a handwriting style, or upload an image of your signature.</p>
      <p>Place, resize, and position your signature on any page, then download the signed PDF immediately with no sign-up and no watermark.</p>
    `,
    howToTitle: 'How to Sign a PDF',
    howToUse: [
      {
        step: 1,
        title: 'Open the PDF to sign',
        description:
          'Drag and drop your PDF file or click to select the document from your computer or phone.',
      },
      {
        step: 2,
        title: 'Create and place your signature',
        description:
          'Draw, type, or upload your signature, then click on the page to place and resize it where needed.',
      },
      {
        step: 3,
        title: 'Save your signed PDF',
        description:
          'Click Save to embed your signature into the PDF locally and download the finished document.',
      },
    ],
    whyNoUpload:
      'Signed leases, NDAs, tax forms, and your handwritten signature image are highly sensitive. Signing inside your browser ensures neither your document nor your signature is ever transmitted to a server.',
    limits: {
      maxFiles: '1 PDF file at a time.',
      sizeLimit:
        'No server file size cap; limited only by your device browser memory.',
      passwordHandling:
        'If the PDF has an open password, enter it in the local unlock prompt when loading the file.',
      qualityNote:
        'Adds a visual electronic signature directly onto the PDF pages without degrading existing text. If you need a certificate-based cryptographic signature, use our Digital Sign PDF tool.',
    },
    useCases: [
      {
        title: 'Contracts and NDAs',
        description: 'Sign agreements on your laptop or phone without printing and rescanning.',
        icon: 'file-signature',
      },
      {
        title: 'HR and Onboarding Forms',
        description: 'Sign offer letters, policy acknowledgments, and benefit forms in seconds.',
        icon: 'clipboard',
      },
      {
        title: 'Approvals and Consent Forms',
        description: 'Add your signature or initials across multiple pages quickly.',
        icon: 'check-circle',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer:
          'Yes. Sign PDF is completely free with no account, no document cap, and no subscription.',
      },
      {
        question: 'Are my files or signature uploaded to a server?',
        answer:
          'No. Both your PDF and your signature stay inside your browser and are never uploaded.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your signed PDF is exported cleanly with no watermark.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. Drawing your signature with your finger on a phone or tablet touchscreen works smoothly in mobile browsers.',
      },
      {
        question: 'Can I add multiple signatures or initials to one PDF?',
        answer:
          'Yes. You can place signatures or initials on as many pages of the document as you need before saving.',
      },
    ],
  },

  'ocr-pdf': {
    title: 'OCR PDF',
    seoTitle: 'OCR PDF Online Free — Make Scanned PDF Searchable | iCreatePDF',
    metaDescription:
      'Turn scanned PDFs into searchable, selectable text free online with OCR. No upload, no sign-up — recognition runs privately in your browser.',
    keywords: [
      'ocr pdf',
      'ocr pdf online free',
      'make pdf searchable',
      'scanned pdf to text',
      'browser ocr no upload',
    ],
    description: `
      <p><strong>OCR PDF</strong> uses Tesseract optical character recognition directly inside your browser to turn scanned PDFs and photos (PNG, JPG, WebP) into searchable PDFs or selectable text. You can export a Searchable PDF (keeping the original page look with an invisible searchable text layer), Plain Text (<code>.txt</code>), Markdown (<code>.md</code>), or structured JSON.</p>
      <p>Built-in contrast enhancement helps clean up faint scans and receipts before recognition, and all OCR runs locally on your device without uploading your scans.</p>
    `,
    howToTitle: 'How to OCR a Scanned PDF',
    howToUse: [
      {
        step: 1,
        title: 'Add a scanned PDF or image',
        description:
          'Drop a scanned PDF or image (PNG, JPG, WebP) into the tool, or click to pick a file from your device.',
      },
      {
        step: 2,
        title: 'Select language and output format',
        description:
          'Pick one or more document languages, choose Searchable PDF, Text, Markdown, or JSON, and set page range or accuracy if needed.',
      },
      {
        step: 3,
        title: 'Run OCR and download',
        description:
          'Click Start OCR to recognize text locally in your browser, then copy the extracted text or download your searchable PDF.',
      },
    ],
    whyNoUpload:
      'Scanned documents—receipts, medical records, bank statements, and legal filings—often contain private details. Running OCR locally with Tesseract.js keeps every scanned page on your device.',
    limits: {
      maxFiles: '1 PDF or image file (PDF, PNG, JPG, WebP) at a time.',
      sizeLimit:
        'No server cap; OCR is CPU-intensive, so processing runs page-by-page on your device. Large scans take longer and work best on desktop.',
      passwordHandling:
        'Password-protected PDFs trigger a local password prompt on selection so they can be unlocked before OCR.',
      qualityNote:
        'Recognition accuracy depends on scan clarity, contrast, and straightness (skewed scans benefit from Deskew PDF first). You can select multiple languages at once.',
    },
    honestNote:
      'Supported OCR languages in this tool (10): English, Chinese (Simplified), Chinese (Traditional), Japanese, Korean, Spanish, French, German, Portuguese, and Arabic. First run downloads the selected language data once to your browser.',
    useCases: [
      {
        title: 'Searchable Archives',
        description: 'Make scanned contracts, receipts, and books searchable with Ctrl+F.',
        icon: 'search',
      },
      {
        title: 'Copy Text from Scans',
        description: 'Extract selectable text or Markdown from scanned handouts and screenshots.',
        icon: 'file-text',
      },
      {
        title: 'Prepare Scans for Editing',
        description: 'Add a text layer to scanned PDFs before editing or converting to Word.',
        icon: 'scan',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. OCR PDF is completely free with no account, page quota, or subscription.',
      },
      {
        question: 'Are my scanned files uploaded to a server?',
        answer:
          'No. OCR recognition runs locally in your browser via Tesseract.js. Only the public language recognition model downloads to your browser; your document itself is never uploaded.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Searchable PDFs and extracted text outputs never contain watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes, for short scans and single-page photos. For long multi-page scanned PDFs, a desktop computer is much faster.',
      },
      {
        question: 'Which OCR languages are supported?',
        answer:
          'The tool currently supports 10 languages: English, Chinese (Simplified), Chinese (Traditional), Japanese, Korean, Spanish, French, German, Portuguese, and Arabic. You can also combine multiple languages for bilingual documents.',
      },
    ],
  },

  'rotate-pdf': {
    title: 'Rotate PDF',
    seoTitle: 'Rotate PDF Online Free — Turn PDF Pages, No Upload | iCreatePDF',
    metaDescription:
      'Rotate PDF pages 90, 180 or 270 degrees free online and save permanently. No upload, no sign-up, no watermark — private browser tool.',
    keywords: [
      'rotate pdf',
      'rotate pdf online free',
      'turn pdf pages',
      'rotate pdf permanently',
      'rotate pdf no upload',
    ],
    description: `
      <p><strong>Rotate PDF</strong> lets you fix upside-down or sideways PDF pages in seconds and save the new orientation permanently. Rotate every page at once or turn individual pages 90°, 180°, or 270° using live page thumbnails.</p>
      <p>All rotation updates the page metadata locally in your browser without recompressing images or uploading your file.</p>
    `,
    howToTitle: 'How to Rotate PDF Pages',
    howToUse: [
      {
        step: 1,
        title: 'Upload your PDF',
        description:
          'Drag and drop your PDF into the tool or click to select it from your device.',
      },
      {
        step: 2,
        title: 'Rotate individual or all pages',
        description:
          'Use the rotate buttons to turn specific pages—or the entire document—90°, 180°, or 270° clockwise or counter-clockwise.',
      },
      {
        step: 3,
        title: 'Save and download',
        description:
          'Click Save to apply the rotation permanently and download your corrected PDF.',
      },
    ],
    whyNoUpload:
      'Fixing sideways scans of IDs, receipts, or contracts takes milliseconds locally—there is no reason to upload private files to a server just to rotate pages.',
    limits: {
      maxFiles: '1 PDF file at a time.',
      sizeLimit:
        'No server size cap; limited only by your browser memory.',
      passwordHandling:
        'Password-protected PDFs prompt for the password locally before loading thumbnails.',
      qualityNote:
        '100% lossless — rotation updates the PDF page rotation angle directly without altering text or image quality.',
    },
    useCases: [
      {
        title: 'Fix Sideways Scans',
        description: 'Straighten landscape or upside-down pages scanned in the wrong direction.',
        icon: 'rotate-cw',
      },
      {
        title: 'Mixed Portrait and Landscape Files',
        description: 'Rotate only the wide tables or charts while leaving text pages upright.',
        icon: 'layout',
      },
      {
        title: 'Prepare for Printing',
        description: 'Ensure every page faces the right way before sending a PDF to print.',
        icon: 'printer',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Rotate PDF is completely free with no account or limits.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer: 'No. Rotation runs locally in your browser; your PDF never leaves your device.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your rotated PDF is saved cleanly without watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer: 'Yes. You can rotate individual or all pages right from your phone browser.',
      },
      {
        question: 'Is the rotation saved permanently?',
        answer:
          'Yes. Downloading the output file writes the new page rotation into the PDF itself so it opens upright in every PDF viewer.',
      },
    ],
  },

  'organize-pdf': {
    title: 'Organize PDF',
    seoTitle: 'Organize PDF Online Free — Reorder & Delete Pages | iCreatePDF',
    metaDescription:
      'Reorder, duplicate and delete PDF pages free online with drag and drop. No upload, no sign-up — organize documents privately in your browser.',
    keywords: [
      'organize pdf',
      'reorder pdf pages',
      'rearrange pdf pages free',
      'delete pdf pages',
      'organize pdf no upload',
    ],
    description: `
      <p><strong>Organize PDF</strong> gives you a visual thumbnail view of every page in your document so you can drag and drop pages into a new order, duplicate pages, rotate misaligned pages, or delete blank and unwanted sheets.</p>
      <p>Everything runs privately inside your browser with lossless output and no watermarks.</p>
    `,
    howToTitle: 'How to Organize PDF Pages',
    howToUse: [
      {
        step: 1,
        title: 'Open your PDF',
        description:
          'Drag and drop your PDF file into the organizer or click to browse your device.',
      },
      {
        step: 2,
        title: 'Reorder, duplicate, or delete pages',
        description:
          'Drag page thumbnails into the order you want, and use the quick icons on each thumbnail to rotate, duplicate, or remove pages.',
      },
      {
        step: 3,
        title: 'Save and download',
        description:
          'Click Save to rebuild your PDF locally in the new page order and download it immediately.',
      },
    ],
    whyNoUpload:
      'Rearranging pages in business packets, legal briefs, or scanned documents stays strictly inside your browser tab—no copies are ever sent to remote servers.',
    limits: {
      maxFiles: '1 PDF file at a time (use Merge PDF first if you want to combine multiple files).',
      sizeLimit:
        'No server file size cap; limited by browser RAM (documents with hundreds of pages render faster on desktop).',
      passwordHandling:
        'Encrypted PDFs prompt for the open password locally so you can unlock and organize pages in-browser.',
      qualityNote:
        'Lossless page restructuring — text, fonts, and images keep their original fidelity.',
    },
    useCases: [
      {
        title: 'Fix Out-of-Order Scans',
        description: 'Put scrambled pages back in the right sequence after batch scanning.',
        icon: 'arrow-up-down',
      },
      {
        title: 'Clean Up Reports',
        description: 'Remove cover sheets, blank pages, or outdated sections before sharing.',
        icon: 'trash-2',
      },
      {
        title: 'Assemble Custom Packets',
        description: 'Duplicate templates or reorder chapters to match your audience.',
        icon: 'layers',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Organize PDF is free to use with no sign-up and no page caps.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer: 'No. Page thumbnails and PDF rebuilding happen completely inside your browser.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your reorganized PDF has zero watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer: 'Yes. You can reorder, duplicate, and delete pages on phones and tablets as well as desktop.',
      },
      {
        question: 'Does organizing pages affect my original file?',
        answer:
          'No. Your original PDF on your device stays untouched—iCreatePDF downloads a new organized copy.',
      },
    ],
  },

  'encrypt-pdf': {
    title: 'Protect PDF',
    seoTitle: 'Protect PDF Online Free — Add PDF Password, No Upload | iCreatePDF',
    metaDescription:
      'Password-protect a PDF free online. No upload, no sign-up — your file and password never leave your browser.',
    keywords: [
      'protect pdf',
      'password protect pdf',
      'encrypt pdf online free',
      'lock pdf with password',
      'aes-256 pdf encryption browser',
    ],
    description: `
      <p><strong>Protect PDF</strong> locks your PDF with a password directly inside your browser using <strong>256-bit AES encryption</strong> powered by QPDF WebAssembly. Set a user password required to open the file, and optionally add a separate owner password to restrict printing, copying, editing, or form filling.</p>
      <p>Because encryption executes locally on your device, neither your document nor your password is ever sent over the network.</p>
    `,
    howToTitle: 'How to Password-Protect a PDF',
    howToUse: [
      {
        step: 1,
        title: 'Select your PDF',
        description:
          'Drag and drop the PDF you want to lock, or click to choose it from your device.',
      },
      {
        step: 2,
        title: 'Set your password and permissions',
        description:
          'Enter a password to open the document, and optionally set a separate owner password to restrict printing, copying, or editing.',
      },
      {
        step: 3,
        title: 'Encrypt and download',
        description:
          'Click Protect/Encrypt PDF to apply 256-bit AES encryption locally, then download your locked PDF.',
      },
    ],
    whyNoUpload:
      'Uploading a confidential document AND typing its password into a remote website defeats the point of encrypting it. Here, both your file and your password stay strictly inside your browser memory.',
    limits: {
      maxFiles: '1 PDF file at a time.',
      sizeLimit:
        'No server size limit; practical limit depends on device browser RAM.',
      passwordHandling:
        'Applies real 256-bit AES encryption via qpdf-wasm (--encrypt <user> <owner> 256). Keep a safe copy of your password—we cannot recover forgotten passwords.',
      qualityNote:
        'Encryption does not alter page layout, text, or image quality. Note that permission flags (print/copy restrictions) only apply when you set a distinct owner password.',
    },
    honestNote:
      'Encryption details: This tool uses QPDF compiled to WebAssembly (qpdf-wasm) to apply standard 256-bit AES PDF encryption locally in your browser. Remember your password—because nothing is uploaded, password recovery is impossible.',
    useCases: [
      {
        title: 'Confidential Contracts and HR Files',
        description: 'Require a password before anyone can open salary letters, NDAs, or legal filings.',
        icon: 'lock',
      },
      {
        title: 'Financial Statements and Tax Docs',
        description: 'Encrypt bank statements and tax returns before emailing them.',
        icon: 'shield',
      },
      {
        title: 'Read-Only Distribution',
        description: 'Set an owner password to restrict printing, text copying, or modifications.',
        icon: 'file-lock',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Protect PDF is completely free with no account and no limits.',
      },
      {
        question: 'Are my files or password uploaded to a server?',
        answer:
          'No. Encryption runs 100% locally in your browser via qpdf-wasm. Neither your file nor your password ever leaves your device.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your password-protected PDF contains no watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer: 'Yes. You can password-protect PDFs directly on iOS and Android browsers.',
      },
      {
        question: 'What encryption strength does Protect PDF use?',
        answer:
          'It applies 256-bit AES encryption using QPDF (qpdf-wasm), compatible with Adobe Acrobat, macOS Preview, Chrome, Edge, and modern PDF viewers.',
      },
      {
        question: 'Can you recover my password if I forget it?',
        answer:
          'No. Because your password is never transmitted or stored on any server, there is no way for us to recover it if lost.',
      },
    ],
  },

  'decrypt-pdf': {
    title: 'Unlock PDF',
    seoTitle: 'Unlock PDF Online Free — Remove PDF Password, No Upload | iCreatePDF',
    metaDescription:
      'Remove the password from a PDF you own, free online. No upload, no sign-up — unlocking happens privately in your browser.',
    keywords: [
      'unlock pdf',
      'remove pdf password',
      'decrypt pdf online free',
      'unlock pdf no upload',
      'remove password from pdf',
    ],
    description: `
      <p><strong>Unlock PDF</strong> removes password protection from PDF documents you own so you do not have to re-enter the password every time you open, print, or merge them. Enter your document password and our local QPDF WebAssembly engine saves an unlocked copy right in your browser.</p>
      <p>Your file and password are processed strictly on your device and never uploaded to any server.</p>
    `,
    howToTitle: 'How to Unlock a PDF',
    howToUse: [
      {
        step: 1,
        title: 'Select your encrypted PDF',
        description:
          'Drag and drop your password-protected PDF into the tool or click to choose it from your device.',
      },
      {
        step: 2,
        title: 'Enter the document password',
        description:
          'Type the valid password for the PDF. The password stays strictly in your browser memory.',
      },
      {
        step: 3,
        title: 'Unlock and download',
        description:
          'Click Unlock/Decrypt PDF to remove the password locally and download your unlocked PDF.',
      },
    ],
    whyNoUpload:
      'Password-protected bank statements, payslips, and legal files are encrypted for a reason. Unlocking them locally in your browser keeps both the password and the decrypted file strictly on your own device.',
    limits: {
      maxFiles: '1 PDF file at a time.',
      sizeLimit: 'No server file size cap; limited by browser memory.',
      passwordHandling:
        'Requires the valid password for the PDF (uses qpdf-wasm --decrypt). It cannot crack or brute-force unknown passwords.',
      qualityNote:
        'Lossless decryption — removes encryption while keeping all text, fonts, and images identical to the original.',
    },
    honestNote:
      'Honest note: Unlock PDF is intended only for documents you own or are authorized to unlock and already know the password for. It does not crack or bypass unknown open passwords.',
    useCases: [
      {
        title: 'Bank Statements and Payslips',
        description: 'Remove repetitive open passwords from your own statements for easier archiving.',
        icon: 'unlock',
      },
      {
        title: 'Prepare Files for Merging or Editing',
        description: 'Save an unlocked copy before combining multiple documents or printing.',
        icon: 'file-text',
      },
      {
        title: 'Offline Personal Archive',
        description: 'Keep decrypted copies in your own encrypted drive or local folder.',
        icon: 'folder',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. Unlock PDF is completely free with no account and no usage limits.',
      },
      {
        question: 'Are my files or password uploaded to a server?',
        answer:
          'No. Decryption runs locally in your browser via qpdf-wasm. Your PDF and password never leave your device.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your unlocked PDF has zero watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer: 'Yes. You can unlock PDFs on iPhone, iPad, and Android browsers directly.',
      },
      {
        question: 'Can this tool unlock a PDF if I forgot the password?',
        answer:
          'No. For security and legal reasons, you must enter the correct password to decrypt a password-protected PDF.',
      },
    ],
  },

  'heic-to-pdf': {
    title: 'HEIC to PDF',
    seoTitle: 'HEIC to PDF Online Free — iPhone Photos to PDF, No Upload | iCreatePDF',
    metaDescription:
      'Convert iPhone HEIC photos to PDF free online, combine multiple images into one file. No upload, no sign-up — private in-browser conversion.',
    keywords: [
      'heic to pdf',
      'convert heic to pdf free',
      'iphone photo to pdf',
      'heif to pdf',
      'heic to pdf no upload',
    ],
    description: `
      <p><strong>HEIC to PDF</strong> converts Apple iPhone and iPad HEIC/HEIF photos into universal PDF documents directly in your browser. Combine multiple iPhone photos into a single PDF, drag them into the exact order you want, and customize page size, orientation, and margins.</p>
      <p>Conversion runs locally on your device so personal photos, receipts, and ID scans never get uploaded to a cloud server.</p>
    `,
    howToTitle: 'How to Convert HEIC to PDF',
    howToUse: [
      {
        step: 1,
        title: 'Add your HEIC photos',
        description:
          'Drag and drop one or up to 100 .heic / .heif photos, or tap to choose them from your device.',
      },
      {
        step: 2,
        title: 'Reorder and adjust layout',
        description:
          'Drag photos into your preferred page order and pick page size (A4, Letter, etc.), orientation, and margins.',
      },
      {
        step: 3,
        title: 'Convert and download',
        description:
          'Click Convert to decode the HEIC images locally and download your PDF.',
      },
    ],
    whyNoUpload:
      'iPhone camera photos often include private documents, receipts, or personal moments. Decoding HEIC images inside your browser keeps every photo strictly on your device.',
    limits: {
      maxFiles: 'Up to 100 HEIC/HEIF images per conversion.',
      sizeLimit:
        'No server limit; bounded by browser RAM. Decoding many large 12MP–48MP HEIC photos at once can take extra memory on mobile devices.',
      passwordHandling:
        'Not applicable for image inputs (use Protect PDF afterward to add password protection).',
      qualityNote:
        'HEIC photos are decoded locally and scaled cleanly to fit your selected page size and margins without watermarks.',
    },
    useCases: [
      {
        title: 'Share iPhone Photos on Windows',
        description: 'Convert Apple HEIC pictures into PDFs that open cleanly on any Windows PC or upload portal.',
        icon: 'smartphone',
      },
      {
        title: 'Submit Phone Scans',
        description: 'Turn iPhone photos of documents, forms, or IDs into one neat multi-page PDF.',
        icon: 'camera',
      },
      {
        title: 'Combine Photo Batches',
        description: 'Merge inspection photos, receipts, or study notes into a single file.',
        icon: 'image',
      },
    ],
    faq: [
      {
        question: 'Is it really free?',
        answer: 'Yes. HEIC to PDF is completely free with no account and no file count paywall.',
      },
      {
        question: 'Are my iPhone photos uploaded to a server?',
        answer:
          'No. HEIC decoding and PDF creation run locally in your browser—your photos never leave your device.',
      },
      {
        question: 'Is there a watermark?',
        answer: 'No. Your converted PDF has zero watermarks.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. It works right on iPhone, iPad, and Android browsers as well as Windows and macOS.',
      },
      {
        question: 'Can I combine multiple HEIC images into one PDF?',
        answer:
          'Yes. You can select up to 100 HEIC/HEIF images, reorder them, and combine them into a single PDF file.',
      },
    ],
  },
};
