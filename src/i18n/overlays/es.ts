import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Imágenes",
    "text": "Texto / IA",
    "video": "Vídeo",
    "links": "Enlaces",
    "audio": "Audio",
    "qr": "QR"
  },
  "tagline": "Herramientas de privacidad gratis sin conexión",
  "home": {
    "firewallLabel": "Herramientas de archivos privadas en tu navegador",
    "scrubPhoto": "Proteger una captura",
    "scrubText": "Sanear texto para la IA",
    "pasteHint": "Consejo: Ctrl+V una captura aquí para abrir el protector, o pega texto para sanearlo antes de la IA.",
    "pasteTextTitle": "Texto detectado en el portapapeles.",
    "pasteTextBody": "Abre el saneador para enmascarar correos, teléfonos, IPs y claves API antes de pegarlo en un chat de IA.",
    "pasteTextCta": "Sanear este texto",
    "pasteDismiss": "Descartar",
    "toolsHeading": "Cada formato cotidiano, limpio antes de compartir",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Imágenes",
        "body": "Ctrl+V una captura, escanea secretos, difumínalos, limpia el GPS y copia una imagen limpia.",
        "cta": "Abrir estudio de imágenes"
      },
      {
        "to": "/scrub-text",
        "title": "Saneador de texto e IA",
        "body": "Enmascara PII y claves API antes de ChatGPT o Claude; restaura valores en local.",
        "cta": "Abrir saneador de texto"
      },
      {
        "to": "/scrub-link",
        "title": "Limpiador de rastreo en enlaces",
        "body": "Quita utm_*, fbclid, igshid y limpia enlaces de Amazon, YouTube, Reddit, TikTok y X.",
        "cta": "Abrir limpiador de enlaces"
      },
      {
        "to": "/pdf",
        "title": "Canal de privacidad PDF",
        "body": "Tachado destructivo, metadatos, foto a PDF y compresión para portales, sin subir.",
        "cta": "Abrir estudio PDF"
      },
      {
        "to": "/scrub-audio",
        "title": "Limpiador de notas de voz",
        "body": "Quita etiquetas ID3, recorta silencios, normaliza volumen y exporta MP3 compacto.",
        "cta": "Abrir limpiador de audio"
      },
      {
        "to": "/compress-video",
        "title": "Compresor de vídeo",
        "body": "Reduce MP4/MOV bajo límites de Discord o correo. Codificación en el navegador.",
        "cta": "Abrir herramienta de vídeo"
      },
      {
        "to": "/qr-code",
        "title": "Códigos QR estáticos",
        "body": "Genera QR directos de URL, texto o Wi‑Fi sin redirecciones de seguimiento.",
        "cta": "Abrir generador QR"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Difumina secretos de una captura antes de publicarla",
        "body": "Pega desde Win+Shift+S o Cmd+Shift+4, escanea correos y claves API, y copia una imagen limpia a Slack o Discord.",
        "cta": "Abrir estudio de imágenes"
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
    "crumb": "Imágenes",
    "openPhoto": "Suelta una foto o imagen, o pulsa Ctrl+V",
    "dropHint": "JPG, PNG o WebP · difuminar, recortar, tamaños de pasaporte, quitar EXIF · se queda en esta pestaña",
    "pasteHint": "O pega con Ctrl+V desde el portapapeles",
    "copyClipboard": "Copiar imagen limpia al portapapeles",
    "autoScan": "Escanear imagen en busca de secretos y PII"
  },
  "tips": {
    "imageHeading": "Tres pasos para una imagen limpia",
    "image": [
      {
        "title": "Abre una foto o pega una imagen",
        "body": "Elige un JPG, PNG o WebP, o pulsa Ctrl+V tras copiar una captura. Nada se sube."
      },
      {
        "title": "Difumina, recorta y define el tamaño",
        "body": "OCR o cajas de difuminado, recorte con proporción fija, presets de pasaporte/visado o tamaño personalizado con DPI, y quita GPS/EXIF al exportar."
      },
      {
        "title": "Copia limpia o descarga",
        "body": "Copia la imagen limpia al portapapeles para Slack/Discord, o descarga un archivo."
      }
    ]
  },
  "text": {
    "crumb": "Texto e IA",
    "reset": "Reiniciar sesión",
    "openFile": "Abrir .txt / .log / .csv",
    "step1": "Paso 1: Sanear antes de enviar",
    "copySanitized": "Copiar texto saneado",
    "step2": "Paso 2: Restaurar la respuesta de la IA",
    "copyRestored": "Copiar texto restaurado"
  },
  "routes": {
    "home": {
      "title": "LocalScrub | Herramientas gratis de privacidad PDF, imagen, vídeo y texto sin conexión",
      "description": "Tacha PDFs, difumina capturas, quita la ubicación de fotos, limpia enlaces de rastreo y reduce vídeos en tu dispositivo. Sin registros, sin marcas de agua y cero archivos subidos.",
      "h1": "Herramientas de archivos privadas que nunca salen de tu navegador.",
      "lead": "Tacha PDFs, difumina capturas, quita la ubicación de fotos, limpia enlaces de rastreo y reduce vídeos en tu dispositivo. Sin registros, sin marcas de agua y cero archivos subidos."
    },
    "scrubText": {
      "title": "Sanea logs y prompts de IA sin conexión | LocalScrub",
      "description": "Enmascara correos, teléfonos, IPs, SSN, tarjetas y claves API en logs o prompts antes de ChatGPT o Claude. Restaura respuestas en local. Sin subidas.",
      "h1": "Sanea texto para la IA y restaura los valores reales en local.",
      "lead": "Pega logs, JSON, CSV o un prompt. LocalScrub sustituye datos sensibles por tokens reversibles como [EMAIL_1]. Copia el texto saneado a la IA y pega la respuesta aquí para restaurar los originales."
    },
    "scrubImage": {
      "title": "Herramientas de privacidad de imágenes sin conexión | LocalScrub",
      "description": "Difumina secretos, recorta a tamaños de pasaporte o visado, quita EXIF/GPS y copia una imagen limpia. Pega con Ctrl+V. Sin subidas.",
      "h1": "Difumina secretos, recorta a tamaño de pasaporte y quita la ubicación de la foto sin conexión.",
      "lead": "Abre un JPG, PNG o WebP, o pega con Ctrl+V. Difumina secretos con OCR local o a mano, recorta a presets de pasaporte/visado u otros tamaños con DPI, quita GPS y etiquetas de cámara al exportar, y descarga o copia una imagen limpia. Nada se sube."
    },
    "scrubLink": {
      "title": "Quita etiquetas de rastreo de enlaces sin conexión | LocalScrub",
      "description": "Elimina utm_*, fbclid, gclid, igshid y limpia enlaces de Amazon, YouTube, Reddit, TikTok y X. Pega un párrafo entero. Sin subidas.",
      "h1": "Quita etiquetas de rastreo y limpia enlaces compartidos sin conexión.",
      "lead": "Pega una URL o un mensaje completo. LocalScrub elimina IDs de campaña y de clic y reduce enlaces compartidos a canónicos limpios, solo en esta pestaña."
    },
    "qrCode": {
      "title": "Generador de QR estáticos sin conexión | LocalScrub",
      "description": "Genera QR directos de URL, texto o Wi‑Fi en el navegador. Sin redirecciones de seguimiento ni caducidad. PNG o SVG.",
      "h1": "Crea un QR estático que nunca llama a casa.",
      "lead": "Crea un QR directo para URL, nota o Wi‑Fi. Se genera solo en esta pestaña: sin acortadores ni analytics. Descarga PNG o SVG."
    },
    "scrubAudio": {
      "title": "Limpia notas de voz sin conexión | LocalScrub",
      "description": "Quita ID3 de m4a/mp3/wav/ogg, recorta silencio, normaliza y exporta MP3. ffmpeg.wasm local. Sin subidas.",
      "h1": "Limpia notas de voz: quita etiquetas, recorta silencio, exporta MP3.",
      "lead": "Suelta m4a, mp3, wav u ogg. LocalScrub limpia metadatos, recorta silencios, normaliza y descarga un MP3 compacto con el mismo ffmpeg.wasm local que el vídeo."
    }
  }
}

export default overlay as Partial<Messages>
