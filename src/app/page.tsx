import Link from "next/link";
import { creators } from "@/data/creators";
import { recipes } from "@/data/recipes";
import CreatorCard from "@/components/CreatorCard";
import RecipeCard from "@/components/RecipeCard";

const features = [
  {
    emoji: "📖",
    title: "Exclusive Recipes",
    description: "Access recipes you won't find anywhere else. From nonna's secrets to Michelin-level techniques — unlocked with your subscription.",
    gradient: "from-amber-500/20 to-orange-500/5",
  },
  {
    emoji: "🎥",
    title: "Premium Food Content",
    description: "Step-by-step video tutorials, live cook-alongs, and behind-the-scenes kitchen chaos. It's like having a chef in your pocket.",
    gradient: "from-rose-500/20 to-red-500/5",
  },
  {
    emoji: "🎁",
    title: "Creator Wishlists",
    description: "Found a creator you love? Send them the tools they actually want. Kitchen gadgets, specialty ingredients — real gifts, real gratitude.",
    gradient: "from-violet-500/20 to-purple-500/5",
  },
  {
    emoji: "👨‍🍳",
    title: "Private Lessons",
    description: "Book 1-on-1 cooking sessions with your favorite creators. Learn to make sushi, master brisket, or finally nail that sourdough.",
    gradient: "from-emerald-500/20 to-green-500/5",
  },
];

const stats = [
  { value: "500+", label: "Food Creators" },
  { value: "12K+", label: "Exclusive Recipes" },
  { value: "50K+", label: "Happy Foodies" },
  { value: "4.9★", label: "Avg. Creator Rating" },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        {/* Gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-600/20 via-orange-900/10 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] bg-gradient-to-r from-amber-500/20 to-orange-600/20 blur-[120px] rounded-full" />

        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8 lg:pt-32 lg:pb-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-sm text-amber-300 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Now in beta — feeding early adopters daily
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Your kitchen.
              <br />
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Their content.
              </span>
              <br />
              Everyone&apos;s hungry.
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400">
              The premier platform for food creators. Subscribe to your favorite chefs,
              unlock exclusive recipes, send gifts, and book private cooking lessons.
              It&apos;s like a VIP pass to the world&apos;s best kitchens. 🔥
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/explore"
                className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3 text-base font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Explore Creators
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-white/10 bg-white/5 px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                View Pricing
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white sm:text-4xl">{stat.value}</div>
                  <div className="mt-1 text-sm text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Everything a food lover could crave
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            We&apos;re not just another recipe site. We&apos;re a platform built for the people
            who make food worth eating — and the people who love watching them do it.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-2xl border border-white/5 bg-gradient-to-b ${feature.gradient} p-6 transition-all hover:border-amber-500/20`}
            >
              <div className="text-4xl mb-4">{feature.emoji}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Creator Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Top creators this week</h2>
            <p className="mt-2 text-zinc-400">The kitchens everyone&apos;s talking about</p>
          </div>
          <Link href="/explore" className="hidden sm:block text-sm font-semibold text-amber-400 hover:text-amber-300">
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {creators.slice(0, 3).map((creator) => (
            <CreatorCard key={creator.slug} creator={creator} />
          ))}
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Trending recipes</h2>
            <p className="mt-2 text-zinc-400">What everyone&apos;s cooking right now</p>
          </div>
          <span className="hidden sm:block text-sm font-semibold text-amber-400">
            🔥 Hot off the stove
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recipes.slice(0, 4).map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-600/10 via-orange-600/5 to-transparent p-8 sm:p-16 text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-64 w-96 bg-gradient-to-r from-amber-500/20 to-orange-600/20 blur-[100px] rounded-full" />
          <div className="relative">
            <div className="text-5xl mb-6">🍳🥘🍰🥩🍜</div>
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Ready to eat?
            </h2>
            <p className="mx-auto max-w-xl text-zinc-400 mb-8">
              Join thousands of food lovers supporting their favorite creators.
              Or become a creator and turn your kitchen into a business.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/explore"
                className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-3 text-base font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Start Exploring
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-white/10 bg-white/5 px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Become a Creator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
