import Link from 'next/link';
import { ArrowLeft, Heart, Share2, Download, Play, Lock } from 'lucide-react';

export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
  ];
}

export default async function ConteudoPage() {
  // Dados mockados para a página de conteúdo
  const conteudo = {
    id: '1',
    titulo: 'Treino Iniciante - Corpo Inteiro',
    descricao: 'Neste treino você vai trabalhar todos os grupos musculares com exercícios simples e eficientes. Ideal para quem está começando ou retomando a atividade física.',
    duracao: '25 min',
    instrutor: 'Leyla Arrais',
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop',
    pilar: 'fitness',
    premium: false,
  };

  const aulasRelacionadas = [
    { id: '2', titulo: 'Treino Intermediário - Upper Body', duracao: '30 min', premium: true },
    { id: '3', titulo: 'Treino Avançado - HIIT', duracao: '20 min', premium: true },
    { id: '4', titulo: 'Alongamento Matinal', duracao: '15 min', premium: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Player de Vídeo (Mockup) */}
      <div className="relative bg-black aspect-video">
        <img
          src={conteudo.thumbnail}
          alt={conteudo.titulo}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <Play className="w-8 h-8 text-gray-800 ml-1" fill="currentColor" />
          </button>
        </div>

        {/* Navegação sobre o vídeo */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <Link
            href="/pilar/fitness"
            className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </Link>
        </div>

        {/* Barra de progresso */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
          <div className="h-full w-1/3 bg-white rounded-full" />
        </div>
      </div>

      {/* Informações do Conteúdo */}
      <div className="p-4 bg-white">
        <h1 className="text-xl font-bold text-gray-900 mb-2">
          {conteudo.titulo}
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <span>{conteudo.duracao}</span>
          <span>por {conteudo.instrutor}</span>
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center gap-3 mb-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors">
            <Play className="w-5 h-5" />
            Assistir
          </button>
          <button className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <Download className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <Heart className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">
          {conteudo.descricao}
        </p>
      </div>

      {/* Aulas Relacionadas */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Próximas aulas
        </h2>
        <div className="space-y-3">
          {aulasRelacionadas.map((aula, index) => (
            <Link
              key={aula.id}
              href={`/conteudo/${aula.id}`}
              className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                {index + 2}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-gray-900">{aula.titulo}</h3>
                  {aula.premium && (
                    <Lock className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <p className="text-sm text-gray-500">{aula.duracao}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
