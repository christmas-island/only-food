import Link from "next/link";

const navLinks = [
  { href: "/explore", label: "Explore" },
  { href: "/pricing", label: "Pricing" },
  { href: "/wishlist", label: "Wishlists" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl group-hover:scale-110 transition-transform">🍽️</span>
          <span className="text-lg font-bold tracking-tight">
            Only<span className="text-amber-400">Food</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 hover:text-amber-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-sm text-zinc-500 w-48">
            <span>🔍</span>
            <span className="text-zinc-600">Search creators...</span>
          </div>
          <button className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-1.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity">
            Sign In
          </button>
        </div>
      </nav>
    </header>
  );
}
