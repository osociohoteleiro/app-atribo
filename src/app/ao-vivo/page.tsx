import { Bell, Play, Clock } from 'lucide-react';
import { livesAgendadas, replays } from '@/lib/data';

export default function AoVivoPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-6">
      {/* Lives Agendadas */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Próximas Lives</h2>
        <div className="space-y-4">
          {livesAgendadas.map((live) => (
            <div
              key={live.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={live.imagem}
                  alt={live.titulo}
                  className="w-full h-40 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                    {live.tipo === 'live' ? 'LIVE' : 'Q&A'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{live.titulo}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <Clock className="w-4 h-4" />
                  <span>{live.data}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors">
                    <Bell className="w-5 h-5" />
                    Lembrar-me
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Replays */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Replays Disponíveis</h2>
        <div className="space-y-3">
          {replays.map((replay) => (
            <div
              key={replay.id}
              className="flex gap-4 bg-white rounded-xl p-3 shadow-sm border border-gray-100"
            >
              <div className="relative w-28 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={replay.imagem}
                  alt={replay.titulo}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="w-8 h-8 text-white" fill="white" />
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  {replay.titulo}
                </h3>
                <p className="text-xs text-gray-500">
                  {replay.data} • {replay.duracao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
