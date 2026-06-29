import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { creators, getCreatorBySlug } from "@/data/creators";
import { getRecipesByCreator } from "@/data/recipes";
import { wishlistItems } from "@/data/wishlist-items";
import SubscriptionTier from "@/components/SubscriptionTier";
import RecipeCard from "@/components/RecipeCard";
import WishlistItemCard from "@/components/WishlistItemCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return creators.map((creator) => ({ slug: creator.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const creator = getCreatorBySlug(slug);
  if (!creator) return { title: "Creator Not Found — OnlyFood" };
  return {
    title: `${creator.name} — OnlyFood`,
    description: creator.bio,
  };
}

function formatFollowers(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

export default async function CreatorProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const creator = getCreatorBySlug(slug);

  if (!creator) notFound();

  const creatorRecipes = getRecipesByCreator(slug);
  const creatorWishlist = wishlistItems.filter((w) => w.creatorSlug === slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className={`relative h-48 sm:h-64 rounded-3xl bg-gradient-to-br ${creator.gradient} mb-8 overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-80">
          {creator.avatar}
        </div>
      </div>

      {/* Profile header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{creator.name}</h1>
          <p className="text-zinc-500 mb-3">{creator.handle} · {creator.category}</p>
          <p className="text-zinc-400 max-w-2xl">{creator.bio}</p>
        </div>
        <div className="flex gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white">{formatFollowers(creator.followers)}</div>
            <div className="text-xs text-zinc-500">Followers</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{creator.recipes}</div>
            <div className="text-xs text-zinc-500">Recipes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">⭐ {creator.rating}</div>
            <div className="text-xs text-zinc-500">Rating</div>
          </div>
        </div>
      </div>

      {/* Subscription Tiers */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Subscribe to {creator.name.split(" ")[0]}</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {creator.tiers.map((tier) => (
            <SubscriptionTier key={tier.name} tier={tier} />
          ))}
        </div>
      </section>

      {/* Recipes */}
      {creatorRecipes.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Recipes by {creator.name.split(" ")[0]}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {creatorRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>
      )}

      {/* Wishlist */}
      {creatorWishlist.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2">{creator.name.split(" ")[0]}&apos;s Wishlist</h2>
          <p className="text-zinc-400 mb-6">Want to support? Send a gift they actually want. 🎁</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {creatorWishlist.map((item) => (
              <WishlistItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Private Lessons Booking */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-2">Book a Private Lesson</h2>
        <p className="text-zinc-400 mb-6">1-on-1 cooking sessions with {creator.name}</p>

        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
              const available = i % 3 !== 0;
              return (
                <div
                  key={day}
                  className={`rounded-xl border p-4 text-center transition-all ${
                    available
                      ? "border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50 cursor-pointer"
                      : "border-white/5 bg-white/[0.02] opacity-40"
                  }`}
                >
                  <div className="text-xs text-zinc-500 mb-1">{day}</div>
                  <div className="text-sm font-semibold text-white">
                    {available ? "6:00 PM" : "—"}
                  </div>
                  {available && (
                    <div className="text-xs text-amber-400 mt-1">$24.99</div>
                  )}
                </div>
              );
            })}
          </div>
          <button className="w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-600 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity">
            Request a Lesson
          </button>
        </div>
      </section>
    </div>
  );
}
