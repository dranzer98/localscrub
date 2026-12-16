import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Screenshots",
    "text": "Text / KI",
    "video": "Video"
  },
  "tagline": "Datenschutz-Firewall vor dem Teilen",
  "home": {
    "firewallLabel": "Pre-Share-Datenschutz-Firewall",
    "scrubPhoto": "Screenshot absichern",
    "scrubText": "Text für KI bereinigen",
    "pasteHint": "Tipp: Hier Ctrl+V für einen Screenshot, oder Text einfügen und vor der KI bereinigen.",
    "pasteTextTitle": "Text in der Zwischenablage erkannt.",
    "pasteTextBody": "Öffnen Sie den Bereiniger, um E-Mails, Telefone, IPs und API-Schlüssel zu maskieren, bevor Sie in einen KI-Chat einfügen.",
    "pasteTextCta": "Diesen Text bereinigen",
    "pasteDismiss": "Verwerfen",
    "toolsHeading": "Vier Wege, Lecks zu stoppen, bevor Sie senden",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Screenshots & Bilder",
        "body": "Ctrl+V einen Screenshot, Geheimnisse scannen, unscharf machen, GPS wischen und sauberes Bild in die Zwischenablage kopieren.",
        "cta": "Screenshot-Guard öffnen"
      },
      {
        "to": "/scrub-text",
        "title": "Text- & KI-Prompt-Bereiniger",
        "body": "PII und API-Schlüssel in Logs oder Prompts vor ChatGPT oder Claude maskieren, dann echte Werte lokal wiederherstellen.",
        "cta": "Text-Bereiniger öffnen"
      },
      {
        "to": "/pdf",
        "title": "PDF-Datenschutz-Pipeline",
        "body": "Zerstörerische Schwärzung, Metadaten-Wipe, Foto-zu-PDF und Portal-Kompression—ohne Upload.",
        "cta": "PDF-Studio öffnen"
      },
      {
        "to": "/compress-video",
        "title": "Video-Verkleinerer",
        "body": "MP4- und MOV-Clips unter Discord- oder E-Mail-Limits verkleinern. Encoding bleibt in diesem Browser.",
        "cta": "Video-Tool öffnen"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Geheimnisse im Screenshot vor dem Posten unscharf machen",
        "body": "Von Win+Shift+S oder Cmd+Shift+4 einfügen, E-Mails und API-Schlüssel scannen, sauberes Bild in Slack oder Discord kopieren.",
        "cta": "Screenshot-Guard öffnen"
      },
      {
        "to": "/scrub-text",
        "title": "Log vor dem Einfügen in eine KI bereinigen",
        "body": "E-Mails, IPs und Schlüssel durch umkehrbare Token ersetzen, sicheren Text in ChatGPT kopieren, Antwort hier wiederherstellen.",
        "cta": "Text-Bereiniger öffnen"
      },
      {
        "to": "/apartment-application-packet",
        "title": "Miet- oder Kreditpaket vorbereiten",
        "body": "Bank-PDFs mit Ausweisfotos kombinieren, Kontonummern schwärzen und die Datei für das Portal verkleinern.",
        "cta": "Mietpaket starten"
      },
      {
        "to": "/resume-privacy-scrub",
        "title": "Lebenslauf vor der Bewerbung bereinigen",
        "body": "Entfernen, wer die Datei erstellt hat und mit welcher App, Text für Jobportale auswählbar lassen.",
        "cta": "Lebenslauf bereinigen"
      },
      {
        "to": "/compress-pdf-under-2mb",
        "title": "PDF unter eine Größengrenze bringen",
        "body": "Individuelles Upload-Limit (Standard 2 MB) mit Qualitätsvorschau einhalten.",
        "cta": "Größenlimit setzen"
      },
      {
        "to": "/compress-video",
        "title": "Video für Discord oder E-Mail verkleinern",
        "body": "MP4 oder MOV unter üblichen Limits komprimieren. Encoding läuft hier; der Clip wird nicht hochgeladen.",
        "cta": "Video-Tool öffnen"
      }
    ]
  },
  "image": {
    "crumb": "Screenshots & Bilder",
    "openPhoto": "Foto ablegen oder Ctrl+V drücken",
    "pasteHint": "Ctrl+V aus der Zwischenablage",
    "copyClipboard": "Sauberes Bild in Zwischenablage kopieren",
    "autoScan": "Screenshot auf Geheimnisse & PII scannen"
  },
  "text": {
    "crumb": "Text & KI",
    "reset": "Sitzung zurücksetzen",
    "openFile": ".txt / .log / .csv öffnen",
    "step1": "Schritt 1 — Vor dem Senden bereinigen",
    "copySanitized": "Bereinigten Text kopieren",
    "step2": "Schritt 2 — KI-Antwort wiederherstellen",
    "copyRestored": "Wiederhergestellten Text kopieren"
  },
  "routes": {
    "home": {
      "title": "Hören Sie auf, private Daten zu leaken, bevor Sie senden | LocalScrub",
      "description": "Pre-Share-Datenschutz-Firewall: Screenshots einfügen, PDFs bereinigen, Logs für KI sanitieren, GPS aus Fotos entfernen—im Browser, ohne Upload.",
      "h1": "Hören Sie auf, private Daten zu leaken, bevor Sie senden.",
      "lead": "Fügen Sie einen Screenshot ein, bereinigen Sie ein PDF, sanitieren Sie Logs für KI oder entfernen Sie GPS aus Fotos—LocalScrub findet und zerstört Metadaten und personenbezogene Daten in Ihrem Browser vor dem Teilen."
    },
    "scrubText": {
      "title": "Logs und KI-Prompts offline bereinigen | LocalScrub",
      "description": "Maskieren Sie E-Mails, Telefone, IPs, SSN, Karten und API-Schlüssel in Logs oder Prompts vor ChatGPT oder Claude. Antworten lokal wiederherstellen. Keine Uploads.",
      "h1": "Text für KI bereinigen und echte Werte lokal wiederherstellen.",
      "lead": "Fügen Sie Logs, JSON, CSV oder einen Prompt ein. LocalScrub ersetzt sensible Werte durch umkehrbare Token wie [EMAIL_1]. Kopieren Sie den bereinigten Text in die KI und fügen Sie die Antwort hier ein, um Originale wiederherzustellen."
    },
    "scrubImage": {
      "title": "Zwischenablage-Screenshot-Leak-Guard offline | LocalScrub",
      "description": "Screenshot mit Ctrl+V einfügen, Geheimnisse und PII scannen, lokal unscharf machen, GPS entfernen und sauberes Bild kopieren. Keine Uploads.",
      "h1": "Screenshot einfügen, Geheimnisse unscharf machen, sauberes Bild kopieren.",
      "lead": "Screenshot erstellen, Ctrl+V, E-Mails/Telefone/API-Schlüssel scannen, unscharf machen, GPS wischen, dann sauberes Bild in Slack, Discord oder X einfügen—ohne Upload."
    }
  }
}

export default overlay as Partial<Messages>
