import Link from 'next/link';

const footerLinks = {
  Herramienta: [
    { label: 'Extraer Fotogramas', href: '/app' },
    { label: 'Formatos Soportados', href: '/tools' },
    { label: 'Blog', href: '/blog' },
  ],
  Recursos: [
    { label: 'Guia Completa', href: '/blog/guia-completa-extraer-fotogramas-video' },
    { label: 'PNG vs JPEG', href: '/blog/mejores-formatos-guardar-fotogramas' },
    { label: 'Extraer Frames MP4', href: '/blog/como-extraer-fotogramas-mp4' },
  ],
  Legal: [
    { label: 'Sobre Nosotros', href: '/about' },
    { label: 'Politica de Privacidad', href: '/privacy' },
    { label: 'Terminos de Uso', href: '/terms' },
  ],
};

export default function LandingFooter() {
  return (
    <footer className="relative z-10 border-t border-purple-500/10 bg-[rgba(10,10,15,0.5)] backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold gradient-text">
                Video to Frame
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Herramienta gratuita para extraer fotogramas de cualquier video.
              Procesamiento 100% local.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-purple-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-purple-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Video to Frame. Creado por Rodri.
          </p>
          <p className="text-xs text-gray-600">
            Tus archivos nunca salen de tu navegador.
          </p>
        </div>
      </div>
    </footer>
  );
}
