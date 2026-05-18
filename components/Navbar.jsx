import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/read", label: "Mark as Read" },
];

export default function Navbar() {
  return (
    <nav className="border-b border-slate-800/70 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 text-slate-100">
        <Link href="/" className="text-xl font-semibold tracking-tight text-white">
          NextNews Reader Hub
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 transition hover:bg-slate-800 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
