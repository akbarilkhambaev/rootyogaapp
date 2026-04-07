import Image from "next/image";
import Link from "next/link";
import { Clock, ChefHat } from "lucide-react";
import { MOCK_RECIPES } from "@/lib/mock-data";

const CATEGORIES = [
  "All",
  "Smoothie",
  "Bowl",
  "Salad",
  "Tea",
  "Soup",
  "Snack",
];

export default function RecipesPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12 space-y-16">
      {/* Header */}
      <section className="space-y-4">
        <span className="text-secondary text-xs font-bold uppercase tracking-widest">
          Sacred Fuel
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary leading-tight">
          Nourish your <br />
          <em>practice.</em>
        </h1>
        <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
          Wholesome, plant-forward recipes designed to complement your yoga
          journey. Each dish is crafted to energise, restore, and ground.
        </p>
      </section>

      {/* Category pills — static render; can be made interactive with "use client" if needed */}
      <div className="flex flex-wrap gap-3">
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={c === "All" ? "/recipes" : `/recipes?category=${c}`}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              c === "All"
                ? "bg-secondary-container text-on-secondary-container"
                : "bg-surface-container-high text-on-surface-variant hover:bg-outline-variant"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      {/* Recipe grid — editorial staggered layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16">
        {MOCK_RECIPES.map((recipe, i) => (
          <Link
            key={recipe.id}
            href={`/recipes/${recipe.id}`}
            className={`group cursor-pointer space-y-5 ${
              i % 3 === 1 ? "md:mt-16" : ""
            }`}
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
                <span className="ml-auto text-on-surface-variant flex items-center gap-1 text-xs">
                  <ChefHat size={13} />
                  {recipe.category}
                </span>
              </div>
              <h2 className="text-2xl font-serif font-bold text-primary group-hover:text-secondary transition-colors leading-snug">
                {recipe.title}
              </h2>
              <p className="text-on-surface-variant text-sm line-clamp-2">
                {recipe.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {recipe.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-surface-container rounded-full text-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
