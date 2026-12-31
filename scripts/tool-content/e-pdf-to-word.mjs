export default {
  'pdf-to-word': {
    intro:
      'PDF to Word reads the selectable text layer of a PDF with pdf.js — the same renderer that powers Firefox’s built-in PDF viewer — and writes a genuine .docx file you can open in Microsoft Word, LibreOffice Writer or Google Docs. Pick a PDF, press Convert to Word and the page extracts the text page by page: lines are grouped by their vertical position and sorted left to right, so the wording comes out in reading order, and each extracted line becomes one paragraph in the document. Between pages the file contains a real Word page break. The conversion happens entirely inside the browser tab, so the PDF is never uploaded. The output is plain text only — images, tables, columns, fonts and colours from the PDF are not recreated — and a scanned PDF with no text layer is refused with a message saying OCR is needed rather than saved as an empty document.',
    bullets: [
      'Produces a real OOXML .docx named after your file (for example report.docx), ready for Word, LibreOffice Writer and Google Docs.',
      'Text is extracted with pdf.js and reassembled into lines by vertical position and then left-to-right order, one Word paragraph per PDF line.',
      'Every page of the PDF is separated by a real Word page break; pages with no text are skipped instead of leaving blank pages.',
      'Plain text output only: pictures, tables, columns, fonts and styling are not carried over, and vector graphics are dropped.',
      'A PDF with no selectable text stops with a clear message that the file looks scanned and OCR is needed — no empty file is offered.',
      'Non-PDF files and password-protected PDFs are rejected with a plain explanation of what went wrong.',
    ],
    steps: [
      'Click Choose a file or drop it here and pick the PDF you want as a Word document, or drag the file onto the box.',
      'The status line confirms that the file is ready, for example “report.pdf” is ready — press “Convert to Word”.',
      'Press the Convert to Word button. pdf.js is loaded on demand at this point, so the page itself opened without waiting for the library.',
      'On longer documents the status line counts progress, for example Extracting text from page 4 of 20…, followed by Building the Word document….',
      'When the card for report.docx appears, check its size and press Download to save the file.',
      'Open the .docx in Word, LibreOffice or Google Docs and edit the text as usual.',
    ],
    example:
      'A researcher exports a twenty-page literature review from a publisher portal as a PDF and needs to quote from it in a Word manuscript. Pressing Convert to Word extracts each line on each of the twenty pages, writes them as paragraphs separated by page breaks, and offers literature-review.docx with the final size shown on the card. The text is now editable and searchable in Word. Because the tool only takes the text layer, figures, tables and two-column layouts from the original PDF do not appear — those would have to be pasted in by hand from the PDF.',
    tips: [
      'Scanned documents are usually images wrapped in a PDF, so there is no text for pdf.js to read. Run OCR on the file first, then convert the searchable PDF produced by the OCR tool.',
      'Text in columns, tables or sidebars is read top to bottom and then left to right; check the order in the .docx and rearrange anything that came out in an unexpected sequence.',
      'The output is deliberately plain: no fonts, sizes, colours, bold headings or images are reproduced, which keeps the file small and stops hidden formatting from following the text into your document.',
      'Long PDFs stream page by page with a progress count; if a very large file runs slowly, the browser tab is doing the extraction locally, so closing other heavy tabs helps.',
      'If a PDF is password-protected the conversion stops and asks you to remove the password first; save an unlocked copy in your PDF reader and convert that.',
    ],
    privacy: [
      'The PDF is read through the browser File API and parsed by pdf.js in the tab; the document never leaves the device.',
      'The .docx is zipped in memory from the extracted text, so the file you download is identical to bytes produced locally and nothing is stored on a server.',
      'pdf.js is loaded from the site’s own vendor folder only when you press Convert to Word, so opening the page stays fast and no PDF data is ever put in a request.',
    ],
    faqs: [
      [
        'Is my PDF uploaded to a server to be converted?',
        'No. The file is read with the browser File API, the text is extracted by pdf.js inside the tab and the .docx is zipped in memory. Nothing is transmitted. The only network requests are the tool page itself and the pdf.js script, which is fetched the first time you press Convert to Word.',
      ],
      [
        'Why do I get a message about OCR when I convert a scanned PDF?',
        'A scanned PDF is a picture of each page and contains no text layer, so there is nothing for the converter to extract. The tool reports “This PDF has no selectable text — it looks like a scanned image, so OCR is needed before it can become a Word document.” instead of handing you an empty file. Run OCR on the PDF first, then convert the resulting searchable PDF.',
      ],
      [
        'Are page breaks between PDF pages kept in the .docx?',
        'Yes. Each page with text in the PDF becomes a Word page break in the document, so page 24 of the PDF starts on a new page in Word. Pages that contain no extractable text are skipped so they do not create empty pages in the word processor.',
      ],
      [
        'Does PDF to Word keep my formatting, images and tables?',
        'No. The tool only carries the text layer. Every extracted line becomes a plain paragraph and images, tables, columns, fonts, sizes and colours are not reproduced. The result is a clean, editable text document — good for reusing wording, less suitable when the layout itself matters.',
      ],
      [
        'Which files are rejected?',
        'Anything that is not a PDF is rejected with “That file is not a PDF. Choose a .pdf file to convert.”, password-protected PDFs stop with “This PDF is password-protected. Remove the password and try again.” and corrupt files report that the PDF could not be opened. In each case the status line names the exact problem and no download is offered.',
      ],
      [
        'Does the .docx open in Google Docs and LibreOffice as well as Microsoft Word?',
        'Yes. The file is a standard OOXML package (word/document.xml, content types and relationships in a zip) named with a .docx extension, which Word, LibreOffice Writer and Google Docs all open. The final size is shown on the download card so you can confirm the file is not empty before saving it.',
      ],
    ],
  },
};
