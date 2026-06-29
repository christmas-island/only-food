import Link from "next/link";
import { Recipe } from "@/lib/types";

interface RecipeCardProps {
  recipe: Recipe;
}

const difficultyColors: Record<Recipe["difficulty"], string> = {
  Easy: "text-green-400 bg-green-400/10",
  Medium: "text-amber-400 bg-amber-400/10",
  Hard: "text-red-400 bg-red-400/10",
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link
      href={`/recipe/${recipe.id}`}
      className="group overflow-hidden rounded-2xl border border-white/5 bg-zinc-900 transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/5"
    >
      {/* Image placeholder */}
      <div className={`relative h-44 bg-gradient-to-br ${recipe.gradient}`}>
        <div className="absolute inset-0 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
          {recipe.emoji}
        </div>
        <div className="absolute top-3 left-3">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${difficultyColors[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="rounded-full bg-black/40 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
            ⏱ {recipe.prepTime}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors mb-1">
          {recipe.title}
        </h3>
        <p className="text-xs text-zinc-500 mb-3">
          by <span className="text-zinc-400">{recipe.creatorName}</span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {recipe.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
