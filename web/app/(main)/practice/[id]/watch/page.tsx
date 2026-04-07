"use client";

import { notFound } from "next/navigation";
import { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { MOCK_PRACTICES } from "@/lib/mock-data";

export default function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const practice = MOCK_PRACTICES.find((p) => p.id === id);
  if (!practice) notFound();

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress] = useState(practice.progress ?? 0);

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        <Link
          href={`/practice/${practice.id}`}
          className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-body"
        >
          <ArrowLeft size={16} />
          Back
        </Link>
        <span className="font-serif italic text-white/90 text-lg">
          Root Yoga
        </span>
      </div>

      {/* Video area */}
      <div className="flex-1 flex items-center justify-center px-4 pb-4">
        <div className="w-full max-w-5xl">
          {/* Player container */}
          <div className="relative rounded-[1.5rem] overflow-hidden aspect-video bg-black/40 group">
            {/* Placeholder — replace with <video> when you have real video URLs */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="zen-loader w-20 h-20 rounded-full"
                style={{ backgroundColor: "#526442", opacity: 0.6 }}
              />
              <span className="absolute text-white/50 font-serif text-xl mt-28">
                Video plays here
              </span>
            </div>

            {/* Controls overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 gap-4">
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                <div
                  className="h-full bg-secondary transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {/* Buttons */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {}}
                  aria-label="Skip back 10s"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <SkipBack size={22} />
                </button>
                <button
                  onClick={() => setPlaying(!playing)}
                  aria-label={playing ? "Pause" : "Play"}
                  className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  {playing ? <Pause size={22} /> : <Play size={22} fill="white" />}
                </button>
                <button
                  onClick={() => {}}
                  aria-label="Skip forward 10s"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <SkipForward size={22} />
                </button>
                <button
                  onClick={() => setMuted(!muted)}
                  aria-label={muted ? "Unmute" : "Mute"}
                  className="text-white/80 hover:text-white transition-colors ml-auto"
                >
                  {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <button
                  aria-label="Fullscreen"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <Maximize2 size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Practice info below player */}
      <div className="px-6 md:px-12 pb-12 text-white max-w-5xl mx-auto w-full">
        <p className="text-secondary text-xs font-bold uppercase tracking-widest mb-2">
          {practice.category} · {practice.level}
        </p>
        <h1 className="text-3xl font-serif font-bold mb-2">{practice.title}</h1>
        <p className="text-white/60 text-sm">{practice.instructor}</p>
      </div>
    </div>
  );
}
