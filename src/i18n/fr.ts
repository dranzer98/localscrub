import type { Messages } from './types'

const fr: Messages = {
  loading: 'Chargement de LocalScrub…',
  nav: {
    pdf: 'PDF',
    images: 'Images',
    video: 'Vidéo',
    faq: 'FAQ',
    privacy: 'Confidentialité',
    language: 'Langue',
    homeAria: 'Accueil LocalScrub',
    toolsAria: 'Outils',
  },
  badge: {
    short: '0 octet envoyé',
    long: '0 octet envoyé, 100 % prêt hors ligne',
    title: 'Chaque fichier est traité dans cet onglet du navigateur. Rien n’est envoyé à un serveur.',
  },
  tagline: 'Outils de confidentialité sans envoi',
  footer: {
    privacy: 'Comment fonctionne la confidentialité',
    faq: 'FAQ',
    languages: 'Langues',
  },
  home: {
    scrubPdf: 'Nettoyer un PDF',
    scrubPhoto: 'Nettoyer une photo',
    readFaq: 'Lire la FAQ',
    goalsHeading: 'Que voulez-vous faire ?',
    goalsLead:
      'Choisissez la tâche. LocalScrub ouvre le bon outil avec des réglages déjà adaptés.',
    toolsHeading: 'Ou allez directement à un outil',
    toolsLead:
      'La même promesse de confidentialité sur chaque page : les fichiers restent dans la mémoire de l’onglet, sans compte et sans API d’envoi.',
    faqHeading: 'Réponses rapides',
    seeAllFaqs: 'Voir toute la FAQ',
    startLease: 'Commencer par un dossier de location',
    tools: [
      {
        to: '/pdf',
        title: 'Studio PDF',
        body: 'Masquez du texte privé, fusionnez relevés et photos du téléphone, réduisez sous la limite du portail et exportez des ZIP d’images.',
        cta: 'Ouvrir le studio PDF',
      },
      {
        to: '/scrub-image',
        title: 'Studio images',
        body: 'Retirez la localisation des photos, recadrez aux formats courants, floutez visages ou étiquettes, et visez des tailles de fichier souples.',
        cta: 'Ouvrir le studio images',
      },
      {
        to: '/compress-video',
        title: 'Compresser une vidéo',
        body: 'Réduisez des clips MP4 et MOV sous les plafonds Discord ou e-mail. L’encodage reste dans ce navigateur.',
        cta: 'Ouvrir l’outil vidéo',
      },
    ],
    goals: [
      {
        to: '/apartment-application-packet',
        title: 'Préparer un dossier de location ou de prêt',
        body: 'Combinez PDF bancaires et photos de pièces d’identité, masquez les numéros de compte et réduisez le fichier pour le portail.',
        cta: 'Commencer le dossier de location',
      },
      {
        to: '/resume-privacy-scrub',
        title: 'Nettoyer un CV avant de postuler',
        body: 'Retirez qui a créé le fichier et avec quelle appli, tout en gardant le texte sélectionnable pour les portails d’emploi.',
        cta: 'Nettoyer un CV',
      },
      {
        to: '/compress-pdf-under-2mb',
        title: 'Réduire un PDF sous une limite de taille',
        body: 'Respectez un plafond d’envoi personnalisé (2 Mo par défaut) avec un aperçu de qualité avant toute compression trop agressive.',
        cta: 'Fixer une limite de taille',
      },
      {
        to: '/scrub-pdf-metadata',
        title: 'Supprimer les détails cachés du PDF',
        body: 'Effacez auteur, logiciel et dates d’un PDF reconstruit. Le fichier ne quitte jamais ce navigateur.',
        cta: 'Retirer les infos du fichier',
      },
      {
        to: '/scrub-image',
        title: 'Retirer la localisation d’une photo',
        body: 'Effacez GPS et balises appareil, recadrez aux formats courants et floutez visages ou étiquettes avant de publier ou de déposer.',
        cta: 'Ouvrir le studio images',
      },
      {
        to: '/compress-video',
        title: 'Réduire une vidéo pour Discord ou l’e-mail',
        body: 'Compressez MP4 ou MOV sous les plafonds courants. L’encodage se fait ici ; le clip n’est jamais envoyé.',
        cta: 'Ouvrir l’outil vidéo',
      },
    ],
  },
  faqPage: {
    help: 'Aide',
    howtoHeading: 'Comment fonctionne le studio PDF',
    usecasesHeading: 'Cas d’usage courants',
    faqHeading: 'FAQ confidentialité',
  },
  privacyPage: {
    trust: 'Confiance',
    print: 'Imprimer cette page',
    moreFaq: 'Plus de détails dans la',
    orStart: ', ou commencez par un',
    leasePacket: 'dossier de location',
  },
  steps: {
    add: 'Ajouter des fichiers',
    addShort: 'Ajouter',
    redact: 'Organiser et masquer',
    redactShort: 'Masquer',
    export: 'Nettoyer et exporter',
    exportShort: 'Exporter',
  },
  dropzone: {
    whatPreparing: 'Que préparez-vous ?',
    presetsFallback: 'Ces réglages sont raisonnables. Vous pouvez tout modifier avant le téléchargement.',
    example: 'Exemple :',
    exampleFlow: 'PDF bancaire + photo de pièce → masquer les numéros de compte → télécharger sous 2 Mo',
    dropHere: 'Déposez des PDF ou des images ici',
    dropNow: 'Déposez pour ouvrir dans votre navigateur',
    reading: 'Lecture locale des fichiers…',
    buildingSample: 'Création du PDF d’exemple…',
    hint: 'Mélangez relevés bancaires PDF et photos de pièces d’identité. Les photos deviennent des pages PDF et les balises de localisation sont retirées. Rien ne quitte cet appareil.',
    privacyPill: 'Traité en mémoire du navigateur : pas de serveur, pas d’envoi, pas de suivi',
    trySample: 'Essayer avec un PDF d’exemple',
  },
  pdfStudio: {
    continueWith: 'Continuer avec',
    page: 'page chargée',
    pages: 'pages chargées',
    blackoutsStick: 'Masquages qui restent',
    blackoutsStickBody:
      'Les zones sont gravées dans la page, pas simplement superposées. Le texte en dessous disparaît, il n’est pas seulement couvert.',
    whoCreated: 'Qui-a-créé-ceci retiré',
    whoCreatedBody:
      'Auteur, nom du logiciel et dates sont effacés d’un PDF fraîchement reconstruit. Aucun envoi n’est nécessaire.',
    buildPacket: 'Constituer un dossier',
    buildPacketBody:
      'Fusionnez PDF et photos du téléphone, détectez automatiquement numéros de compte et de sécurité sociale, puis téléchargez un PDF nettoyé ou un ZIP d’images.',
    questions: 'Des questions ?',
    questionsBody: 'Consultez la FAQ pour le masquage, la compression et la conversion image vers PDF.',
    arrangeTitle: 'Organiser et masquer',
    arrangeLead: 'Touchez une page pour masquer des détails sensibles. Faites glisser les cartes ou utilisez les flèches pour réordonner.',
    addFiles: 'Ajouter des fichiers',
    adding: 'Ajout…',
    blackoutPii: 'Masquer les données personnelles détectées',
    scanning: 'Analyse…',
    undoLast: 'Annuler la dernière zone',
    clearAll: 'Effacer tous les masquages',
    startOver: 'Recommencer',
    continueExport: 'Continuer vers l’export',
    exportTitle: 'Nettoyer et exporter',
    exportLead: 'Vérifiez ce qui sera retiré, choisissez le caractère permanent des masquages, puis téléchargez.',
    backToPages: 'Retour aux pages',
    noPages: 'Aucune page à exporter. Revenez en arrière et ajoutez un PDF.',
    redact: 'Masquer',
  },
  export: {
    settings: 'Réglages d’export',
    quickStart: 'Démarrage rapide',
    makePermanent: 'Rendre les masquages permanents',
    everyPage: 'Toutes les pages (confidentialité maximale)',
    everyPageBody:
      'Transforme chaque page en image. Le texte masqué ne peut ni être copié ni récupéré. Idéal pour les relevés bancaires.',
    onlyBoxed: 'Uniquement les pages avec zones noires',
    onlyBoxedBody: 'Les pages sans zones gardent un texte sélectionnable (utile pour CV et portails d’emploi).',
    removeWho: 'Retirer qui a créé ce fichier',
    removeWhoOn: 'Recommandé. Efface auteur, nom du logiciel, titres et dates cachés dans le PDF.',
    removeWhoOff: 'Désactivé. Conserve auteur, nom du logiciel, titres et dates du premier fichier du dossier.',
    sizeClarity: 'Taille vs netteté',
    portalLimit: 'Rester sous la limite d’envoi du portail',
    portalLimitBody:
      'Si le fichier est encore trop gros, LocalScrub essaie une qualité plus basse et demande avant toute mesure trop dure.',
    maxSize: 'Taille max',
    scrubDownload: 'Nettoyer et télécharger le PDF',
    scrubbing: 'Nettoyage local…',
    stillOnDevice: 'Toujours sur votre appareil',
    stepOf: 'étape {current} sur {total}',
    safeClose: 'Terminé sur cet appareil. Vous pouvez fermer cet onglet en toute sécurité.',
    willUploadYes: 'Passera-t-il à l’envoi ? Oui pour un plafond de {limit} — le fichier fait {size}.',
    willUploadNo: 'Passera-t-il à l’envoi ? Probablement non — {size} dépasse {limit}.',
    pngZip: 'ZIP PNG',
    jpegZip: 'ZIP JPEG',
    imageZipHint:
      'Les exports ZIP d’images gravent les masquages en pages haute résolution pour les portails qui refusent les PDF.',
    runsLocal: 'Tout s’exécute dans cet onglet. Vos fichiers ne touchent jamais un réseau.',
  },
  image: {
    crumb: 'Images',
    openPhoto: 'Ouvrir une photo',
    download: 'Télécharger l’image nettoyée',
    scrubbing: 'Nettoyage…',
  },
  video: {
    crumb: 'Vidéo',
    drop: 'Déposez une vidéo ou cliquez pour parcourir',
    compress: 'Compresser localement',
  },
  related: 'Tâches associées',
  tips: {
    pdfHeading: 'Trois étapes pour un PDF propre',
    imageHeading: 'Trois étapes pour une photo nettoyée',
    videoHeading: 'Trois étapes pour une vidéo plus légère',
    neverLeave: 'Les fichiers ne quittent jamais cet onglet. Rien n’est envoyé à un serveur.',
    gotIt: 'Compris, masquer ce conseil',
    pdf: [
      {
        title: 'Ajoutez vos fichiers',
        body: 'Déposez PDF et photos du téléphone dans cet onglet. Le mode Audit signale les faux masquages, noms cachés et scripts. Rien n’est envoyé.',
      },
      {
        title: 'Masquez les détails privés',
        body: 'Détectez automatiquement numéros de sécurité sociale, cartes, e-mails et téléphones, ou dessinez des zones à la main. Les masquages sont gravés dans la page pour que le texte en dessous disparaisse.',
      },
      {
        title: 'Téléchargez une copie propre',
        body: 'Vérifiez qui a créé le fichier, puis téléchargez un PDF nettoyé ou un ZIP d’images de pages pour les portails qui refusent les PDF.',
      },
    ],
    image: [
      {
        title: 'Ouvrez une photo',
        body: 'Choisissez un JPG, PNG ou WebP sur votre appareil. Il reste dans cet onglet.',
      },
      {
        title: 'Floutez, recadrez, redimensionnez',
        body: 'Floutez les zones privées, recadrez aux formats passeport ou carrés, et visez éventuellement une taille de fichier souple.',
      },
      {
        title: 'Téléchargez',
        body: 'Enregistrez une nouvelle image sans GPS ni balises appareil. Vous pouvez fermer l’onglet ensuite en toute sécurité.',
      },
    ],
    video: [
      {
        title: 'Choisissez un clip',
        body: 'Déposez un MP4, MOV ou fichier similaire. Il ne quitte jamais votre navigateur.',
      },
      {
        title: 'Choisissez un plafond de taille',
        body: 'Discord, e-mail ou une limite personnalisée en Mo. La première visite télécharge l’encodeur une seule fois.',
      },
      {
        title: 'Compressez et enregistrez',
        body: 'Attendez l’encodage local, puis téléchargez le fichier plus léger.',
      },
    ],
  },
  faqs: [
    {
      q: 'LocalScrub envoie-t-il mon PDF ?',
      a: 'Non. Chaque opération s’exécute dans votre navigateur avec pdf.js et pdf-lib. Une fois la page chargée, vous pouvez couper Internet et continuer à travailler sur PDF et images.',
    },
    {
      q: 'Qu’est-ce que le mode Audit ?',
      a: 'Après l’ajout d’un PDF, le mode Audit lance une vérification locale rapide des noms d’auteur cachés, anciennes versions, scripts ou pièces jointes intégrés, et zones noires qui couvrent encore du texte sélectionnable. Il explique pourquoi nettoyer aide ; il n’envoie pas le fichier.',
    },
    {
      q: 'Comment masquer un relevé bancaire hors ligne ?',
      a: 'Ouvrez le studio PDF, déposez le relevé, cliquez sur la page et faites glisser des zones noires sur numéros de sécurité sociale ou de compte. À l’export, choisissez Toutes les pages (confidentialité maximale) pour que le texte masqué ne puisse ni être sélectionné ni récupéré.',
    },
    {
      q: 'Comment supprimer gratuitement les métadonnées d’auteur d’un PDF ?',
      a: 'Laissez Retirer qui a créé ce fichier activé (par défaut) à l’export. LocalScrub reconstruit le document et efface titre, auteur, nom du logiciel et dates. Le producteur est défini sur LocalScrub.',
    },
    {
      q: 'Puis-je aplatir un PDF pour que le texte ne soit pas copiable ?',
      a: 'Oui. Choisissez Toutes les pages (confidentialité maximale) sous Rendre les masquages permanents. Chaque page devient une image, donc le texte sélectionnable et les calques cachés ne survivent pas au téléchargement.',
    },
    {
      q: 'Comment compresser un PDF sous 2 Mo pour un portail ?',
      a: 'Choisissez le démarrage rapide Sous la limite du portail, ou activez Rester sous la limite d’envoi du portail et fixez votre plafond (2 Mo par défaut). LocalScrub essaie des qualités plus basses et vous prévient avec un aperçu avant toute mesure trop dure.',
    },
    {
      q: 'Le masquage est-il permanent ?',
      a: 'Oui pour les pages aplaties. Les zones sont dessinées en pixels noirs solides sur un canevas haute résolution, puis intégrées comme images JPEG de page. Le texte sous une zone ne reste pas comme calque sélectionnable caché.',
    },
    {
      q: 'Cela fonctionne-t-il sur mobile ?',
      a: 'Oui. Le flux est responsive. Pour les gros dossiers, un navigateur de bureau termine souvent l’export plus vite, car la rasterisation des pages est gourmande en CPU.',
    },
    {
      q: 'LocalScrub peut-il détecter automatiquement les données personnelles ?',
      a: 'Oui. Utilisez Détecter les données personnelles sur une page ou Masquer les données personnelles détectées à l’étape d’organisation. LocalScrub analyse la couche texte du PDF pour numéros de sécurité sociale, cartes, e-mails et téléphones, puis ajoute des zones à revoir.',
    },
    {
      q: 'Puis-je exporter les pages en images ?',
      a: 'Oui. À l’étape d’export, choisissez ZIP PNG ou ZIP JPEG. Les pages nettoyées sont rendues en haute résolution et regroupées localement pour les portails qui refusent les envois PDF.',
    },
    {
      q: 'Puis-je convertir des photos JPG ou PNG en PDF hors ligne ?',
      a: 'Oui. Déposez des fichiers JPG, PNG ou WebP avec des PDF. LocalScrub réencode chaque image (ce qui retire GPS et balises appareil), l’enveloppe en page PDF et vous permet de la fusionner dans le même dossier.',
    },
    {
      q: 'Puis-je redimensionner des photos pour passeport ou visa ?',
      a: 'Oui. Dans le studio images, choisissez un format prédéfini, recadrez avec ratio verrouillé, définissez éventuellement une taille de fichier souple, puis téléchargez. Confirmez toujours le guide officiel avant de déposer.',
    },
    {
      q: 'La compression vidéo envoie-t-elle mon fichier ?',
      a: 'Non. L’encodage s’exécute dans votre navigateur. Le binaire de l’encodeur se télécharge depuis un CDN lors de la première utilisation de cette page ; votre vidéo reste locale.',
    },
  ],
  routes: {
    home: {
      title: 'Masquez des relevés bancaires et nettoyez des photos dans votre navigateur | LocalScrub',
      description:
        'Masquez des PDF, retirez le GPS des photos, recadrez aux formats passeport et réduisez la vidéo en local. Outils gratuits dans le navigateur sans envoi.',
      h1: 'Des outils de confidentialité qui n’envoient jamais vos fichiers.',
      lead: 'LocalScrub masque des PDF, retire le GPS des photos et compresse la vidéo entièrement dans votre navigateur. Fermez l’onglet : rien ne reste sur un serveur, car rien n’a été envoyé.',
    },
    faq: {
      title: 'Comment masquer un PDF hors ligne ? FAQ LocalScrub',
      description:
        'Réponses sur le masquage PDF sans envoi, le nettoyage des métadonnées, image vers PDF, retrait des balises de localisation, formats photo passeport et compression vidéo locale.',
      h1: 'Questions fréquentes',
      lead: 'Comment LocalScrub garde les fichiers sur votre appareil, comment fonctionnent masquage et compression, et ce que peuvent faire les outils image et vidéo.',
    },
    privacy: {
      title: 'Comment LocalScrub reste privé — zéro envoi expliqué',
      description:
        'Un guide court et imprimable : LocalScrub n’envoie jamais vos PDF, photos ou vidéos. Le traitement reste dans l’onglet du navigateur.',
      h1: 'Comment LocalScrub reste privé',
      lead: 'Une explication d’une page à imprimer ou partager : les fichiers restent dans votre navigateur, les masquages détruisent le texte, et fermer l’onglet ne laisse rien sur un serveur LocalScrub.',
    },
    pdf: {
      title: 'Masquez des relevés bancaires hors ligne dans votre navigateur | LocalScrub',
      description:
        'Masquez des PDF, convertissez des photos en PDF sans balises de localisation, compressez sous les limites du portail et exportez des images de pages en ZIP. Gratuit, hors ligne, zéro envoi.',
      h1: 'Masquez, compressez et constituez des dossiers PDF sans les envoyer nulle part.',
      lead: 'Masquez des numéros de compte, déposez des photos de pièces à côté de relevés bancaires (localisation effacée), compressez pour des portails stricts ou exportez des pages nettoyées en PNG/JPEG. Tout reste dans cet onglet.',
    },
    redact: {
      title: 'Masquez du texte sensible dans un PDF hors ligne | LocalScrub',
      description:
        'Masquez définitivement du texte sensible dans un PDF hors ligne. Les zones sont gravées en pixels pour que le texte d’origine ne puisse pas être copié. Aucun envoi.',
      h1: 'Masquez un PDF hors ligne dans votre navigateur.',
      lead: 'Dessinez des zones noires sur numéros de sécurité sociale, comptes et adresses. LocalScrub les grave dans l’image de page pour que le texte en dessous disparaisse, pas seulement qu’il soit couvert.',
    },
    apartment: {
      title: 'Préparez un dossier PDF de location ou de prêt hors ligne | LocalScrub',
      description:
        'Fusionnez relevés bancaires et photos de pièces d’identité en un dossier. Masquez les données personnelles, retirez localisation et infos d’auteur PDF, rendez les masquages permanents et compressez hors ligne pour les portails de location.',
      h1: 'Nettoyeur PDF pour dossiers de location.',
      lead: 'Conçu pour portails de location et dossiers de prêt : déposez des relevés PDF plus des photos JPG/PNG de pièces (localisation retirée), masquez les lignes sensibles, rendez les masquages permanents et compressez pour que le dossier tienne sous les limites d’envoi sans fuite de détails privés.',
    },
    resume: {
      title: 'Nettoyez les métadonnées du CV PDF pour les portails d’emploi | LocalScrub',
      description:
        'Retirez les empreintes d’auteur et de logiciel de votre CV PDF tout en gardant le texte sélectionnable pour les ATS. Gratuit et hors ligne.',
      h1: 'Nettoyage de confidentialité du CV pour PDF compatibles ATS.',
      lead: 'Retirez qui a créé le fichier de votre CV en laissant les pages sans zones noires en texte sélectionnable pour que les systèmes de suivi de candidatures puissent encore les lire.',
    },
    metadata: {
      title: 'Supprimez qui a créé un PDF gratuitement et hors ligne | LocalScrub',
      description:
        'Supprimez auteur, nom du logiciel et dates du PDF dans votre navigateur. Nettoyeur de métadonnées gratuit, sans envoi et sans compte.',
      h1: 'Supprimez gratuitement les métadonnées d’auteur du PDF.',
      lead: 'Effacez titre, auteur, nom du logiciel et dates d’un PDF fraîchement reconstruit. Rien n’est envoyé ; le nettoyage s’exécute entièrement sur votre appareil.',
    },
    compressPdf: {
      title: 'Réduisez un PDF sous 2 Mo pour les portails hors ligne | LocalScrub',
      description:
        'Compressez un PDF pour tenir sous des limites d’envoi strictes (2 Mo par défaut). Ajoutez des pages photo, cible de taille personnalisée, alertes de qualité, zéro envoi.',
      h1: 'Compressez un PDF sous la limite de taille du portail.',
      lead: 'Visez un plafond d’envoi personnalisé (2 Mo par défaut) avec des qualités plus basses. Ajoutez des photos du téléphone comme pages PDF si besoin ; LocalScrub vous prévient avant une baisse trop forte et montre un aperçu pour décider de continuer.',
    },
    scrubImage: {
      title: 'Retirez le GPS d’une photo hors ligne | LocalScrub',
      description:
        'Retirez GPS et balises appareil, recadrez aux tailles pixel passeport ou visa, verrouillez le ratio, floutez les détails privés et visez des tailles de fichier souples. Zéro envoi.',
      h1: 'Effacez les métadonnées photo, recadrez et floutez les détails privés hors ligne.',
      lead: 'Déposez un JPG, PNG ou WebP pour inspecter GPS et balises appareil, recadrez aux formats passeport ou carrés courants avec DPI, floutez visages ou étiquettes, et téléchargez une image nettoyée qui n’a jamais quitté cet appareil. Les formats prédéfinis suivent des règles courantes ; confirmez toujours le guide officiel avant de déposer.',
    },
    compressVideo: {
      title: 'Réduisez une vidéo pour Discord ou l’e-mail hors ligne | LocalScrub',
      description:
        'Réduisez des fichiers MP4 et MOV sous les limites Discord (10 Mo) ou e-mail (25 Mo) dans votre navigateur. Les vidéos ne sont jamais envoyées.',
      h1: 'Compressez la vidéo en local sous les limites Discord et e-mail.',
      lead: 'Au premier usage, cette page télécharge un moteur FFmpeg WebAssembly, puis réduit des clips .mp4 ou .mov pour Discord, l’e-mail ou un plafond personnalisé. Votre vidéo ne quitte jamais le navigateur.',
    },
  },
}

export default fr
