"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Settings, User } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/dashboard" },
  { label: "Practice", href: "/practice" },
  { label: "Recipes", href: "/recipes" },
  { label: "Profile", href: "/profile" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full top-0 sticky z-50 glass-nav border-b-0">
      <nav className="flex justify-between items-center w-full px-6 md:px-12 py-5 max-w-screen-2xl mx-auto">
        {/* Logo + Links */}
        <div className="flex items-center gap-10">
          <Link
            href="/dashboard"
            className="text-2xl font-serif font-bold text-primary italic tracking-tight"
          >
            Root Yoga
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={[
                    "font-serif text-lg tracking-tight transition-colors duration-300",
                    active
                      ? "text-primary font-bold border-b-2 border-primary pb-0.5"
                      : "text-primary/70 hover:text-primary opacity-80",
                  ].join(" ")}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          {/* Search pill */}
          <div className="hidden lg:flex items-center bg-surface-container px-4 py-2 rounded-full gap-2">
            <Search size={16} className="text-on-surface-variant" />
            <input
              className="bg-transparent border-none outline-none text-sm font-body text-on-surface placeholder:text-on-surface-variant w-36"
              placeholder="Search…"
              type="search"
              aria-label="Search"
            />
          </div>

          <Link
            href="/profile"
            aria-label="Settings"
            className="text-primary hover:opacity-70 transition-opacity"
          >
            <Settings size={22} />
          </Link>

          <Link
            href="/profile"
            aria-label="Profile"
            className="w-9 h-9 rounded-full overflow-hidden bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:opacity-80 transition-opacity"
          >
            <User size={18} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
