'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Plus, Image as ImageIcon } from 'lucide-react';
import { comunidadePosts } from '@/lib/data';

const categorias = ['Popular', 'Resultados', 'Motivação', 'Dúvidas'];

export default function ComunidadePage() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Popular');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tabs de Categorias */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex gap-2 overflow-x-auto">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              onClick={() => setCategoriaAtiva(categoria)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                categoriaAtiva === categoria
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>
      </div>

      {/* Feed de Posts */}
      <div className="p-4 space-y-4">
        {comunidadePosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            {/* Header do Post */}
            <div className="flex items-center gap-3 p-4">
              <img
                src={post.usuario.avatar}
                alt={post.usuario.nome}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{post.usuario.nome}</h3>
                <p className="text-xs text-gray-500">{post.tempo}</p>
              </div>
            </div>

            {/* Conteúdo do Post */}
            <div className="px-4 pb-3">
              <p className="text-gray-700 text-sm leading-relaxed">{post.texto}</p>
            </div>

            {/* Imagem do Post (se houver) */}
            {post.imagem && (
              <img
                src={post.imagem}
                alt="Post"
                className="w-full aspect-video object-cover"
              />
            )}

            {/* Ações do Post */}
            <div className="flex items-center gap-6 p-4 border-t border-gray-100">
              <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comentarios}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* FAB - Criar Post */}
      <button className="fixed bottom-24 right-4 w-14 h-14 bg-gray-900 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
