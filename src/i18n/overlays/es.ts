import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Capturas",
    "text": "Texto / IA",
    "video": "Vídeo"
  },
  "tagline": "Cortafuegos de privacidad antes de compartir",
  "home": {
    "firewallLabel": "Cortafuegos de privacidad previo al envío",
    "scrubPhoto": "Proteger una captura",
    "scrubText": "Sanear texto para la IA",
    "pasteHint": "Consejo: Ctrl+V una captura aquí para abrir el protector, o pega texto para sanearlo antes de la IA.",
    "pasteTextTitle": "Texto detectado en el portapapeles.",
    "pasteTextBody": "Abre el saneador para enmascarar correos, teléfonos, IPs y claves API antes de pegarlo en un chat de IA.",
    "pasteTextCta": "Sanear este texto",
    "pasteDismiss": "Descartar",
    "toolsHeading": "Cuatro formas de frenar una filtración antes de enviar",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Capturas e imágenes",
        "body": "Ctrl+V una captura, escanea secretos, difumínalos, limpia el GPS y copia una imagen limpia al portapapeles.",
        "cta": "Abrir protector de capturas"
      },
      {
        "to": "/scrub-text",
        "title": "Saneador de texto e IA",
        "body": "Enmascara PII y claves API en logs o prompts antes de ChatGPT o Claude, luego restaura los valores reales en local.",
        "cta": "Abrir saneador de texto"
      },
      {
        "to": "/pdf",
        "title": "Canal de privacidad PDF",
        "body": "Tachado destructivo, borrado de metadatos, foto a PDF y compresión para portales—sin subir el paquete.",
        "cta": "Abrir estudio PDF"
      },
      {
        "to": "/compress-video",
        "title": "Compresor de vídeo",
        "body": "Reduce clips MP4 y MOV bajo límites de Discord o correo. La codificación se queda en este navegador.",
        "cta": "Abrir herramienta de vídeo"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Difumina secretos de una captura antes de publicarla",
        "body": "Pega desde Win+Shift+S o Cmd+Shift+4, escanea correos y claves API, y copia una imagen limpia a Slack o Discord.",
        "cta": "Abrir protector de capturas"
      },
      {
        "to": "/scrub-text",
        "title": "Sanea un log antes de pegarlo en una IA",
        "body": "Sustituye correos, IPs y claves por tokens reversibles, copia el texto seguro a ChatGPT y rehidrata la respuesta aquí.",
        "cta": "Abrir saneador de texto"
      },
      {
        "to": "/apartment-application-packet",
        "title": "Preparar un paquete de alquiler o préstamo",
        "body": "Combina PDFs bancarios con fotos del DNI, tacha números de cuenta y reduce el archivo para el portal.",
        "cta": "Empezar paquete de alquiler"
      },
      {
        "to": "/resume-privacy-scrub",
        "title": "Limpiar un currículum antes de aplicar",
        "body": "Quita quién creó el archivo y con qué app, manteniendo el texto seleccionable para portales de empleo.",
        "cta": "Limpiar un currículum"
      },
      {
        "to": "/compress-pdf-under-2mb",
        "title": "Reducir un PDF bajo un límite de tamaño",
        "body": "Cumple un tope de subida personalizado (por defecto 2 MB) con vista previa de calidad.",
        "cta": "Fijar un límite de tamaño"
      },
      {
        "to": "/compress-video",
        "title": "Reducir un vídeo para Discord o correo",
        "body": "Comprime MP4 o MOV bajo límites habituales. La codificación corre aquí; el clip no se sube.",
        "cta": "Abrir herramienta de vídeo"
      }
    ]
  },
  "image": {
    "crumb": "Capturas e imágenes",
    "openPhoto": "Suelta una foto o pulsa Ctrl+V",
    "pasteHint": "Pegar con Ctrl+V desde el portapapeles",
    "copyClipboard": "Copiar imagen limpia al portapapeles",
    "autoScan": "Escanear captura en busca de secretos y PII"
  },
  "text": {
    "crumb": "Texto e IA",
    "reset": "Reiniciar sesión",
    "openFile": "Abrir .txt / .log / .csv",
    "step1": "Paso 1 — Sanear antes de enviar",
    "copySanitized": "Copiar texto saneado",
    "step2": "Paso 2 — Restaurar la respuesta de la IA",
    "copyRestored": "Copiar texto restaurado"
  },
  "routes": {
    "home": {
      "title": "Deja de filtrar datos privados antes de pulsar enviar | LocalScrub",
      "description": "Cortafuegos de privacidad: pega capturas, limpia PDFs, sanea logs para la IA y quita GPS de fotos—todo en el navegador, sin subidas.",
      "h1": "Deja de filtrar datos privados antes de pulsar enviar.",
      "lead": "Pega una captura, limpia un PDF, sanea logs para la IA o quita el GPS de fotos—LocalScrub encuentra y elimina metadatos y datos personales en tu navegador antes de compartirlos."
    },
    "scrubText": {
      "title": "Sanea logs y prompts de IA sin conexión | LocalScrub",
      "description": "Enmascara correos, teléfonos, IPs, SSN, tarjetas y claves API en logs o prompts antes de ChatGPT o Claude. Restaura respuestas en local. Sin subidas.",
      "h1": "Sanea texto para la IA y restaura los valores reales en local.",
      "lead": "Pega logs, JSON, CSV o un prompt. LocalScrub sustituye datos sensibles por tokens reversibles como [EMAIL_1]. Copia el texto saneado a la IA y pega la respuesta aquí para restaurar los originales."
    },
    "scrubImage": {
      "title": "Protector de capturas del portapapeles sin conexión | LocalScrub",
      "description": "Pega una captura con Ctrl+V, escanea secretos y PII, difumínalos en local, quita el GPS y copia una imagen limpia. Sin subidas.",
      "h1": "Pega una captura, difumina secretos y copia una imagen limpia.",
      "lead": "Haz una captura, pulsa Ctrl+V, escanea correos, teléfonos y claves API, difumina lo necesario, limpia GPS y copia la imagen limpia a Slack, Discord o X—sin subir nada."
    }
  }
}

export default overlay as Partial<Messages>
