import Link from "next/link";

const footerLinks = {
  Platform: [
    { href: "/explore", label: "Explore Creators" },
    { href: "/pricing", label: "Pricing" },
    { href: "#", label: "Become a Creator" },
    { href: "#", label: "Wishlists" },
  ],
  Company: [
    { href: "#", label: "About Us" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Blog" },
    { href: "#", label: "Press Kit" },
  ],
  Legal: [
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Cookie Policy" },
    { href: "#", label: "Content Policy" },
  ],
};

const socials = [
  { emoji: "𝕏", label: "Twitter" },
  { emoji: "📷", label: "Instagram" },
  { emoji: "▶️", label: "YouTube" },
  { emoji: "🎵", label: "TikTok" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🍽️</span>
              <span className="text-lg font-bold">
                Only<span className="text-amber-400">Food</span>
              </span>
            </div>
            <p className="text-sm text-zinc-500 max-w-xs">
              Your kitchen. Their content. Everyone&apos;s hungry. The premier platform for food creators.
            </p>
            <div className="flex gap-3 mt-4">
              {socials.map((s) => (
                <span
                  key={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sm hover:bg-amber-500/20 transition-colors cursor-pointer"
                  title={s.label}
                >
                  {s.emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold text-zinc-300 mb-3">{section}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-amber-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © 2026 OnlyFood. Made with 🧡 and a little bit of hunger.
          </p>
          <p className="text-xs text-zinc-600">
            Not affiliated with any other &ldquo;Only&quot; platforms. We just really like food.
          </p>
        </div>
      </div>
    </footer>
  );
}
