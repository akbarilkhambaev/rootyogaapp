import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ChefHat, ArrowLeft } from "lucide-react";
import { MOCK_RECIPES } from "@/lib/mock-data";

export function generateStaticParams() {
  return MOCK_RECIPES.map((r) => ({ id: r.id }));
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = MOCK_RECIPES.find((r) => r.id === id);
  if (!recipe) notFound();

  const related = MOCK_RECIPES.filter(
    (r) => r.id !== id && r.category === recipe.category
  ).slice(0, 3);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12 space-y-16">
      <Link
        href="/recipes"
        className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-body"
      >
        <ArrowLeft size={16} />
        Back to Recipes
      </Link>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Image */}
        <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] bg-surface-container-low shadow-xl sticky top-28">
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Content */}
        <div className="space-y-8 pt-4">
          <div className="space-y-2">
            <div className="flex items-center gap-4 text-secondary">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
                <Clock size={13} />
                {recipe.prepTime} Min
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
                <ChefHat size={13} />
                {recipe.difficulty}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">
                {recipe.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
              {recipe.title}
            </h1>
          </div>

          <p className="text-lg text-on-surface-variant leading-relaxed">
            {recipe.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 bg-surface-container rounded-full text-sm text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Placeholder sections */}
          <div className="space-y-6 pt-4">
            <div className="p-8 rounded-3xl bg-surface-container-low space-y-4">
              <h2 className="font-serif text-2xl font-bold text-primary">
                Ingredients
              </h2>
              <p className="text-on-surface-variant text-sm italic">
                Full ingredient list will be stored in Supabase and loaded here.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-surface-container-low space-y-4">
              <h2 className="font-serif text-2xl font-bold text-primary">
                Method
              </h2>
              <p className="text-on-surface-variant text-sm italic">
                Step-by-step instructions will be loaded from the database.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="space-y-8">
          <h2 className="text-2xl font-serif font-bold text-primary">
            More {recipe.category} Recipes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/recipes/${r.id}`}
                className="group space-y-4"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-surface-container">
                  <Image
                    src={r.imageUrl}
                    alt={r.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="33vw"
                  />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
