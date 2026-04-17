'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="glass-card border-t-0 rounded-t-none border-x-0 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.35)]">
            <svg className="w-6 h-6" viewBox="0 0 512 512" fill="none">
              <defs>
                <linearGradient id="headerPlay" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <g fill="url(#headerPlay)">
                <path d="M172 148 L172 364 Q172 380 186 372 L340 264 Q354 256 340 248 L186 140 Q172 132 172 148 Z" />
                <rect x="352" y="172" width="22" height="22" rx="3" />
                <rect x="386" y="200" width="18" height="18" rx="3" />
                <rect x="370" y="284" width="16" height="16" rx="2" />
              </g>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">Video to Frame</h1>
            <p className="text-xs text-gray-400">Extractor de Fotogramas</p>
          </div>
        </Link>
        <p className="text-sm text-gray-500 hidden sm:block">
          Procesamiento 100% en tu navegador
        </p>
      </div>
    </header>
  );
}
