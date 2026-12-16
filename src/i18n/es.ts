import type { Messages } from './types'

const es: Messages = {
  loading: 'Cargando LocalScrub…',
  nav: {
    pdf: 'PDF',
    images: 'Imágenes',
    video: 'Vídeo',
    faq: 'Preguntas',
    privacy: 'Privacidad',
    language: 'Idioma',
    homeAria: 'Inicio de LocalScrub',
    toolsAria: 'Herramientas',
  },
  badge: {
    short: '0 bytes subidos',
    long: '0 bytes subidos, 100 % listo sin conexión',
    title: 'Cada archivo se procesa en esta pestaña del navegador. Nada se envía a un servidor.',
  },
  tagline: 'Herramientas de privacidad sin subidas',
  footer: {
    privacy: 'Cómo funciona la privacidad',
    faq: 'Preguntas frecuentes',
    languages: 'Idiomas',
  },
  home: {
    scrubPdf: 'Limpiar un PDF',
    scrubPhoto: 'Limpiar una foto',
    readFaq: 'Leer las preguntas frecuentes',
    goalsHeading: '¿Qué necesitas hacer?',
    goalsLead:
      'Elige la tarea. LocalScrub abre la herramienta adecuada con ajustes ya orientados a ese trabajo.',
    toolsHeading: 'O ve directo a una herramienta',
    toolsLead:
      'La misma promesa de privacidad en cada ruta: los archivos se quedan en la memoria de la pestaña, sin cuenta y sin API de subida.',
    faqHeading: 'Respuestas rápidas',
    seeAllFaqs: 'Ver todas las preguntas',
    startLease: 'Empezar con un paquete de alquiler',
    tools: [
      {
        to: '/pdf',
        title: 'Estudio PDF',
        body: 'Tacha texto privado, combina extractos con fotos del móvil, reduce bajo el límite del portal y exporta ZIPs de imágenes.',
        cta: 'Abrir estudio PDF',
      },
      {
        to: '/scrub-image',
        title: 'Estudio de imágenes',
        body: 'Quita la ubicación de las fotos, recorta a tamaños habituales de formularios, difumina rostros o etiquetas y cumple objetivos suaves de tamaño.',
        cta: 'Abrir estudio de imágenes',
      },
      {
        to: '/compress-video',
        title: 'Comprimir vídeo',
        body: 'Reduce clips MP4 y MOV bajo los límites de Discord o el correo. La codificación se queda en este navegador.',
        cta: 'Abrir herramienta de vídeo',
      },
    ],
    goals: [
      {
        to: '/apartment-application-packet',
        title: 'Preparar un paquete de alquiler o préstamo',
        body: 'Combina PDFs del banco con fotos de documentos, tacha números de cuenta y reduce el archivo para el portal.',
        cta: 'Empezar paquete de alquiler',
      },
      {
        to: '/resume-privacy-scrub',
        title: 'Limpiar un CV antes de enviarlo',
        body: 'Quita quién creó el archivo y con qué app se escribió, manteniendo el texto seleccionable para los portales de empleo.',
        cta: 'Limpiar un CV',
      },
      {
        to: '/compress-pdf-under-2mb',
        title: 'Reducir un PDF bajo un límite de tamaño',
        body: 'Cumple un tope de subida personalizado (por defecto 2 MB) con vista previa de calidad antes de nada demasiado agresivo.',
        cta: 'Fijar un límite de tamaño',
      },
      {
        to: '/scrub-pdf-metadata',
        title: 'Eliminar datos ocultos del PDF',
        body: 'Borra autor, software y fechas de un PDF reconstruido. El archivo nunca sale de este navegador.',
        cta: 'Quitar info del archivo',
      },
      {
        to: '/scrub-image',
        title: 'Quitar la ubicación de una foto',
        body: 'Borra GPS y etiquetas de cámara, recorta a tamaños habituales de formularios y difumina rostros o etiquetas antes de publicar o presentar.',
        cta: 'Abrir estudio de imágenes',
      },
      {
        to: '/compress-video',
        title: 'Reducir un vídeo para Discord o el correo',
        body: 'Comprime MP4 o MOV bajo topes habituales. La codificación se hace aquí; el clip nunca se sube.',
        cta: 'Abrir herramienta de vídeo',
      },
    ],
  },
  faqPage: {
    help: 'Ayuda',
    howtoHeading: 'Cómo funciona el estudio PDF',
    usecasesHeading: 'Casos de uso habituales',
    faqHeading: 'Preguntas sobre privacidad',
  },
  privacyPage: {
    trust: 'Confianza',
    print: 'Imprimir esta página',
    moreFaq: 'Más detalle en las',
    orStart: ', o empieza con un',
    leasePacket: 'paquete de alquiler',
  },
  steps: {
    add: 'Añadir archivos',
    addShort: 'Añadir',
    redact: 'Ordenar y tachar',
    redactShort: 'Tachar',
    export: 'Limpiar y exportar',
    exportShort: 'Exportar',
  },
  dropzone: {
    whatPreparing: '¿Qué estás preparando?',
    presetsFallback: 'Estos ajustes son razonables. Puedes cambiar cada opción antes de descargar.',
    example: 'Ejemplo:',
    exampleFlow: 'PDF del banco + foto del DNI → tachar números de cuenta → descargar bajo 2 MB',
    dropHere: 'Suelta PDFs o imágenes aquí',
    dropNow: 'Suelta para abrir en tu navegador',
    reading: 'Leyendo archivos en local…',
    buildingSample: 'Generando PDF de ejemplo…',
    hint: 'Mezcla extractos bancarios en PDF con fotos del móvil de documentos. Las fotos se convierten en páginas PDF y se quitan las etiquetas de ubicación. Nada sale de este dispositivo.',
    privacyPill: 'Procesado en la memoria del navegador: sin servidor, sin subidas, sin rastreo',
    trySample: 'Probar con un PDF de ejemplo',
  },
  pdfStudio: {
    continueWith: 'Continuar con',
    page: 'página cargada',
    pages: 'páginas cargadas',
    blackoutsStick: 'Tachados que permanecen',
    blackoutsStickBody:
      'Las cajas se graban en la página, no se superponen. El texto de debajo desaparece, no solo se tapa.',
    whoCreated: 'Quién-creó-esto eliminado',
    whoCreatedBody:
      'Autor, nombre del software y fechas se borran de un PDF recién construido. No hace falta subir nada.',
    buildPacket: 'Crear un paquete',
    buildPacketBody:
      'Combina PDFs y fotos del móvil, detecta automáticamente números de cuenta y de la Seguridad Social, y descarga un PDF limpio o un ZIP de imágenes.',
    questions: '¿Preguntas?',
    questionsBody: 'Consulta las preguntas frecuentes sobre tachado, compresión y conversión de imagen a PDF.',
    arrangeTitle: 'Ordenar y tachar',
    arrangeLead: 'Toca una página para tachar datos sensibles. Arrastra las tarjetas o usa las flechas para reordenar.',
    addFiles: 'Añadir archivos',
    adding: 'Añadiendo…',
    blackoutPii: 'Tachar datos personales detectados',
    scanning: 'Escaneando…',
    undoLast: 'Deshacer última caja',
    clearAll: 'Borrar todos los tachados',
    startOver: 'Empezar de nuevo',
    continueExport: 'Continuar a exportar',
    exportTitle: 'Limpiar y exportar',
    exportLead: 'Revisa qué se eliminará, elige cómo de permanentes son los tachados y descarga.',
    backToPages: 'Volver a las páginas',
    noPages: 'No hay páginas para exportar. Vuelve atrás y añade un PDF.',
    redact: 'Tachar',
  },
  export: {
    settings: 'Ajustes de exportación',
    quickStart: 'Inicio rápido',
    makePermanent: 'Hacer los tachados permanentes',
    everyPage: 'Todas las páginas (máxima privacidad)',
    everyPageBody:
      'Convierte cada página en una imagen. El texto tachado no se puede copiar ni recuperar. Ideal para extractos bancarios.',
    onlyBoxed: 'Solo páginas con cajas negras',
    onlyBoxedBody: 'Las páginas sin cajas mantienen texto seleccionable (útil para CVs y portales de empleo).',
    removeWho: 'Quitar quién creó este archivo',
    removeWhoOn: 'Recomendado. Borra autor, nombre del software, títulos y fechas ocultos en el PDF.',
    removeWhoOff: 'Desactivado. Conserva autor, nombre del software, títulos y fechas del primer archivo del paquete.',
    sizeClarity: 'Tamaño vs nitidez',
    portalLimit: 'Quedarse bajo el límite de subida del portal',
    portalLimitBody:
      'Si el archivo sigue siendo demasiado grande, LocalScrub prueba una calidad menor y pregunta antes de nada agresivo.',
    maxSize: 'Tamaño máximo',
    scrubDownload: 'Limpiar y descargar PDF',
    scrubbing: 'Limpiando en local…',
    stillOnDevice: 'Sigue en tu dispositivo',
    stepOf: 'paso {current} de {total}',
    safeClose: 'Listo en este dispositivo. Puedes cerrar esta pestaña con seguridad.',
    willUploadYes: '¿Se podrá subir? Sí para un tope de {limit}: el archivo pesa {size}.',
    willUploadNo: '¿Se podrá subir? Probablemente no: {size} supera {limit}.',
    pngZip: 'ZIP PNG',
    jpegZip: 'ZIP JPEG',
    imageZipHint:
      'Las exportaciones ZIP de imágenes graban los tachados como páginas de alta resolución para portales que rechazan PDF.',
    runsLocal: 'Todo ocurre en esta pestaña. Tus archivos nunca tocan una red.',
  },
  image: {
    crumb: 'Imágenes',
    openPhoto: 'Abrir una foto',
    download: 'Descargar imagen limpia',
    scrubbing: 'Limpiando…',
  },
  video: {
    crumb: 'Vídeo',
    drop: 'Suelta un vídeo o haz clic para explorar',
    compress: 'Comprimir en local',
  },
  related: 'Tareas relacionadas',
  tips: {
    pdfHeading: 'Tres pasos para un PDF limpio',
    imageHeading: 'Tres pasos para una foto limpia',
    videoHeading: 'Tres pasos para un vídeo más pequeño',
    neverLeave: 'Los archivos nunca salen de esta pestaña. Nada se sube a un servidor.',
    gotIt: 'Entendido, ocultar este consejo',
    pdf: [
      {
        title: 'Añade tus archivos',
        body: 'Suelta PDFs y fotos del móvil en esta pestaña. El modo Auditoría señala tachados falsos, nombres ocultos y scripts. Nada se sube.',
      },
      {
        title: 'Tacha datos privados',
        body: 'Detecta automáticamente números de la Seguridad Social, tarjetas, correos y teléfonos, o dibuja cajas a mano. Los tachados se graban en la página para que el texto de debajo desaparezca.',
      },
      {
        title: 'Descarga una copia limpia',
        body: 'Revisa quién creó el archivo y descarga un PDF limpio o un ZIP de imágenes de página para portales que rechazan PDF.',
      },
    ],
    image: [
      {
        title: 'Abre una foto',
        body: 'Elige un JPG, PNG o WebP de tu dispositivo. Se queda en esta pestaña.',
      },
      {
        title: 'Difumina, recorta, redimensiona',
        body: 'Difumina zonas privadas, recorta a tamaños de pasaporte o cuadrados y, si quieres, apunta a un objetivo suave de tamaño de archivo.',
      },
      {
        title: 'Descarga',
        body: 'Guarda una imagen nueva sin GPS ni etiquetas de cámara. Puedes cerrar la pestaña después con seguridad.',
      },
    ],
    video: [
      {
        title: 'Elige un clip',
        body: 'Suelta un MP4, MOV o archivo similar. Nunca sale de tu navegador.',
      },
      {
        title: 'Elige un tope de tamaño',
        body: 'Discord, correo o un límite personalizado en MB. En la primera visita se descarga el codificador una vez.',
      },
      {
        title: 'Comprime y guarda',
        body: 'Espera a la codificación local y descarga el archivo más pequeño.',
      },
    ],
  },
  faqs: [
    {
      q: '¿LocalScrub sube mi PDF?',
      a: 'No. Cada operación se ejecuta en tu navegador con pdf.js y pdf-lib. Cuando la página ha cargado, puedes desconectarte de internet y seguir trabajando con PDFs e imágenes.',
    },
    {
      q: '¿Qué es el modo Auditoría?',
      a: 'Tras añadir un PDF, el modo Auditoría hace una comprobación local rápida de nombres de autor ocultos, versiones antiguas, scripts o adjuntos incrustados, y cajas negras que aún cubren texto seleccionable. Explica por qué conviene limpiar; no sube el archivo.',
    },
    {
      q: '¿Cómo tacho un extracto bancario sin conexión?',
      a: 'Abre el estudio PDF, suelta el extracto, haz clic en la página y arrastra cajas negras sobre números de la Seguridad Social o de cuenta. Al exportar, elige Todas las páginas (máxima privacidad) para que el texto tachado no se pueda seleccionar ni recuperar.',
    },
    {
      q: '¿Cómo elimino los metadatos de autor de un PDF gratis?',
      a: 'Deja activado Quitar quién creó este archivo (por defecto) al exportar. LocalScrub reconstruye el documento y borra título, autor, nombre del software y fechas. El productor se establece como LocalScrub.',
    },
    {
      q: '¿Puedo aplanar un PDF para que no se pueda copiar el texto?',
      a: 'Sí. Elige Todas las páginas (máxima privacidad) en Hacer los tachados permanentes. Cada página se convierte en una imagen, así que el texto seleccionable y las capas ocultas no sobreviven en la descarga.',
    },
    {
      q: '¿Cómo comprimo un PDF bajo 2 MB para un portal?',
      a: 'Elige el inicio rápido Bajo el límite del portal, o activa Quedarse bajo el límite de subida del portal y fija tu tope (por defecto 2 MB). LocalScrub prueba calidades menores y te avisa con una vista previa antes de nada agresivo.',
    },
    {
      q: '¿El tachado es permanente?',
      a: 'Sí en páginas aplanadas. Las cajas se dibujan como píxeles negros sólidos en un lienzo de alta resolución y luego se incrustan como imágenes JPEG de página. El texto bajo una caja no queda como capa seleccionable oculta.',
    },
    {
      q: '¿Funciona en el móvil?',
      a: 'Sí. El flujo es adaptable. Con paquetes grandes, un navegador de escritorio suele terminar la exportación antes porque rasterizar páginas exige mucha CPU.',
    },
    {
      q: '¿LocalScrub puede detectar datos personales automáticamente?',
      a: 'Sí. Usa Detectar datos personales en una página o Tachar datos personales detectados en el paso de ordenar. LocalScrub escanea la capa de texto del PDF en busca de números de la Seguridad Social, tarjetas, correos y teléfonos, y añade cajas que puedes revisar.',
    },
    {
      q: '¿Puedo exportar páginas como imágenes?',
      a: 'Sí. En el paso de exportación, elige ZIP PNG o ZIP JPEG. Las páginas limpias se renderizan en alta resolución y se empaquetan en local para portales que rechazan subidas PDF.',
    },
    {
      q: '¿Puedo convertir fotos JPG o PNG a PDF sin conexión?',
      a: 'Sí. Suelta archivos JPG, PNG o WebP junto a PDFs. LocalScrub vuelve a codificar cada imagen (lo que elimina GPS y etiquetas de cámara), la envuelve como página PDF y te permite fusionarla en el mismo paquete.',
    },
    {
      q: '¿Puedo redimensionar fotos para pasaporte o visado?',
      a: 'Sí. En el estudio de imágenes, elige un tamaño predefinido, recorta con proporción bloqueada, opcionalmente fija un objetivo suave de tamaño y descarga. Confirma siempre la guía oficial antes de presentar.',
    },
    {
      q: '¿La compresión de vídeo sube mi archivo?',
      a: 'No. La codificación se ejecuta en tu navegador. El binario del codificador se descarga de un CDN la primera vez que usas esa página; tu vídeo se queda en local.',
    },
  ],
  routes: {
    home: {
      title: 'Tacha extractos bancarios y limpia fotos en tu navegador | LocalScrub',
      description:
        'Tacha PDFs, quita el GPS de las fotos, recorta a tamaños de pasaporte y reduce vídeo en local. Herramientas gratuitas en el navegador sin subidas.',
      h1: 'Herramientas de privacidad que nunca suben tus archivos.',
      lead: 'LocalScrub tacha PDFs, quita el GPS de las fotos y comprime vídeo enteramente en tu navegador. Cierra la pestaña y no queda nada en un servidor, porque no se envió nada.',
    },
    faq: {
      title: '¿Cómo tacho un PDF sin conexión? Preguntas de LocalScrub',
      description:
        'Respuestas sobre tachado de PDF sin subidas, limpieza de metadatos, imagen a PDF, eliminación de ubicación en fotos, tamaños de foto de pasaporte y compresión local de vídeo.',
      h1: 'Preguntas frecuentes',
      lead: 'Cómo LocalScrub mantiene los archivos en tu dispositivo, cómo funcionan el tachado y la compresión, y qué pueden hacer las herramientas de imagen y vídeo.',
    },
    privacy: {
      title: 'Cómo LocalScrub protege tu privacidad — cero subidas explicado',
      description:
        'Una guía breve e imprimible: LocalScrub nunca sube tus PDFs, fotos ni vídeos. El procesamiento se queda en la pestaña del navegador.',
      h1: 'Cómo LocalScrub protege tu privacidad',
      lead: 'Una explicación de una página para imprimir o compartir: los archivos se quedan en tu navegador, los tachados destruyen el texto y al cerrar la pestaña no queda nada en un servidor de LocalScrub.',
    },
    pdf: {
      title: 'Tacha extractos bancarios sin conexión en tu navegador | LocalScrub',
      description:
        'Tacha PDFs, convierte fotos a PDF sin etiquetas de ubicación, comprime bajo los límites del portal y exporta imágenes de página en ZIP. Gratis, sin conexión, cero subidas.',
      h1: 'Tacha, comprime y crea paquetes PDF sin subirlos a ningún sitio.',
      lead: 'Tacha números de cuenta, suelta fotos del móvil de documentos junto a extractos bancarios (ubicación borrada), comprime para portales estrictos o exporta páginas limpias como PNG/JPEG. Todo se queda en esta pestaña.',
    },
    redact: {
      title: 'Tacha texto sensible en un PDF sin conexión | LocalScrub',
      description:
        'Tacha de forma permanente texto sensible en un PDF sin conexión. Las cajas se graban en píxeles para que el texto original no se pueda copiar. Sin subidas.',
      h1: 'Tacha un PDF sin conexión en tu navegador.',
      lead: 'Dibuja cajas negras sobre números de la Seguridad Social, cuentas y direcciones. LocalScrub las graba en la imagen de la página para que el texto de debajo desaparezca, no solo se tape.',
    },
    apartment: {
      title: 'Prepara un paquete PDF de alquiler o préstamo sin conexión | LocalScrub',
      description:
        'Combina extractos bancarios con fotos del móvil de documentos en un solo paquete. Tacha datos personales, quita ubicación e info de autor del PDF, haz los tachados permanentes y comprime sin conexión para portales de alquiler.',
      h1: 'Limpiador de PDF para solicitudes de piso.',
      lead: 'Pensado para portales de alquiler y paquetes de préstamo: suelta extractos PDF más fotos JPG/PNG de documentos (ubicación eliminada), tacha líneas sensibles, haz los tachados permanentes y comprime para que el paquete quepa en los límites de subida sin filtrar datos privados.',
    },
    resume: {
      title: 'Limpia metadatos del CV PDF para portales de empleo | LocalScrub',
      description:
        'Quita huellas de autor y software de tu CV en PDF manteniendo el texto seleccionable para sistemas ATS. Gratis y sin conexión.',
      h1: 'Limpieza de privacidad del CV para PDFs compatibles con ATS.',
      lead: 'Quita quién creó el archivo de tu CV dejando las páginas sin cajas negras como texto seleccionable para que los sistemas de seguimiento de candidatos aún puedan leerlas.',
    },
    metadata: {
      title: 'Elimina quién creó un PDF gratis y sin conexión | LocalScrub',
      description:
        'Elimina autor, nombre del software y fechas del PDF en tu navegador. Limpiador de metadatos gratis, sin subidas y sin cuenta.',
      h1: 'Elimina los metadatos de autor del PDF gratis.',
      lead: 'Borra título, autor, nombre del software y fechas de un PDF recién reconstruido. Nada se sube; la limpieza se ejecuta por completo en tu dispositivo.',
    },
    compressPdf: {
      title: 'Reduce un PDF bajo 2 MB para portales sin conexión | LocalScrub',
      description:
        'Comprime un PDF para cumplir límites estrictos de subida (por defecto 2 MB). Incluye páginas de fotos, objetivo de tamaño personalizado, avisos de calidad, cero subidas.',
      h1: 'Comprime un PDF bajo el límite de tamaño del portal.',
      lead: 'Persigue un tope de subida personalizado (por defecto 2 MB) con calidades menores. Añade fotos del móvil como páginas PDF si hace falta; luego LocalScrub te avisa antes de que baje demasiado la calidad y muestra una vista previa para que decidas si continuar.',
    },
    scrubImage: {
      title: 'Quita el GPS de una foto sin conexión | LocalScrub',
      description:
        'Elimina GPS y etiquetas de cámara, recorta a tamaños de píxel de pasaporte o visado, bloquea la proporción, difumina detalles privados y cumple objetivos suaves de tamaño. Cero subidas.',
      h1: 'Borra metadatos de la foto, recorta al tamaño y difumina detalles privados sin conexión.',
      lead: 'Suelta un JPG, PNG o WebP para inspeccionar GPS y etiquetas de cámara, recorta a tamaños habituales de pasaporte o cuadrados con DPI, difumina rostros o etiquetas y descarga una imagen limpia que nunca salió de este dispositivo. Los tamaños predefinidos siguen reglas habituales; confirma siempre la guía oficial antes de presentar.',
    },
    compressVideo: {
      title: 'Reduce un vídeo para Discord o el correo sin conexión | LocalScrub',
      description:
        'Reduce archivos MP4 y MOV bajo los límites de Discord (10 MB) o el correo (25 MB) en tu navegador. Los vídeos nunca se suben.',
      h1: 'Comprime vídeo en local bajo los límites de Discord y el correo.',
      lead: 'En el primer uso esta página descarga un motor FFmpeg WebAssembly y luego reduce clips .mp4 o .mov para Discord, el correo o un tope personalizado. Tu vídeo nunca sale del navegador.',
    },
  },
}

export default es
