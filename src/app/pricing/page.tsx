import type { Metadata } from "next";
import { Plan } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pricing — OnlyFood",
  description: "Simple, transparent pricing for food creators and food lovers. Choose the plan that fits your kitchen.",
};

const creatorPlans: Plan[] = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "Get started and test the waters.",
    features: [
      "Up to 10 published recipes",
      "Basic creator profile",
      "Public content only",
      "Community support",
      "Standard analytics",
    ],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For creators ready to monetize.",
    features: [
      "Unlimited recipes & videos",
      "Subscription tiers ($9.99 & $24.99)",
      "Wishlist integration",
      "Direct messaging with subscribers",
      "Advanced analytics & insights",
      "Priority support",
      "Custom profile branding",
    ],
    cta: "Go Pro",
    highlight: true,
  },
  {
    name: "Kitchen",
    price: "$49",
    period: "/month",
    description: "For culinary businesses and teams.",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Private lessons booking system",
      "Custom subscription pricing",
      "API access",
      "Dedicated account manager",
      "White-label profile options",
    ],
    cta: "Go Kitchen",
  },
];

const fanPlans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "",
    description: "Explore and discover creators.",
    features: [
      "Browse all public content",
      "Follow creators",
      "Weekly digest newsletter",
      "Basic search",
    ],
    cta: "Sign Up Free",
  },
  {
    name: "Premium",
    price: "$9.99",
    period: "/month",
    description: "Unlock the full pantry.",
    features: [
      "Access all premium recipes",
      "Exclusive video content",
      "Direct message creators",
      "Participate in live cook-alongs",
      "Early access to new content",
      "No ads, ever",
    ],
    cta: "Go Premium",
    highlight: true,
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold sm:text-5xl mb-4">
          Pricing that scales with your{" "}
          <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
            appetite
          </span>
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Whether you&apos;re here to cook or here to eat, we&apos;ve got a plan for you.
          No hidden fees. Cancel anytime.
        </p>
      </div>

      {/* Creator Plans */}
      <section className="mb-20">
        <div className="text-center mb-8">
          <span className="inline-block rounded-full bg-white/5 px-4 py-1 text-sm text-zinc-400 mb-2">
            👨‍🍳 For Creators
          </span>
          <h2 className="text-2xl font-bold">Turn your kitchen into a business</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {creatorPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 transition-all ${
                plan.highlight
                  ? "border-amber-500/50 bg-gradient-to-b from-amber-500/10 to-transparent shadow-lg shadow-amber-500/5"
                  : "border-white/5 bg-zinc-900"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-0.5 text-xs font-semibold text-white">
                    🔥 Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
              <div className="mb-2">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-sm text-zinc-500">{plan.period}</span>
              </div>
              <p className="text-sm text-zinc-400 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-amber-400 mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-full py-3 text-sm font-semibold transition-all ${
                  plan.highlight
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90"
                    : "bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Fan Plans */}
      <section className="mb-20">
        <div className="text-center mb-8">
          <span className="inline-block rounded-full bg-white/5 px-4 py-1 text-sm text-zinc-400 mb-2">
            🍽️ For Food Lovers
          </span>
          <h2 className="text-2xl font-bold">Support creators, eat better</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
          {fanPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 transition-all ${
                plan.highlight
                  ? "border-amber-500/50 bg-gradient-to-b from-amber-500/10 to-transparent"
                  : "border-white/5 bg-zinc-900"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-0.5 text-xs font-semibold text-white">
                    🔥 Best Value
                  </span>
                </div>
              )}

              <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
              <div className="mb-2">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-sm text-zinc-500">{plan.period}</span>
              </div>
              <p className="text-sm text-zinc-400 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-amber-400 mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-full py-3 text-sm font-semibold transition-all ${
                  plan.highlight
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90"
                    : "bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">Questions? We got you.</h2>
        <div className="space-y-4">
          {[
            {
              q: "Can I switch plans anytime?",
              a: "Absolutely. Upgrade or downgrade whenever you want. Changes take effect at the next billing cycle.",
            },
            {
              q: "How do creator payouts work?",
              a: "Creators keep 80% of subscription revenue and 100% of wishlist gifts. Payouts are processed weekly via Stripe.",
            },
            {
              q: "Is there a free trial for Premium?",
              a: "Yes! Every new fan gets 7 days of Premium access to explore the full platform. No credit card required.",
            },
            {
              q: "Can I gift a subscription to someone?",
              a: "You sure can. Gift any creator's subscription tier to a friend. They'll think you're incredibly thoughtful.",
            },
          ].map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-white/5 bg-zinc-900 p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-zinc-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
