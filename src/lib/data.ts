export const pilares = [
  {
    id: 'fitness',
    nome: 'FITNESS',
    descricao: 'Corpo disciplinado, energia, constância',
    cor: '#3B82F6',
    imagem: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop',
  },
  {
    id: 'emocional',
    nome: 'EMOCIONAL',
    descricao: 'Cura, clareza emocional, identidade',
    cor: '#8B5CF6',
    imagem: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=400&fit=crop',
  },
  {
    id: 'espiritual',
    nome: 'ESPIRITUAL',
    descricao: 'Alinhamento espiritual + prática',
    cor: '#10B981',
    imagem: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop',
  },
  {
    id: 'marketing',
    nome: 'MARKETING DIGITAL',
    descricao: 'Renda, execução, crescimento real',
    cor: '#EAB308',
    imagem: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop',
  },
];

export const conteudosRecomendados = [
  {
    id: '1',
    titulo: 'Treino Iniciante',
    subtitulo: '',
    pilar: 'fitness',
    premium: true,
    imagem: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&h=200&fit=crop',
    duracao: '25 min',
  },
  {
    id: '2',
    titulo: 'Primeiro Passo',
    subtitulo: 'para Vender Online',
    pilar: 'marketing',
    premium: true,
    imagem: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=200&fit=crop',
    duracao: '18 min',
  },
  {
    id: '3',
    titulo: 'Meditação Guiada',
    subtitulo: 'para Ansiedade',
    pilar: 'emocional',
    premium: false,
    imagem: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=300&h=200&fit=crop',
    duracao: '12 min',
  },
  {
    id: '4',
    titulo: 'Devocional',
    subtitulo: 'Manhã de Gratidão',
    pilar: 'espiritual',
    premium: true,
    imagem: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
    duracao: '10 min',
  },
];

export const liveBanner = {
  tipo: 'Live',
  titulo: 'Live: Destrave Sua Vida em 90 Dias',
  data: '05 de Maio, às 20:00',
  local: 'Leyla Arrais',
  imagem: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop',
};

export const conteudosPilar = {
  fitness: [
    { id: '1', titulo: 'Treino Iniciante - Corpo Inteiro', duracao: '25 min', premium: false, progresso: 100 },
    { id: '2', titulo: 'Treino Intermediário - Upper Body', duracao: '30 min', premium: true, progresso: 45 },
    { id: '3', titulo: 'Treino Avançado - HIIT', duracao: '20 min', premium: true, progresso: 0 },
    { id: '4', titulo: 'Alongamento Matinal', duracao: '15 min', premium: false, progresso: 0 },
    { id: '5', titulo: 'Desafio 7 Dias - Core', duracao: '7 aulas', premium: true, progresso: 0 },
  ],
  emocional: [
    { id: '1', titulo: 'Entendendo a Ansiedade', duracao: '18 min', premium: false, progresso: 100 },
    { id: '2', titulo: 'Autossabotagem - Como Vencer', duracao: '22 min', premium: true, progresso: 0 },
    { id: '3', titulo: 'Autoestima na Prática', duracao: '20 min', premium: true, progresso: 0 },
    { id: '4', titulo: 'Relacionamentos Saudáveis', duracao: '25 min', premium: true, progresso: 0 },
  ],
  espiritual: [
    { id: '1', titulo: 'Devocional - Começando o Dia', duracao: '10 min', premium: false, progresso: 100 },
    { id: '2', titulo: 'Oração Guiada - Paz Interior', duracao: '15 min', premium: true, progresso: 60 },
    { id: '3', titulo: 'Jornada 21 Dias - Fé', duracao: '21 aulas', premium: true, progresso: 0 },
    { id: '4', titulo: 'Palavra da Semana', duracao: '8 min', premium: false, progresso: 0 },
  ],
  marketing: [
    { id: '1', titulo: 'Primeiro Passo para Vender Online', duracao: '18 min', premium: false, progresso: 100 },
    { id: '2', titulo: 'Instagram - Estratégia Completa', duracao: '45 min', premium: true, progresso: 30 },
    { id: '3', titulo: 'Criando seu Produto Digital', duracao: '35 min', premium: true, progresso: 0 },
    { id: '4', titulo: 'Tráfego Pago - Básico ao Avançado', duracao: '50 min', premium: true, progresso: 0 },
    { id: '5', titulo: 'Copywriting que Vende', duracao: '28 min', premium: true, progresso: 0 },
  ],
};

export const comunidadePosts = [
  {
    id: '1',
    usuario: {
      nome: 'Maria Silva',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    texto: 'Acabei de completar meu primeiro desafio de 7 dias! Estou muito feliz com os resultados. A comunidade TRIBO mudou minha vida!',
    imagem: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop',
    likes: 47,
    comentarios: 12,
    tempo: '2h',
    categoria: 'resultados',
  },
  {
    id: '2',
    usuario: {
      nome: 'João Pedro',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    texto: 'Alguém mais fazendo o desafio espiritual de 21 dias? Estou no dia 5 e já sinto uma diferença enorme na minha paz interior.',
    imagem: null,
    likes: 23,
    comentarios: 8,
    tempo: '4h',
    categoria: 'motivacao',
  },
  {
    id: '3',
    usuario: {
      nome: 'Ana Costa',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    texto: 'Primeira venda online! Segui exatamente o que a Leyla ensinou no módulo de Marketing Digital. Gratidão!',
    imagem: null,
    likes: 89,
    comentarios: 34,
    tempo: '6h',
    categoria: 'resultados',
  },
];

export const livesAgendadas = [
  {
    id: '1',
    titulo: 'Live: Destrave Sua Vida em 90 Dias',
    data: '05 de Maio, às 20:00',
    host: 'Leyla Arrais',
    imagem: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=200&fit=crop',
    tipo: 'live',
  },
  {
    id: '2',
    titulo: 'Q&A - Tirando Dúvidas sobre Marketing',
    data: '08 de Maio, às 19:00',
    host: 'Leyla Arrais',
    imagem: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=200&fit=crop',
    tipo: 'qa',
  },
];

export const replays = [
  {
    id: '1',
    titulo: 'Como Comecei do Zero',
    data: '28 de Abril',
    duracao: '1h 23min',
    imagem: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=200&fit=crop',
  },
  {
    id: '2',
    titulo: 'Mentalidade de Sucesso',
    data: '21 de Abril',
    duracao: '58min',
    imagem: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop',
  },
];

export const downloads = [
  {
    id: '1',
    titulo: 'Treino Iniciante - Corpo Inteiro',
    pilar: 'fitness',
    tamanho: '125 MB',
    baixadoEm: '2 dias atrás',
    expiraEm: '28 dias',
  },
  {
    id: '2',
    titulo: 'Meditação Guiada - Ansiedade',
    pilar: 'emocional',
    tamanho: '45 MB',
    baixadoEm: '5 dias atrás',
    expiraEm: '25 dias',
  },
];

export const perfilUsuario = {
  nome: 'Camila Santos',
  email: 'camila@email.com',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  plano: 'Premium',
  membroDesde: 'Janeiro 2024',
  estatisticas: {
    conteudosConcluidos: 12,
    diasAtivos: 28,
    sequencia: 7,
  },
  badges: [
    { id: '1', nome: 'Primeiro Acesso', icone: '🎯' },
    { id: '2', nome: '7 Dias Seguidos', icone: '🔥' },
    { id: '3', nome: 'Primeira Aula', icone: '📚' },
  ],
};
