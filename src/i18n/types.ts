export interface RouteCopy {
  title: string
  description: string
  h1: string
  lead: string
}

export interface GoalCopy {
  to: string
  title: string
  body: string
  cta: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface StepCopy {
  title: string
  body: string
}

export interface Messages {
  loading: string
  nav: {
    pdf: string
    images: string
    video: string
    faq: string
    privacy: string
    language: string
    homeAria: string
    toolsAria: string
  }
  badge: {
    short: string
    long: string
    title: string
  }
  tagline: string
  footer: {
    privacy: string
    faq: string
    languages: string
  }
  home: {
    scrubPdf: string
    scrubPhoto: string
    readFaq: string
    goalsHeading: string
    goalsLead: string
    toolsHeading: string
    toolsLead: string
    faqHeading: string
    seeAllFaqs: string
    startLease: string
    tools: { to: string; title: string; body: string; cta: string }[]
    goals: GoalCopy[]
  }
  faqPage: {
    help: string
    howtoHeading: string
    usecasesHeading: string
    faqHeading: string
  }
  privacyPage: {
    trust: string
    print: string
    moreFaq: string
    orStart: string
    leasePacket: string
  }
  steps: {
    add: string
    addShort: string
    redact: string
    redactShort: string
    export: string
    exportShort: string
  }
  dropzone: {
    whatPreparing: string
    presetsFallback: string
    example: string
    exampleFlow: string
    dropHere: string
    dropNow: string
    reading: string
    buildingSample: string
    hint: string
    privacyPill: string
    trySample: string
  }
  pdfStudio: {
    continueWith: string
    page: string
    pages: string
    blackoutsStick: string
    blackoutsStickBody: string
    whoCreated: string
    whoCreatedBody: string
    buildPacket: string
    buildPacketBody: string
    questions: string
    questionsBody: string
    arrangeTitle: string
    arrangeLead: string
    addFiles: string
    adding: string
    blackoutPii: string
    scanning: string
    undoLast: string
    clearAll: string
    startOver: string
    continueExport: string
    exportTitle: string
    exportLead: string
    backToPages: string
    noPages: string
    redact: string
  }
  export: {
    settings: string
    quickStart: string
    makePermanent: string
    everyPage: string
    everyPageBody: string
    onlyBoxed: string
    onlyBoxedBody: string
    removeWho: string
    removeWhoOn: string
    removeWhoOff: string
    sizeClarity: string
    portalLimit: string
    portalLimitBody: string
    maxSize: string
    scrubDownload: string
    scrubbing: string
    stillOnDevice: string
    stepOf: string
    safeClose: string
    willUploadYes: string
    willUploadNo: string
    pngZip: string
    jpegZip: string
    imageZipHint: string
    runsLocal: string
  }
  image: {
    crumb: string
    openPhoto: string
    download: string
    scrubbing: string
  }
  video: {
    crumb: string
    drop: string
    compress: string
  }
  related: string
  tips: {
    pdfHeading: string
    imageHeading: string
    videoHeading: string
    neverLeave: string
    gotIt: string
    pdf: StepCopy[]
    image: StepCopy[]
    video: StepCopy[]
  }
  faqs: FaqItem[]
  routes: {
    home: RouteCopy
    faq: RouteCopy
    privacy: RouteCopy
    pdf: RouteCopy
    redact: RouteCopy
    apartment: RouteCopy
    resume: RouteCopy
    metadata: RouteCopy
    compressPdf: RouteCopy
    scrubImage: RouteCopy
    compressVideo: RouteCopy
  }
}
