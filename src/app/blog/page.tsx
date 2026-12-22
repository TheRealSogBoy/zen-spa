import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';
import { SITE_URL, ZEN_SPA_BUSINESS } from '@/lib/business';
import { BlogLanguageGrid } from '@/components/BlogLanguageGrid';

export const metadata: Metadata = {
  title: 'Blog de Bienestar | Guías y Lecturas en Roldanillo',
  description:
    'Artículos y guías locales sobre masajes, cuidado facial, rituales de pareja, bienestar para parapentistas y qué hacer en Roldanillo, Valle del Cauca.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/blog`,
    title: 'Blog de Bienestar | Zen Spa Bienestar Roldanillo',
    description:
      'Guías prácticas de dermoestética, masajes, turismo local y bienestar en Roldanillo, Valle del Cauca.',
    images: [
      {
        url: ZEN_SPA_BUSINESS.images.defaultOg,
        alt: 'Blog de Bienestar Zen Spa Roldanillo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog de Bienestar | Zen Spa Roldanillo',
    description: 'Artículos y guías locales de bienestar, cuidado facial y masajes en Roldanillo.',
    images: [ZEN_SPA_BUSINESS.images.defaultOg],
  },
};

export default function BlogPage() {
  const posts = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    readTime: p.readTime,
    coverImage: p.coverImage,
    coverAlt: p.coverAlt,
    category: p.category,
    lang: (p.lang ?? 'es') as 'es' | 'en',
  }));

  return (
    <main className="relative min-h-screen bg-zen-beige selection:bg-zen-pink selection:text-white">
      {/* Hero Header */}
      <section className="relative pt-28 pb-12 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-zen-wine/8 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block text-xs font-semibold tracking-widest text-zen-wine uppercase mb-4 opacity-75">
            Lecturas de Bienestar · Roldanillo Local Guides
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-zen-wine leading-tight mb-4">
            El Blog de Zen Spa Bienestar
          </h1>
          <p className="font-sans text-base md:text-lg text-zen-wine/75 leading-relaxed max-w-2xl mx-auto">
            Guías de bienestar, masajes, cuidado de la piel y planes locales en Roldanillo y el norte del Valle — en español e inglés para visitantes nacionales e internacionales.
          </p>
        </div>
      </section>

      <BlogLanguageGrid posts={posts} />
    </main>
  );
}
