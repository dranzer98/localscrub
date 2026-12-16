import type { Messages } from '../types'

/** Nested partial overlay merged onto the base catalog. */
const overlay = {
  "nav": {
    "images": "Imagens",
    "text": "Texto / IA",
    "video": "Vídeo",
    "links": "Links",
    "audio": "Áudio",
    "qr": "QR"
  },
  "tagline": "Ferramentas de privacidade offline gratuitas",
  "home": {
    "firewallLabel": "Ferramentas de arquivos privadas no navegador",
    "scrubPhoto": "Proteger uma captura",
    "scrubText": "Sanitizar texto para IA",
    "pasteHint": "Dica: Ctrl+V uma captura aqui para abrir o protetor, ou cole texto para sanitizar antes da IA.",
    "pasteTextTitle": "Texto detetado na área de transferência.",
    "pasteTextBody": "Abra o sanitizador para mascarar e-mails, telefones, IPs e chaves API antes de colar num chat de IA.",
    "pasteTextCta": "Sanitizar este texto",
    "pasteDismiss": "Dispensar",
    "toolsHeading": "Cada formato do dia a dia, limpo antes de partilhar",
    "tools": [
      {
        "to": "/scrub-image",
        "title": "Imagens",
        "body": "Ctrl+V, analise segredos, desfoque, limpe GPS e copie uma imagem limpa.",
        "cta": "Abrir estúdio de imagens"
      },
      {
        "to": "/scrub-text",
        "title": "Sanitizador de texto e IA",
        "body": "Mascare PII e chaves API antes do ChatGPT ou Claude.",
        "cta": "Abrir sanitizador de texto"
      },
      {
        "to": "/scrub-link",
        "title": "Removedor de rastreio em links",
        "body": "Remova utm_*, fbclid, igshid e limpe links Amazon/YouTube/Reddit/TikTok/X.",
        "cta": "Abrir limpeza de links"
      },
      {
        "to": "/pdf",
        "title": "Pipeline de privacidade PDF",
        "body": "Redação, metadados, foto para PDF e compressão, sem upload.",
        "cta": "Abrir estúdio PDF"
      },
      {
        "to": "/scrub-audio",
        "title": "Limpador de notas de voz",
        "body": "Remova ID3, corte silêncio, normalize volume e exporte MP3.",
        "cta": "Abrir limpador de áudio"
      },
      {
        "to": "/compress-video",
        "title": "Compressor de vídeo",
        "body": "Reduza MP4/MOV sob limites do Discord ou e-mail.",
        "cta": "Abrir ferramenta de vídeo"
      },
      {
        "to": "/qr-code",
        "title": "QR codes estáticos",
        "body": "Gere QR diretos de URL, texto ou Wi‑Fi sem redirects de tracking.",
        "cta": "Abrir gerador QR"
      }
    ],
    "goals": [
      {
        "to": "/scrub-image",
        "title": "Desfoque segredos num screenshot antes de publicar",
        "body": "Cole de Win+Shift+S ou Cmd+Shift+4, analise e-mails e chaves API e copie uma imagem limpa para o Slack ou Discord.",
        "cta": "Abrir estúdio de imagens"
      },
      {
        "to": "/scrub-text",
        "title": "Sanitize um log antes de colar numa IA",
        "body": "Troque e-mails, IPs e chaves por tokens reversíveis, copie o texto seguro para o ChatGPT e re-hidrate a resposta aqui.",
        "cta": "Abrir sanitizador de texto"
      },
      {
        "to": "/apartment-application-packet",
        "title": "Preparar um pacote de arrendamento ou empréstimo",
        "body": "Combine PDFs bancários com fotos de ID, oculte números de conta e reduza o ficheiro para o portal.",
        "cta": "Começar pacote de arrendamento"
      },
      {
        "to": "/resume-privacy-scrub",
        "title": "Limpar um currículo antes de candidatar-se",
        "body": "Remova quem criou o ficheiro e com que app, mantendo o texto selecionável para portais de emprego.",
        "cta": "Limpar um currículo"
      },
      {
        "to": "/compress-pdf-under-2mb",
        "title": "Reduzir um PDF sob um limite de tamanho",
        "body": "Cumpra um teto de envio personalizado (predefinição 2 MB) com pré-visualização de qualidade.",
        "cta": "Definir um limite de tamanho"
      },
      {
        "to": "/compress-video",
        "title": "Reduzir um vídeo para Discord ou e-mail",
        "body": "Comprima MP4 ou MOV sob limites comuns. A codificação corre aqui; o clip não é enviado.",
        "cta": "Abrir ferramenta de vídeo"
      }
    ]
  },
  "image": {
    "crumb": "Imagens",
    "openPhoto": "Largue uma foto ou imagem, ou prima Ctrl+V",
    "dropHint": "JPG, PNG ou WebP · desfoque, corte, tamanhos de passaporte, limpar EXIF · fica nesta aba",
    "pasteHint": "Ou cole com Ctrl+V a partir da área de transferência",
    "copyClipboard": "Copiar imagem limpa para a área de transferência",
    "autoScan": "Analisar imagem em busca de segredos e PII"
  },
  "tips": {
    "imageHeading": "Três passos para uma imagem limpa",
    "image": [
      {
        "title": "Abra uma foto ou cole uma imagem",
        "body": "Escolha um JPG, PNG ou WebP, ou prima Ctrl+V depois de copiar uma captura. Nada é enviado."
      },
      {
        "title": "Desfoque, corte e defina o tamanho",
        "body": "OCR ou caixas de desfoque, corte com proporção bloqueada, presets de passaporte/visto ou tamanho personalizado com DPI, e limpe GPS/EXIF na exportação."
      },
      {
        "title": "Copie limpo ou descarregue",
        "body": "Copie a imagem limpa para a área de transferência para Slack/Discord, ou descarregue um ficheiro."
      }
    ]
  },
  "text": {
    "crumb": "Texto e IA",
    "reset": "Repor sessão",
    "openFile": "Abrir .txt / .log / .csv",
    "step1": "Passo 1: Sanitizar antes de enviar",
    "copySanitized": "Copiar texto sanitizado",
    "step2": "Passo 2: Re-hidratar a resposta da IA",
    "copyRestored": "Copiar texto restaurado"
  },
  "routes": {
    "home": {
      "title": "LocalScrub | Ferramentas grátis de privacidade PDF, imagem, vídeo e texto offline",
      "description": "Redija PDFs, desfoque capturas, remova a localização de fotos, limpe links de rastreio e reduza vídeos no seu dispositivo. Sem cadastro, sem marcas d'água e zero arquivos enviados.",
      "h1": "Ferramentas de arquivos privadas que nunca saem do seu navegador.",
      "lead": "Redija PDFs, desfoque capturas, remova a localização de fotos, limpe links de rastreio e reduza vídeos no seu dispositivo. Sem cadastro, sem marcas d'água e zero arquivos enviados."
    },
    "scrubText": {
      "title": "Sanitize logs e prompts de IA offline | LocalScrub",
      "description": "Mascare e-mails, telefones, IPs, SSN, cartões e chaves API em logs ou prompts antes do ChatGPT ou Claude. Restaure respostas localmente. Sem uploads.",
      "h1": "Sanitize texto para IA e restaure os valores reais localmente.",
      "lead": "Cole logs, JSON, CSV ou um prompt. O LocalScrub troca dados sensíveis por tokens reversíveis como [EMAIL_1]. Copie o texto limpo para a IA e cole a resposta aqui para restaurar os originais."
    },
    "scrubImage": {
      "title": "Ferramentas de privacidade de imagens offline | LocalScrub",
      "description": "Desfoque segredos, corte para tamanhos de passaporte ou visto, limpe EXIF/GPS e copie uma imagem limpa. Cole com Ctrl+V. Sem uploads.",
      "h1": "Desfoque segredos, corte para tamanho de passaporte e limpe a localização da foto offline.",
      "lead": "Abra um JPG, PNG ou WebP, ou cole com Ctrl+V. Desfoque segredos com OCR local ou à mão, corte para presets de passaporte/visto e outros tamanhos com DPI, limpe GPS e tags da câmara na exportação, depois descarregue ou copie uma imagem limpa. Nada é enviado."
    },
    "scrubLink": {
      "title": "Remova tags de rastreio de links offline | LocalScrub",
      "description": "Remova utm_*, fbclid, gclid, igshid. Limpe links Amazon/YouTube/Reddit/TikTok/X. Cole um parágrafo inteiro. Sem uploads.",
      "h1": "Remova tags de rastreio e limpe links partilhados offline.",
      "lead": "Cole um URL ou uma mensagem. O LocalScrub remove IDs de campanha/clique e reduz URLs de partilha a canónicos limpos, só neste separador."
    },
    "qrCode": {
      "title": "Gerador de QR estático offline | LocalScrub",
      "description": "Gere QR diretos de URL, texto ou Wi‑Fi no browser. Sem redirects de tracking nem expiração. PNG ou SVG.",
      "h1": "Faça um QR estático que nunca liga para casa.",
      "lead": "Crie um QR direto para URL, nota ou Wi‑Fi. Gerado só neste separador: sem encurtadores. Descarregue PNG ou SVG."
    },
    "scrubAudio": {
      "title": "Limpe notas de voz offline | LocalScrub",
      "description": "Remova ID3 de m4a/mp3/wav/ogg, corte silêncio, normalize e exporte MP3. ffmpeg.wasm local. Sem uploads.",
      "h1": "Limpe notas de voz: remova tags, corte silêncio, exporte MP3.",
      "lead": "Largue m4a, mp3, wav ou ogg. O LocalScrub limpa metadados, corta silêncio, normaliza e descarrega um MP3 compacto com o mesmo ffmpeg.wasm local do vídeo."
    }
  }
}

export default overlay as Partial<Messages>
