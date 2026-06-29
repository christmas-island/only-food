import { SubscriptionTierData } from "@/lib/types";

interface SubscriptionTierProps {
  tier: SubscriptionTierData;
}

export default function SubscriptionTier({ tier }: SubscriptionTierProps) {
  return (
    <div
      className={`relative rounded-2xl border p-6 transition-all ${
        tier.highlight
          ? "border-amber-500/50 bg-gradient-to-b from-amber-500/10 to-transparent shadow-lg shadow-amber-500/5"
          : "border-white/5 bg-zinc-900"
      }`}
    >
      {tier.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-0.5 text-xs font-semibold text-white">
            🔥 Most Popular
          </span>
        </div>
      )}

      <h3 className="text-lg font-bold text-white mb-1">{tier.name}</h3>
      <div className="mb-4">
        <span className="text-3xl font-bold text-white">
          {tier.price === 0 ? "Free" : `$${tier.price}`}
        </span>
        {tier.price > 0 && <span className="text-sm text-zinc-500">/month</span>}
      </div>

      <ul className="space-y-3 mb-6">
        {tier.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2 text-sm text-zinc-300">
            <span className="text-amber-400 mt-0.5">✓</span>
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full rounded-full py-2.5 text-sm font-semibold transition-all ${
          tier.highlight
            ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90"
            : "bg-white/5 text-white hover:bg-white/10"
        }`}
      >
        {tier.price === 0 ? "Get Started" : "Subscribe"}
      </button>
    </div>
  );
}
