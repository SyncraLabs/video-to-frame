import { generateSeo } from '@/lib/seo';
import Navbar from '@/components/landing/Navbar';
import LandingFooter from '@/components/landing/LandingFooter';
import Link from 'next/link';

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  'aria-hidden': true,
} as const;

const YoutubeIcon = () => (
  <svg {...iconProps}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1c.3-1.9.5-3.8.5-5.8s-.2-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg {...iconProps}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);
const InstagramIcon = () => (
  <svg {...iconProps}>
    <path d="M12 2.2c3.2 0 3.6 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.25.07 1.62.07 4.81s-.02 3.56-.07 4.81c-.15 3.23-1.66 4.77-4.92 4.92-1.25.06-1.62.07-4.85.07-3.2 0-3.6 0-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.25-.07-1.62-.07-4.81s.02-3.56.07-4.81C2.38 3.96 3.9 2.42 7.15 2.27 8.4 2.22 8.8 2.2 12 2.2zm0-2.2C8.74 0 8.33 0 7.05.07 2.7.27.27 2.69.07 7.05 0 8.33 0 8.74 0 12s0 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 24 8.74 24 12 24s3.67 0 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98C24 15.67 24 15.26 24 12s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67 0 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
  </svg>
);
const ThreadsIcon = () => (
  <svg {...iconProps}>
    <path d="M17.2 11.25c-.08-.04-.17-.07-.25-.11-.15-2.77-1.66-4.35-4.2-4.37h-.03c-1.52 0-2.79.65-3.56 1.83l1.4.96c.58-.88 1.49-1.07 2.16-1.07h.03c.83 0 1.46.24 1.87.72.3.35.5.83.6 1.43-.74-.13-1.54-.17-2.4-.12-2.4.14-3.95 1.54-3.85 3.49.05.99.55 1.84 1.4 2.4.72.47 1.65.7 2.62.65 1.28-.07 2.29-.56 3-1.45.53-.68.87-1.56 1.02-2.66.62.37 1.08.87 1.34 1.47.43 1.02.46 2.7-.9 4.05-1.2 1.2-2.64 1.72-4.82 1.74-2.42-.02-4.26-.8-5.46-2.3-1.13-1.42-1.71-3.47-1.73-6.1.02-2.64.6-4.69 1.73-6.1 1.2-1.51 3.04-2.29 5.46-2.31 2.44.02 4.31.8 5.56 2.32.61.74 1.08 1.68 1.38 2.77l1.63-.44c-.36-1.35-.93-2.5-1.7-3.43C17.2 1 14.94.02 12.04 0h-.01C9.14.02 6.9 1 5.35 2.92 3.96 4.64 3.25 7.03 3.22 10.03v.01c.03 3 .73 5.39 2.13 7.11C6.9 19.08 9.14 20.06 12.03 20.08h.01c2.56-.02 4.37-.69 5.85-2.17 1.95-1.95 1.9-4.38 1.25-5.87-.46-1.07-1.34-1.94-2.5-2.54.1-.08.2-.13.29-.2-.06-.04-.14-.05-.2-.1l.47 2.05zm-4.94 3.2c-1.07.06-2.18-.42-2.24-1.46-.04-.77.55-1.63 2.31-1.73l.47-.01c.63 0 1.21.06 1.75.18-.2 2.5-1.37 2.96-2.29 3.02z" />
  </svg>
);
const XIcon = () => (
  <svg {...iconProps}>
    <path d="M18.24 2.25h3.3l-7.2 8.23L22.8 21.75h-6.62l-5.2-6.8-5.95 6.8H1.72l7.7-8.8L1.2 2.25h6.79l4.7 6.22 5.55-6.22zm-1.16 17.5h1.83L7.03 4.12H5.07l12.01 15.63z" />
  </svg>
);

export const metadata = generateSeo({
  title: 'Sobre Rodri - Creador de Video to Frame',
  description:
    'Hola, soy Rodri (Rodrigo Gonzalez), creador de IA de 19 anos y fundador de Syncra. Conoce la historia detras de Video to Frame y el resto de herramientas del ecosistema.',
  path: '/about',
});

const socials = [
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@rodrigonzalezia',
    Icon: YoutubeIcon,
    primary: true,
    label: 'Sigueme en YouTube',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rodrigonzalezia/',
    Icon: LinkedinIcon,
    label: 'Conecta en LinkedIn',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/rodrigov.ia/',
    Icon: InstagramIcon,
    label: 'Sigueme en Instagram',
  },
  {
    name: 'Threads',
    href: 'https://www.threads.com/@rodrigov.ia',
    Icon: ThreadsIcon,
    label: 'Sigueme en Threads',
  },
  {
    name: 'X / Twitter',
    href: 'https://x.com/matrixlabsia',
    Icon: XIcon,
    label: 'Sigueme en X',
  },
];

