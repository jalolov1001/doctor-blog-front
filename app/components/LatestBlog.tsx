import Link from "next/link";
import { getLang } from "../i18n/server";
import { t, type Lang } from "../i18n/dictionary";
import { formatDateBadge } from "../i18n/format";

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  cover_image: string;
  created_at: string;
}

async function getLatestArticles(): Promise<Article[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles?status=published`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data: Article[] = await res.json();
    return data.slice(0, 6);
  } catch {
    return [];
  }
}

function ArticleCard({ article, lang, readMore }: { article: Article; lang: Lang; readMore: string }) {
  const { day, month } = formatDateBadge(article.created_at, lang);
  return (
    <article className="flex flex-col rounded-xl overflow-hidden border border-gray-100 dark:border-slate-700/60 bg-elevated shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative">
        {article.cover_image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.cover_image}
            alt={article.title}
            className="w-full h-56 object-cover"
          />
        ) : (
          <div className="w-full h-56 bg-gradient-to-br from-teal/20 to-navy/10 dark:from-teal/10 dark:to-navy/30 flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#3BBFB3" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gray-200 -z-10" />
        {/* Date badge */}
        <div className="absolute top-4 right-4 bg-teal text-white text-center px-3 py-1.5 rounded text-sm font-bold leading-tight">
          <div className="text-lg leading-none">{day}</div>
          <div className="text-xs">{month}</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-6 flex-1">
        {article.category && (
          <span className="inline-flex items-center gap-1.5 text-teal text-xs font-bold tracking-widest uppercase">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
            {article.category}
          </span>
        )}

        <h3 className="text-navy dark:text-white font-bold text-base sm:text-lg leading-snug hover:text-teal dark:hover:text-teal transition-colors">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        {article.excerpt && (
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed flex-1 line-clamp-2">
            {article.excerpt}
          </p>
        )}

        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-teal dark:hover:text-teal transition-colors mt-2"
        >
          <span className="w-6 h-6 rounded-full bg-teal flex items-center justify-center shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
          {readMore}
        </Link>
      </div>
    </article>
  );
}

function PlaceholderCard() {
  return (
    <article className="flex flex-col rounded-xl overflow-hidden border border-gray-100 dark:border-slate-700/60 bg-elevated shadow-sm">
      <div className="w-full h-56 bg-gray-100 dark:bg-slate-800 animate-pulse" />
      <div className="flex flex-col gap-3 p-6">
        <div className="h-3 w-20 bg-gray-100 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-5 w-full bg-gray-100 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-4 w-3/4 bg-gray-100 dark:bg-slate-700 rounded animate-pulse" />
      </div>
    </article>
  );
}

export default async function LatestBlog() {
  const lang = await getLang();
  const readMore = t("blog.readMore", lang).toUpperCase();
  const articles = await getLatestArticles();

  return (
    <section className="bg-page py-10 sm:py-16 lg:py-20 px-4" id="blog">
      <div className="text-center mb-8 sm:mb-12 lg:mb-14">
        <p className="text-teal text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 relative inline-block">
          {t("blog.badge", lang)}
          <span className="absolute -bottom-1 left-0 right-0 h-px bg-teal opacity-40" />
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy dark:text-white mt-2">
          {t("blog.heading", lang)}
        </h2>
      </div>

      <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
        {articles.length > 0
          ? articles.map(a => <ArticleCard key={a.id} article={a} lang={lang} readMore={readMore} />)
          : [1, 2, 3, 4, 5, 6].map(n => <PlaceholderCard key={n} />)
        }
      </div>

      {articles.length > 0 && (
        <div className="flex justify-center mt-8 sm:mt-14">
          <Link
            href="/blog"
            className="inline-flex items-center bg-teal hover:bg-teal-dark text-white text-sm font-bold tracking-widest px-10 py-4 rounded transition-colors"
          >
            {t("blog.allArticles", lang)}
          </Link>
        </div>
      )}
    </section>
  );
}
