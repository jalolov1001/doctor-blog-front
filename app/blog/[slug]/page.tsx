import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ArticleInteractions from "./ArticleInteractions";
import { getLang } from "../../i18n/server";
import { t } from "../../i18n/dictionary";
import { formatDateLong } from "../../i18n/format";

export const revalidate = 60;

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  cover_image: string;
  content: string;
  created_at: string;
  updated_at: string;
  views: number;
  likes_count: number;
  comments_count: number;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  created_at: string;
}

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles/slug/${slug}`,
      { next: { revalidate: 60 } }
    );
    if (res.status === 404) return null;
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getComments(articleId: number): Promise<Comment[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles/${articleId}/comments`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getRelated(category: string, currentSlug: string): Promise<Article[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles?status=published`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const all: Article[] = await res.json();
    return all
      .filter(a => a.slug !== currentSlug && a.category === category)
      .slice(0, 3);
  } catch {
    return [];
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const lang = await getLang();
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  const [related, comments] = await Promise.all([
    article.category ? getRelated(article.category, slug) : Promise.resolve([]),
    getComments(article.id),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-navy py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          {article.category && (
            <span className="inline-block text-teal text-xs font-bold tracking-widest uppercase mb-4">
              {article.category}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            {article.title}
          </h1>
          <p className="text-white/50 text-sm mt-4">{formatDateLong(article.created_at, lang)}</p>
        </div>
      </section>

      <main className="flex-1 bg-soft py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-teal dark:hover:text-teal transition-colors mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {t("article.backToBlog", lang)}
          </Link>

          {/* Cover image */}
          {article.cover_image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.cover_image}
              alt={article.title}
              className="w-full max-h-[420px] object-cover rounded-2xl mb-8 shadow-sm"
            />
          )}

          {/* Excerpt */}
          {article.excerpt && (
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 italic border-l-4 border-teal pl-5">
              {article.excerpt}
            </p>
          )}

          {/* Content */}
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: article.content ?? '' }}
          />

          {/* Tags */}
          {article.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-200 dark:border-slate-700">
              {article.tags.map(tag => (
                <span
                  key={tag}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-teal/10 text-teal"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Views, likes, comments */}
          <ArticleInteractions
            articleId={article.id}
            initialLikes={article.likes_count ?? 0}
            initialViews={article.views ?? 0}
            initialComments={comments}
          />
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <div className="max-w-3xl mx-auto mt-16">
            <h2 className="text-xl font-bold text-navy dark:text-white mb-6">{t("article.related", lang)}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(r => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="group flex flex-col rounded-xl overflow-hidden bg-elevated border border-gray-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow"
                >
                  {r.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.cover_image} alt={r.title} className="w-full h-32 object-cover" />
                  ) : (
                    <div className="w-full h-32 bg-gradient-to-br from-teal/10 to-navy/10 dark:from-teal/10 dark:to-navy/30" />
                  )}
                  <div className="p-4">
                    <p className="text-xs text-teal font-semibold uppercase tracking-wide mb-1">{r.category}</p>
                    <h3 className="text-sm font-bold text-navy dark:text-white group-hover:text-teal dark:group-hover:text-teal transition-colors leading-snug line-clamp-2">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
