import type { Metadata } from "next";
import { wishlistItems } from "@/data/wishlist-items";
import { creators } from "@/data/creators";
import WishlistItemCard from "@/components/WishlistItemCard";

export const metadata: Metadata = {
  title: "Wishlists — OnlyFood",
  description: "Support your favorite food creators by gifting items from their wishlists. Kitchen tools, gadgets, and ingredients they actually want.",
};

const categories = [...new Set(wishlistItems.map((w) => w.category))];

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-5xl mb-4">🎁</div>
        <h1 className="text-4xl font-bold sm:text-5xl mb-4">
          Creator <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">Wishlists</span>
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Want to support your favorite creators beyond a subscription? Send them the tools
          and ingredients they actually want. It&apos;s like a registry, but for food people. 🧡
        </p>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap justify-center gap-8 mb-12">
        <div className="text-center">
          <div className="text-2xl font-bold text-amber-400">{wishlistItems.length}</div>
          <div className="text-xs text-zinc-500">Items wishlisted</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-amber-400">
            {wishlistItems.filter((w) => w.claimed).length}
          </div>
          <div className="text-xs text-zinc-500">Already gifted 🎉</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-amber-400">
            ${wishlistItems.reduce((sum, w) => sum + w.price, 0).toFixed(0)}
          </div>
          <div className="text-xs text-zinc-500">Total value</div>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            className="rounded-full border border-white/5 bg-white/5 px-4 py-1.5 text-sm text-zinc-400 hover:border-amber-500/30 hover:text-amber-400 transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {wishlistItems.map((item) => (
          <WishlistItemCard key={item.id} item={item} />
        ))}
      </div>

      {/* How it works */}
      <section className="mt-20 rounded-2xl border border-white/5 bg-zinc-900 p-8">
        <h2 className="text-2xl font-bold mb-8 text-center">How Gifting Works</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="text-4xl mb-3">👀</div>
            <h3 className="font-semibold text-white mb-2">1. Browse Wishlists</h3>
            <p className="text-sm text-zinc-400">
              Explore items your favorite creators have curated — from knives to Dutch ovens.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">💳</div>
            <h3 className="font-semibold text-white mb-2">2. Gift an Item</h3>
            <p className="text-sm text-zinc-400">
              Click &quot;Gift This&quot; and we handle the rest. The creator gets notified immediately.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">🧡</div>
            <h3 className="font-semibold text-white mb-2">3. Feel the Love</h3>
            <p className="text-sm text-zinc-400">
              Creators often send personalized thank-yous. Some even make a recipe using your gift!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
