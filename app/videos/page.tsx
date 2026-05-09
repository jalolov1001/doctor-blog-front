import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VideoGrid from "./VideoGrid";
import type { Video } from "./VideoCard";
import { getLang } from "../i18n/server";
import { t } from "../i18n/dictionary";

export const revalidate = 60;

async function getVideos(): Promise<Video[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/videos`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function VideosPage() {
  const lang = await getLang();
  const videos = await getVideos();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-navy py-14 px-4 text-center">
        <a
          href="https://www.youtube.com/@yt_vd111"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-teal text-xs font-bold tracking-widest uppercase mb-3 hover:opacity-75 transition-opacity"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z"/>
          </svg>
          {t("videos.badge", lang)}
        </a>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">{t("videosPage.heading", lang)}</h1>
        <p className="text-white/60 mt-3 text-sm sm:text-base max-w-xl mx-auto">
          {t("videosPage.description", lang)}
        </p>
      </section>

      {/* Videos grid */}
      <main className="flex-1 bg-soft py-12 px-4">
        <div className="max-w-[1240px] mx-auto">
          {videos.length === 0 ? (
            <div className="text-center py-24 text-gray-400 dark:text-gray-500">
              <svg className="mx-auto mb-4" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
              <p className="text-lg font-medium">{t("videosPage.empty", lang)}</p>
              <p className="text-sm mt-1">{t("videosPage.checkBack", lang)}</p>
            </div>
          ) : (
            <VideoGrid videos={videos} lang={lang} tapToPlay={t("videos.tapToPlay", lang)} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
