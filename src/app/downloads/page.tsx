import { Play, Trash2, Clock } from 'lucide-react';
import { downloads } from '@/lib/data';

const pilarCores: Record<string, string> = {
  fitness: '#3B82F6',
  emocional: '#8B5CF6',
  espiritual: '#10B981',
  marketing: '#EAB308',
};

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header da página */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Downloads</h1>
        <p className="text-sm text-gray-500 mt-1">
          {downloads.length} de 8 conteúdos baixados
        </p>
        {/* Barra de uso */}
        <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gray-900 rounded-full"
            style={{ width: `${(downloads.length / 8) * 100}%` }}
          />
        </div>
      </div>

      {/* Lista de Downloads */}
      {downloads.length > 0 ? (
        <div className="space-y-3">
          {downloads.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: pilarCores[item.pilar] }}
                >
                  <Play className="w-5 h-5 text-white" fill="white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {item.titulo}
                  </h3>
                  <p className="text-sm text-gray-500 capitalize">{item.pilar}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span>{item.tamanho}</span>
                    <span>Baixado {item.baixadoEm}</span>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Expiração */}
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                <Clock className="w-4 h-4 text-orange-500" />
                <span className="text-xs text-orange-500">
                  Expira em {item.expiraEm}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">
            Nenhum download ainda
          </h3>
          <p className="text-sm text-gray-500">
            Baixe conteúdos para assistir offline
          </p>
        </div>
      )}
    </div>
  );
}
