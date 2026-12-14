/**
 * Catálogo oficial de aplicativos da plataforma SEMAFIS.
 *
 * Para adicionar um novo aplicativo no futuro:
 * 1. Coloque o arquivo instalador (ex.: .apk) e o ícone em `public/downloads/`.
 * 2. Adicione um novo objeto neste array `APPS_CATALOG`.
 *    Ele aparecerá automaticamente na página `/apps`.
 */
export const APPS_CATALOG = [
  {
    id: 'cosmo-vr',
    name: 'COSMO VR',
    subtitle: 'Exploração Imersiva do Sistema Solar em Realidade Virtual',
    category: 'Astrofísica & VR',
    status: 'available', // 'available' | 'beta' | 'coming-soon'
    featured: false,
    releaseType: 'new', // 'new' | 'update'
    releaseLabel: 'v0.1.0',
    updatedAt: '2026-12-09T18:00:00-03:00',
    updateSummary:
      'Lançamento oficial na SEMAFIS: explore planetas, órbitas e escalas cósmicas em Realidade Virtual 3D diretamente no seu smartphone Android.',
    downloads: 0,
    version: '0.1.0',
    packageName: 'com.cosmovr.astrofisica',
    platform: 'Android (APK)',
    architecture: 'ARM64 (arm64-v8a)',
    engine: 'Unity',
    size: '48,2 MB',
    releaseYear: '2026',
    icon: '/downloads/cosmo-vr-icon.png',
    downloadUrl: '/downloads/COSMO_VR.apk',
    fileName: 'COSMO_VR.apk',
    accentColor: '#38bdf8',
    description:
      'Mergulhe em uma jornada interativa pelo espaço com o COSMO VR. Desenvolvido para aproximar estudantes e entusiastas da Astrofísica e da Física, o aplicativo permite explorar planetas, órbitas e escalas cósmicas em Realidade Virtual diretamente no seu smartphone Android.',
    highlights: [
      'Experiência interativa 3D em Realidade Virtual',
      'Visualização do Sistema Solar, planetas e órbitas',
      'Desenvolvido com foco educacional em Física e Astrofísica',
      'Gratuito e hospedado oficialmente na plataforma SEMAFIS',
    ],
    requirements: [
      'Smartphone Android 9.0 ou superior (arquitetura 64-bit / ARM64)',
      'Aproximadamente 120 MB de espaço livre após a instalação',
      'Permitir instalação de aplicativos de fontes desconhecidas no Android',
    ],
    installSteps: [
      'Clique em "Baixar APK" no seu celular Android (ou escaneie o QR Code pelo celular).',
      'Aguarde a conclusão do download do arquivo COSMO_VR.apk (48,2 MB).',
      'Toque no arquivo baixado na barra de notificações ou no gerenciador de arquivos.',
      'Se o Android solicitar, ative a permissão "Instalar apps desconhecidos" para o navegador.',
      'Toque em "Instalar" e, ao finalizar, abra o COSMO VR e explore o universo!',
    ],
    tags: ['VR', 'Astrofísica', 'Sistema Solar', 'Física', 'Unity', 'Android'],
  },
  {
    id: 'nexo',
    name: 'NEXO',
    subtitle: 'Plataforma Acadêmica IFPI CATCE — Sua vida acadêmica, em um só lugar.',
    category: 'Educação / Física e Acadêmico',
    status: 'available',
    featured: true,
    releaseType: 'update', // 'new' | 'update'
    releaseLabel: 'v1.1.1 • Build 7',
    updatedAt: '2026-12-13T22:46:00-03:00',
    updateSummary:
      'Modal de visualização de livros ampliado e mais confortável, busca por Autor/Título/Assunto corrigida no Pergamum, DeepSeek V4.1 Flash e V4 Pro corrigidos na NEXO IA e aba Conexão (PDFs).',
    downloads: 0,
    version: '1.1.1',
    packageName: 'br.edu.ifpi.catce.biblio',
    platform: 'Android (APK)',
    architecture: 'Universal (ARM64 / ARMv7 / x86)',
    engine: 'React Native / Expo',
    size: '67,8 MB',
    releaseYear: '2026',
    icon: '/downloads/nexo-icon.png',
    downloadUrl: '/downloads/NEXO-v1.1.1.apk',
    fileName: 'NEXO-v1.1.1.apk',
    accentColor: '#0E7A4B',
    description:
      'Plataforma acadêmica oficial desenvolvida para estudantes do IFPI Campus Teresina Central (CATCE). Conecta-se ao Pergamum da Biblioteca Dr. Francisco Montojos, à biblioteca colaborativa de PDFs (Conexão), ao Google Agenda, ao Google Drive, ao PPC do curso e ao tutor inteligente NEXO IA (Gemini & DeepSeek) com suporte a equações analíticas, fotos e áudio.',
    highlights: [
      'Conexão real com o Meu Pergamum e todo o acervo da Biblioteca Campus Central (CATCE)',
      'Aba Conexão: biblioteca colaborativa na nuvem para publicar, organizar por categorias, baixar e ler livros em PDF, artigos, apostilas, listas e TCCs no visualizador integrado',
      'Alertas automáticos de devolução no celular e sincronização com o Google Agenda',
      'Organização de arquivos do curso no Google Drive, atividades e cronograma semanal',
      'Grade curricular do PPC (Licenciatura em Física CATCE já integrado + hospedagem de novos PPCs), livros recomendados, videoaulas e NEXO IA multi-modelo (Gemini & DeepSeek com equações analíticas, foto e áudio)',
    ],
    requirements: [
      'Smartphone Android 7.0 (API 24) ou superior',
      'Aproximadamente 150 MB de espaço livre após a instalação',
      'Permitir instalação de aplicativos de fontes desconhecidas no Android',
    ],
    installSteps: [
      'Clique em "Baixar APK" no seu celular Android (ou escaneie o QR Code pelo celular).',
      'Aguarde a conclusão do download do arquivo NEXO-v1.1.1.apk (67,8 MB).',
      'Toque no arquivo baixado na barra de notificações ou no gerenciador de arquivos.',
      'Se o Android solicitar, ative a permissão "Instalar apps desconhecidos" para o navegador.',
      'Toque em "Instalar" e, ao finalizar, abra o NEXO e conecte sua conta acadêmica!',
    ],
    tags: ['IFPI', 'CATCE', 'Biblioteca', 'Pergamum', 'Conexão', 'PDF', 'Física', 'IA', 'Android'],
  },
];
