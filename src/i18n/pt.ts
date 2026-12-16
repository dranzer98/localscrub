import type { Messages } from './types'

const pt: Messages = {
  loading: 'Carregando LocalScrub…',
  nav: {
    pdf: 'PDF',
    images: 'Imagens',
    video: 'Vídeo',
    faq: 'Perguntas',
    privacy: 'Privacidade',
    language: 'Idioma',
    homeAria: 'Início do LocalScrub',
    toolsAria: 'Ferramentas',
  },
  badge: {
    short: '0 bytes enviados',
    long: '0 bytes enviados, 100% pronto offline',
    title: 'Cada arquivo é processado nesta aba do navegador. Nada é enviado a um servidor.',
  },
  tagline: 'Ferramentas de privacidade sem upload',
  footer: {
    privacy: 'Como a privacidade funciona',
    faq: 'Perguntas frequentes',
    languages: 'Idiomas',
  },
  home: {
    scrubPdf: 'Limpar um PDF',
    scrubPhoto: 'Limpar uma foto',
    readFaq: 'Ler as perguntas frequentes',
    goalsHeading: 'O que você precisa fazer?',
    goalsLead:
      'Escolha a tarefa. O LocalScrub abre a ferramenta certa com ajustes já voltados para esse trabalho.',
    toolsHeading: 'Ou vá direto para uma ferramenta',
    toolsLead:
      'A mesma promessa de privacidade em cada rota: os arquivos ficam na memória da aba, sem conta e sem API de upload.',
    faqHeading: 'Respostas rápidas',
    seeAllFaqs: 'Ver todas as perguntas',
    startLease: 'Começar com um pacote de aluguel',
    tools: [
      {
        to: '/pdf',
        title: 'Estúdio PDF',
        body: 'Tape texto privado, una extratos com fotos do celular, reduza abaixo do limite do portal e exporte ZIPs de imagens.',
        cta: 'Abrir estúdio PDF',
      },
      {
        to: '/scrub-image',
        title: 'Estúdio de imagens',
        body: 'Remova a localização das fotos, recorte para tamanhos comuns de formulários, desfoque rostos ou etiquetas e atinja metas leves de tamanho.',
        cta: 'Abrir estúdio de imagens',
      },
      {
        to: '/compress-video',
        title: 'Comprimir vídeo',
        body: 'Reduza clips MP4 e MOV abaixo dos limites do Discord ou do e-mail. A codificação fica neste navegador.',
        cta: 'Abrir ferramenta de vídeo',
      },
    ],
    goals: [
      {
        to: '/apartment-application-packet',
        title: 'Preparar um pacote de aluguel ou empréstimo',
        body: 'Combine PDFs do banco com fotos de documentos, tape números de conta e reduza o arquivo para o portal.',
        cta: 'Começar pacote de aluguel',
      },
      {
        to: '/resume-privacy-scrub',
        title: 'Limpar um currículo antes de se candidatar',
        body: 'Remova quem criou o arquivo e qual app o gravou, mantendo o texto selecionável para portais de emprego.',
        cta: 'Limpar um currículo',
      },
      {
        to: '/compress-pdf-under-2mb',
        title: 'Reduzir um PDF abaixo de um limite de tamanho',
        body: 'Atinja um teto de upload personalizado (padrão 2 MB) com prévia de qualidade antes de qualquer coisa agressiva demais.',
        cta: 'Definir um limite de tamanho',
      },
      {
        to: '/scrub-pdf-metadata',
        title: 'Remover detalhes ocultos do PDF',
        body: 'Limpe autor, software e datas de um PDF reconstruído. O arquivo nunca sai deste navegador.',
        cta: 'Remover info do arquivo',
      },
      {
        to: '/scrub-image',
        title: 'Remover localização de uma foto',
        body: 'Apague GPS e tags da câmera, recorte para tamanhos comuns de formulários e desfoque rostos ou etiquetas antes de postar ou enviar.',
        cta: 'Abrir estúdio de imagens',
      },
      {
        to: '/compress-video',
        title: 'Reduzir um vídeo para Discord ou e-mail',
        body: 'Comprima MP4 ou MOV abaixo de tetos comuns. A codificação roda aqui; o clip nunca é enviado.',
        cta: 'Abrir ferramenta de vídeo',
      },
    ],
  },
  faqPage: {
    help: 'Ajuda',
    howtoHeading: 'Como o estúdio PDF funciona',
    usecasesHeading: 'Casos de uso comuns',
    faqHeading: 'Perguntas sobre privacidade',
  },
  privacyPage: {
    trust: 'Confiança',
    print: 'Imprimir esta página',
    moreFaq: 'Mais detalhes nas',
    orStart: ', ou comece com um',
    leasePacket: 'pacote de aluguel',
  },
  steps: {
    add: 'Adicionar arquivos',
    addShort: 'Adicionar',
    redact: 'Organizar e tapar',
    redactShort: 'Tapar',
    export: 'Limpar e exportar',
    exportShort: 'Exportar',
  },
  dropzone: {
    whatPreparing: 'O que você está preparando?',
    presetsFallback: 'Esses ajustes são sensatos. Você pode mudar cada opção antes de baixar.',
    example: 'Exemplo:',
    exampleFlow: 'PDF do banco + foto do documento → tapar números de conta → baixar abaixo de 2 MB',
    dropHere: 'Solte PDFs ou imagens aqui',
    dropNow: 'Solte para abrir no seu navegador',
    reading: 'Lendo arquivos localmente…',
    buildingSample: 'Gerando PDF de exemplo…',
    hint: 'Misture extratos bancários em PDF com fotos do celular de documentos. As fotos viram páginas PDF e as tags de localização são removidas. Nada sai deste dispositivo.',
    privacyPill: 'Processado na memória do navegador: sem servidor, sem uploads, sem rastreamento',
    trySample: 'Experimentar com um PDF de exemplo',
  },
  pdfStudio: {
    continueWith: 'Continuar com',
    page: 'página carregada',
    pages: 'páginas carregadas',
    blackoutsStick: 'Tarjas que ficam de verdade',
    blackoutsStickBody:
      'As caixas são gravadas na página, não apenas sobrepostas. O texto por baixo some, não só fica coberto.',
    whoCreated: 'Quem-criou-isto removido',
    whoCreatedBody:
      'Autor, nome do software e datas são limpos de um PDF recém-criado. Nada é enviado para isso.',
    buildPacket: 'Montar um pacote',
    buildPacketBody:
      'Una PDFs e fotos do celular, encontre automaticamente números de conta e CPF, e baixe um PDF limpo ou um ZIP de imagens.',
    questions: 'Dúvidas?',
    questionsBody: 'Veja as perguntas frequentes sobre redação, compressão e imagem para PDF.',
    arrangeTitle: 'Organizar e tapar',
    arrangeLead: 'Toque em uma página para tapar detalhes sensíveis. Arraste os cards ou use as setas para reordenar.',
    addFiles: 'Adicionar arquivos',
    adding: 'Adicionando…',
    blackoutPii: 'Tapar dados pessoais detectados',
    scanning: 'Analisando…',
    undoLast: 'Desfazer última caixa',
    clearAll: 'Limpar todas as tarjas',
    startOver: 'Começar de novo',
    continueExport: 'Continuar para exportar',
    exportTitle: 'Limpar e exportar',
    exportLead: 'Revise o que será removido, escolha quão permanentes são as tarjas e baixe.',
    backToPages: 'Voltar às páginas',
    noPages: 'Não há páginas para exportar. Volte e adicione um PDF.',
    redact: 'Tapar',
  },
  export: {
    settings: 'Configurações de exportação',
    quickStart: 'Início rápido',
    makePermanent: 'Tornar as tarjas permanentes',
    everyPage: 'Todas as páginas (máxima privacidade)',
    everyPageBody:
      'Transforma cada página em uma imagem. O texto tapado não pode ser copiado nem recuperado. Ideal para extratos bancários.',
    onlyBoxed: 'Só páginas com caixas pretas',
    onlyBoxedBody: 'Páginas sem caixas mantêm texto selecionável (bom para currículos e portais de emprego).',
    removeWho: 'Remover quem criou este arquivo',
    removeWhoOn: 'Recomendado. Limpa autor, nome do software, títulos e datas ocultos no PDF.',
    removeWhoOff: 'Desligado. Mantém autor, nome do software, títulos e datas do primeiro arquivo do pacote.',
    sizeClarity: 'Tamanho vs nitidez',
    portalLimit: 'Ficar abaixo do limite de upload do portal',
    portalLimitBody:
      'Se o arquivo ainda estiver grande demais, o LocalScrub tenta uma qualidade menor e pergunta antes de qualquer coisa agressiva.',
    maxSize: 'Tamanho máximo',
    scrubDownload: 'Limpar e baixar PDF',
    scrubbing: 'Limpando localmente…',
    stillOnDevice: 'Ainda no seu dispositivo',
    stepOf: 'passo {current} de {total}',
    safeClose: 'Concluído neste dispositivo. Pode fechar esta aba com segurança.',
    willUploadYes: 'Vai caber no upload? Sim para um teto de {limit} — o arquivo tem {size}.',
    willUploadNo: 'Vai caber no upload? Provavelmente não — {size} está acima de {limit}.',
    pngZip: 'ZIP PNG',
    jpegZip: 'ZIP JPEG',
    imageZipHint:
      'Exportações ZIP de imagens gravam as redações como páginas em alta resolução para portais que rejeitam PDF.',
    runsLocal: 'Roda inteiramente nesta aba. Seus arquivos nunca tocam uma rede.',
  },
  image: {
    crumb: 'Imagens',
    openPhoto: 'Abrir uma foto',
    download: 'Baixar imagem limpa',
    scrubbing: 'Limpando…',
  },
  video: {
    crumb: 'Vídeo',
    drop: 'Solte um vídeo ou clique para procurar',
    compress: 'Comprimir localmente',
  },
  related: 'Tarefas relacionadas',
  tips: {
    pdfHeading: 'Três passos para um PDF limpo',
    imageHeading: 'Três passos para uma foto limpa',
    videoHeading: 'Três passos para um vídeo menor',
    neverLeave: 'Os arquivos nunca saem desta aba. Nada é enviado a um servidor.',
    gotIt: 'Entendi, ocultar esta dica',
    pdf: [
      {
        title: 'Adicione seus arquivos',
        body: 'Solte PDFs e fotos do celular nesta aba. O modo Auditoria sinaliza tarjas falsas, nomes ocultos e scripts. Nada é enviado.',
      },
      {
        title: 'Tape detalhes privados',
        body: 'Detecte automaticamente CPF, cartões, e-mails e telefones, ou desenhe caixas à mão. As tarjas são gravadas na página para o texto por baixo sumir.',
      },
      {
        title: 'Baixe uma cópia limpa',
        body: 'Revise quem criou o arquivo e baixe um PDF limpo ou um ZIP de imagens de página para portais que rejeitam PDF.',
      },
    ],
    image: [
      {
        title: 'Abra uma foto',
        body: 'Escolha um JPG, PNG ou WebP do seu dispositivo. Ele fica nesta aba.',
      },
      {
        title: 'Desfoque, recorte, redimensione',
        body: 'Desfoque áreas privadas, recorte para tamanhos de passaporte ou quadrados e, se quiser, mire em uma meta leve de tamanho de arquivo.',
      },
      {
        title: 'Baixe',
        body: 'Salve uma nova imagem sem GPS e tags da câmera. Pode fechar a aba depois com segurança.',
      },
    ],
    video: [
      {
        title: 'Escolha um clip',
        body: 'Solte um MP4, MOV ou arquivo semelhante. Ele nunca sai do seu navegador.',
      },
      {
        title: 'Escolha um teto de tamanho',
        body: 'Discord, e-mail ou um limite personalizado em MB. Na primeira visita o codificador é baixado uma vez.',
      },
      {
        title: 'Comprima e salve',
        body: 'Aguarde a codificação local e baixe o arquivo menor.',
      },
    ],
  },
  faqs: [
    {
      q: 'O LocalScrub envia meu PDF?',
      a: 'Não. Cada operação roda no seu navegador com pdf.js e pdf-lib. Depois que a página carregou, você pode desconectar da internet e continuar trabalhando com PDFs e imagens.',
    },
    {
      q: 'O que é o modo Auditoria?',
      a: 'Depois de adicionar um PDF, o modo Auditoria faz uma checagem local rápida de nomes de autor ocultos, versões antigas, scripts ou anexos embutidos, e caixas pretas que ainda cobrem texto selecionável. Explica por que limpar ajuda; não envia o arquivo.',
    },
    {
      q: 'Como redigir um extrato bancário offline?',
      a: 'Abra o estúdio PDF, solte o extrato, clique na página e arraste caixas pretas sobre CPF ou números de conta. Na exportação, escolha Todas as páginas (máxima privacidade) para que o texto tapado não possa ser selecionado nem recuperado.',
    },
    {
      q: 'Como remover metadados de autor do PDF de graça?',
      a: 'Deixe Remover quem criou este arquivo ligado (padrão) ao exportar. O LocalScrub reconstrói o documento e limpa título, autor, nome do software e datas. O producer fica como LocalScrub.',
    },
    {
      q: 'Posso achatar um PDF para que o texto não possa ser copiado?',
      a: 'Sim. Escolha Todas as páginas (máxima privacidade) em Tornar as tarjas permanentes. Cada página vira uma imagem, então texto selecionável e camadas ocultas não sobrevivem no download.',
    },
    {
      q: 'Como comprimir um PDF abaixo de 2 MB para um portal?',
      a: 'Escolha o início rápido Abaixo do limite do portal, ou ative Ficar abaixo do limite de upload do portal e defina seu teto (padrão 2 MB). O LocalScrub tenta qualidades menores e avisa com uma prévia antes de qualquer coisa agressiva.',
    },
    {
      q: 'A redação é permanente?',
      a: 'Sim em páginas achatadas. As caixas são desenhadas como pixels pretos sólidos em um canvas de alta DPI e depois embutidas como imagens JPEG de página. O texto sob uma caixa não fica como camada selecionável oculta.',
    },
    {
      q: 'Funciona no celular?',
      a: 'Sim. O fluxo é responsivo. Para pacotes grandes, um navegador de desktop costuma terminar a exportação mais rápido porque rasterizar páginas exige muita CPU.',
    },
    {
      q: 'O LocalScrub pode detectar dados pessoais automaticamente?',
      a: 'Sim. Use Detectar dados pessoais em uma página ou Tapar dados pessoais detectados no passo de organizar. O LocalScrub varre a camada de texto do PDF em busca de CPF, cartões, e-mails e telefones, e adiciona caixas para você revisar.',
    },
    {
      q: 'Posso exportar páginas como imagens?',
      a: 'Sim. No passo de exportação, escolha ZIP PNG ou ZIP JPEG. As páginas limpas são renderizadas em alta resolução e empacotadas localmente para portais que rejeitam upload de PDF.',
    },
    {
      q: 'Posso converter fotos JPG ou PNG em PDF offline?',
      a: 'Sim. Solte arquivos JPG, PNG ou WebP junto com PDFs. O LocalScrub recodifica cada imagem (o que remove GPS e tags da câmera), a envolve como página PDF e permite mesclar no mesmo pacote.',
    },
    {
      q: 'Posso redimensionar fotos para passaporte ou visto?',
      a: 'Sim. No estúdio de imagens, escolha um tamanho predefinido, recorte com proporção travada, opcionalmente defina uma meta leve de tamanho e baixe. Sempre confirme o guia oficial antes de enviar.',
    },
    {
      q: 'A compressão de vídeo envia meu arquivo?',
      a: 'Não. A codificação roda no seu navegador. O binário do codificador é baixado de um CDN na primeira vez que você usa essa página; seu vídeo fica local.',
    },
  ],
  routes: {
    home: {
      title: 'Redija extratos bancários e limpe fotos no seu navegador | LocalScrub',
      description:
        'Tape PDFs, remova GPS das fotos, recorte para tamanhos de passaporte e reduza vídeo localmente. Ferramentas grátis no navegador com zero uploads.',
      h1: 'Ferramentas de privacidade que nunca enviam seus arquivos.',
      lead: 'O LocalScrub redige PDFs, remove GPS das fotos e comprime vídeo inteiramente no seu navegador. Feche a aba e nada permanece em um servidor, porque nada foi enviado.',
    },
    faq: {
      title: 'Como redigir um PDF offline? Perguntas do LocalScrub',
      description:
        'Respostas sobre redação de PDF sem upload, limpeza de metadados, imagem para PDF, remoção de tags de localização, tamanhos de foto de passaporte e compressão local de vídeo.',
      h1: 'Perguntas frequentes',
      lead: 'Como o LocalScrub mantém os arquivos no seu dispositivo, como funcionam a redação e a compressão, e o que as ferramentas de imagem e vídeo podem fazer.',
    },
    privacy: {
      title: 'Como o LocalScrub protege a privacidade — zero uploads explicado',
      description:
        'Um guia curto e imprimível: o LocalScrub nunca envia seus PDFs, fotos ou vídeos. O processamento fica na aba do navegador.',
      h1: 'Como o LocalScrub protege a privacidade',
      lead: 'Uma explicação de uma página para imprimir ou compartilhar: os arquivos ficam no seu navegador, as tarjas destroem o texto e fechar a aba não deixa nada em um servidor do LocalScrub.',
    },
    pdf: {
      title: 'Redija extratos bancários offline no seu navegador | LocalScrub',
      description:
        'Tape PDFs, converta fotos em PDF sem tags de localização, comprima abaixo dos limites do portal e exporte imagens de página em ZIP. Grátis, offline, zero uploads.',
      h1: 'Redija, comprima e monte pacotes PDF sem enviá-los a lugar nenhum.',
      lead: 'Tape números de conta, solte fotos do celular de documentos ao lado de extratos bancários (localização apagada), comprima para portais rígidos ou exporte páginas limpas como PNG/JPEG. Tudo fica nesta aba do navegador.',
    },
    redact: {
      title: 'Tape texto sensível em um PDF offline | LocalScrub',
      description:
        'Tape permanentemente texto sensível em um PDF offline. As caixas são gravadas em pixels para que o texto original não possa ser copiado. Sem uploads.',
      h1: 'Redija um PDF offline no seu navegador.',
      lead: 'Desenhe caixas pretas sobre CPF, números de conta e endereços. O LocalScrub as grava na imagem da página para o texto por baixo sumir, não só ficar coberto.',
    },
    apartment: {
      title: 'Prepare um pacote PDF de aluguel ou empréstimo offline | LocalScrub',
      description:
        'Una extratos bancários com fotos do celular de documentos em um único pacote. Tape dados pessoais, remova localização e info de autor do PDF, torne as tarjas permanentes e comprima offline para portais de aluguel.',
      h1: 'Limpador de PDF para candidatura de apartamento.',
      lead: 'Feito para portais de aluguel e pacotes de empréstimo: solte extratos PDF mais fotos JPG/PNG de documentos (localização removida), tape linhas sensíveis, torne as tarjas permanentes e comprima para o pacote caber nos limites de upload sem vazar detalhes privados.',
    },
    resume: {
      title: 'Limpe metadados do currículo PDF para portais de emprego | LocalScrub',
      description:
        'Remova rastros de autor e software do seu currículo em PDF mantendo o texto selecionável para sistemas ATS. Grátis e offline.',
      h1: 'Limpeza de privacidade do currículo para PDFs compatíveis com ATS.',
      lead: 'Remova quem criou o arquivo do seu currículo deixando páginas sem caixas pretas como texto selecionável para que sistemas de rastreamento de candidatos ainda possam lê-las.',
    },
    metadata: {
      title: 'Remova quem criou um PDF de graça e offline | LocalScrub',
      description:
        'Remova autor, nome do software e datas do PDF no seu navegador. Limpador de metadados grátis, sem uploads e sem conta.',
      h1: 'Remova metadados de autor do PDF de graça.',
      lead: 'Limpe título, autor, nome do software e datas de um PDF recém-reconstruído. Nada é enviado; a limpeza roda inteiramente no seu dispositivo.',
    },
    compressPdf: {
      title: 'Reduza um PDF abaixo de 2 MB para portais offline | LocalScrub',
      description:
        'Comprima um PDF para caber em limites rígidos de upload (padrão 2 MB). Inclua páginas de foto, meta de tamanho personalizada, avisos de qualidade, zero uploads.',
      h1: 'Comprima um PDF abaixo do limite de tamanho do portal.',
      lead: 'Busque um teto de upload personalizado (padrão 2 MB) com qualidades menores. Adicione fotos do celular como páginas PDF se precisar; depois o LocalScrub avisa antes da qualidade cair demais e mostra uma prévia para você decidir se continua.',
    },
    scrubImage: {
      title: 'Remova o GPS de uma foto offline | LocalScrub',
      description:
        'Remova GPS e tags da câmera, recorte para tamanhos de pixel de passaporte ou visto, trave a proporção, desfoque detalhes privados e atinja metas leves de tamanho. Zero uploads.',
      h1: 'Apague metadados da foto, recorte no tamanho e desfoque detalhes privados offline.',
      lead: 'Solte um JPG, PNG ou WebP para inspecionar GPS e tags da câmera, recorte para tamanhos comuns de passaporte ou quadrados com DPI, desfoque rostos ou etiquetas e baixe uma imagem limpa que nunca saiu deste dispositivo. Os tamanhos predefinidos seguem regras comuns; sempre confirme o guia oficial antes de enviar.',
    },
    compressVideo: {
      title: 'Reduza um vídeo para Discord ou e-mail offline | LocalScrub',
      description:
        'Reduza arquivos MP4 e MOV abaixo dos limites do Discord (10 MB) ou do e-mail (25 MB) no seu navegador. Os vídeos nunca são enviados.',
      h1: 'Comprima vídeo localmente sob os limites do Discord e do e-mail.',
      lead: 'No primeiro uso esta página baixa um motor FFmpeg WebAssembly e depois reduz clips .mp4 ou .mov para Discord, e-mail ou um teto personalizado. Seu vídeo nunca sai do navegador.',
    },
  },
}

export default pt
