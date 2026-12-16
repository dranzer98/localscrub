import type { Messages } from './types'

const en: Messages = {
  loading: 'Loading LocalScrub…',
  nav: {
    pdf: 'PDF',
    images: 'Images',
    video: 'Video',
    faq: 'FAQ',
    privacy: 'Privacy',
    language: 'Language',
    homeAria: 'LocalScrub home',
    toolsAria: 'Tools',
  },
  badge: {
    short: '0 Bytes Uploaded',
    long: '0 Bytes Uploaded, 100% Offline Ready',
    title: 'Every file is processed in this browser tab. Nothing is sent to a server.',
  },
  tagline: 'Zero-upload privacy tools',
  footer: {
    privacy: 'How privacy works',
    faq: 'FAQ',
    languages: 'Languages',
  },
  home: {
    scrubPdf: 'Scrub a PDF',
    scrubPhoto: 'Scrub a photo',
    readFaq: 'Read the FAQ',
    goalsHeading: 'What do you need to do?',
    goalsLead: 'Pick the job. LocalScrub opens the right tool with settings already aimed at that task.',
    toolsHeading: 'Or jump straight to a tool',
    toolsLead:
      'Same privacy promise on every route: files stay in tab memory, with no account and no upload API.',
    faqHeading: 'Quick answers',
    seeAllFaqs: 'See all FAQs',
    startLease: 'Start with a lease packet',
    tools: [
      {
        to: '/pdf',
        title: 'PDF studio',
        body: 'Black out private text, merge statements with phone photos, shrink under portal limits, and export image ZIPs.',
        cta: 'Open PDF studio',
      },
      {
        to: '/scrub-image',
        title: 'Image studio',
        body: 'Remove location from photos, crop to common form sizes, blur faces or labels, and hit soft file-size targets.',
        cta: 'Open image studio',
      },
      {
        to: '/compress-video',
        title: 'Video compress',
        body: 'Shrink MP4 and MOV clips under Discord or email caps. Encoding stays in this browser.',
        cta: 'Open video tool',
      },
    ],
    goals: [
      {
        to: '/apartment-application-packet',
        title: 'Prepare a lease or loan packet',
        body: 'Combine bank PDFs with phone photos of IDs, black out account numbers, and shrink the file for the portal.',
        cta: 'Start lease packet',
      },
      {
        to: '/resume-privacy-scrub',
        title: 'Clean a resume before applying',
        body: 'Remove who created the file and which app wrote it, while keeping text selectable for job portals.',
        cta: 'Scrub a resume',
      },
      {
        to: '/compress-pdf-under-2mb',
        title: 'Shrink a PDF under a size limit',
        body: 'Hit a custom upload cap (default 2 MB) with a quality preview before anything too aggressive.',
        cta: 'Set a size limit',
      },
      {
        to: '/scrub-pdf-metadata',
        title: 'Remove hidden PDF details',
        body: 'Clear author, software, and dates from a rebuilt PDF. The file never leaves this browser.',
        cta: 'Strip file info',
      },
      {
        to: '/scrub-image',
        title: 'Strip location from a photo',
        body: 'Wipe GPS and camera tags, crop to common form sizes, and blur faces or labels before you post or file.',
        cta: 'Open image studio',
      },
      {
        to: '/compress-video',
        title: 'Shrink a video for Discord or email',
        body: 'Compress MP4 or MOV under common caps. Encoding runs here; the clip is never uploaded.',
        cta: 'Open video tool',
      },
    ],
  },
  faqPage: {
    help: 'Help',
    howtoHeading: 'How the PDF studio works',
    usecasesHeading: 'Common use cases',
    faqHeading: 'Privacy FAQ',
  },
  privacyPage: {
    trust: 'Trust',
    print: 'Print this page',
    moreFaq: 'More detail in the',
    orStart: ', or start with a',
    leasePacket: 'lease packet',
  },
  steps: {
    add: 'Add files',
    addShort: 'Add',
    redact: 'Arrange & Redact',
    redactShort: 'Redact',
    export: 'Scrub & Export',
    exportShort: 'Export',
  },
  dropzone: {
    whatPreparing: 'What are you preparing?',
    presetsFallback: 'These set sensible defaults. You can change every option before you download.',
    example: 'Example:',
    exampleFlow: 'bank PDF + ID photo → black out account numbers → download under 2 MB',
    dropHere: 'Drop PDFs or images here',
    dropNow: 'Drop to open in your browser',
    reading: 'Reading files locally…',
    buildingSample: 'Building sample PDF…',
    hint: 'Mix bank-statement PDFs with phone photos of IDs. Photos become PDF pages and location tags are removed. Nothing leaves this device.',
    privacyPill: 'Processed in browser memory: no server, no uploads, no tracking',
    trySample: 'Try with a sample PDF',
  },
  pdfStudio: {
    continueWith: 'Continue with',
    page: 'loaded page',
    pages: 'loaded pages',
    blackoutsStick: 'Blackouts that stick',
    blackoutsStickBody:
      'Boxes are burned into the page, not layered on top. The text underneath is gone, not just covered.',
    whoCreated: 'Who-created-this removed',
    whoCreatedBody:
      'Author, software name, and dates are cleared from a freshly built PDF. Nothing is uploaded to do it.',
    buildPacket: 'Build a packet',
    buildPacketBody:
      'Merge PDFs and phone photos, auto-find account numbers and SSNs, then download a scrubbed PDF or image ZIP.',
    questions: 'Questions?',
    questionsBody: 'See the FAQ for redaction, compression, and image-to-PDF details.',
    arrangeTitle: 'Arrange & redact',
    arrangeLead: 'Tap a page to black out sensitive details. Drag cards or use the arrows to reorder.',
    addFiles: 'Add files',
    adding: 'Adding…',
    blackoutPii: 'Black out detected PII',
    scanning: 'Scanning…',
    undoLast: 'Undo last box',
    clearAll: 'Clear all blackouts',
    startOver: 'Start over',
    continueExport: 'Continue to export',
    exportTitle: 'Scrub & export',
    exportLead: 'Review what will be removed, choose how permanent blackouts are, then download.',
    backToPages: 'Back to pages',
    noPages: 'There are no pages to export. Go back and add a PDF.',
    redact: 'Redact',
  },
  export: {
    settings: 'Export settings',
    quickStart: 'Quick start',
    makePermanent: 'Make blackouts permanent',
    everyPage: 'Every page (maximum privacy)',
    everyPageBody:
      'Turn each page into an image. Blacked-out text cannot be copied or recovered. Best for bank statements.',
    onlyBoxed: 'Only pages with black boxes',
    onlyBoxedBody: 'Pages without boxes keep selectable text (good for resumes and job portals).',
    removeWho: 'Remove who created this file',
    removeWhoOn: 'Recommended. Clears author, software name, titles, and dates hidden in the PDF.',
    removeWhoOff: 'Off. Keeps author, software name, titles, and dates from the first file in the packet.',
    sizeClarity: 'File size vs clarity',
    portalLimit: 'Stay under a portal upload limit',
    portalLimitBody:
      'If the file is still too big, LocalScrub tries a smaller quality setting and asks before anything harsh.',
    maxSize: 'Max size',
    scrubDownload: 'Scrub & Download PDF',
    scrubbing: 'Scrubbing locally…',
    stillOnDevice: 'Still on your device',
    stepOf: 'step {current} of {total}',
    safeClose: 'Done on this device. Safe to close this tab.',
    willUploadYes: 'Will this upload? Yes for a {limit} cap — file is {size}.',
    willUploadNo: 'Will this upload? Likely no — {size} is over {limit}.',
    pngZip: 'PNG ZIP',
    jpegZip: 'JPEG ZIP',
    imageZipHint: 'Image ZIP exports burn in redactions as high-res pages for portals that reject PDFs.',
    runsLocal: 'Runs entirely in this tab. Your files never touch a network.',
  },
  image: {
    crumb: 'Images',
    openPhoto: 'Open a photo',
    download: 'Download scrubbed image',
    scrubbing: 'Scrubbing…',
  },
  video: {
    crumb: 'Video',
    drop: 'Drop a video or click to browse',
    compress: 'Compress locally',
  },
  related: 'Related tasks',
  tips: {
    pdfHeading: 'Three steps to a clean PDF',
    imageHeading: 'Three steps to a scrubbed photo',
    videoHeading: 'Three steps to a smaller video',
    neverLeave: 'Files never leave this tab. Nothing is uploaded to a server.',
    gotIt: 'Got it, hide this tip',
    pdf: [
      {
        title: 'Add your files',
        body: 'Drop PDFs and phone photos into this tab. Audit mode flags fake blackouts, hidden names, and scripts. Nothing is uploaded.',
      },
      {
        title: 'Black out private details',
        body: 'Auto-detect SSNs, cards, emails, and phones, or draw boxes by hand. Blackouts are burned into the page so the text underneath is gone.',
      },
      {
        title: 'Download a clean copy',
        body: 'Review who created the file, then download a scrubbed PDF or a ZIP of page images for portals that reject PDFs.',
      },
    ],
    image: [
      {
        title: 'Open a photo',
        body: 'Choose a JPG, PNG, or WebP from your device. It stays in this tab.',
      },
      {
        title: 'Blur, crop, resize',
        body: 'Blur private spots, crop to passport or square sizes, and optionally aim for a soft file-size target.',
      },
      {
        title: 'Download',
        body: 'Save a new image with GPS and camera tags removed. Safe to close the tab after.',
      },
    ],
    video: [
      {
        title: 'Pick a clip',
        body: 'Drop an MP4, MOV, or similar file. It never leaves your browser.',
      },
      {
        title: 'Choose a size cap',
        body: 'Discord, email, or a custom MB limit. The first visit downloads the encoder once.',
      },
      {
        title: 'Compress and save',
        body: 'Wait for local encoding, then download the smaller file.',
      },
    ],
  },
  faqs: [
    {
      q: 'Does LocalScrub upload my PDF?',
      a: 'No. Every operation runs in your browser with pdf.js and pdf-lib. Once the page has loaded, you can disconnect from the internet and keep working on PDFs and images.',
    },
    {
      q: 'What is Audit mode?',
      a: 'After you add a PDF, Audit mode runs a quick local check for hidden author names, older file versions, embedded scripts or attachments, and black boxes that still sit over selectable text. It explains why scrubbing helps; it does not upload the file.',
    },
    {
      q: 'How do I redact a bank statement offline?',
      a: 'Open the PDF studio, drop the statement, click the page, and drag black boxes over SSNs or account numbers. On export, choose Every page (maximum privacy) so the blacked-out text cannot be selected or recovered.',
    },
    {
      q: 'How do I remove PDF author metadata for free?',
      a: 'Leave Remove who created this file on (default) when you export. LocalScrub rebuilds the document and clears title, author, software name, and dates. Producer is set to LocalScrub.',
    },
    {
      q: 'Can I flatten a PDF so text cannot be copied?',
      a: 'Yes. Choose Every page (maximum privacy) under Make blackouts permanent. Each page becomes an image, so selectable text and hidden layers do not survive in the download.',
    },
    {
      q: 'How do I compress a PDF under 2 MB for a portal?',
      a: 'Choose the Under portal limit quick start, or turn on Stay under a portal upload limit and set your cap (default 2 MB). LocalScrub tries smaller quality settings and warns you with a preview before anything harsh.',
    },
    {
      q: 'Is redaction permanent?',
      a: 'Yes for flattened pages. Boxes are drawn as solid black pixels on a high-DPI canvas, then embedded as JPEG page images. The text under a box is not left as a hidden selectable layer.',
    },
    {
      q: 'Does this work on mobile?',
      a: 'Yes. The workflow is responsive. For large packets, a desktop browser usually finishes export faster because rasterizing pages is CPU-heavy.',
    },
    {
      q: 'Can LocalScrub detect PII automatically?',
      a: 'Yes. Use Detect PII on a page or Black out detected PII on the arrange step. LocalScrub scans the PDF text layer for SSNs, cards, emails, and phones, then adds boxes you can review.',
    },
    {
      q: 'Can I export pages as images?',
      a: 'Yes. On the export step, choose PNG ZIP or JPEG ZIP. Scrubbed pages are rendered at high resolution and bundled locally for portals that reject PDF uploads.',
    },
    {
      q: 'Can I convert JPG or PNG photos to PDF offline?',
      a: 'Yes. Drop JPG, PNG, or WebP files alongside PDFs. LocalScrub re-encodes each image (which strips GPS and camera tags), wraps it as a PDF page, and lets you merge it into the same packet.',
    },
    {
      q: 'Can I resize photos for passport or visa forms?',
      a: 'Yes. On the image studio, choose a size preset, crop with aspect lock, optionally set a soft file-size target, and download. Always confirm the official guide before filing.',
    },
    {
      q: 'Does video compression upload my file?',
      a: 'No. Encoding runs in your browser. The encoder binary downloads from a CDN on first use of that page; your video stays local.',
    },
  ],
  routes: {
    home: {
      title: 'Redact bank statements & scrub photos in your browser | LocalScrub',
      description:
        'Black out PDFs, strip photo GPS, crop passport sizes, and shrink video locally. Free browser tools with zero uploads.',
      h1: 'Privacy tools that never upload your files.',
      lead: 'LocalScrub redacts PDFs, strips photo GPS, and compresses video entirely in your browser. Close the tab and nothing remains on a server, because nothing was sent.',
    },
    faq: {
      title: 'How do I redact a PDF offline? LocalScrub FAQ',
      description:
        'Answers about zero-upload PDF redaction, metadata scrubbing, image-to-PDF, removing photo location tags, passport photo sizes, and local video compression.',
      h1: 'Frequently asked questions',
      lead: 'How LocalScrub keeps files on your device, how redaction and compression work, and what the image and video tools can do.',
    },
    privacy: {
      title: 'How LocalScrub stays private — zero uploads explained',
      description:
        'A short printable guide: LocalScrub never uploads your PDFs, photos, or videos. Processing stays in your browser tab.',
      h1: 'How LocalScrub stays private',
      lead: 'A one-page explanation you can print or share: files stay in your browser, blackouts destroy text, and closing the tab leaves nothing on a LocalScrub server.',
    },
    pdf: {
      title: 'Redact bank statements offline in your browser | LocalScrub',
      description:
        'Black out PDFs, convert photos to PDF with location tags removed, compress under portal limits, and export page images as a ZIP. Free, offline, zero uploads.',
      h1: 'Redact, compress, and build PDF packets without uploading them anywhere.',
      lead: 'Black out account numbers, drop phone photos of IDs next to bank statements (location tags wiped), compress for strict portals, or export scrubbed pages as PNG/JPEG. Everything stays in this browser tab.',
    },
    redact: {
      title: 'Black out sensitive text in a PDF offline | LocalScrub',
      description:
        'Permanently black out sensitive text in a PDF offline. Boxes are burned into pixels so the original text cannot be copied. No uploads.',
      h1: 'Redact a PDF offline in your browser.',
      lead: 'Draw blackout boxes over SSNs, account numbers, and addresses. LocalScrub burns them into the page image so the text underneath is gone, not just covered.',
    },
    apartment: {
      title: 'Prepare a lease or loan PDF packet offline | LocalScrub',
      description:
        'Merge bank statements with phone photos of IDs into one packet. Black out PII, strip location and PDF author info, make blackouts permanent, and compress offline for leasing portals.',
      h1: 'Apartment application PDF scrubber.',
      lead: 'Built for leasing portals and loan packets: drop PDF statements plus JPG/PNG ID photos (location tags stripped), black out sensitive lines, make blackouts permanent, and compress so the packet fits upload limits without leaking private details.',
    },
    resume: {
      title: 'Clean resume PDF metadata for job portals | LocalScrub',
      description:
        'Strip author and software fingerprints from your resume PDF while keeping text selectable for ATS systems. Free and offline.',
      h1: 'Resume privacy scrub for ATS-friendly PDFs.',
      lead: 'Remove who created the file from your resume while leaving pages without black boxes as selectable text so applicant-tracking systems can still read them.',
    },
    metadata: {
      title: 'Remove who created a PDF for free offline | LocalScrub',
      description:
        'Remove PDF author, software name, and dates in your browser. Free metadata scrubber with zero uploads and no account required.',
      h1: 'Remove PDF author metadata for free.',
      lead: 'Clear title, author, software name, and dates from a freshly rebuilt PDF. Nothing is uploaded; the scrub runs entirely on your device.',
    },
    compressPdf: {
      title: 'Shrink a PDF under 2 MB for portals offline | LocalScrub',
      description:
        'Compress a PDF to fit strict portal upload limits (default 2 MB). Mix in photo pages, custom size target, quality warnings, zero uploads.',
      h1: 'Compress a PDF under a portal size limit.',
      lead: 'Chase a custom upload cap (default 2 MB) with smaller quality settings. Add phone photos as PDF pages if needed, then LocalScrub warns you before quality drops too far and shows a preview so you can decide whether to proceed.',
    },
    scrubImage: {
      title: 'Remove GPS from a photo offline | LocalScrub',
      description:
        'Strip GPS and camera tags, crop to passport or visa pixel sizes, lock aspect ratio, blur private details, and hit soft file-size targets. Zero uploads.',
      h1: 'Wipe photo metadata, crop to size, and blur private details offline.',
      lead: 'Drop a JPG, PNG, or WebP to inspect GPS and camera tags, crop to common passport or square sizes with DPI, blur faces or labels, and download a scrubbed image that never left this device. Size presets match common rules; always confirm the official guide before filing.',
    },
    compressVideo: {
      title: 'Shrink a video for Discord or email offline | LocalScrub',
      description:
        'Shrink MP4 and MOV files under Discord (10 MB) or email (25 MB) limits in your browser. Videos are never uploaded.',
      h1: 'Compress video locally under Discord and email limits.',
      lead: 'On first use this page downloads a WebAssembly FFmpeg engine, then shrinks .mp4 or .mov clips to fit Discord, email, or a custom size cap. Your video never leaves the browser.',
    },
  },
}

export default en
