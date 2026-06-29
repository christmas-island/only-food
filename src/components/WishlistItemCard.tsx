import { WishlistItem } from "@/lib/types";

interface WishlistItemCardProps {
  item: WishlistItem;
}

export default function WishlistItemCard({ item }: WishlistItemCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/5 bg-zinc-900 transition-all hover:border-amber-500/30">
      {/* Image placeholder */}
      <div className={`relative h-40 bg-gradient-to-br ${item.gradient}`}>
        <div className="absolute inset-0 flex items-center justify-center text-5xl">
          {item.emoji}
        </div>
        {item.claimed && (
          <div className="absolute top-3 right-3 rounded-full bg-green-500/20 px-2.5 py-0.5 text-xs font-medium text-green-400">
            ✓ Claimed
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-zinc-500">{item.category}</span>
          <span className="text-lg font-bold text-amber-400">${item.price.toFixed(2)}</span>
        </div>
        <h3 className="font-semibold text-white mb-2">{item.name}</h3>
        <p className="text-sm text-zinc-400 line-clamp-2 mb-4">{item.description}</p>

        <button
          disabled={item.claimed}
          className={`w-full rounded-full py-2 text-sm font-semibold transition-all ${
            item.claimed
              ? "cursor-not-allowed bg-white/5 text-zinc-600"
              : "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90"
          }`}
        >
          {item.claimed ? "Gifted! 🎁" : "Gift This 🎁"}
        </button>
      </div>
    </div>
  );
}
