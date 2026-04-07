import Link from "next/link";
import { Globe, Heart, Share2 } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Journal", href: "#" },
  { label: "Our Philosophy", href: "#" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-14 w-full max-w-screen-2xl mx-auto gap-10 md:gap-0">
        {/* Brand */}
        <div className="space-y-2 text-center md:text-left">
          <span className="font-serif font-black text-primary text-3xl italic">
            Root Yoga
          </span>
          <p className="font-serif text-sm italic text-primary/70">
            © {new Date().getFullYear()} Root Yoga. A Sacred Space for Practice.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8">
          {FOOTER_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="font-serif text-sm italic text-primary/70 hover:text-primary hover:underline transition-all"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Social icons */}
        <div className="flex gap-5 text-primary/70">
          <button
            aria-label="Language"
            className="hover:text-primary transition-colors"
          >
            <Globe size={20} />
          </button>
          <button
            aria-label="Favourites"
            className="hover:text-primary transition-colors"
          >
            <Heart size={20} />
          </button>
          <button
            aria-label="Share"
            className="hover:text-primary transition-colors"
          >
            <Share2 size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
