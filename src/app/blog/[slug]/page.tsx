import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { generateArticleSeo } from '@/lib/seo';
import Navbar from '@/components/landing/Navbar';
import LandingFooter from '@/components/landing/LandingFooter';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return generateArticleSeo({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    publishedTime: post.date,
    modifiedTime: post.updated,
    tags: post.tags,
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(params.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: {
      '@type': 'Person',
      name: 'Rodri',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Video to Frame',
    },
  };

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <article className="max-w-3xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-purple-400 transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link
              href="/blog"
              className="hover:text-purple-400 transition-colors"
            >
              Blog
            </Link>
            <span>/</span>
            <span className="text-gray-400 truncate">{post.title}</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span className="inline-block text-xs text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>
                {new Date(post.date).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span>&middot;</span>
              <span>{post.readingTime}</span>
              <span>&middot;</span>
              <span>Por Rodri</span>
            </div>
          </header>

          {/* Content */}
          <div className="prose prose-invert prose-purple max-w-none prose-headings:gradient-text prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline prose-code:text-purple-300 prose-pre:bg-[#1a1a2e] prose-pre:border prose-pre:border-purple-500/10">
            <MDXRemote source={post.content} />
          </div>

          {/* CTA */}
          <div className="mt-12 glass-card p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-3">
              Prueba Video to Frame
            </h3>
            <p className="text-gray-400 mb-4">
              Extrae fotogramas de cualquier video gratis, directamente en tu
              navegador.
            </p>
            <Link
              href="/app"
              className="glow-btn inline-block px-6 py-3 text-sm rounded-xl"
            >
              Usar Herramienta Gratis
            </Link>
          </div>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-white mb-6">
                Articulos Relacionados
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="glass-card glass-card-hover p-5"
                  >
                    <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {related.readingTime}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <LandingFooter />
    </>
  );
}
