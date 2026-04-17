import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllToolPages, getToolPageBySlug } from '@/lib/seo-pages';
import { generateSeo } from '@/lib/seo';
import Navbar from '@/components/landing/Navbar';
import LandingFooter from '@/components/landing/LandingFooter';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllToolPages().map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = getToolPageBySlug(params.slug);
  if (!page) return {};
  return generateSeo({
    title: page.title,
    description: page.description,
    path: `/tools/${page.slug}`,
  });
}

export default function ToolPage({ params }: Props) {
  const page = getToolPageBySlug(params.slug);
  if (!page) notFound();

  const related = getAllToolPages()
    .filter((p) => p.slug !== page.slug && (p.format === page.format || p.useCase === page.useCase))
    .slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: page.title,
    description: page.description,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <div className="max-w-3xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-purple-400 transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-purple-400 transition-colors">Herramientas</Link>
            <span>/</span>
            <span className="text-gray-400 truncate">{page.format} {page.useCase}</span>
          </nav>

          {/* Header */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {page.h1}
          </h1>

          {/* Intro */}
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">
            {page.intro}
          </p>

          {/* CTA */}
          <div className="glass-card p-6 mb-12 text-center">
            <Link
              href="/app"
              className="glow-btn inline-block px-8 py-3 text-sm rounded-xl"
            >
              {page.h1} Ahora - Gratis
            </Link>
          </div>

          {/* Steps */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Como {page.useCase === 'fotogramas' ? 'extraer' : 'crear'} {page.useCase} de {page.format}
            </h2>
            <ol className="space-y-4">
              {page.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-sm font-bold text-purple-400">
                    {i + 1}
                  </span>
                  <p className="text-gray-300 pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Tips */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Consejos
            </h2>
            <ul className="space-y-3">
              {page.tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-gray-400">
                  <span className="text-purple-400 mt-0.5">&#10003;</span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* Specs */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Especificaciones
            </h2>
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['Formato de entrada', page.format],
                    ['Formatos de salida', 'PNG, JPEG'],
                    ['FPS disponibles', '1, 2, 5, 10, 15, 24, 30'],
                    ['Procesamiento', '100% local (navegador)'],
                    ['Coste', 'Gratuito'],
                    ['Registro', 'No requerido'],
                    ['Limite de tamano', 'Sin limite'],
                  ].map(([key, value]) => (
                    <tr key={key} className="border-b border-purple-500/10 last:border-0">
                      <td className="px-6 py-3 text-gray-400 font-medium">{key}</td>
                      <td className="px-6 py-3 text-white">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Preguntas Frecuentes
            </h2>
            <div className="space-y-4">
              {page.faq.map((item, i) => (
                <details
                  key={i}
                  className="glass-card p-5 group"
                >
                  <summary className="cursor-pointer text-white font-medium list-none flex items-center justify-between">
                    {item.question}
                    <span className="text-purple-400 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA bottom */}
          <div className="glass-card p-8 text-center mb-12">
            <h3 className="text-xl font-bold text-white mb-3">
              Empieza a Extraer Fotogramas
            </h3>
            <p className="text-gray-400 mb-4">
              Sin registro, sin limites, sin coste. Tu video nunca sale de tu navegador.
            </p>
            <Link
              href="/app"
              className="glow-btn inline-block px-6 py-3 text-sm rounded-xl"
            >
              Usar Herramienta Gratis
            </Link>
          </div>

          {/* Related tools */}
          {related.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">
                Herramientas Relacionadas
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="glass-card glass-card-hover p-4"
                  >
                    <h3 className="text-sm font-semibold text-white mb-1">
                      {tool.h1}
                    </h3>
                    <p className="text-xs text-gray-500">{tool.format}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <LandingFooter />
    </>
  );
}
