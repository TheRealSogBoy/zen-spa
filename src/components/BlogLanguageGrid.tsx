'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface BlogCardItem {
  slug: string;
  title: string;
  excerpt: string;
  readTime: number;
  coverImage: string;
  coverAlt: string;
  category: string;
  lang: 'es' | 'en';
}

export function BlogLanguageGrid({ posts }: { posts: BlogCardItem[] }) {
  const [filter, setFilter] = useState<'all' | 'es' | 'en'>('all');

  const esCount = posts.filter((p) => p.lang === 'es').length;
  const enCount = posts.filter((p) => p.lang === 'en').length;
  const filtered =
    filter === 'all' ? posts : posts.filter((p) => p.lang === filter);

  return (
    <>
      {/* Language Filter Tabs */}
      <section className="px-6 pb-8">
        <div
          className="max-w-6xl mx-auto flex flex-wrap gap-2.5 justify-center"
          role="tablist"
          aria-label="Filtrar artículos por idioma"
        >
          {(
            [
              { id: 'all', label: `Todos (${posts.length})` },
              { id: 'es', label: `Español (${esCount})` },
              { id: 'en', label: `English Guides (${enCount})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer border ${
                  active
                    ? 'bg-zen-wine text-zen-beige border-zen-wine shadow-sm'
                    : 'bg-white/80 text-zen-wine border-zen-wine/20 hover:border-zen-wine'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Posts Grid */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post) => {
            const isEn = post.lang === 'en';
            return (
              <article
                key={post.slug}
                lang={isEn ? 'en' : 'es-CO'}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-zen-beige/60 flex flex-col"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block overflow-hidden relative h-48"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-zen-wine/90 text-zen-beige text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                    {post.category}
                  </span>
                  <span className="absolute top-3 right-3 bg-white/90 text-zen-wine text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {isEn ? 'EN' : 'ES'}
                  </span>
                </Link>

                <div className="flex flex-col flex-1 p-6">
                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="font-serif text-xl text-zen-wine leading-snug mb-3 group-hover:text-zen-pink transition-colors duration-200">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="font-sans text-sm text-zen-wine/65 leading-relaxed flex-1 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-zen-beige/60">
                    <span className="text-xs text-zen-wine/55 font-medium">
                      {isEn
                        ? `${post.readTime} min read`
                        : `${post.readTime} min de lectura`}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-zen-wine underline-offset-2 hover:underline hover:text-zen-pink transition-colors"
                    >
                      {isEn ? 'Read guide →' : 'Leer artículo →'}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
