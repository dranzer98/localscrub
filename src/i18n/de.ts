import type { Messages } from './types'

const de: Messages = {
  loading: 'LocalScrub wird geladen…',
  nav: {
    pdf: 'PDF',
    images: 'Bilder',
    video: 'Video',
    faq: 'FAQ',
    privacy: 'Datenschutz',
    language: 'Sprache',
    homeAria: 'LocalScrub-Startseite',
    toolsAria: 'Werkzeuge',
  },
  badge: {
    short: '0 Bytes hochgeladen',
    long: '0 Bytes hochgeladen, 100 % offline bereit',
    title: 'Jede Datei wird in diesem Browser-Tab verarbeitet. Nichts wird an einen Server gesendet.',
  },
  tagline: 'Datenschutz-Tools ohne Upload',
  footer: {
    privacy: 'So funktioniert der Datenschutz',
    faq: 'FAQ',
    languages: 'Sprachen',
  },
  home: {
    scrubPdf: 'PDF bereinigen',
    scrubPhoto: 'Foto bereinigen',
    readFaq: 'FAQ lesen',
    goalsHeading: 'Was möchten Sie tun?',
    goalsLead:
      'Wählen Sie die Aufgabe. LocalScrub öffnet das passende Tool mit Einstellungen, die schon darauf ausgerichtet sind.',
    toolsHeading: 'Oder direkt zu einem Tool',
    toolsLead:
      'Dasselbe Datenschutzversprechen auf jeder Seite: Dateien bleiben im Tab-Speicher, ohne Konto und ohne Upload-API.',
    faqHeading: 'Kurze Antworten',
    seeAllFaqs: 'Alle FAQs ansehen',
    startLease: 'Mit einem Mietpaket starten',
    tools: [
      {
        to: '/pdf',
        title: 'PDF-Studio',
        body: 'Schwärzen Sie private Texte, verbinden Sie Kontoauszüge mit Handyfotos, verkleinern Sie unter Portal-Limits und exportieren Sie Bild-ZIPs.',
        cta: 'PDF-Studio öffnen',
      },
      {
        to: '/scrub-image',
        title: 'Bild-Studio',
        body: 'Entfernen Sie Standortdaten aus Fotos, schneiden Sie auf gängige Formularformate zu, verwischen Sie Gesichter oder Etiketten und treffen Sie weiche Dateigrößen-Ziele.',
        cta: 'Bild-Studio öffnen',
      },
      {
        to: '/compress-video',
        title: 'Video komprimieren',
        body: 'Verkleinern Sie MP4- und MOV-Clips unter Discord- oder E-Mail-Limits. Die Kodierung bleibt in diesem Browser.',
        cta: 'Video-Tool öffnen',
      },
    ],
    goals: [
      {
        to: '/apartment-application-packet',
        title: 'Miet- oder Kreditpaket vorbereiten',
        body: 'Kombinieren Sie Bank-PDFs mit Handyfotos von Ausweisen, schwärzen Sie Kontonummern und verkleinern Sie die Datei für das Portal.',
        cta: 'Mietpaket starten',
      },
      {
        to: '/resume-privacy-scrub',
        title: 'Lebenslauf vor der Bewerbung bereinigen',
        body: 'Entfernen Sie, wer die Datei erstellt hat und welche App sie geschrieben hat – Text bleibt für Jobportale auswählbar.',
        cta: 'Lebenslauf bereinigen',
      },
      {
        to: '/compress-pdf-under-2mb',
        title: 'PDF unter Größenlimit verkleinern',
        body: 'Erreichen Sie ein eigenes Upload-Limit (Standard 2 MB) mit Qualitätsvorschau, bevor etwas zu aggressiv wird.',
        cta: 'Größenlimit setzen',
      },
      {
        to: '/scrub-pdf-metadata',
        title: 'Versteckte PDF-Details entfernen',
        body: 'Löschen Sie Autor, Software und Daten aus einem neu aufgebauten PDF. Die Datei verlässt diesen Browser nie.',
        cta: 'Dateiinfo entfernen',
      },
      {
        to: '/scrub-image',
        title: 'Standort aus einem Foto entfernen',
        body: 'Löschen Sie GPS- und Kamera-Tags, schneiden Sie auf gängige Formularformate zu und verwischen Sie Gesichter oder Etiketten vor dem Posten oder Einreichen.',
        cta: 'Bild-Studio öffnen',
      },
      {
        to: '/compress-video',
        title: 'Video für Discord oder E-Mail verkleinern',
        body: 'Komprimieren Sie MP4 oder MOV unter gängige Limits. Die Kodierung läuft hier; der Clip wird nie hochgeladen.',
        cta: 'Video-Tool öffnen',
      },
    ],
  },
  faqPage: {
    help: 'Hilfe',
    howtoHeading: 'So funktioniert das PDF-Studio',
    usecasesHeading: 'Häufige Anwendungsfälle',
    faqHeading: 'Datenschutz-FAQ',
  },
  privacyPage: {
    trust: 'Vertrauen',
    print: 'Diese Seite drucken',
    moreFaq: 'Mehr Details in der',
    orStart: ', oder starten Sie mit einem',
    leasePacket: 'Mietpaket',
  },
  steps: {
    add: 'Dateien hinzufügen',
    addShort: 'Hinzufügen',
    redact: 'Anordnen & Schwärzen',
    redactShort: 'Schwärzen',
    export: 'Bereinigen & Exportieren',
    exportShort: 'Exportieren',
  },
  dropzone: {
    whatPreparing: 'Was bereiten Sie vor?',
    presetsFallback: 'Diese Einstellungen sind sinnvoll. Sie können jede Option vor dem Download ändern.',
    example: 'Beispiel:',
    exampleFlow: 'Bank-PDF + Ausweis-Foto → Kontonummern schwärzen → unter 2 MB herunterladen',
    dropHere: 'PDFs oder Bilder hier ablegen',
    dropNow: 'Ablegen, um im Browser zu öffnen',
    reading: 'Dateien lokal lesen…',
    buildingSample: 'Beispiel-PDF wird erstellt…',
    hint: 'Mischen Sie Bankauszüge als PDF mit Handyfotos von Ausweisen. Fotos werden zu PDF-Seiten und Standort-Tags werden entfernt. Nichts verlässt dieses Gerät.',
    privacyPill: 'Im Browser-Speicher verarbeitet: kein Server, keine Uploads, kein Tracking',
    trySample: 'Mit einem Beispiel-PDF testen',
  },
  pdfStudio: {
    continueWith: 'Weiter mit',
    page: 'geladene Seite',
    pages: 'geladene Seiten',
    blackoutsStick: 'Schwärzungen, die bleiben',
    blackoutsStickBody:
      'Boxen werden in die Seite eingebrannt, nicht nur darübergelegt. Der Text darunter ist weg, nicht nur verdeckt.',
    whoCreated: 'Wer-hat-das-erstellt entfernt',
    whoCreatedBody:
      'Autor, Softwarename und Daten werden aus einem frisch erstellten PDF gelöscht. Dafür wird nichts hochgeladen.',
    buildPacket: 'Paket erstellen',
    buildPacketBody:
      'Führen Sie PDFs und Handyfotos zusammen, finden Sie automatisch Kontonummern und Sozialversicherungsnummern und laden Sie ein bereinigtes PDF oder Bild-ZIP herunter.',
    questions: 'Fragen?',
    questionsBody: 'Siehe FAQ zu Schwärzung, Kompression und Bild-zu-PDF.',
    arrangeTitle: 'Anordnen & Schwärzen',
    arrangeLead: 'Tippen Sie auf eine Seite, um sensible Details zu schwärzen. Ziehen Sie Karten oder nutzen Sie die Pfeile zum Umordnen.',
    addFiles: 'Dateien hinzufügen',
    adding: 'Wird hinzugefügt…',
    blackoutPii: 'Erkannte personenbezogene Daten schwärzen',
    scanning: 'Wird gescannt…',
    undoLast: 'Letzte Box rückgängig',
    clearAll: 'Alle Schwärzungen löschen',
    startOver: 'Von vorne beginnen',
    continueExport: 'Weiter zum Export',
    exportTitle: 'Bereinigen & Exportieren',
    exportLead: 'Prüfen Sie, was entfernt wird, wählen Sie, wie dauerhaft Schwärzungen sind, und laden Sie herunter.',
    backToPages: 'Zurück zu den Seiten',
    noPages: 'Es gibt keine Seiten zum Exportieren. Gehen Sie zurück und fügen Sie ein PDF hinzu.',
    redact: 'Schwärzen',
  },
  export: {
    settings: 'Export-Einstellungen',
    quickStart: 'Schnellstart',
    makePermanent: 'Schwärzungen dauerhaft machen',
    everyPage: 'Jede Seite (maximaler Datenschutz)',
    everyPageBody:
      'Wandelt jede Seite in ein Bild um. Geschwärzter Text kann weder kopiert noch wiederhergestellt werden. Ideal für Kontoauszüge.',
    onlyBoxed: 'Nur Seiten mit schwarzen Boxen',
    onlyBoxedBody: 'Seiten ohne Boxen behalten auswählbaren Text (gut für Lebensläufe und Jobportale).',
    removeWho: 'Entfernen, wer diese Datei erstellt hat',
    removeWhoOn: 'Empfohlen. Löscht Autor, Softwarename, Titel und Daten, die im PDF verborgen sind.',
    removeWhoOff: 'Aus. Behält Autor, Softwarename, Titel und Daten aus der ersten Datei im Paket.',
    sizeClarity: 'Dateigröße vs. Schärfe',
    portalLimit: 'Unter dem Portal-Upload-Limit bleiben',
    portalLimitBody:
      'Ist die Datei noch zu groß, versucht LocalScrub eine niedrigere Qualität und fragt nach, bevor etwas Hartes passiert.',
    maxSize: 'Max. Größe',
    scrubDownload: 'Bereinigen & PDF herunterladen',
    scrubbing: 'Lokal bereinigen…',
    stillOnDevice: 'Noch auf Ihrem Gerät',
    stepOf: 'Schritt {current} von {total}',
    safeClose: 'Auf diesem Gerät erledigt. Sie können diesen Tab sicher schließen.',
    willUploadYes: 'Passt das zum Upload? Ja für ein Limit von {limit} — Datei ist {size}.',
    willUploadNo: 'Passt das zum Upload? Wahrscheinlich nicht — {size} liegt über {limit}.',
    pngZip: 'PNG-ZIP',
    jpegZip: 'JPEG-ZIP',
    imageZipHint:
      'Bild-ZIP-Exporte brennen Schwärzungen als hochauflösende Seiten ein – für Portale, die PDFs ablehnen.',
    runsLocal: 'Läuft vollständig in diesem Tab. Ihre Dateien berühren nie ein Netzwerk.',
  },
  image: {
    crumb: 'Bilder',
    openPhoto: 'Foto öffnen',
    download: 'Bereinigtes Bild herunterladen',
    scrubbing: 'Wird bereinigt…',
  },
  video: {
    crumb: 'Video',
    drop: 'Video ablegen oder zum Durchsuchen klicken',
    compress: 'Lokal komprimieren',
  },
  related: 'Verwandte Aufgaben',
  tips: {
    pdfHeading: 'Drei Schritte zu einem sauberen PDF',
    imageHeading: 'Drei Schritte zu einem bereinigten Foto',
    videoHeading: 'Drei Schritte zu einem kleineren Video',
    neverLeave: 'Dateien verlassen diesen Tab nie. Nichts wird an einen Server hochgeladen.',
    gotIt: 'Verstanden, diesen Tipp ausblenden',
    pdf: [
      {
        title: 'Dateien hinzufügen',
        body: 'Legen Sie PDFs und Handyfotos in diesen Tab. Der Audit-Modus markiert unechte Schwärzungen, versteckte Namen und Skripte. Nichts wird hochgeladen.',
      },
      {
        title: 'Private Details schwärzen',
        body: 'Erkennen Sie automatisch Sozialversicherungsnummern, Karten, E-Mails und Telefone oder zeichnen Sie Boxen von Hand. Schwärzungen werden in die Seite eingebrannt, damit der Text darunter weg ist.',
      },
      {
        title: 'Saubere Kopie herunterladen',
        body: 'Prüfen Sie, wer die Datei erstellt hat, und laden Sie ein bereinigtes PDF oder ein ZIP mit Seitenbildern für Portale herunter, die PDFs ablehnen.',
      },
    ],
    image: [
      {
        title: 'Foto öffnen',
        body: 'Wählen Sie ein JPG, PNG oder WebP von Ihrem Gerät. Es bleibt in diesem Tab.',
      },
      {
        title: 'Verwischen, zuschneiden, skalieren',
        body: 'Verwischen Sie private Stellen, schneiden Sie auf Pass- oder Quadratformate zu und zielen Sie optional auf ein weiches Dateigrößen-Ziel.',
      },
      {
        title: 'Herunterladen',
        body: 'Speichern Sie ein neues Bild ohne GPS- und Kamera-Tags. Danach können Sie den Tab sicher schließen.',
      },
    ],
    video: [
      {
        title: 'Clip wählen',
        body: 'Legen Sie eine MP4-, MOV- oder ähnliche Datei ab. Sie verlässt Ihren Browser nie.',
      },
      {
        title: 'Größenlimit wählen',
        body: 'Discord, E-Mail oder ein eigenes MB-Limit. Beim ersten Besuch wird der Encoder einmal heruntergeladen.',
      },
      {
        title: 'Komprimieren und speichern',
        body: 'Warten Sie auf die lokale Kodierung und laden Sie die kleinere Datei herunter.',
      },
    ],
  },
  faqs: [
    {
      q: 'Lädt LocalScrub mein PDF hoch?',
      a: 'Nein. Jeder Vorgang läuft in Ihrem Browser mit pdf.js und pdf-lib. Sobald die Seite geladen ist, können Sie das Internet trennen und weiter an PDFs und Bildern arbeiten.',
    },
    {
      q: 'Was ist der Audit-Modus?',
      a: 'Nach dem Hinzufügen eines PDFs prüft der Audit-Modus lokal schnell auf versteckte Autorennamen, ältere Dateiversionen, eingebettete Skripte oder Anhänge sowie schwarze Boxen, die noch auswählbaren Text bedecken. Er erklärt, warum Bereinigen hilft; die Datei wird nicht hochgeladen.',
    },
    {
      q: 'Wie schwärze ich einen Kontoauszug offline?',
      a: 'Öffnen Sie das PDF-Studio, legen Sie den Auszug ab, klicken Sie auf die Seite und ziehen Sie schwarze Boxen über Sozialversicherungs- oder Kontonummern. Beim Export wählen Sie Jede Seite (maximaler Datenschutz), damit geschwärzter Text weder auswählbar noch wiederherstellbar ist.',
    },
    {
      q: 'Wie entferne ich PDF-Autorenmetadaten kostenlos?',
      a: 'Lassen Sie Entfernen, wer diese Datei erstellt hat beim Export eingeschaltet (Standard). LocalScrub baut das Dokument neu und löscht Titel, Autor, Softwarename und Daten. Der Producer wird auf LocalScrub gesetzt.',
    },
    {
      q: 'Kann ich ein PDF flach machen, damit Text nicht kopierbar ist?',
      a: 'Ja. Wählen Sie unter Schwärzungen dauerhaft machen die Option Jede Seite (maximaler Datenschutz). Jede Seite wird ein Bild, sodass auswählbarer Text und versteckte Ebenen im Download nicht überleben.',
    },
    {
      q: 'Wie komprimiere ich ein PDF unter 2 MB für ein Portal?',
      a: 'Wählen Sie den Schnellstart Unter Portal-Limit oder aktivieren Sie Unter dem Portal-Upload-Limit bleiben und setzen Sie Ihr Limit (Standard 2 MB). LocalScrub versucht kleinere Qualitätsstufen und warnt mit Vorschau, bevor etwas Hartes passiert.',
    },
    {
      q: 'Ist die Schwärzung dauerhaft?',
      a: 'Ja bei abgeflachten Seiten. Boxen werden als solide schwarze Pixel auf einer hochauflösenden Canvas gezeichnet und dann als JPEG-Seitenbilder eingebettet. Der Text unter einer Box bleibt nicht als versteckte auswählbare Ebene.',
    },
    {
      q: 'Funktioniert das auf dem Handy?',
      a: 'Ja. Der Ablauf ist responsiv. Bei großen Paketen ist ein Desktop-Browser beim Export meist schneller, weil das Rastern von Seiten CPU-intensiv ist.',
    },
    {
      q: 'Kann LocalScrub personenbezogene Daten automatisch erkennen?',
      a: 'Ja. Nutzen Sie Personenbezogene Daten erkennen auf einer Seite oder Erkannte personenbezogene Daten schwärzen im Anordnen-Schritt. LocalScrub scannt die PDF-Textebene nach Sozialversicherungsnummern, Karten, E-Mails und Telefonen und fügt Boxen hinzu, die Sie prüfen können.',
    },
    {
      q: 'Kann ich Seiten als Bilder exportieren?',
      a: 'Ja. Im Export-Schritt wählen Sie PNG-ZIP oder JPEG-ZIP. Bereinigte Seiten werden in hoher Auflösung gerendert und lokal gebündelt – für Portale, die PDF-Uploads ablehnen.',
    },
    {
      q: 'Kann ich JPG- oder PNG-Fotos offline in PDF umwandeln?',
      a: 'Ja. Legen Sie JPG-, PNG- oder WebP-Dateien zusammen mit PDFs ab. LocalScrub kodiert jedes Bild neu (dadurch entfallen GPS- und Kamera-Tags), packt es als PDF-Seite und lässt Sie es ins gleiche Paket mergen.',
    },
    {
      q: 'Kann ich Fotos für Pass- oder Visumformulare skalieren?',
      a: 'Ja. Im Bild-Studio wählen Sie eine Größen-Voreinstellung, schneiden mit festem Seitenverhältnis zu, setzen optional ein weiches Dateigrößen-Ziel und laden herunter. Bestätigen Sie vor dem Einreichen immer die offizielle Anleitung.',
    },
    {
      q: 'Lädt die Videokompression meine Datei hoch?',
      a: 'Nein. Die Kodierung läuft in Ihrem Browser. Die Encoder-Binärdatei wird beim ersten Besuch dieser Seite von einem CDN geladen; Ihr Video bleibt lokal.',
    },
  ],
  routes: {
    home: {
      title: 'Kontoauszüge schwärzen & Fotos im Browser bereinigen | LocalScrub',
      description:
        'PDF schwärzen, Foto-GPS entfernen, Passformate zuschneiden und Video lokal verkleinern. Kostenlose Browser-Tools ohne Upload.',
      h1: 'Datenschutz-Tools, die Ihre Dateien nie hochladen.',
      lead: 'LocalScrub schwärzt PDFs, entfernt Foto-GPS und komprimiert Video vollständig in Ihrem Browser. Schließen Sie den Tab – auf einem Server bleibt nichts, weil nichts gesendet wurde.',
    },
    faq: {
      title: 'Wie schwärze ich ein PDF offline? LocalScrub-FAQ',
      description:
        'Antworten zu PDF-Schwärzung ohne Upload, Metadaten-Bereinigung, Bild-zu-PDF, Entfernen von Foto-Standort-Tags, Passfoto-Größen und lokaler Videokompression.',
      h1: 'Häufig gestellte Fragen',
      lead: 'Wie LocalScrub Dateien auf Ihrem Gerät hält, wie Schwärzung und Kompression funktionieren und was die Bild- und Video-Tools können.',
    },
    privacy: {
      title: 'Wie LocalScrub privat bleibt — null Uploads erklärt',
      description:
        'Kurzer druckbarer Leitfaden: LocalScrub lädt Ihre PDFs, Fotos oder Videos nie hoch. Die Verarbeitung bleibt im Browser-Tab.',
      h1: 'Wie LocalScrub privat bleibt',
      lead: 'Eine einseitige Erklärung zum Drucken oder Teilen: Dateien bleiben in Ihrem Browser, Schwärzungen zerstören Text, und das Schließen des Tabs hinterlässt nichts auf einem LocalScrub-Server.',
    },
    pdf: {
      title: 'Kontoauszüge offline im Browser schwärzen | LocalScrub',
      description:
        'PDF schwärzen, Fotos ohne Standort-Tags in PDF umwandeln, unter Portal-Limits komprimieren und Seitenbilder als ZIP exportieren. Kostenlos, offline, null Uploads.',
      h1: 'PDF-Pakete schwärzen, komprimieren und bauen – ohne sie irgendwohin hochzuladen.',
      lead: 'Schwärzen Sie Kontonummern, legen Sie Handyfotos von Ausweisen neben Kontoauszüge (Standort-Tags gelöscht), komprimieren Sie für strenge Portale oder exportieren Sie bereinigte Seiten als PNG/JPEG. Alles bleibt in diesem Browser-Tab.',
    },
    redact: {
      title: 'Sensitiven Text in einem PDF offline schwärzen | LocalScrub',
      description:
        'Schwärzen Sie sensitiven Text in einem PDF offline dauerhaft. Boxen werden in Pixel eingebrannt, damit der Originaltext nicht kopierbar ist. Keine Uploads.',
      h1: 'PDF offline im Browser schwärzen.',
      lead: 'Zeichnen Sie schwarze Boxen über Sozialversicherungsnummern, Kontonummern und Adressen. LocalScrub brennt sie in das Seitenbild ein, damit der Text darunter weg ist, nicht nur verdeckt.',
    },
    apartment: {
      title: 'Miet- oder Kredit-PDF-Paket offline vorbereiten | LocalScrub',
      description:
        'Führen Sie Kontoauszüge mit Handyfotos von Ausweisen zu einem Paket zusammen. Schwärzen Sie personenbezogene Daten, entfernen Sie Standort und PDF-Autoreninfo, machen Sie Schwärzungen dauerhaft und komprimieren Sie offline für Mietportale.',
      h1: 'PDF-Bereiniger für Wohnungsbewerbungen.',
      lead: 'Für Mietportale und Kreditpakete: Legen Sie PDF-Auszüge plus JPG/PNG-Ausweisfotos ab (Standort entfernt), schwärzen Sie sensible Zeilen, machen Sie Schwärzungen dauerhaft und komprimieren Sie, damit das Paket Upload-Limits erfüllt – ohne private Details preiszugeben.',
    },
    resume: {
      title: 'Lebenslauf-PDF-Metadaten für Jobportale bereinigen | LocalScrub',
      description:
        'Entfernen Sie Autor- und Software-Spuren aus Ihrem Lebenslauf-PDF und behalten Sie auswählbaren Text für ATS-Systeme. Kostenlos und offline.',
      h1: 'Lebenslauf-Datenschutz-Bereinigung für ATS-taugliche PDFs.',
      lead: 'Entfernen Sie, wer die Datei erstellt hat, und lassen Sie Seiten ohne schwarze Boxen als auswählbaren Text, damit Bewerbermanagementsysteme sie weiterhin lesen können.',
    },
    metadata: {
      title: 'Wer ein PDF erstellt hat kostenlos offline entfernen | LocalScrub',
      description:
        'Entfernen Sie PDF-Autor, Softwarename und Daten in Ihrem Browser. Kostenloser Metadaten-Bereiniger ohne Uploads und ohne Konto.',
      h1: 'PDF-Autorenmetadaten kostenlos entfernen.',
      lead: 'Löschen Sie Titel, Autor, Softwarename und Daten aus einem frisch neu aufgebauten PDF. Nichts wird hochgeladen; die Bereinigung läuft vollständig auf Ihrem Gerät.',
    },
    compressPdf: {
      title: 'PDF unter 2 MB für Portale offline verkleinern | LocalScrub',
      description:
        'Komprimieren Sie ein PDF für strenge Portal-Upload-Limits (Standard 2 MB). Foto-Seiten mischen, eigenes Größen-Ziel, Qualitätswarnungen, null Uploads.',
      h1: 'PDF unter einem Portal-Größenlimit komprimieren.',
      lead: 'Verfolgen Sie ein eigenes Upload-Limit (Standard 2 MB) mit niedrigeren Qualitätsstufen. Fügen Sie bei Bedarf Handyfotos als PDF-Seiten hinzu; LocalScrub warnt, bevor die Qualität zu stark sinkt, und zeigt eine Vorschau, damit Sie entscheiden können.',
    },
    scrubImage: {
      title: 'GPS aus einem Foto offline entfernen | LocalScrub',
      description:
        'Entfernen Sie GPS- und Kamera-Tags, schneiden Sie auf Pass- oder Visum-Pixelgrößen zu, sperren Sie das Seitenverhältnis, verwischen Sie private Details und treffen Sie weiche Dateigrößen-Ziele. Null Uploads.',
      h1: 'Foto-Metadaten löschen, zuschneiden und private Details offline verwischen.',
      lead: 'Legen Sie ein JPG, PNG oder WebP ab, um GPS- und Kamera-Tags zu prüfen, auf gängige Pass- oder Quadratformate mit DPI zuzuschneiden, Gesichter oder Etiketten zu verwischen und ein bereinigtes Bild herunterzuladen, das dieses Gerät nie verlassen hat. Größen-Voreinstellungen folgen gängigen Regeln; bestätigen Sie vor dem Einreichen immer die offizielle Anleitung.',
    },
    compressVideo: {
      title: 'Video für Discord oder E-Mail offline verkleinern | LocalScrub',
      description:
        'Verkleinern Sie MP4- und MOV-Dateien unter Discord- (10 MB) oder E-Mail-Limits (25 MB) in Ihrem Browser. Videos werden nie hochgeladen.',
      h1: 'Video lokal unter Discord- und E-Mail-Limits komprimieren.',
      lead: 'Beim ersten Besuch lädt diese Seite eine WebAssembly-FFmpeg-Engine und verkleinert dann .mp4- oder .mov-Clips für Discord, E-Mail oder ein eigenes Größenlimit. Ihr Video verlässt den Browser nie.',
    },
  },
}

export default de
