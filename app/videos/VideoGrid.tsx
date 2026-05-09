"use client";

import { useState } from "react";
import VideoCard, { type Video } from "./VideoCard";
import type { Lang } from "../i18n/dictionary";

export default function VideoGrid({
  videos,
  lang,
  tapToPlay,
}: {
  videos: Video[];
  lang?: Lang;
  tapToPlay?: string;
}) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {videos.map(video => (
        <VideoCard
          key={video.id}
          video={video}
          isPlaying={playingId === video.youtube_id}
          onPlay={() => setPlayingId(video.youtube_id)}
          lang={lang}
          tapToPlay={tapToPlay}
        />
      ))}
    </div>
  );
}
