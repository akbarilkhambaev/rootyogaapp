"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Star, TrendingUp, SlidersHorizontal } from "lucide-react";
import { MOCK_PRACTICES } from "@/lib/mock-data";
import type { PracticeCategory, PracticeLevel } from "@/lib/types";

const CATEGORIES: PracticeCategory[] = [
  "Hatha",
  "Vinyasa",
  "Power",
  "Restorative",
  "Yin",
  "Prenatal",
  "Meditation",
];

const LEVELS: PracticeLevel[] = [
  "Foundation",
  "Intermediate",
  "Advanced",
  "All Levels",
];

const DURATIONS = [
  { label: "Under 15 min", min: 0, max: 15 },
  { label: "15 – 45 min", min: 15, max: 45 },
  { label: "45+ min", min: 45, max: Infinity },
];

export default function PracticePage() {
  const [category, setCategory] = useState<PracticeCategory | "All">("All");
  const [levels, setLevels] = useState<Set<PracticeLevel>>(new Set());
  const [duration, setDuration] = useState<number | null>(null);

  const toggleLevel = (l: PracticeLevel) =>
    setLevels((prev) => {
      const next = new Set(prev);
      if (next.has(l)) {
        next.delete(l);
      } else {
        next.add(l);
      }
      return next;
    });

  const filtered = useMemo(() => {
    return MOCK_PRACTICES.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (levels.size > 0 && !levels.has(p.level)) return false;
      if (duration !== null) {
        const band = DURATIONS[duration];
        if (p.duration < band.min || p.duration >= band.max) return false;
      }
      return true;
    });
  }, [category, levels, duration]);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="mb-14">
        <div className="flex flex-col md:flex-row gap-12 items-end">
          <div className="max-w-2xl">
            <span className="font-body text-secondary font-semibold uppercase tracking-widest text-xs mb-4 block">
              The Catalog
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-primary leading-tight font-black mb-6">
              Return to your <br />
              <em>natural rhythm.</em>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-lg leading-relaxed">
              Browse our editorial collection of curated practices, designed to
              ground your spirit and strengthen your vessel.
            </p>
          </div>
          <div className="flex-1 hidden lg:block pb-4">
            <div className="h-px bg-outline-variant w-full opacity-30" />
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* ── Sidebar Filters ────────────────────────────────────────────── */}
        <aside className="w-full lg:w-64 space-y-10 shrink-0">
          <div className="flex items-center gap-2 text-primary font-serif font-bold text-xl">
            <SlidersHorizontal size={18} />
            Filters
          </div>

          {/* Category */}
          <div>
            <h3 className="font-serif text-lg text-primary font-bold mb-4">
              Style
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory("All")}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  category === "All"
                    ? "bg-secondary-container text-on-secondary-container"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-outline-variant"
                }`}
              >
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    category === c
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-surface-container-high text-on-surface-variant hover:bg-outline-variant"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Level */}
          <div>
            <h3 className="font-serif text-lg text-primary font-bold mb-4">
              Level
            </h3>
            <div className="space-y-3">
              {LEVELS.map((l) => (
                <label
                  key={l}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={levels.has(l)}
                    onChange={() => toggleLevel(l)}
                    className="rounded border-outline-variant text-primary focus:ring-primary h-4 w-4 accent-[#526442]"
                  />
                  <span className="text-on-surface-variant group-hover:text-primary transition-colors">
                    {l}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <h3 className="font-serif text-lg text-primary font-bold mb-4">
              Duration
            </h3>
            <div className="space-y-3">
              {DURATIONS.map((d, i) => (
                <label
                  key={d.label}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="radio"
                    name="duration"
                    checked={duration === i}
                    onChange={() => setDuration(duration === i ? null : i)}
                    className="border-outline-variant text-primary focus:ring-primary h-4 w-4 accent-[#526442]"
                  />
                  <span className="text-on-surface-variant group-hover:text-primary transition-colors">
                    {d.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset */}
          {(category !== "All" || levels.size > 0 || duration !== null) && (
            <button
              onClick={() => {
                setCategory("All");
                setLevels(new Set());
                setDuration(null);
              }}
              className="text-sm text-on-surface-variant hover:text-primary transition-colors underline"
            >
              Clear all filters
            </button>
          )}
        </aside>

        {/* ── Grid ─────────────────────────────────────────────────────── */}
        <div className="flex-1">
          <p className="text-sm text-on-surface-variant mb-8">
            {filtered.length} practice{filtered.length !== 1 ? "s" : ""} found
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-24 text-on-surface-variant font-serif text-xl">
              No practices match these filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.map((p) => (
                <Link
                  key={p.id}
                  href={`/practice/${p.id}`}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-5 bg-surface-container transition-shadow duration-500 group-hover:shadow-lg">
                    <Image
                      src={p.thumbnailUrl}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {p.isNew && (
                      <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-primary">
                        New
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-2xl text-primary font-bold group-hover:text-secondary transition-colors leading-tight">
                        {p.title}
                      </h3>
                      <div className="flex items-center gap-1 mt-1 shrink-0">
                        <Star
                          size={12}
                          fill="#c2b090"
                          className="text-on-tertiary-container"
                        />
                        <span className="text-xs font-bold text-primary">
                          {p.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-on-surface-variant line-clamp-2">
                      {p.description}
                    </p>

                    <div className="flex items-center gap-4 pt-2">
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} className="text-secondary" />
                        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-tighter">
                          {p.duration} min
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-secondary" />
                        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-tighter">
                          {p.level}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
