import type { Messages } from './types'

const en: Messages = {
  loading: 'Loading LocalScrub…',
  nav: {
    pdf: 'PDF',
    images: 'Screenshots',
    text: 'Text / AI',
    links: 'Links',
    audio: 'Audio',
    qr: 'QR',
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
  tagline: 'Free offline privacy tools',
  footer: {
    privacy: 'How privacy works',
    faq: 'FAQ',
    languages: 'Languages',
  },
  home: {
    firewallLabel: 'Private file tools in your browser',
    scrubPdf: 'Scrub a PDF',
    scrubPhoto: 'Guard a screenshot',
    scrubText: 'Sanitize text for AI',
    readFaq: 'Read the FAQ',
    pasteHint: 'Tip: Ctrl+V a screenshot here to open the leak guard, or paste text to sanitize it for AI.',
    pasteTextTitle: 'Text detected on your clipboard.',
    pasteTextBody: 'Open the sanitizer to mask emails, phones, IPs, and API keys before you paste into an AI chat.',
    pasteTextCta: 'Sanitize this text',
    pasteDismiss: 'Dismiss',
    goalsHeading: 'What do you need to do?',
    goalsLead: 'Pick the job. LocalScrub opens the right tool with settings already aimed at that task.',
    toolsHeading: 'Every everyday format, scrubbed before you share',
    toolsLead:
      'Same privacy promise on every route: files, links, and prompts stay in tab memory, with no account and no upload API.',
    faqHeading: 'Quick answers',
    seeAllFaqs: 'See all FAQs',
    startLease: 'Start with a lease packet',
    tools: [
      {
        to: '/scrub-image',
        title: 'Screenshots & Images',
        body: 'Ctrl+V a screenshot, auto-scan for secrets, blur them, wipe GPS, and copy a clean image back to your clipboard.',
        cta: 'Open screenshot guard',
      },
      {
        to: '/scrub-text',
        title: 'Text & AI Prompt Sanitizer',
        body: 'Mask PII and API keys in logs, CSVs, or prompts before ChatGPT or Claude, then restore real values locally.',
        cta: 'Open text sanitizer',
      },
      {
        to: '/scrub-link',
        title: 'Link Tracker Stripper',
        body: 'Remove utm_*, fbclid, igshid, and other trackers. Clean Amazon, YouTube, Reddit, TikTok, and X share URLs.',
        cta: 'Open link scrubber',
      },
      {
        to: '/pdf',
        title: 'PDF Privacy Pipeline',
        body: 'Destructive redaction, metadata wipe, photo-to-PDF, and portal compression, without uploading the packet.',
        cta: 'Open PDF studio',
      },
      {
        to: '/scrub-audio',
        title: 'Voice Note & Audio Cleaner',
        body: 'Strip ID3 tags, trim silence, normalize volume, and export compact MP3 for email or Discord.',
        cta: 'Open audio cleaner',
      },
      {
        to: '/compress-video',
        title: 'Video Shrinker',
        body: 'Shrink MP4 and MOV clips under Discord or email caps. Encoding stays in this browser.',
        cta: 'Open video tool',
      },
      {
        to: '/qr-code',
        title: 'Static QR Codes',
        body: 'Generate direct URL, text, or Wi-Fi QR codes with no tracking redirects and no expiry service.',
        cta: 'Open QR generator',
      },
    ],
    goals: [
      {
        to: '/scrub-image',
        title: 'Blur secrets in a screenshot before posting',
        body: 'Paste from Win+Shift+S or Cmd+Shift+4, auto-scan for emails and API keys, then copy a clean image into Slack or Discord.',
        cta: 'Open screenshot guard',
      },
      {
        to: '/scrub-text',
        title: 'Sanitize a log before pasting into AI',
        body: 'Replace emails, IPs, and keys with reversible tokens, copy the safe text into ChatGPT, then re-hydrate the reply here.',
        cta: 'Open text sanitizer',
      },
      {
        to: '/scrub-link',
        title: 'Clean a shared link before you forward it',
        body: 'Strip Instagram, Facebook, Google Ads, and UTM tags, or scrub every URL inside a pasted paragraph.',
        cta: 'Open link scrubber',
      },
      {
        to: '/qr-code',
        title: 'Make a Wi-Fi QR guests can scan',
        body: 'Encode SSID and password into a static QR that never phones home; download PNG or SVG.',
        cta: 'Open QR generator',
      },
      {
        to: '/scrub-audio',
        title: 'Clean a voice note before emailing it',
        body: 'Drop an m4a or mp3, strip metadata, trim dead air, and download a compact MP3.',
        cta: 'Open audio cleaner',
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
    willUploadYes: 'Will this upload? Yes for a {limit} cap; file is {size}.',
    willUploadNo: 'Will this upload? Likely no; {size} is over {limit}.',
    pngZip: 'PNG ZIP',
    jpegZip: 'JPEG ZIP',
    imageZipHint: 'Image ZIP exports burn in redactions as high-res pages for portals that reject PDFs.',
    runsLocal: 'Runs entirely in this tab. Your files never touch a network.',
  },
  image: {
    crumb: 'Screenshots & Images',
    openPhoto: 'Drop a photo or press Ctrl+V',
    dropHint: 'JPG, PNG, or WebP · crop, blur, remove location · stays in this tab',
    pasteHint: 'Ctrl+V paste from clipboard',
    download: 'Download scrubbed image',
    scrubbing: 'Scrubbing…',
    copyClipboard: 'Copy clean image to clipboard',
    copying: 'Copying…',
    copied: 'Clean image copied. Paste it into Slack, Discord, Reddit, or X.',
    copyFailed: 'Clipboard copy failed. Try Download instead, or allow clipboard permission.',
    autoScan: 'Auto-scan screenshot for secrets & PII',
    scanning: 'Scanning locally…',
    scanEmpty: 'No emails, phones, SSNs, cards, IPs, or API-key patterns found.',
    scanFound: 'Added {count} blur region(s) from local OCR. Review before copying.',
    scanFailed: 'Local OCR scan failed. You can still drag to blur manually.',
  },
  text: {
    crumb: 'Text & AI',
    reset: 'Reset session',
    openFile: 'Open .txt / .log / .csv',
    badFile: 'That file could not be read as text in this browser.',
    copyFailed: 'Clipboard copy failed. Select the text and copy manually.',
    step1: 'Step 1: Sanitize before sending',
    step1Lead:
      'Paste logs, JSON, CSV, or a prompt. Sensitive values become numbered tokens like [EMAIL_1]. The mapping stays in this tab only.',
    customWords: 'Custom words / names to mask',
    customPlaceholder: 'Acme Corp, Jane Doe, Project Nightingale',
    inputLabel: 'Original text',
    dropHint: 'Drop .txt, .log, .json, or .csv',
    inputPlaceholder: 'Paste a log, email thread, CSV row, or AI prompt…',
    outputLabel: 'Sanitized output',
    copySanitized: 'Copy sanitized text',
    copied: 'Copied',
    step2: 'Step 2: Re-hydrate AI response',
    step2Lead:
      'Paste the AI reply that still contains [EMAIL_1] / [IP_1] tokens. LocalScrub restores the real values using the map from Step 1.',
    aiReplyLabel: 'AI reply with tokens',
    aiReplyPlaceholder: 'Paste the model response that includes [EMAIL_1], [API_KEY_1], …',
    restoredLabel: 'Restored output',
    copyRestored: 'Copy restored text',
    needMap: 'Sanitize some text in Step 1 first so tokens can be restored.',
    privacyNote:
      'Mapping table never leaves this browser tab. Close the tab or hit Reset session to wipe originals.',
  },
  video: {
    crumb: 'Video',
    drop: 'Drop a video or click to browse',
    compress: 'Compress locally',
  },
  link: {
    crumb: 'Links',
    offlineNote: 'No redirects fetched',
    modeLabel: 'Scrub mode',
    modeSingle: 'Single link',
    modeParagraph: 'Clean all links in a paragraph',
    inputSingle: 'Paste a URL',
    inputParagraph: 'Paste a message or article',
    placeholderSingle: 'https://example.com/page?utm_source=…&fbclid=…',
    placeholderParagraph: 'Paste text that contains one or more https:// links…',
    cleanHeading: 'Clean result',
    empty: 'Paste a link to see the scrubbed URL here.',
    copyClean: 'Copy clean link',
    copied: 'Copied',
    copyFailed: 'Clipboard copy failed. Select the clean text and copy manually.',
    removedCount: '{count} tracking tags removed',
    removedHeading: 'Tracking tags removed',
    privacyNote:
      'URLs are parsed only in this tab. LocalScrub never fetches the destination or resolves short links over the network.',
  },
  qr: {
    crumb: 'QR',
    privacyHook: '100% Direct Static QR: No tracking redirects, never expires, never phones home.',
    privacyBody:
      'The code is generated with the open `qrcode` library in this browser. There is no short-link service and no analytics pixel.',
    tabsLabel: 'QR content',
    tabText: 'URL / Text',
    tabWifi: 'Wi-Fi network',
    textLabel: 'URL or text to encode',
    ssid: 'Network name (SSID)',
    password: 'Password',
    security: 'Security',
    none: 'None (open)',
    hidden: 'Hidden network',
    fg: 'Foreground',
    bg: 'Background',
    ecc: 'Error correction',
    previewAlt: 'Generated QR code preview',
    downloadPng: 'Download PNG',
    downloadSvg: 'Download SVG',
    failed: 'Could not generate that QR code. Try shorter text.',
  },
  audio: {
    crumb: 'Audio',
    drop: 'Drop a voice note or click to browse',
    formats: 'M4A, MP3, WAV, OGG · stays in this tab',
    staysLocal: 'stays on this device',
    options: 'Clean options',
    trimSilence: 'Trim silence at the start and end',
    normalize: 'Normalize volume (loudnorm)',
    metaNote: 'Hidden ID3 / container tags are always stripped on export.',
    scrubDownload: 'Scrub & Download MP3',
    working: 'Cleaning locally…',
    loadingEngine: 'Loading FFmpeg engine (~31 MB, first visit)…',
    failed:
      'Audio scrub failed. Check your network (the encoder downloads once from jsDelivr), try a shorter clip, or use Chrome/Edge/Firefox.',
    done: 'Scrubbed and downloaded',
    downloadAgain: 'Download again',
    engineNote:
      'Uses the same local ffmpeg.wasm core as the video tool. Your audio never leaves this browser.',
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
        title: 'Paste or open a screenshot',
        body: 'Press Ctrl+V after a system screenshot, or choose a JPG/PNG/WebP. Nothing is uploaded.',
      },
      {
        title: 'Auto-scan or drag to blur',
        body: 'Run a local OCR scan for emails, phones, and API keys, or drag blur boxes by hand. Crop and wipe GPS too.',
      },
      {
        title: 'Copy clean or download',
        body: 'Copy the scrubbed image straight back to your clipboard for Slack/Discord, or download a file.',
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
      q: 'Does LocalScrub upload my files or prompts?',
      a: 'No. PDFs, screenshots, text, and video are processed in your browser tab. Close the tab and nothing remains on a LocalScrub server, because nothing was sent.',
    },
    {
      q: 'How does the screenshot leak guard work?',
      a: 'Paste a screenshot with Ctrl+V on the image studio (or the homepage). Optionally run a local OCR scan for emails, phones, SSNs, cards, and API-key prefixes, blur those regions, then copy a clean image back to your clipboard.',
    },
    {
      q: 'Is the AI prompt sanitizer reversible?',
      a: 'Yes. Sensitive values become tokens like [EMAIL_1]. After the model replies, paste that reply into Step 2 to restore originals. The mapping lives only in this tab’s memory.',
    },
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
      title: 'LocalScrub | Free Offline PDF, Image, Video & Text Privacy Tools',
      description:
        'Redact PDFs, blur screenshots, strip photo locations, clean tracking links, and shrink videos right on your device. No sign-ups, no watermarks, and zero files uploaded.',
      h1: 'Private File Tools That Never Leave Your Browser.',
      lead:
        'Redact PDFs, blur screenshots, strip photo locations, clean tracking links, and shrink videos right on your device. No sign-ups, no watermarks, and zero files uploaded.',
    },
    faq: {
      title: 'How do I redact a PDF offline? LocalScrub FAQ',
      description:
        'Answers about zero-upload PDF redaction, metadata scrubbing, image-to-PDF, removing photo location tags, passport photo sizes, and local video compression.',
      h1: 'Frequently asked questions',
      lead: 'How LocalScrub keeps files on your device, how redaction and compression work, and what the image and video tools can do.',
    },
    privacy: {
      title: 'How LocalScrub stays private: zero uploads explained',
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
      title: 'Clipboard screenshot leak guard offline | LocalScrub',
      description:
        'Paste a screenshot with Ctrl+V, auto-scan for secrets and PII, blur them locally, strip GPS, and copy a clean image back to your clipboard. Zero uploads.',
      h1: 'Paste a screenshot, blur secrets, and copy a clean image back.',
      lead:
        'Take a screenshot, press Ctrl+V here, optionally auto-scan for emails, phones, SSNs, cards, and API keys, blur what matters, wipe GPS/camera tags, then download or copy the clean PNG/JPEG straight into Slack, Discord, or X, without uploading anything.',
    },
    scrubText: {
      title: 'Sanitize logs and AI prompts offline | LocalScrub',
      description:
        'Mask emails, phones, IPs, SSNs, cards, and API keys in logs, CSVs, or prompts before pasting into ChatGPT or Claude. Re-hydrate AI replies locally. Zero uploads.',
      h1: 'Sanitize text for AI, then restore real values locally.',
      lead:
        'Paste logs, JSON, CSV, or an AI prompt. LocalScrub replaces emails, phones, IPs, SSNs, cards, URLs, and API keys with reversible tokens like [EMAIL_1]. Copy the sanitized text into ChatGPT or Claude, then paste the reply here to restore the originals; mapping stays in this tab only.',
    },
    scrubLink: {
      title: 'Strip tracking tags from links offline | LocalScrub',
      description:
        'Remove utm_*, fbclid, gclid, igshid, and other trackers from URLs. Clean Amazon, YouTube, Reddit, TikTok, and X share links. Paste a whole paragraph to scrub every link. Zero uploads.',
      h1: 'Strip tracking tags and clean share links offline.',
      lead:
        'Paste one URL or a whole message. LocalScrub removes campaign and click IDs (utm_*, fbclid, gclid, igshid, si, and more) and collapses messy Amazon/YouTube/Reddit/TikTok/X share URLs to clean canonical links, entirely in this tab.',
    },
    qrCode: {
      title: 'Offline static QR code generator | LocalScrub',
      description:
        'Generate direct static QR codes for URLs, text, or Wi-Fi networks in your browser. No tracking redirects, never expires, never phones home. Download PNG or SVG.',
      h1: 'Make a static QR code that never phones home.',
      lead:
        'Create a direct QR for a URL, note, or Wi-Fi network (SSID + password). The code is generated in this tab only: no tracking redirects, no expiry service, and no account. Download PNG or SVG.',
    },
    scrubAudio: {
      title: 'Clean voice notes offline | LocalScrub',
      description:
        'Strip ID3/metadata from m4a, mp3, wav, or ogg, trim silence, normalize volume, and export compact MP3 for email or Discord. Runs locally with ffmpeg.wasm. Zero uploads.',
      h1: 'Scrub voice notes: strip tags, trim silence, export MP3.',
      lead:
        'Drop an .m4a, .mp3, .wav, or .ogg. LocalScrub clears hidden metadata, optionally trims leading/trailing silence, normalizes loudness, and downloads a compact MP3, using the same local ffmpeg.wasm engine as the video tool. Your audio never uploads.',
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
