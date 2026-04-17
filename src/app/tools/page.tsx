import Link from 'next/link';
import { generateSeo } from '@/lib/seo';
import { getAllToolPages } from '@/lib/seo-pages';
import Navbar from '@/components/landing/Navbar';
import LandingFooter from '@/components/landing/LandingFooter';

export const metadata = generateSeo({
  title: 'Herramientas de Video - Todos los Formatos y Usos',
  description:
    'Herramientas gratuitas para extraer fotogramas, crear thumbnails, storyboards y mas desde cualquier formato de video.',
  path: '/tools',
});

export default function ToolsIndex() {
  const pages = getAllToolPages();

  // Group by format
  const byFormat: Record<string, typeof pages> = {};
  for (const page of pages) {
    if (!byFormat[page.format]) byFormat[page.format] = [];
    byFormat[page.format].push(page);
  }

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Herramientas de Video
          </h1>
          <p className="text-gray-400 text-lg mb-12">
            Extrae fotogramas, crea thumbnails, storyboards y mas desde
            cualquier formato de video. Todo gratis y en tu navegador.
          </p>

          {Object.entries(byFormat).map(([format, formatPages]) => (
            <section key={format} className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">
                {format}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {formatPages.map((page) => (
                  <Link
                    key={page.slug}
                    href={`/tools/${page.slug}`}
                    className="glass-card glass-card-hover p-5"
                  >
                    <h3 className="text-sm font-semibold text-white mb-2">
                      {page.h1}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2">
                      {page.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <LandingFooter />
    </>
  );
}
