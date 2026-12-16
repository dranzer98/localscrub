import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Images",
    "text": "Texte / IA",
    "video": "Vidéo",
    "links": "Liens",
    "audio": "Audio",
    "qr": "QR"
  },
  "tagline": "Outils de confidentialité hors ligne gratuits",
  "home": {
    "firewallLabel": "Outils de fichiers privés dans votre navigateur",
    "scrubPhoto": "Protéger une capture",
    "scrubText": "Assainir le texte pour l’IA",
    "pasteHint": "Astuce : Ctrl+V une capture ici pour ouvrir le garde, ou collez du texte à assainir avant l’IA.",
    "pasteTextTitle": "Texte détecté dans le presse-papiers.",
    "pasteTextBody": "Ouvrez l’assainisseur pour masquer e-mails, téléphones, IP et clés API avant de coller dans un chat IA.",
    "pasteTextCta": "Assainir ce texte",
    "pasteDismiss": "Ignorer",
    "toolsHeading": "Chaque format du quotidien, nettoyé avant le partage",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Images",
        "body": "Ctrl+V, scannez secrets, floutez, nettoyez le GPS, copiez une image propre.",
        "cta": "Ouvrir le studio images"
      },
      {
        "to": "/scrub-text",
        "title": "Assainisseur de texte et IA",
        "body": "Masquez PII et clés API avant ChatGPT ou Claude.",
        "cta": "Ouvrir l’assainisseur de texte"
      },
      {
        "to": "/scrub-link",
        "title": "Nettoyeur de tracking de liens",
        "body": "Retirez utm_*, fbclid, igshid ; nettoyez Amazon/YouTube/Reddit/TikTok/X.",
        "cta": "Ouvrir le nettoyeur de liens"
      },
      {
        "to": "/pdf",
        "title": "Pipeline de confidentialité PDF",
        "body": "Redaction, métadonnées, photo vers PDF, sans envoi.",
        "cta": "Ouvrir le studio PDF"
      },
      {
        "to": "/scrub-audio",
        "title": "Nettoyeur de notes vocales",
        "body": "Retirez ID3, coupez le silence, normalisez, exportez un MP3 compact.",
        "cta": "Ouvrir le nettoyeur audio"
      },
      {
        "to": "/compress-video",
        "title": "Compresseur vidéo",
        "body": "Réduisez MP4/MOV sous les plafonds Discord ou e-mail.",
        "cta": "Ouvrir l’outil vidéo"
      },
      {
        "to": "/qr-code",
        "title": "QR codes statiques",
        "body": "Générez des QR URL/texte/Wi‑Fi sans redirections de suivi.",
        "cta": "Ouvrir le générateur QR"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Floutez les secrets d’une capture avant de publier",
        "body": "Collez depuis Win+Shift+S ou Cmd+Shift+4, scannez e-mails et clés API, puis copiez une image propre dans Slack ou Discord.",
        "cta": "Ouvrir le studio images"
      },
      {
        "to": "/scrub-text",
        "title": "Assainissez un log avant de le coller dans une IA",
        "body": "Remplacez e-mails, IP et clés par des jetons réversibles, copiez le texte sûr dans ChatGPT, puis réhydratez la réponse ici.",
        "cta": "Ouvrir l’assainisseur de texte"
      },
      {
        "to": "/apartment-application-packet",
        "title": "Préparer un dossier de location ou de prêt",
        "body": "Combinez des PDF bancaires avec des photos d’identité, noircissez les numéros de compte et réduisez le fichier pour le portail.",
        "cta": "Commencer le dossier location"
      },
      {
        "to": "/resume-privacy-scrub",
        "title": "Nettoyer un CV avant de postuler",
        "body": "Retirez qui a créé le fichier et avec quelle app, en gardant le texte sélectionnable pour les portails emploi.",
        "cta": "Nettoyer un CV"
      },
      {
        "to": "/compress-pdf-under-2mb",
        "title": "Réduire un PDF sous une limite de taille",
        "body": "Atteignez un plafond d’envoi personnalisé (2 Mo par défaut) avec aperçu de qualité.",
        "cta": "Fixer une limite de taille"
      },
      {
        "to": "/compress-video",
        "title": "Réduire une vidéo pour Discord ou e-mail",
        "body": "Compressez MP4 ou MOV sous des plafonds courants. L’encodage tourne ici ; le clip n’est pas envoyé.",
        "cta": "Ouvrir l’outil vidéo"
      }
    ]
  },
  "image": {
    "crumb": "Images",
    "openPhoto": "Déposez une photo ou une image, ou appuyez sur Ctrl+V",
    "dropHint": "JPG, PNG ou WebP · flou, recadrage, formats passeport, effacer EXIF · reste dans cet onglet",
    "pasteHint": "Ou collez avec Ctrl+V depuis le presse-papiers",
    "copyClipboard": "Copier l’image propre dans le presse-papiers",
    "autoScan": "Analyser l’image pour secrets et PII"
  },
  "tips": {
    "imageHeading": "Trois étapes pour une image nettoyée",
    "image": [
      {
        "title": "Ouvrez une photo ou collez une image",
        "body": "Choisissez un JPG, PNG ou WebP, ou appuyez sur Ctrl+V après avoir copié une capture. Rien n’est envoyé."
      },
      {
        "title": "Floutez, recadrez et dimensionnez",
        "body": "OCR ou zones de flou, recadrage avec ratio verrouillé, presets passeport/visa ou taille perso avec DPI, et effacez GPS/EXIF à l’export."
      },
      {
        "title": "Copiez propre ou téléchargez",
        "body": "Copiez l’image nettoyée dans le presse-papiers pour Slack/Discord, ou téléchargez un fichier."
      }
    ]
  },
  "text": {
    "crumb": "Texte et IA",
    "reset": "Réinitialiser la session",
    "openFile": "Ouvrir .txt / .log / .csv",
    "step1": "Étape 1: Assainir avant envoi",
    "copySanitized": "Copier le texte assaini",
    "step2": "Étape 2: Réhydrater la réponse de l’IA",
    "copyRestored": "Copier le texte restauré"
  },
  "routes": {
    "home": {
      "title": "LocalScrub | Outils gratuits hors ligne de confidentialité PDF, image, vidéo et texte",
      "description": "Biffez des PDF, floutez des captures, retirez la localisation des photos, nettoyez les liens de suivi et réduisez des vidéos sur votre appareil. Sans inscription, sans filigrane, et aucun fichier envoyé.",
      "h1": "Des outils de fichiers privés qui ne quittent jamais votre navigateur.",
      "lead": "Biffez des PDF, floutez des captures, retirez la localisation des photos, nettoyez les liens de suivi et réduisez des vidéos sur votre appareil. Sans inscription, sans filigrane, et aucun fichier envoyé."
    },
    "scrubText": {
      "title": "Assainissez logs et prompts IA hors ligne | LocalScrub",
      "description": "Masquez e-mails, téléphones, IP, SSN, cartes et clés API dans logs ou prompts avant ChatGPT ou Claude. Restaurez les réponses localement. Sans envoi.",
      "h1": "Assainissez le texte pour l’IA, puis restaurez les vraies valeurs localement.",
      "lead": "Collez logs, JSON, CSV ou un prompt. LocalScrub remplace les valeurs sensibles par des jetons réversibles comme [EMAIL_1]. Copiez le texte assaini dans l’IA, puis collez la réponse ici pour restaurer les originaux."
    },
    "scrubImage": {
      "title": "Outils de confidentialité image hors ligne | LocalScrub",
      "description": "Floutez des secrets, recadrez aux formats passeport ou visa, effacez EXIF/GPS et copiez une image propre. Collez avec Ctrl+V. Sans envoi.",
      "h1": "Floutez des secrets, recadrez au format passeport et effacez la localisation hors ligne.",
      "lead": "Ouvrez un JPG, PNG ou WebP, ou collez avec Ctrl+V. Floutez les secrets avec OCR local ou à la main, recadrez aux presets passeport/visa et autres tailles avec DPI, effacez GPS et balises appareil à l’export, puis téléchargez ou copiez une image propre. Rien n’est envoyé."
    },
    "scrubLink": {
      "title": "Retirez les tags de tracking des liens hors ligne | LocalScrub",
      "description": "Retirez utm_*, fbclid, gclid, igshid. Nettoyez Amazon/YouTube/Reddit/TikTok/X. Collez un paragraphe. Sans envoi.",
      "h1": "Retirez les tags de tracking et nettoyez les liens partagés hors ligne.",
      "lead": "Collez une URL ou un message. LocalScrub retire les IDs de campagne/clic et ramène les URLs de partage à des canons propres, dans cet onglet seulement."
    },
    "qrCode": {
      "title": "Générateur de QR statique hors ligne | LocalScrub",
      "description": "Générez des QR URL/texte/Wi‑Fi dans le navigateur. Sans redirections de suivi ni expiration. PNG ou SVG.",
      "h1": "Créez un QR statique qui ne rappelle jamais la maison.",
      "lead": "Créez un QR direct pour URL, note ou Wi‑Fi. Généré uniquement dans cet onglet: sans raccourcisseur. Téléchargez PNG ou SVG."
    },
    "scrubAudio": {
      "title": "Nettoyez des notes vocales hors ligne | LocalScrub",
      "description": "Retirez ID3 de m4a/mp3/wav/ogg, coupez le silence, normalisez, exportez MP3. ffmpeg.wasm local. Sans envoi.",
      "h1": "Nettoyez des notes vocales : tags, silence, export MP3.",
      "lead": "Déposez m4a, mp3, wav ou ogg. LocalScrub nettoie les métadonnées, coupe le silence, normalise et télécharge un MP3 compact avec le même ffmpeg.wasm local que la vidéo."
    }
  }
}

export default overlay as Partial<Messages>
