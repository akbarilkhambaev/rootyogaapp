import Image from "next/image";
import Link from "next/link";
import { Play, ArrowRight, Clock } from "lucide-react";
import {
  MOCK_FEATURED_PRACTICE,
  CONTINUE_WATCHING,
  YOGA_STYLES,
  MOCK_RECIPES,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const featured = MOCK_FEATURED_PRACTICE;
  const recipes = MOCK_RECIPES.slice(0, 3);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-10 space-y-28">
      {/* ── Hero: Today's Practice ───────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text */}
        <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-widest">
            Today&apos;s Intent
          </span>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary leading-[1.1] tracking-tight">
            Practice for you{" "}
            <br />
            <em className="text-secondary not-italic italic">today.</em>
          </h1>

          <p className="text-lg md:text-xl text-on-surface-variant max-w-md font-body leading-relaxed">
            A {featured.duration}-minute grounding flow designed to anchor your
            energy and restore inner balance.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/practice/${featured.id}/watch`}
              className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-container transition-all flex items-center gap-3"
            >
              <Play size={20} fill="currentColor" />
              Begin Practice
            </Link>
            <Link
              href={`/practice/${featured.id}`}
              className="text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-surface-container-low transition-all"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="relative rounded-[2rem] overflow-hidden aspect-[16/10] bg-surface-container-low group shadow-xl">
            <Image
              src={featured.thumbnailUrl}
              alt={featured.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60 pointer-events-none" />
            <div className="absolute bottom-8 right-8">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30">
                <Play size={28} className="text-white" fill="white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Explore Styles ───────────────────────────────────────────────── */}
      <section className="space-y-10">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-4xl font-serif font-bold text-primary">
              Explore Styles
            </h2>
            <p className="text-on-surface-variant font-body">
              Find the movement that speaks to your spirit.
            </p>
          </div>
          <Link
            href="/practice"
            className="text-primary font-bold border-b border-primary pb-0.5 hover:text-secondary hover:border-secondary transition-colors flex items-center gap-1"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {YOGA_STYLES.slice(0, 2).map((style, i) => (
            <div
              key={style.id}
              className={`${i === 0 ? "md:col-span-2" : ""} relative h-80 rounded-3xl overflow-hidden group bg-surface-container-high`}
            >
              <Image
                src={style.imageUrl}
                alt={style.name}
                fill
                className="object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 space-y-2">
                <h3 className="text-3xl font-serif text-white font-bold">
                  {style.name}
                </h3>
                {i === 0 && (
                  <p className="text-white/80 font-body text-sm max-w-xs">
                    {style.description}
                  </p>
                )}
              </div>
            </div>
          ))}

          {YOGA_STYLES.slice(2, 4).map((style, i) => {
            if (i === 1)
              return (
                <div
                  key={style.id}
                  className="md:col-span-4 relative h-64 rounded-3xl overflow-hidden group bg-surface-container-high"
                >
                  <Image
                    src={style.imageUrl}
                    alt={style.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-center px-12 space-y-2">
                    <h3 className="text-3xl font-serif text-white font-bold">
                      {style.name}
                    </h3>
                    <p className="text-white/80 font-body text-base max-w-sm">
                      {style.description}
                    </p>
                    <Link
                      href="/practice?category=Prenatal"
                      className="inline-flex items-center gap-2 text-white font-bold group/link"
                    >
                      Explore Prenatal
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              );
            return (
              <div
                key={style.id}
                className="relative h-80 rounded-3xl overflow-hidden group bg-surface-container-high"
              >
                <Image
                  src={style.imageUrl}
                  alt={style.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-serif text-white font-bold">
                    {style.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Continue Watching ─────────────────────────────────────────────── */}
      {CONTINUE_WATCHING.length > 0 && (
        <section className="space-y-8">
          <h2 className="text-3xl font-serif font-bold text-primary">
            Continue Watching
          </h2>

          <div className="flex gap-8 overflow-x-auto hide-scrollbar pb-4 -mx-2 px-2 snap-x">
            {CONTINUE_WATCHING.map((p) => (
              <Link
                key={p.id}
                href={`/practice/${p.id}/watch`}
                className="flex-none w-72 md:w-80 snap-start space-y-4 group"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-container-high">
                  <Image
                    src={p.thumbnailUrl}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                  {/* Progress bar */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container">
                    <div
                      className="h-full bg-secondary transition-all"
                      style={{ width: `${p.progress ?? 0}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-secondary uppercase tracking-widest">
                    {p.category}
                  </p>
                  <h4 className="text-xl font-serif font-bold text-primary group-hover:text-secondary transition-colors">
                    {p.title}
                  </h4>
                  <p className="text-sm text-on-surface-variant flex items-center gap-1">
                    <Clock size={13} />
                    {Math.round(p.duration * (1 - (p.progress ?? 0) / 100))} min
                    remaining
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── Nourish / Recipes preview ─────────────────────────────────────── */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-serif font-bold text-primary">
              Nourish
            </h2>
            <p className="text-on-surface-variant font-body">
              Mindful meals to complement your practice.
            </p>
          </div>
          <Link
            href="/recipes"
            className="text-primary font-bold border-b border-primary pb-0.5 hover:text-secondary hover:border-secondary transition-colors flex items-center gap-1"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {recipes.map((recipe, i) => (
            <Link
              key={recipe.id}
              href={`/recipes/${recipe.id}`}
              className={`space-y-6 group cursor-pointer ${i === 1 ? "pt-12 md:pt-24" : ""}`}
            >
              <div className="rounded-[2.5rem] overflow-hidden aspect-[4/5] bg-surface-container-low">
                <Image
                  src={recipe.imageUrl}
                  alt={recipe.title}
                  width={600}
                  height={750}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="space-y-3 px-2">
                <div className="flex items-center gap-3 text-secondary">
                  <Clock size={14} />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    {recipe.prepTime} Min • {recipe.difficulty}
                  </span>
                </div>
                <h4 className="text-2xl font-serif font-bold text-primary group-hover:text-secondary transition-colors">
                  {recipe.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
