export const PRIVACY_SECTIONS = [
  {
    title: 'Nothing is uploaded',
    body: 'LocalScrub runs in your browser tab. PDFs, photos, and videos are read into memory on this device. There is no LocalScrub upload API and no account that stores your files.',
  },
  {
    title: 'Close the tab to leave nothing behind',
    body: 'When you close or refresh the tab, in-memory files are gone. Downloads you save are normal files on your device. LocalScrub does not keep a cloud copy.',
  },
  {
    title: 'Blackouts destroy text, they do not cover it',
    body: 'On flattened pages, sensitive areas are burned into page images. The original characters under a black box are not left as a selectable text layer.',
  },
  {
    title: 'Hidden file details can be cleared',
    body: 'PDF author, software name, and dates can be wiped from a rebuilt document. Photos are re-encoded so GPS and camera tags do not survive in the download.',
  },
  {
    title: 'What still needs a network',
    body: 'Loading the website once requires the internet. The optional video tool also downloads an encoder from a public CDN the first time you use that page. Your video file itself is never sent.',
  },
  {
    title: 'What LocalScrub is not',
    body: 'It is not a government or bank portal. Size and crop presets are helpers for common rules; always confirm official instructions before you file. It does not guarantee every portal will accept every file.',
  },
] as const

/** Everyday comparison — not a legal claim about every product feature. */
export const COMPARISON_COLUMNS = [
  'LocalScrub',
  'Adobe Acrobat online tools',
  'Smallpdf',
  'iLovePDF',
] as const

export const COMPARISON_ROWS = [
  {
    label: 'Where does your file go?',
    values: [
      'Stays in this browser tab',
      'Typically uploaded to their servers to process',
      'Uploaded to their cloud to process',
      'Uploaded to their cloud to process',
    ],
  },
  {
    label: 'Do you need an account?',
    values: ['No', 'Often yes for full use', 'Often yes for full use', 'Often yes for full use'],
  },
  {
    label: 'Can you read the code?',
    values: [
      'Yes — open source (MIT)',
      'No — closed product',
      'No — closed product',
      'No — closed product',
    ],
  },
  {
    label: 'Bytes sent from your PDF?',
    values: ['0 — never uploaded', 'The file is sent to process', 'The file is sent to process', 'The file is sent to process'],
  },
  {
    label: 'Extra browser lock-down?',
    values: [
      'Yes — strict page rules (CSP) keep work on-device',
      'Their own web app rules',
      'Their own web app rules',
      'Their own web app rules',
    ],
  },
  {
    label: 'Best when you…',
    values: [
      'Want redaction and scrubbing without trusting a cloud',
      'Already live in Adobe’s world and accept cloud processing',
      'Want quick cloud conversions and accept an upload',
      'Want quick cloud conversions and accept an upload',
    ],
  },
] as const
