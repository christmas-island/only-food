import Link from "next/link";
import { Creator } from "@/lib/types";

interface CreatorCardProps {
  creator: Creator;
}

function formatFollowers(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

export default function CreatorCard({ creator }: CreatorCardProps) {
  return (
    <Link
      href={`/creator/${creator.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900 transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/5"
    >
      {/* Avatar / gradient header */}
      <div className={`h-28 bg-gradient-to-br ${creator.gradient} relative`}>
        <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-90 group-hover:scale-110 transition-transform">
          {creator.avatar}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors">
            {creator.name}
          </h3>
          <span className="text-xs font-medium text-zinc-500">{creator.category}</span>
        </div>
        <p className="text-xs text-zinc-500 mb-3">{creator.handle}</p>
        <p className="text-sm text-zinc-400 line-clamp-2 mb-4">{creator.bio}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-zinc-500 mb-4">
          <span className="flex items-center gap-1">
            <span className="text-amber-400">👥</span> {formatFollowers(creator.followers)}
          </span>
          <span className="flex items-center gap-1">
            <span className="text-amber-400">📖</span> {creator.recipes} recipes
          </span>
          <span className="flex items-center gap-1">
            <span className="text-amber-400">⭐</span> {creator.rating}
          </span>
        </div>

        {/* Subscribe button */}
        <div className="w-full rounded-full bg-white/5 py-2 text-center text-sm font-semibold text-amber-400 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-600 group-hover:text-white transition-all">
          Subscribe
        </div>
      </div>
    </Link>
  );
}
