import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LatestVideos from "../components/LatestVideos";
import { getLang } from "../i18n/server";
import { t } from "../i18n/dictionary";
import { formatDateLong } from "../i18n/format";

export const revalidate = 60;

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  cover_image: string;
  created_at: string;
}

async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles?status=published`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const lang = await getLang();
  const articles = await getArticles();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-navy py-14 px-4 text-center">
        <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">{t("blogPage.badge", lang)}</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">{t("blogPage.heading", lang)}</h1>
        <p className="text-white/60 mt-3 text-sm sm:text-base max-w-xl mx-auto">
          {t("blogPage.description", lang)}
        </p>
      </section>

      {/* Articles */}
      <main className="flex-1 bg-soft py-12 px-4">
        <div className="max-w-[1240px] mx-auto">
          {articles.length === 0 ? (
            <div className="text-center py-24 text-gray-400 dark:text-gray-500">
              <svg className="mx-auto mb-4" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <p className="text-lg font-medium">{t("blogPage.empty", lang)}</p>
              <p className="text-sm mt-1">{t("blogPage.checkBack", lang)}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {articles.map(article => (
                <article
                  key={article.id}
                  className="flex flex-col rounded-xl overflow-hidden bg-elevated border border-gray-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Cover */}
                  <Link href={`/blog/${article.slug}`} className="block">
                    {article.cover_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={article.cover_image}
                        alt={article.title}
                        className="w-full h-52 object-cover"
                      />
                    ) : (
                      <div className="w-full h-52 bg-gradient-to-br from-teal/15 to-navy/10 dark:from-teal/10 dark:to-navy/30 flex items-center justify-center">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3BBFB3" strokeWidth="1.5">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                      </div>
                    )}
                  </Link>

                  {/* Body */}
                  <div className="flex flex-col gap-2 p-5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {article.category && (
                        <span className="text-teal text-xs font-bold tracking-widest uppercase">{article.category}</span>
                      )}
                      <span className="text-gray-300 dark:text-gray-600 text-xs">·</span>
                      <span className="text-gray-400 dark:text-gray-500 text-xs">{formatDateLong(article.created_at, lang)}</span>
                    </div>

                    <h2 className="text-navy dark:text-white font-bold text-base sm:text-lg leading-snug hover:text-teal dark:hover:text-teal transition-colors">
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h2>

                    {article.excerpt && (
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed flex-1 line-clamp-2">{article.excerpt}</p>
                    )}

                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-teal dark:hover:text-teal transition-colors mt-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-teal flex items-center justify-center shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </span>
                      {t("blogPage.readMore", lang)}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <LatestVideos />
      <Footer />
    </div>
  );
}
