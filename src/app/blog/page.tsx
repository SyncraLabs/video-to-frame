import Link from 'next/link';
import { generateSeo } from '@/lib/seo';
import { getAllPosts } from '@/lib/blog';
import Navbar from '@/components/landing/Navbar';
import LandingFooter from '@/components/landing/LandingFooter';

export const metadata = generateSeo({
  title: 'Blog - Video to Frame',
  description:
    'Guias, tutoriales y consejos sobre extraccion de fotogramas de video, formatos de imagen y edicion multimedia.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = posts.find((p) => p.featured);
  const regular = posts.filter((p) => !p.featured);

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Blog
          </h1>
          <p className="text-gray-400 text-lg mb-12">
            Guias y tutoriales sobre extraccion de fotogramas y edicion
            multimedia.
          </p>

          {/* Featured post */}
          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="block glass-card glass-card-hover p-8 mb-12"
            >
              <span className="inline-block text-xs font-medium text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full mb-4">
                Destacado
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {featured.title}
              </h2>
              <p className="text-gray-400 mb-4 line-clamp-2">
                {featured.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{new Date(featured.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span>&middot;</span>
                <span>{featured.readingTime}</span>
              </div>
            </Link>
          )}

          {/* Posts grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {regular.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass-card glass-card-hover p-6"
              >
                <span className="inline-block text-xs text-purple-400/70 bg-purple-500/5 px-2.5 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                  {post.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  <span>&middot;</span>
                  <span>{post.readingTime}</span>
                </div>
              </Link>
            ))}
          </div>

          {posts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500">Proximamente publicaremos contenido.</p>
            </div>
          )}
        </div>
      </main>
      <LandingFooter />
    </>
  );
}
