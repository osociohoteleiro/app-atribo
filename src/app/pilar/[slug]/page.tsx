import Link from 'next/link';
import { ArrowLeft, Heart, Lock, Play, CheckCircle } from 'lucide-react';
import { pilares, conteudosPilar } from '@/lib/data';

export function generateStaticParams() {
  return pilares.map((pilar) => ({
    slug: pilar.id,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PilarPage({ params }: PageProps) {
  const { slug } = await params;
  const pilar = pilares.find((p) => p.id === slug);
  const conteudos = conteudosPilar[slug as keyof typeof conteudosPilar] || [];

  if (!pilar) {
    return (
      <div className="p-4 text-center">
        <p>Pilar não encontrado</p>
        <Link href="/" className="text-blue-500 underline">
          Voltar ao início
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header do Pilar */}
      <div className="relative">
        <img
          src={pilar.imagem}
          alt={pilar.nome}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Navegação */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <Link
            href="/"
            className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </Link>
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Título do Pilar */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">
            {pilar.nome}
          </h1>
          <p className="text-white/80 text-sm mt-1">{pilar.descricao}</p>
        </div>
      </div>

      {/* Lista de Conteúdos */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {conteudos.length} conteúdos
          </h2>
          <select className="text-sm text-gray-600 bg-transparent border border-gray-300 rounded-lg px-3 py-1.5">
            <option>Todos</option>
            <option>Iniciante</option>
            <option>Intermediário</option>
            <option>Avançado</option>
          </select>
        </div>

        {conteudos.map((conteudo, index) => (
          <Link
            key={conteudo.id}
            href={`/conteudo/${conteudo.id}`}
            className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: pilar.cor }}
            >
              {conteudo.progresso === 100 ? (
                <CheckCircle className="w-6 h-6" />
              ) : (
                <Play className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900 truncate">
                  {conteudo.titulo}
                </h3>
                {conteudo.premium && (
                  <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                )}
              </div>
              <p className="text-sm text-gray-500">{conteudo.duracao}</p>
              {conteudo.progresso > 0 && conteudo.progresso < 100 && (
                <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${conteudo.progresso}%`,
                      backgroundColor: pilar.cor,
                    }}
                  />
                </div>
              )}
            </div>
            <span className="text-sm text-gray-400">
              {index + 1}/{conteudos.length}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
