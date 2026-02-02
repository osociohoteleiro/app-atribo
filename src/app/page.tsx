import Link from 'next/link';
import { Clock, MapPin, Lock } from 'lucide-react';
import { pilares, conteudosRecomendados, liveBanner } from '@/lib/data';

export default function Home() {
  return (
    <div className="px-4 py-4 space-y-6">
      {/* Banner Principal - Live */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <div className="flex">
          <div className="flex-1 p-4 flex flex-col justify-center">
            <span className="inline-flex w-fit px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full mb-3">
              {liveBanner.tipo}
            </span>
            <h2 className="text-lg font-bold text-gray-900 leading-tight mb-3">
              {liveBanner.titulo}
            </h2>
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <Clock className="w-4 h-4" />
              <span>{liveBanner.data}</span>
            </div>
            <button className="mt-3 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors w-fit text-sm">
              LEMBRAR-ME
            </button>
            <div className="flex items-center gap-2 text-gray-500 text-sm mt-3">
              <MapPin className="w-4 h-4" />
              <span>{liveBanner.local}</span>
            </div>
          </div>
          <div className="w-36 relative">
            <img
              src={liveBanner.imagem}
              alt="Live"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        {/* Dots de navegação */}
        <div className="flex justify-center gap-2 pb-3">
          <span className="w-2 h-2 rounded-full bg-gray-800"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
        </div>
      </div>

      {/* Grid dos 4 Pilares */}
      <div className="grid grid-cols-2 gap-3">
        {pilares.map((pilar) => (
          <Link
            key={pilar.id}
            href={`/pilar/${pilar.id}`}
            className="relative aspect-square rounded-2xl overflow-hidden group"
          >
            <img
              src={pilar.imagem}
              alt={pilar.nome}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-bold text-base drop-shadow-lg">
                {pilar.nome}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Conteúdos Recomendados */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Conteúdos Recomendados
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {conteudosRecomendados.slice(0, 4).map((conteudo) => (
            <Link
              key={conteudo.id}
              href={`/conteudo/${conteudo.id}`}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group"
            >
              <img
                src={conteudo.imagem}
                alt={conteudo.titulo}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              {conteudo.premium && (
                <div className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                  <Lock className="w-4 h-4 text-gray-600" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-white font-semibold text-sm leading-tight">
                  {conteudo.titulo}
                </h3>
                {conteudo.subtitulo && (
                  <p className="text-white/80 text-xs mt-0.5">
                    {conteudo.subtitulo}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
