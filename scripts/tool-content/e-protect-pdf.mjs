export default {
  'protect-pdf': {
    intro:
      'Protect PDF encrypts a PDF with a password you choose, so the file cannot be opened without it in any standard reader. The tool loads the file, encrypts it with AES-256 (the PDF 2.0 standard security handler, revision 6) and offers the result as yourfile-protected.pdf. Both the user password and the owner password are set to the password you typed, so the document opens normally — with printing, copying and editing allowed — once the right password is entered. Encryption happens inside the browser tab with a PDF library loaded from this site; the file and the password are never sent to a server. Because the page content itself is encrypted, the text, images and metadata cannot be read from the file without the password. This is real encryption, not a viewer lock: a wrong password is rejected by PDF readers and by pdf.js.',
    bullets: [
      'Encrypts the PDF with AES-256 (revision 6) and saves the result as name-protected.pdf.',
      'The same password is used as the user and owner password, so the file opens normally in any modern PDF reader once the password is entered.',
      'Both the password and the confirmation field must match and be non-empty before the Protect PDF button runs.',
      'All encryption happens in the browser tab; neither the file nor the password leaves your device.',
      'Encrypted PDFs are not accepted as input: the tool asks you to open the file with its password and save an unlocked copy first.',
    ],
    steps: [
      'Click Choose a file or drop it here and pick the PDF you want to lock.',
      'Type the password into the Password field.',
      'Type the same password again into the Confirm password field.',
      'Press Protect PDF; the status line reads Encrypting your PDF while the library encrypts the file.',
      'When it finishes, the result card offers name-protected.pdf with a Download button.',
      'Open the downloaded file in your PDF reader: it asks for the password before showing the first page.',
    ],
    example:
      'A consultant has to email a salary proposal and wants it to be unreadable if it lands in the wrong inbox. Picking proposal.pdf, typing the same passphrase in both password fields and pressing Protect PDF returns proposal-protected.pdf. The status line confirms the page count that was encrypted, and the file asks for the passphrase before it opens in Acrobat, Preview, Chrome or pdf.js. The original proposal.pdf on disk is left untouched.',
    tips: [
      'There is no password recovery: if you forget the password, the encrypted PDF cannot be opened, so store it somewhere safe or keep an unencrypted original.',
      'Send the password through a different channel than the PDF itself (for example a message or a call) so one compromised email does not expose both.',
      'Very large PDFs take a few seconds to encrypt on older phones — keep the tab open until the download card appears.',
      'The tool does not keep a copy of your file or password: refreshing the page clears both.',
    ],
    privacy: [
      'The file is read with the browser File API and encrypted in memory; no byte of it and no password is transmitted anywhere.',
      'The encryption library is served from this site’s own vendor folder and loaded only when you press Protect PDF.',
      'The download is a local Blob, so the file you save is exactly the bytes encrypted in the tab.',
    ],
    faqs: [
      [
        'Is the PDF really encrypted, or just restricted in the viewer?',
        'It is really encrypted. The tool uses the PDF standard security handler with AES-256 (revision 6), which encrypts the document content. A standard reader and pdf.js reject the file with a PasswordException until the correct password is supplied; without the password the text and images cannot be extracted.',
      ],
      [
        'Can I open the protected PDF in Acrobat, Preview, Chrome or Edge?',
        'Yes. AES-256 is supported by all current PDF readers, including Adobe Acrobat, macOS Preview, Chrome and Edge’s built-in viewers, Firefox and pdf.js. The reader prompts for the password, and once entered the document displays normally.',
      ],
      [
        'What happens if I forget the password?',
        'The file cannot be recovered. There is no back door or recovery key, because the content is genuinely encrypted with the password you chose. Keep an unencrypted copy or store the password in a password manager before you delete the original.',
      ],
      [
        'Can I protect a PDF that is already password-protected?',
        'No. The tool cannot read an encrypted input, so it stops with a message asking for an unlocked copy. Open the file with its existing password in a reader, save or print an unlocked copy, and run Protect PDF on that file.',
      ],
      [
        'Why do I have to type the password twice?',
        'Because a mistyped password would lock you out of your own file with no way to recover it. The Confirm password field is checked against the Password field before anything runs; if they differ, the tool shows a message and does not encrypt.',
      ],
      [
        'What does the status line show after encryption?',
        'It reports the number of pages that were encrypted, for example Protected 3 pages with AES-256 encryption. The result card shows the protected file name, its size and the Download button.',
      ],
    ],
  },
};
