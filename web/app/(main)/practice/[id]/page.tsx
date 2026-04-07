import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, TrendingUp, Star, ArrowLeft, Play, Heart } from "lucide-react";
import { MOCK_PRACTICES } from "@/lib/mock-data";

export function generateStaticParams() {
  return MOCK_PRACTICES.map((p) => ({ id: p.id }));
}

export default async function PracticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const practice = MOCK_PRACTICES.find((p) => p.id === id);
  if (!practice) notFound();

  const related = MOCK_PRACTICES.filter(
    (p) => p.id !== id && p.category === practice.category
  ).slice(0, 3);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12 space-y-16">
      {/* Back */}
      <Link
        href="/practice"
        className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-body text-sm"
      >
        <ArrowLeft size={16} />
        Back to Practice
      </Link>

      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Thumbnail */}
        <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] bg-surface-container-low group shadow-xl">
          <Image
            src={practice.thumbnailUrl}
            alt={practice.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
            <div className="flex gap-2">
              {practice.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/15 backdrop-blur text-white text-xs rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          {practice.isNew && (
            <span className="inline-block px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-widest">
              New
            </span>
          )}

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
            {practice.title}
          </h1>

          <p className="text-lg text-on-surface-variant leading-relaxed">
            {practice.description}
          </p>

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-6 py-8 border-t border-outline-variant/20">
            {[
              { label: "Duration", value: `${practice.duration} min`, Icon: Clock },
              { label: "Level", value: practice.level, Icon: TrendingUp },
              { label: "Style", value: practice.category, Icon: Star },
              {
                label: "Rating",
                value: `${practice.rating} (${practice.reviewCount})`,
                Icon: Star,
              },
            ].map(({ label, value, Icon }) => (
              <div key={label} className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-on-surface-variant font-bold flex items-center gap-1">
                  <Icon size={12} className="text-secondary" />
                  {label}
                </p>
                <p className="font-serif text-xl font-bold text-primary">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <p className="text-on-surface-variant text-sm">
            Instructor:{" "}
            <span className="font-semibold text-on-surface">
              {practice.instructor}
            </span>
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/practice/${practice.id}/watch`}
              className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-container transition-all flex items-center gap-3"
            >
              <Play size={20} fill="currentColor" />
              Begin Practice
            </Link>
            <button
              aria-label="Save to favourites"
              className="w-14 h-14 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-outline-variant transition-colors"
            >
              <Heart size={22} className="text-primary" />
            </button>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="space-y-8">
          <h2 className="text-2xl font-serif font-bold text-primary">
            More {practice.category} Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/practice/${r.id}`}
                className="group cursor-pointer space-y-4"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-container">
                  <Image
                    src={r.thumbnailUrl}
                    alt={r.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="33vw"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1 flex items-center gap-2">
                    <Clock size={13} /> {r.duration} min · {r.level}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
