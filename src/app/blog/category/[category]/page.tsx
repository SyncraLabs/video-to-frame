import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getCategories } from '@/lib/blog';
import { generateSeo } from '@/lib/seo';
import Navbar from '@/components/landing/Navbar';
import LandingFooter from '@/components/landing/LandingFooter';

interface Props {
  params: { category: string };
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props) {
  const categoryName = decodeURIComponent(params.category);
  return generateSeo({
    title: `${categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} - Blog`,
    description: `Articulos sobre ${categoryName} en Video to Frame.`,
    path: `/blog/category/${params.category}`,
  });
}

export default function CategoryPage({ params }: Props) {
  const categoryName = decodeURIComponent(params.category);
  const allPosts = getAllPosts();
  const posts = allPosts.filter((p) => p.category === categoryName);

  if (posts.length === 0) notFound();

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-purple-400 transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-purple-400 transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-gray-400">{categoryName}</span>
          </nav>

          <h1 className="text-4xl font-bold gradient-text mb-4 capitalize">
            {categoryName}
          </h1>
          <p className="text-gray-400 mb-12">
            {posts.length} articulo{posts.length !== 1 ? 's' : ''} en esta categoria.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass-card glass-card-hover p-6"
              >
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
        </div>
      </main>
      <LandingFooter />
    </>
  );
}
