import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { recipes, getRecipeById } from "@/data/recipes";
import { getCreatorBySlug } from "@/data/creators";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const recipe = getRecipeById(id);
  if (!recipe) return { title: "Recipe Not Found — OnlyFood" };
  return {
    title: `${recipe.title} — OnlyFood`,
    description: recipe.description,
  };
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) notFound();

  const creator = getCreatorBySlug(recipe.creatorSlug);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
        <Link href="/explore" className="hover:text-amber-400">Explore</Link>
        <span>/</span>
        <span className="text-zinc-400">{recipe.category}</span>
        <span>/</span>
        <span className="text-white">{recipe.title}</span>
      </nav>

      {/* Hero */}
      <div className={`relative h-64 sm:h-80 rounded-3xl bg-gradient-to-br ${recipe.gradient} mb-8 overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center text-8xl sm:text-9xl opacity-90">
          {recipe.emoji}
        </div>
      </div>

      {/* Title section */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {recipe.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-400">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-bold sm:text-4xl mb-3">{recipe.title}</h1>

        {/* Creator attribution */}
        {creator && (
          <Link
            href={`/creator/${creator.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 hover:bg-white/10 transition-colors"
          >
            <span className="text-2xl">{creator.avatar}</span>
            <div>
              <div className="text-sm font-semibold text-white">{creator.name}</div>
              <div className="text-xs text-zinc-500">{creator.handle}</div>
            </div>
            <span className="ml-2 text-xs font-semibold text-amber-400">Subscribe →</span>
          </Link>
        )}
      </div>

      {/* Video placeholder */}
      <div className="mb-8 rounded-2xl border border-white/5 bg-zinc-900 p-12 text-center">
        <div className="text-5xl mb-3">▶️</div>
        <p className="text-sm text-zinc-500">Video tutorial available for subscribers</p>
        <button className="mt-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity">
          Unlock Video ($9.99/mo)
        </button>
      </div>

      {/* Description */}
      <p className="text-zinc-300 text-lg leading-relaxed mb-8">{recipe.description}</p>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-4 text-center">
          <div className="text-2xl mb-1">⏱️</div>
          <div className="text-xs text-zinc-500">Prep</div>
          <div className="text-sm font-semibold text-white">{recipe.prepTime}</div>
        </div>
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-4 text-center">
          <div className="text-2xl mb-1">🔥</div>
          <div className="text-xs text-zinc-500">Cook</div>
          <div className="text-sm font-semibold text-white">{recipe.cookTime}</div>
        </div>
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-4 text-center">
          <div className="text-2xl mb-1">🍽️</div>
          <div className="text-xs text-zinc-500">Serves</div>
          <div className="text-sm font-semibold text-white">{recipe.servings}</div>
        </div>
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-4 text-center">
          <div className="text-2xl mb-1">📊</div>
          <div className="text-xs text-zinc-500">Level</div>
          <div className="text-sm font-semibold text-white">{recipe.difficulty}</div>
        </div>
      </div>

      {/* Two column: ingredients + steps */}
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        {/* Ingredients */}
        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>🛒</span> Ingredients
          </h2>
          <ul className="space-y-3">
            {recipe.ingredients.map((ingredient, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border border-amber-500/30 text-amber-400 text-xs">
                  ○
                </span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>👩‍🍳</span> Instructions
          </h2>
          <ol className="space-y-6">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm text-zinc-300 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 rounded-2xl border border-amber-500/20 bg-gradient-to-r from-amber-600/10 to-transparent p-6 text-center">
        <p className="text-zinc-300 mb-4">
          Want more recipes like this? Subscribe to {creator?.name} for exclusive content.
        </p>
        <Link
          href={`/creator/${recipe.creatorSlug}`}
          className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
        >
          View {creator?.name}&apos;s Profile
        </Link>
      </div>
    </div>
  );
}
