export default {
  'pdf-to-excel': {
    intro:
      'PDF to Excel reads the selectable text inside a PDF and writes it into a real .xlsx workbook you can open in Microsoft Excel, LibreOffice Calc or Google Sheets. Each page of the PDF becomes its own worksheet, named Page 1, Page 2 and so on, and each line of text the tool recognises becomes one row in column A. Text is collected with the pdf.js library in your browser, grouped by vertical position so items printed on the same baseline are joined into a single line and ordered left to right. The workbook itself is assembled locally as an Office Open XML zip with inline strings, so the file needs no macros, no network round-trip and no account. What the tool does not do is guess table structure: it puts one line per row rather than splitting columns, keeps no fonts, colours or images, and cannot read text that only exists inside a scanned picture. If no page contains any selectable text, it stops and tells you the PDF looks scanned instead of handing you an empty workbook.',
    bullets: [
      'Every PDF page becomes a worksheet called Page 1, Page 2 and so on, in document order.',
      'Each recognised text line is written to column A as an inline string; lines are ordered top to bottom and items on the same baseline are joined left to right with a single space.',
      'The output is a genuine .xlsx file built in the browser, named after your PDF (for example report.xlsx).',
      'Text is only read from the PDF’s text layer; scanned pages with no selectable text produce a clear looks-scanned message instead of a blank sheet.',
      'Cell text longer than Excel’s 32,767-character limit is truncated, and characters that XML forbids are removed so the workbook still opens cleanly.',
    ],
    steps: [
      'Click Choose a file or drop it here and pick the PDF you want to convert.',
      'Press the Convert to Excel button — the pdf.js library loads at that moment, not when the page opens.',
      'Watch the status line count through the pages while the text is extracted.',
      'When it finishes, the result card offers yourfile.xlsx with the line and sheet counts; click Download to save it.',
      'Open the file in Excel or Google Sheets: each sheet holds one PDF page, with one line of text per row in column A.',
      'If the PDF is scanned, the status line says it looks scanned and no file is offered — run OCR on the PDF first.',
    ],
    example:
      'A supplier sends a 6-page PDF price list with selectable text. Dropping it on the tool and pressing Convert to Excel produces price-list.xlsx with six sheets, Page 1 through Page 6. Each printed line of the PDF sits in its own row of column A, so the product names, quantities and prices can be split into columns with Excel’s Text to Columns or Google Sheets’ Split text to columns. Page 4 was a scanned image of a handwritten note, so that sheet is empty while the other five carry text; the status line confirms the conversion because the document as a whole had selectable text.',
    tips: [
      'Convert a PDF with a real table to Excel and you get one cell per line, not a grid. Use Data → Text to Columns in Excel (or Split text to columns in Google Sheets) to break the rows apart on spaces or tabs.',
      'The tool reads only embedded text. If the status line says the PDF looks scanned, run it through OCR software first and convert the OCR output.',
      'Password-protected PDFs fail with a library error. Open them in a reader with the password, save an unlocked copy, and convert that copy.',
      'Because each line is stored as text, numbers such as 1,200.50 arrive as text; select the column and convert it to a number if you need to sum or sort it.',
    ],
    privacy: [
      'The PDF is read and converted entirely inside the browser tab with pdf.js; the file and its contents are never uploaded to a server.',
      'The .xlsx is zipped in memory with a small local writer, so the downloaded workbook is byte-for-byte what the tool produced on your device.',
      'pdf.js and its worker are served from this site’s own vendor folder, so once cached the converter keeps working with the network disconnected.',
    ],
    faqs: [
      [
        'Is my PDF uploaded anywhere?',
        'No. The page loads pdf.js from this site, reads your file through the browser File API and writes the .xlsx in the tab. No page text, filename or result leaves your computer; the only network traffic is the initial download of the tool page and the pdf.js script.',
      ],
      [
        'Why is every line in column A instead of separate columns?',
        'The converter preserves text lines, not table geometry. Each line the PDF draws becomes one row, which keeps the content complete and honest. To turn fields into columns afterwards, use Text to Columns in Excel or Split text to columns in Google Sheets on the delimiter your document uses.',
      ],
      [
        'Why does it say the PDF looks scanned?',
        'A scanned PDF is a picture of text, not text, so there is nothing for pdf.js to extract. When every page yields zero characters the tool stops and reports that the PDF looks scanned rather than saving an empty workbook. Run OCR on the document (for example with a scanner app or OCR software) and convert the OCR’d PDF instead.',
      ],
      [
        'Which programs can open the .xlsx file?',
        'Any spreadsheet program that supports Office Open XML: current Microsoft Excel, LibreOffice Calc, Google Sheets and Apple Numbers. The package contains the standard workbook, relationship and worksheet parts with inline strings, so no extra add-in or macro is needed.',
      ],
      [
        'Can I convert a password-protected PDF?',
        'Not directly. pdf.js raises a password error, which the status line shows as Could not convert this PDF with the library’s message. Remove the password in a PDF reader, save an unlocked copy and convert that file.',
      ],
      [
        'What happens to an empty page or a very long line?',
        'An empty PDF page still gets its own sheet, which is simply blank. A single line longer than Excel’s 32,767-character cell limit is cut at that length, and characters XML cannot carry (most control codes) are stripped so the file opens without repair prompts.',
      ],
    ],
  },
};
