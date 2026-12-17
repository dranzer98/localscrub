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
