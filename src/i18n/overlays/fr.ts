import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Captures",
    "text": "Texte / IA",
    "video": "Vidéo"
  },
  "tagline": "Pare-feu de confidentialité avant envoi",
  "home": {
    "firewallLabel": "Pare-feu de confidentialité avant partage",
    "scrubPhoto": "Protéger une capture",
    "scrubText": "Assainir le texte pour l’IA",
    "pasteHint": "Astuce : Ctrl+V une capture ici pour ouvrir le garde, ou collez du texte à assainir avant l’IA.",
    "pasteTextTitle": "Texte détecté dans le presse-papiers.",
    "pasteTextBody": "Ouvrez l’assainisseur pour masquer e-mails, téléphones, IP et clés API avant de coller dans un chat IA.",
    "pasteTextCta": "Assainir ce texte",
    "pasteDismiss": "Ignorer",
    "toolsHeading": "Quatre façons d’arrêter une fuite avant d’envoyer",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Captures et images",
        "body": "Ctrl+V une capture, scannez les secrets, floutez, nettoyez le GPS et copiez une image propre dans le presse-papiers.",
        "cta": "Ouvrir le garde de captures"
      },
      {
        "to": "/scrub-text",
        "title": "Assainisseur de texte et IA",
        "body": "Masquez PII et clés API dans logs ou prompts avant ChatGPT ou Claude, puis restaurez les vraies valeurs localement.",
        "cta": "Ouvrir l’assainisseur de texte"
      },
      {
        "to": "/pdf",
        "title": "Pipeline de confidentialité PDF",
        "body": "Redaction destructive, nettoyage des métadonnées, photo vers PDF et compression portail—sans envoyer le paquet.",
        "cta": "Ouvrir le studio PDF"
      },
      {
        "to": "/compress-video",
        "title": "Compresseur vidéo",
        "body": "Réduisez des clips MP4 et MOV sous les plafonds Discord ou e-mail. L’encodage reste dans ce navigateur.",
        "cta": "Ouvrir l’outil vidéo"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Floutez les secrets d’une capture avant de publier",
        "body": "Collez depuis Win+Shift+S ou Cmd+Shift+4, scannez e-mails et clés API, puis copiez une image propre dans Slack ou Discord.",
        "cta": "Ouvrir le garde de captures"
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
    "crumb": "Captures et images",
    "openPhoto": "Déposez une photo ou appuyez sur Ctrl+V",
    "pasteHint": "Coller avec Ctrl+V depuis le presse-papiers",
    "copyClipboard": "Copier l’image propre dans le presse-papiers",
    "autoScan": "Analyser la capture pour secrets et PII"
  },
  "text": {
    "crumb": "Texte et IA",
    "reset": "Réinitialiser la session",
    "openFile": "Ouvrir .txt / .log / .csv",
    "step1": "Étape 1 — Assainir avant envoi",
    "copySanitized": "Copier le texte assaini",
    "step2": "Étape 2 — Réhydrater la réponse de l’IA",
    "copyRestored": "Copier le texte restauré"
  },
  "routes": {
    "home": {
      "title": "Arrêtez de fuiter des données privées avant d’envoyer | LocalScrub",
      "description": "Pare-feu de confidentialité : collez des captures, nettoyez des PDF, assainissez des logs pour l’IA et retirez le GPS des photos—dans le navigateur, sans envoi.",
      "h1": "Arrêtez de fuiter des données privées avant d’envoyer.",
      "lead": "Collez une capture, nettoyez un PDF, assainissez des logs pour l’IA ou retirez le GPS des photos—LocalScrub trouve et détruit métadonnées et données personnelles dans votre navigateur avant le partage."
    },
    "scrubText": {
      "title": "Assainissez logs et prompts IA hors ligne | LocalScrub",
      "description": "Masquez e-mails, téléphones, IP, SSN, cartes et clés API dans logs ou prompts avant ChatGPT ou Claude. Restaurez les réponses localement. Sans envoi.",
      "h1": "Assainissez le texte pour l’IA, puis restaurez les vraies valeurs localement.",
      "lead": "Collez logs, JSON, CSV ou un prompt. LocalScrub remplace les valeurs sensibles par des jetons réversibles comme [EMAIL_1]. Copiez le texte assaini dans l’IA, puis collez la réponse ici pour restaurer les originaux."
    },
    "scrubImage": {
      "title": "Garde de captures du presse-papiers hors ligne | LocalScrub",
      "description": "Collez une capture avec Ctrl+V, scannez secrets et PII, floutez localement, retirez le GPS et copiez une image propre. Sans envoi.",
      "h1": "Collez une capture, floutez les secrets et copiez une image propre.",
      "lead": "Faites une capture, appuyez sur Ctrl+V, scannez e-mails, téléphones et clés API, floutez le nécessaire, nettoyez le GPS, puis copiez l’image propre dans Slack, Discord ou X—sans rien envoyer."
    }
  }
}

export default overlay as Partial<Messages>
