import { Settings, ChevronRight, CreditCard, Bell, HelpCircle, LogOut } from 'lucide-react';
import { perfilUsuario } from '@/lib/data';

export default function PerfilPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header do Perfil */}
      <div className="bg-white p-6 text-center border-b border-gray-100">
        <img
          src={perfilUsuario.avatar}
          alt={perfilUsuario.nome}
          className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-lg"
        />
        <h1 className="text-xl font-bold text-gray-900">{perfilUsuario.nome}</h1>
        <p className="text-sm text-gray-500 mt-1">{perfilUsuario.email}</p>
        <span className="inline-flex mt-3 px-4 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full">
          {perfilUsuario.plano}
        </span>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-3 gap-4 p-4 bg-white border-b border-gray-100">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">
            {perfilUsuario.estatisticas.conteudosConcluidos}
          </p>
          <p className="text-xs text-gray-500">Concluídos</p>
        </div>
        <div className="text-center border-x border-gray-200">
          <p className="text-2xl font-bold text-gray-900">
            {perfilUsuario.estatisticas.diasAtivos}
          </p>
          <p className="text-xs text-gray-500">Dias ativos</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">
            {perfilUsuario.estatisticas.sequencia}
          </p>
          <p className="text-xs text-gray-500">Sequência</p>
        </div>
      </div>

      {/* Badges */}
      <div className="p-4 bg-white border-b border-gray-100">
        <h2 className="font-semibold text-gray-900 mb-3">Conquistas</h2>
        <div className="flex gap-3">
          {perfilUsuario.badges.map((badge) => (
            <div
              key={badge.id}
              className="flex flex-col items-center gap-1 p-3 bg-gray-50 rounded-xl"
            >
              <span className="text-2xl">{badge.icone}</span>
              <span className="text-xs text-gray-600 text-center">{badge.nome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu de Configurações */}
      <div className="p-4 space-y-2">
        <h2 className="font-semibold text-gray-900 mb-3">Configurações</h2>

        <button className="w-full flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="flex-1 text-left text-gray-900">Notificações</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
          <CreditCard className="w-5 h-5 text-gray-600" />
          <span className="flex-1 text-left text-gray-900">Assinatura</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
          <Settings className="w-5 h-5 text-gray-600" />
          <span className="flex-1 text-left text-gray-900">Conta</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
          <HelpCircle className="w-5 h-5 text-gray-600" />
          <span className="flex-1 text-left text-gray-900">Ajuda</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 mt-4">
          <LogOut className="w-5 h-5 text-red-500" />
          <span className="flex-1 text-left text-red-500">Sair</span>
        </button>
      </div>

      {/* Membro desde */}
      <p className="text-center text-xs text-gray-400 py-4">
        Membro desde {perfilUsuario.membroDesde}
      </p>
    </div>
  );
}
