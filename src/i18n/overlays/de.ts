import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Bilder",
    "text": "Text / KI",
    "video": "Video",
    "links": "Links",
    "audio": "Audio",
    "qr": "QR"
  },
  "tagline": "Kostenlose Offline-Datenschutz-Tools",
  "home": {
    "firewallLabel": "Private Datei-Tools im Browser",
    "scrubPhoto": "Screenshot absichern",
    "scrubText": "Text für KI bereinigen",
    "pasteHint": "Tipp: Hier Ctrl+V für einen Screenshot, oder Text einfügen und vor der KI bereinigen.",
    "pasteTextTitle": "Text in der Zwischenablage erkannt.",
    "pasteTextBody": "Öffnen Sie den Bereiniger, um E-Mails, Telefone, IPs und API-Schlüssel zu maskieren, bevor Sie in einen KI-Chat einfügen.",
    "pasteTextCta": "Diesen Text bereinigen",
    "pasteDismiss": "Verwerfen",
    "toolsHeading": "Jedes Alltagsformat, bereinigt vor dem Teilen",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Bilder",
        "body": "Ctrl+V, Geheimnisse scannen, unscharf machen, GPS wischen, sauberes Bild kopieren.",
        "cta": "Bildstudio öffnen"
      },
      {
        "to": "/scrub-text",
        "title": "Text- & KI-Bereiniger",
        "body": "PII und API-Schlüssel vor ChatGPT oder Claude maskieren.",
        "cta": "Text-Bereiniger öffnen"
      },
      {
        "to": "/scrub-link",
        "title": "Link-Tracker-Entferner",
        "body": "utm_*, fbclid, igshid entfernen; Amazon/YouTube/Reddit/TikTok/X bereinigen.",
        "cta": "Link-Scrubber öffnen"
      },
      {
        "to": "/pdf",
        "title": "PDF-Datenschutz-Pipeline",
        "body": "Schwärzung, Metadaten-Wipe, Foto-zu-PDF, ohne Upload.",
        "cta": "PDF-Studio öffnen"
      },
      {
        "to": "/scrub-audio",
        "title": "Sprachnotiz-Bereiniger",
        "body": "ID3 entfernen, Stille kürzen, Lautstärke normalisieren, MP3 exportieren.",
        "cta": "Audio-Bereiniger öffnen"
      },
      {
        "to": "/compress-video",
        "title": "Video-Verkleinerer",
        "body": "MP4/MOV unter Discord- oder E-Mail-Limits verkleinern.",
        "cta": "Video-Tool öffnen"
      },
      {
        "to": "/qr-code",
        "title": "Statische QR-Codes",
        "body": "Direkte URL-/Text-/Wi‑Fi-QR ohne Tracking-Redirects.",
        "cta": "QR-Generator öffnen"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Geheimnisse im Screenshot vor dem Posten unscharf machen",
        "body": "Von Win+Shift+S oder Cmd+Shift+4 einfügen, E-Mails und API-Schlüssel scannen, sauberes Bild in Slack oder Discord kopieren.",
        "cta": "Bildstudio öffnen"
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
    "crumb": "Bilder",
    "openPhoto": "Foto oder Bild ablegen, oder Ctrl+V",
    "dropHint": "JPG, PNG oder WebP · Unschärfe, Zuschnitt, Passgrößen, EXIF wischen · bleibt in diesem Tab",
    "pasteHint": "Oder mit Ctrl+V aus der Zwischenablage einfügen",
    "copyClipboard": "Sauberes Bild in Zwischenablage kopieren",
    "autoScan": "Bild auf Geheimnisse & PII scannen"
  },
  "tips": {
    "imageHeading": "Drei Schritte zu einem bereinigten Bild",
    "image": [
      {
        "title": "Foto öffnen oder Bild einfügen",
        "body": "Wählen Sie ein JPG, PNG oder WebP, oder drücken Sie Ctrl+V nach dem Kopieren eines Screenshots. Nichts wird hochgeladen."
      },
      {
        "title": "Unscharf machen, zuschneiden und Größe setzen",
        "body": "OCR oder Unschärfe-Boxen, Zuschnitt mit Seitenverhältnis-Sperre, Pass-/Visum- oder eigene Größen mit DPI, GPS/EXIF beim Export wischen."
      },
      {
        "title": "Sauber kopieren oder herunterladen",
        "body": "Kopieren Sie das bereinigte Bild zurück in die Zwischenablage für Slack/Discord, oder laden Sie eine Datei herunter."
      }
    ]
  },
  "text": {
    "crumb": "Text & KI",
    "reset": "Sitzung zurücksetzen",
    "openFile": ".txt / .log / .csv öffnen",
    "step1": "Schritt 1: Vor dem Senden bereinigen",
    "copySanitized": "Bereinigten Text kopieren",
    "step2": "Schritt 2: KI-Antwort wiederherstellen",
    "copyRestored": "Wiederhergestellten Text kopieren"
  },
  "routes": {
    "home": {
      "title": "LocalScrub | Kostenlose Offline-Datenschutz-Tools für PDF, Bild, Video und Text",
      "description": "Schwärzen Sie PDFs, machen Sie Screenshots unscharf, entfernen Sie Foto-Standorte, bereinigen Sie Tracking-Links und verkleinern Sie Videos direkt auf Ihrem Gerät. Keine Anmeldung, keine Wasserzeichen und null Uploads.",
      "h1": "Private Datei-Tools, die Ihren Browser nie verlassen.",
      "lead": "Schwärzen Sie PDFs, machen Sie Screenshots unscharf, entfernen Sie Foto-Standorte, bereinigen Sie Tracking-Links und verkleinern Sie Videos direkt auf Ihrem Gerät. Keine Anmeldung, keine Wasserzeichen und null Uploads."
    },
    "scrubText": {
      "title": "Logs und KI-Prompts offline bereinigen | LocalScrub",
      "description": "Maskieren Sie E-Mails, Telefone, IPs, SSN, Karten und API-Schlüssel in Logs oder Prompts vor ChatGPT oder Claude. Antworten lokal wiederherstellen. Keine Uploads.",
      "h1": "Text für KI bereinigen und echte Werte lokal wiederherstellen.",
      "lead": "Fügen Sie Logs, JSON, CSV oder einen Prompt ein. LocalScrub ersetzt sensible Werte durch umkehrbare Token wie [EMAIL_1]. Kopieren Sie den bereinigten Text in die KI und fügen Sie die Antwort hier ein, um Originale wiederherzustellen."
    },
    "scrubImage": {
      "title": "Offline-Bild-Datenschutz-Tools | LocalScrub",
      "description": "Geheimnisse unscharf machen, auf Pass- oder Visumgrößen zuschneiden, EXIF/GPS wischen und ein sauberes Bild kopieren. Mit Ctrl+V einfügen. Keine Uploads.",
      "h1": "Geheimnisse unscharf machen, auf Passgröße zuschneiden und Foto-Standort offline wischen.",
      "lead": "Öffnen Sie ein JPG, PNG oder WebP, oder fügen Sie mit Ctrl+V ein. Geheimnisse per lokalem OCR oder von Hand unscharf machen, auf Pass-/Visum- und andere Größen mit DPI zuschneiden, GPS und Kamera-Tags beim Export wischen, dann herunterladen oder ein sauberes Bild kopieren. Nichts wird hochgeladen."
    },
    "scrubLink": {
      "title": "Tracking-Tags aus Links offline entfernen | LocalScrub",
      "description": "Entfernen Sie utm_*, fbclid, gclid, igshid. Bereinigen Sie Amazon/YouTube/Reddit/TikTok/X. Ganzen Absatz einfügen. Keine Uploads.",
      "h1": "Tracking-Tags entfernen und Share-Links offline bereinigen.",
      "lead": "URL oder ganze Nachricht einfügen. LocalScrub entfernt Kampagnen-/Klick-IDs und verkürzt Share-URLs zu sauberen kanonischen Links, nur in diesem Tab."
    },
    "qrCode": {
      "title": "Offline-Generator für statische QR-Codes | LocalScrub",
      "description": "Direkte URL-/Text-/Wi‑Fi-QR im Browser. Keine Tracking-Redirects, kein Ablauf. PNG oder SVG.",
      "h1": "Statischen QR erzeugen, der nie nach Hause telefoniert.",
      "lead": "Direkten QR für URL, Notiz oder Wi‑Fi. Nur in diesem Tab: kein Short-Link-Dienst. PNG oder SVG herunterladen."
    },
    "scrubAudio": {
      "title": "Sprachnotizen offline bereinigen | LocalScrub",
      "description": "ID3 aus m4a/mp3/wav/ogg entfernen, Stille kürzen, normalisieren, MP3 exportieren. Lokales ffmpeg.wasm. Keine Uploads.",
      "h1": "Sprachnotizen bereinigen: Tags entfernen, Stille kürzen, MP3 exportieren.",
      "lead": "m4a, mp3, wav oder ogg ablegen. LocalScrub löscht Metadaten, kürzt Stille, normalisiert und lädt ein kompaktes MP3 mit demselben lokalen ffmpeg.wasm wie beim Video herunter."
    }
  }
}

export default overlay as Partial<Messages>
