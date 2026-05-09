"use client";

import VideoCover from "./VideoCover";
import { useLang } from "../i18n/client";
import { formatDateLong } from "../i18n/format";
import type { Lang } from "../i18n/dictionary";

export interface Video {
  id: number;
  youtube_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  published_at: string;
  // Per-language overrides; null when the admin hasn't translated yet.
  title_uz?: string | null;
  title_ru?: string | null;
  description_uz?: string | null;
  description_ru?: string | null;
}

function pickLocalized(v: Video, lang: Lang): { title: string; description: string } {
  const tKey = `title_${lang}` as const;
  const dKey = `description_${lang}` as const;
  return {
    title: (v[tKey]?.trim() || v.title) ?? "",
    description: (v[dKey]?.trim() || v.description) ?? "",
  };
}

export default function VideoCard({
  video,
  isPlaying,
  onPlay,
  lang,
  tapToPlay,
}: {
  video: Video;
  isPlaying: boolean;
  onPlay: () => void;
  lang?: Lang;
  tapToPlay?: string;
}) {
  // Fall back to context if props weren't passed (used by VideoGrid both from
  // server and client parents).
  const { lang: ctxLang, t } = useLang();
  const effectiveLang = lang ?? ctxLang;
  const effectiveTapToPlay = tapToPlay ?? t("videos.tapToPlay");
  const { title, description } = pickLocalized(video, effectiveLang);

  return (
    <div className="flex flex-col rounded-xl overflow-hidden bg-elevated border border-gray-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow">
      <div onClick={onPlay}>
        <VideoCover
          youtubeId={video.youtube_id}
          title={title}
          thumbnailUrl={video.thumbnail_url}
          playing={isPlaying}
          tapToPlay={effectiveTapToPlay}
        />
      </div>

      <div className="flex flex-col gap-2 p-5 flex-1">
        <span className="text-gray-400 dark:text-gray-500 text-xs">{formatDateLong(video.published_at, effectiveLang)}</span>
        <h2 className="text-navy dark:text-white font-bold text-base leading-snug line-clamp-2">{title}</h2>
        {description && (
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-2 flex-1">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