export default function AboutPage() {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rodri',
    alternateName: 'Rodrigo Gonzalez',
    jobTitle: 'AI Creator & Founder at Syncra',
    description:
      'Creador de IA de 19 anos. Fundador de Syncra, una agencia de IA que trabaja con grandes empresas. Construye herramientas web potenciadas por IA.',
    url: 'https://www.youtube.com/@rodrigonzalezia',
    sameAs: socials.map((s) => s.href),
    worksFor: {
      '@type': 'Organization',
      name: 'Syncra',
      alternateName: 'Syncra Labs',
    },
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Syncra',
    alternateName: 'Syncra Labs',
    founder: {
      '@type': 'Person',
      name: 'Rodri',
    },
    description:
      'Agencia de IA que construye herramientas potenciadas por inteligencia artificial y trabaja con grandes empresas.',
  };

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center text-4xl font-bold text-white flex-shrink-0">
              R
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                Hola, soy Rodri
              </h1>
              <p className="text-gray-400 text-lg">
                Creador de IA de 19 anos y fundador de{' '}
                <a
                  href="https://www.linkedin.com/in/rodrigonzalezia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300"
                >
                  Syncra
                </a>
                .
              </p>
            </div>
          </div>

          <div className="space-y-6 text-gray-400 leading-relaxed">
            <h2 className="text-2xl font-bold text-white pt-4">Mi historia</h2>
            <p>
              Construyo herramientas de IA que resuelven problemas reales. A
              traves de <strong className="text-white">Syncra</strong>, mi
              agencia de IA, trabajo con grandes empresas en proyectos de
              inteligencia artificial.
            </p>
            <p>
              En mi tiempo libre, construyo apps como{' '}
              <strong className="text-white">Video to Frame</strong>,
              ThumbClick, AdClick y otras herramientas pequenas potenciadas por
              IA, pensadas para hacer la vida del creador mas facil.
            </p>

            <h2 className="text-2xl font-bold text-white pt-4">
              Sobre Video to Frame
            </h2>
            <p>
              <strong className="text-white">Video to Frame</strong> nace de una
              necesidad simple: extraer fotogramas de video de forma rapida,
              gratuita y sin comprometer la privacidad. Todo el procesamiento
              ocurre <strong className="text-white">en tu navegador</strong>, tu
              video nunca sale de tu dispositivo.
            </p>

            <div className="glass-card p-8 my-10">
              <h2 className="text-2xl font-bold text-white mb-4">
                Nuestros Principios
              </h2>
              <ul className="space-y-3">
                {[
                  'Privacidad primero: Tus archivos nunca salen de tu dispositivo',
                  'Gratis para siempre: Sin planes premium, sin limites ocultos',
                  'Sin registro: Usa la herramienta inmediatamente, sin crear cuenta',
                  'Codigo abierto: Transparencia total en como funciona',
                ].map((principle) => (
                  <li key={principle} className="flex gap-3">
                    <span className="text-purple-400 flex-shrink-0">&#10003;</span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-white pt-4">Sigue mi trabajo</h2>
            <p>
              Comparto lo que aprendo construyendo apps de IA. Mi canal
              principal es{' '}
              <a
                href="https://www.youtube.com/@rodrigonzalezia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300"
              >
                YouTube
              </a>
              , donde subo procesos, experimentos y tutoriales.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {socials.map(({ name, href, Icon, primary, label }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={
                    primary
                      ? 'glow-btn inline-flex items-center gap-2 px-5 py-3 text-sm rounded-xl'
                      : 'inline-flex items-center gap-2 px-4 py-3 text-sm rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-purple-400/50 transition'
                  }
                >
                  <Icon />
                  <span>{name}</span>
                </a>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white pt-8">
              Trabajemos juntos
            </h2>
            <p>
              Si tu empresa esta explorando IA o necesita una herramienta
              custom,{' '}
              <a
                href="https://www.linkedin.com/in/rodrigonzalezia/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300"
              >
                escribeme en LinkedIn
              </a>{' '}
              y hablamos.
            </p>

            <div className="pt-6">
              <Link
                href="/app"
                className="glow-btn inline-block px-6 py-3 text-sm rounded-xl"
              >
                Probar Video to Frame
              </Link>
            </div>
          </div>
        </div>
      </main>
      <LandingFooter />
    </>
  );
}
