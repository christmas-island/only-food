import type { Metadata } from "next";
import { creators } from "@/data/creators";
import { recipes } from "@/data/recipes";
import CreatorCard from "@/components/CreatorCard";
import RecipeCard from "@/components/RecipeCard";

export const metadata: Metadata = {
  title: "Explore Creators — OnlyFood",
  description: "Discover food creators across every category — BBQ, sushi, baking, vegan, cocktails, and more.",
};

const categories = [
  { emoji: "🥖", name: "Baking", count: 124 },
  { emoji: "🔥", name: "BBQ", count: 89 },
  { emoji: "🥗", name: "Vegan", count: 156 },
  { emoji: "🍣", name: "Sushi", count: 42 },
  { emoji: "🍝", name: "Pasta", count: 98 },
  { emoji: "🍸", name: "Cocktails", count: 67 },
];

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold sm:text-5xl mb-4">
          Explore <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">creators</span>
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Discover talented food creators from around the world. Find your next favorite chef, baker, pitmaster, or mixologist.
        </p>
      </div>

      {/* Categories */}
      <div className="mb-12">
        <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wide mb-4">Browse by category</h2>
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="flex flex-col items-center gap-2 rounded-2xl border border-white/5 bg-zinc-900 p-4 transition-all hover:border-amber-500/30 hover:bg-amber-500/5 group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className="text-sm font-medium text-white">{cat.name}</span>
              <span className="text-xs text-zinc-500">{cat.count} creators</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending content */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">🔥</span>
          <h2 className="text-2xl font-bold">Trending Content</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recipes.slice(0, 4).map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      {/* All creators */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">👥</span>
          <h2 className="text-2xl font-bold">All Creators</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {creators.map((creator) => (
            <CreatorCard key={creator.slug} creator={creator} />
          ))}
        </div>
      </div>
    </div>
  );
}
