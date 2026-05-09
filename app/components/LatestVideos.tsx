import Link from "next/link";
import VideoGrid from "../videos/VideoGrid";
import type { Video } from "../videos/VideoCard";
import { getLang } from "../i18n/server";
import { t } from "../i18n/dictionary";

async function getLatestVideos(): Promise<Video[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/videos`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data: Video[] = await res.json();
    return data.slice(0, 3);
  } catch {
    return [];
  }
}

function PlaceholderCard() {
  return (
    <div className="flex flex-col rounded-xl overflow-hidden border border-gray-100 dark:border-slate-700/60 bg-elevated shadow-sm">
      <div className="w-full bg-gray-100 dark:bg-slate-800 animate-pulse" style={{ paddingTop: "56.25%" }} />
      <div className="flex flex-col gap-3 p-5">
        <div className="h-3 w-20 bg-gray-100 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-5 w-full bg-gray-100 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-4 w-3/4 bg-gray-100 dark:bg-slate-700 rounded animate-pulse" />
      </div>
    </div>
  );
}

export default async function LatestVideos() {
  const lang = await getLang();
  const videos = await getLatestVideos();

  return (
    <section className="bg-soft py-10 sm:py-16 lg:py-20 px-4" id="videos">
      <div className="text-center mb-8 sm:mb-12 lg:mb-14">
        <a
          href="https://www.youtube.com/@yt_vd111"
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 relative inline-flex items-center gap-2 hover:opacity-75 transition-opacity"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z"/>
          </svg>
          {t("videos.badge", lang)}
          <span className="absolute -bottom-1 left-0 right-0 h-px bg-teal opacity-40" />
        </a>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy dark:text-white mt-2">
          {t("videos.heading", lang)}
        </h2>
      </div>

      <div className="max-w-[1240px] mx-auto">
        {videos.length > 0 ? (
          <VideoGrid videos={videos} lang={lang} tapToPlay={t("videos.tapToPlay", lang)} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            {[1, 2, 3].map(n => <PlaceholderCard key={n} />)}
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-8 sm:mt-14">
        {videos.length > 0 && (
          <Link
            href="/videos"
            className="inline-flex items-center bg-teal hover:bg-teal-dark text-white text-sm font-bold tracking-widest px-10 py-4 rounded transition-colors"
          >
            {t("videos.allVideos", lang)}
          </Link>
        )}
        <a
          href="https://www.youtube.com/@yt_vd111"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-[#FF0000] hover:bg-[#cc0000] text-white text-sm font-bold tracking-widest px-8 py-4 rounded transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z"/>
          </svg>
          {t("videos.visitChannel", lang)}
        </a>
      </div>
    </section>
  );
}
