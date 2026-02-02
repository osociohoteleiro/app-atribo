'use client';

import { Menu, Search, Bell } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
      <button className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors">
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      <Link href="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
            <path d="M12 2L2 19h20L12 2zm0 4l6.5 11h-13L12 6z"/>
          </svg>
        </div>
        <span className="text-xl font-bold text-gray-800">TRIBO</span>
      </Link>

      <div className="flex items-center gap-1">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Search className="w-6 h-6 text-gray-700" />
        </button>
        <button className="p-2 -mr-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Bell className="w-6 h-6 text-gray-700" />
          <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
            1
          </span>
        </button>
      </div>
    </header>
  );
}
