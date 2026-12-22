import zenSpaSchema from "@/lib/zen-spa-schema.json";
import { SITE_URL, ZEN_SPA_BUSINESS, buildBreadcrumbJsonLd } from "@/lib/business";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllSlugs, getPostBySlug, getAllPosts, BlogSection } from "@/lib/posts";
import { BlogWhatsAppCTA } from "@/components/BlogWhatsAppCTA";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDateDeterministic(isoDate: string, lang: "es" | "en"): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (monthIdx < 0 || monthIdx > 11 || Number.isNaN(day)) return isoDate;
  return lang === "en"
    ? `${MONTHS_EN[monthIdx]} ${day}, ${year}`
    : `${day} de ${MONTHS_ES[monthIdx]} de ${year}`;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const lang = post.lang ?? "es";
  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const coverUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage}`;
  const pageTitle = post.seoTitle ?? post.title;

  return {
    title: pageTitle,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      locale: lang === "en" ? "en_US" : "es_CO",
      url: canonicalUrl,
      title: pageTitle,
      description: post.excerpt,
      publishedTime: post.dateISO,
      modifiedTime: post.updatedISO ?? post.dateISO,
      authors: [
        lang === "en"
          ? "Zen Spa Bienestar Roldanillo"
          : "Equipo Dermoestético Zen Spa Bienestar",
      ],
      images: [
        {
          url: coverUrl,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: post.excerpt,
      images: [coverUrl],
    },
  };
}

function renderSection(section: BlogSection, index: number) {
  switch (section.type) {
    case "paragraph":
      return (
        <p
          key={index}
          className="font-sans text-base leading-relaxed text-zen-wine/85 mb-5"
        >
          {section.content ?? ""}
        </p>
      );

    case "heading": {
      const headingId = slugifyHeading(section.content ?? `seccion-${index}`);
      return (
        <h2
          key={index}
          id={headingId}
          className="scroll-mt-28 font-serif text-2xl md:text-3xl text-zen-wine mt-10 mb-4 leading-snug"
        >
          {section.content}
        </h2>
      );
    }

    case "subheading":
      return (
        <h3
          key={index}
          className="font-serif text-xl text-zen-wine mt-7 mb-3"
        >
          {section.content}
        </h3>
      );

    case "list":
      return (
        <ul key={index} className="space-y-3 mb-6 pl-0">
          {(section.items ?? []).map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-zen-wine/60" />
              <span className="font-sans text-base text-zen-wine/85 leading-relaxed">
                {item}
              </span>
            </li>
          ))}
        </ul>
      );

    case "highlight":
      return (
        <blockquote
          key={index}
          className="my-8 border-l-4 border-zen-wine pl-6 pr-4 py-4 bg-zen-wine/5 rounded-r-xl italic font-serif text-zen-wine text-lg leading-relaxed"
        >
          {section.content}
        </blockquote>
      );

    case "cta-inline":
      return (
        <div
          key={index}
          className="my-6 flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-zen-wine/5 rounded-xl border border-zen-wine/15"
        >
          <p className="text-sm text-zen-wine/80 flex-1">{section.content}</p>
          {section.linkHref && (
            <Link
              href={section.linkHref}
              id={`inline-cta-${index}`}
              className="inline-flex min-h-[40px] items-center justify-center flex-shrink-0 text-xs font-semibold text-zen-wine bg-zen-wine/10 hover:bg-zen-wine hover:text-white px-4 py-2.5 rounded-full transition-all duration-200"
            >
              {section.linkText}
            </Link>
          )}
        </div>
      );

    case "spa-image":
      return (
        <figure key={index} className="my-8 rounded-2xl overflow-hidden bg-white/60 border border-zen-wine/10">
          <div className="relative w-full h-72 md:h-96">
            <Image
              src={section.imageUrl ?? ""}
              alt={section.imageAlt ?? ""}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 720px"
              loading="lazy"
            />
          </div>
          {section.imageAlt && (
            <figcaption className="text-center text-xs text-zen-wine/70 px-4 py-2.5 font-sans italic">
              {section.imageAlt}
            </figcaption>
          )}
        </figure>
      );

    case "data-table":
      return (
        <div
          key={index}
          className="my-8 overflow-x-auto rounded-xl border border-zen-wine/15"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-zen-wine text-zen-beige">
                {(section.tableHeaders ?? []).map((header, i) => (
                  <th
                    key={i}
                    className="text-left px-4 py-3 font-semibold font-sans whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(section.tableRows ?? []).map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={rIdx % 2 === 0 ? "bg-white" : "bg-zen-beige/30"}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 font-sans ${
                        cIdx === 0 || cIdx === 1
                          ? "font-semibold text-zen-wine"
                          : "text-zen-wine/80"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "comparison-table":
      return (
        <div
          key={index}
          className="my-8 overflow-x-auto rounded-xl border border-zen-wine/15"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-zen-wine text-zen-beige">
                <th className="text-left px-5 py-3 font-semibold font-sans">
                  Factor
                </th>
                <th className="text-center px-5 py-3 font-semibold font-sans">
                  Viaje a Cali / Pereira
                </th>
                <th className="text-center px-5 py-3 font-semibold font-sans">
                  Zen Spa Bienestar
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Tiempo de tránsito",
                  "4 a 5 horas en carretera",
                  "15 a 30 minutos local",
                ],
                [
                  "Gasto logístico",
                  "Gasolina, peajes y parqueadero",
                  "$0 COP en costos de viaje",
                ],
                [
                  "Fatiga posterior",
                  "Alta — tensión muscular residual",
                  "Nula — retorno al hogar inmediato",
                ],
                [
                  "Privacidad",
                  "Salas de espera compartidas",
                  "Santuario cerrado exclusivo",
                ],
              ].map(([factor, capital, local], i) => (
                <tr
                  key={i}
                  className={i % 2 === 0 ? "bg-white" : "bg-zen-beige/30"}
                >
                  <td className="px-5 py-3 font-medium text-zen-wine font-sans">
                    {factor}
                  </td>
                  <td className="px-5 py-3 text-center text-zen-wine/70 font-sans">
                    {capital}
                  </td>
                  <td className="px-5 py-3 text-center text-zen-wine font-semibold font-sans">
                    ✓ {local}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const lang = post.lang ?? "es";
  const isEn = lang === "en";

  const catalogPosts = getAllPosts().filter((p) => p.slug !== slug);
  const relatedPosts = post.relatedSlugs?.length
    ? post.relatedSlugs
        .map((s) => getPostBySlug(s))
        .filter((p): p is NonNullable<typeof p> => Boolean(p && p.slug !== slug))
        .slice(0, 3)
    : catalogPosts
        .filter((p) => (p.lang ?? "es") === lang)
        .slice(0, 3);

  const headings = post.content
    .filter((s) => s.type === "heading" && s.content)
    .map((s) => ({
      text: s.content as string,
      id: slugifyHeading(s.content as string),
    }));

  const serviceLabels: Record<string, string> = isEn
    ? {
        "/pilots": "Explore Fly & Recover massages →",
        "/experiencias": "Explore couples spa rituals →",
        "/masajes": "View massages catalog →",
        "/faciales": "View facial treatments →",
      }
    : {
        "/pilots": "Ver Fly & Recover →",
        "/pilots/es": "Ver Fly & Recover en español →",
        "/faciales": "Ver tratamientos faciales →",
        "/experiencias": "Ver experiencias de pareja →",
        "/masajes": "Ver catálogo de masajes →",
        "/bronceado": "Ver planes de bronceo →",
        "/minidivas": "Ver planes Mini Divas →",
      };
  const serviceLabel =
    serviceLabels[post.serviceUrl] ?? (isEn ? "Explore service →" : "Ver el servicio →");

  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const coverUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage}`;

  const blogPostingLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    headline: post.title,
    description: post.excerpt,
    image: [coverUrl],
    inLanguage: isEn ? "en" : "es-CO",
    datePublished: post.dateISO,
    dateModified: post.updatedISO ?? post.dateISO,
    author: {
      "@type": "Organization",
      name: isEn
        ? "Zen Spa Bienestar Roldanillo"
        : "Equipo Dermoestético Zen Spa Bienestar",
      url: `${SITE_URL}/nosotros`,
    },
    publisher: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    articleSection: post.category,
  };

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: isEn ? "Home" : "Inicio", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${slug}` },
  ]);

  return (
    <main
      lang={isEn ? "en" : "es-CO"}
      className="relative bg-zen-beige min-h-screen selection:bg-zen-pink selection:text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero Cover */}
      <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zen-wine/85 via-zen-wine/35 to-transparent" />

        {/* Back link */}
        <div className="absolute top-24 left-6 z-10">
          <Link
            href="/blog"
            id="back-to-blog"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white text-sm font-medium transition-colors backdrop-blur-sm bg-black/25 px-3.5 py-1.5 rounded-full"
          >
            ← Blog
          </Link>
        </div>

        {/* Category + title + editorial metadata */}
        <div className="absolute bottom-8 left-6 right-6 max-w-3xl mx-auto">
          <span className="inline-block bg-zen-wine/85 text-zen-beige text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3 backdrop-blur-sm">
            {post.category}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-3 drop-shadow-md">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/85 text-xs md:text-sm font-sans">
            <span>
              {isEn
                ? "By Zen Spa Bienestar Roldanillo"
                : "Por Equipo Zen Spa Bienestar"}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.dateISO}>
              {isEn
                ? `Published ${formatDateDeterministic(post.dateISO, "en")}`
                : `Publicado el ${formatDateDeterministic(post.dateISO, "es")}`}
            </time>
            {post.updatedISO && post.updatedISO !== post.dateISO && (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={post.updatedISO}>
                  {isEn
                    ? `Updated ${formatDateDeterministic(post.updatedISO, "en")}`
                    : `Actualizado el ${formatDateDeterministic(post.updatedISO, "es")}`}
                </time>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>
              {isEn
                ? `${post.readTime} min read`
                : `${post.readTime} min de lectura`}
            </span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-3xl mx-auto px-6 py-12">
        {/* Visible Breadcrumb */}
        <nav
          aria-label={isEn ? "Breadcrumb" : "Ruta de navegación"}
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zen-wine/65 font-sans"
        >
          <Link href="/" className="hover:text-zen-wine underline-offset-2 hover:underline">
            {isEn ? "Home" : "Inicio"}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-zen-wine underline-offset-2 hover:underline">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zen-wine font-medium">{post.category}</span>
        </nav>

        {/* Excerpt lead */}
        <p className="font-serif text-lg md:text-xl text-zen-wine/75 italic leading-relaxed mb-8 pb-8 border-b border-zen-wine/15">
          {post.excerpt}
        </p>

        {/* Table of Contents when article has 3+ sections */}
        {headings.length >= 3 && (
          <nav
            aria-label={isEn ? "Table of contents" : "Índice del artículo"}
            className="mb-8 rounded-xl border border-zen-wine/15 bg-white/75 p-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zen-brown mb-3">
              {isEn ? "In this guide" : "En este artículo"}
            </p>
            <ol className="space-y-2 text-sm text-zen-wine/85 list-decimal list-inside">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="hover:text-zen-brown hover:underline underline-offset-2"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Sections */}
        {post.content.map((section, i) => renderSection(section, i))}

        {/* Frequently Asked Questions */}
        {post.faq && post.faq.length > 0 && (
          <section className="mt-10 pt-8 border-t border-zen-wine/15">
            <h2 className="font-serif text-2xl md:text-3xl text-zen-wine mb-5">
              {isEn ? "Frequently Asked Questions" : "Preguntas frecuentes"}
            </h2>
            <div className="space-y-4">
              {post.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-zen-wine/15 bg-white/80 p-5"
                >
                  <h3 className="font-serif text-lg text-zen-wine mb-2">
                    {item.question}
                  </h3>
                  <p className="font-sans text-sm md:text-base text-zen-wine/80 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* WhatsApp CTA */}
        <BlogWhatsAppCTA
          whatsappMsg={post.whatsappMsg}
          serviceUrl={post.serviceUrl}
          serviceLabel={serviceLabel}
          lang={lang}
        />

        {/* Closing location info */}
        <div className="mt-8 p-5 bg-zen-wine/5 rounded-xl border border-zen-wine/10 flex flex-col sm:flex-row gap-4 items-start">
          <div>
            <p className="font-semibold text-zen-wine text-sm mb-1">
              {isEn ? "Find us in Roldanillo" : "Encuéntranos en Roldanillo"}
            </p>
            <p className="text-zen-wine/75 text-sm font-sans">
              {zenSpaSchema.address.streetAddress}, Roldanillo, Valle del Cauca ·{" "}
              <a
                href={ZEN_SPA_BUSINESS.maps.officialShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-zen-wine"
              >
                {isEn ? "Get directions on Google Maps" : "Cómo llegar en Google Maps"}
              </a>{" "}
              · WhatsApp:{" "}
              <a
                href={ZEN_SPA_BUSINESS.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-zen-wine tabular-nums"
              >
                {zenSpaSchema.telephone}
              </a>
            </p>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-2xl text-zen-wine mb-8 text-center">
              {isEn ? "You may also like" : "También puede interesarte"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  id={`related-${related.slug}`}
                  className="group block rounded-xl overflow-hidden border border-zen-beige/60 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={related.coverImage}
                      alt={related.coverAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-400"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-zen-wine/20" />
                  </div>
                  <div className="p-5 bg-zen-beige/30">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-zen-wine/60 mb-1">
                      {related.category}
                    </p>
                    <h3 className="font-serif text-base text-zen-wine leading-snug group-hover:text-zen-brown transition-colors">
                      {related.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
