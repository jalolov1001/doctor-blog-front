"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoCoverProps {
  youtubeId: string;
  title: string;
  thumbnailUrl: string;
  playing?: boolean;
  tapToPlay?: string;
}

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const rings = [0, 0.45, 0.9];

function HeartRing({ delay }: { delay: number }) {
  return (
    <motion.svg
      width={90}
      height={90}
      viewBox="0 0 24 24"
      fill="none"
      stroke="rgba(220,38,38,0.55)"
      strokeWidth={0.6}
      className="absolute"
      animate={{ scale: [1, 1.85], opacity: [0.55, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, delay, ease: "easeOut" }}
    >
      <path d={HEART_PATH} />
    </motion.svg>
  );
}

export default function VideoCover({
  youtubeId,
  title,
  thumbnailUrl,
  playing = false,
  tapToPlay,
}: VideoCoverProps) {
  const [localPlaying, setLocalPlaying] = useState(false);
  const isPlaying = playing || localPlaying;

  return (
    <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
      <AnimatePresence>
        {!isPlaying && (
          <motion.div
            key="cover"
            className="absolute inset-0 cursor-pointer overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            onClick={() => setLocalPlaying(true)}
          >
            {/* Thumbnail */}
            {thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumbnailUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-red-100 to-navy/10" />
            )}

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

            {/* Rings + button */}
            <div className="absolute inset-0 flex items-center justify-center">
              {rings.map((delay) => (
                <HeartRing key={delay} delay={delay} />
              ))}

              {/* Heart-shaped glassmorphism button */}
              <motion.div
                className="relative z-10 flex items-center justify-center"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Heart fill */}
                <svg
                  width={72}
                  height={72}
                  viewBox="0 0 24 24"
                  className="drop-shadow-lg"
                >
                  {/* Blurred glass fill */}
                  <path
                    d={HEART_PATH}
                    fill="rgba(220,38,38,0.22)"
                    stroke="rgba(220,38,38,0.7)"
                    strokeWidth={0.8}
                  />
                </svg>

                {/* Play icon centered over the heart */}
                <svg
                  width={22}
                  height={22}
                  viewBox="0 0 24 24"
                  fill="white"
                  className="absolute"
                  style={{ marginLeft: 3, marginTop: -2 }}
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </motion.div>
            </div>

            {/* Mobile label */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center sm:hidden">
              <span
                className="text-white text-xs font-semibold tracking-widest uppercase px-4 py-1 rounded-full"
                style={{
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                }}
              >
                {tapToPlay ?? "Tap to play"}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isPlaying && (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
