import Link from "next/link";
import {
  Flame,
  Clock,
  Star,
  Settings,
  ChevronRight,
  Crown,
} from "lucide-react";
import { CONTINUE_WATCHING, MOCK_PRACTICES } from "@/lib/mock-data";
import Image from "next/image";

// Mock profile data — replace with Supabase query when auth is wired
const MOCK_USER = {
  fullName: "Amara Singh",
  email: "amara@example.com",
  subscriptionStatus: "monthly" as "free" | "monthly" | "annual",
  streakDays: 7,
  totalPracticeMinutes: 420,
  joinedAt: "January 2026",
  completedPractices: 24,
};

export default function ProfilePage() {
  const recentPractices = MOCK_PRACTICES.slice(0, 4);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12 space-y-16">
      {/* Header */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant text-3xl font-serif font-bold shrink-0">
            {MOCK_USER.fullName.slice(0, 1)}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-serif font-bold text-primary">
                {MOCK_USER.fullName}
              </h1>
              {MOCK_USER.subscriptionStatus === "monthly" && (
                <span className="flex items-center gap-1 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-widest">
                  <Crown size={11} />
                  Root
                </span>
              )}
            </div>
            <p className="text-on-surface-variant text-sm mt-1">
              {MOCK_USER.email}
            </p>
            <p className="text-on-surface-variant text-xs mt-0.5 opacity-70">
              Member since {MOCK_USER.joinedAt}
            </p>
          </div>
        </div>

        <Link
          href="/profile/settings"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-high text-on-surface hover:bg-outline-variant transition-colors text-sm font-medium"
        >
          <Settings size={16} />
          Edit Profile
        </Link>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          {
            icon: Flame,
            value: `${MOCK_USER.streakDays}`,
            label: "Day Streak",
            color: "text-secondary",
          },
          {
            icon: Clock,
            value: `${MOCK_USER.totalPracticeMinutes}`,
            label: "Minutes Practiced",
            color: "text-secondary",
          },
          {
            icon: Star,
            value: `${MOCK_USER.completedPractices}`,
            label: "Completed",
            color: "text-secondary",
          },
          {
            icon: Crown,
            value:
              MOCK_USER.subscriptionStatus === "monthly" ? "Root Plan" : "Free",
            label: "Subscription",
            color: "text-secondary",
          },
        ].map(({ icon: Icon, value, label, color }) => (
          <div
            key={label}
            className="bg-surface-container-low rounded-3xl p-6 space-y-2"
          >
            <Icon size={22} className={color} />
            <p className="text-3xl font-serif font-bold text-primary">
              {value}
            </p>
            <p className="text-sm text-on-surface-variant">{label}</p>
          </div>
        ))}
      </section>

      {/* Continue watching */}
      {CONTINUE_WATCHING.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-primary">
              Continue Watching
            </h2>
            <Link
              href="/practice"
              className="text-primary text-sm flex items-center gap-1 hover:underline"
            >
              All practices <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CONTINUE_WATCHING.map((p) => (
              <Link
                key={p.id}
                href={`/practice/${p.id}/watch`}
                className="group space-y-3"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-container">
                  <Image
                    src={p.thumbnailUrl}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-1.5 bg-black/20">
                    <div
                      className="h-full bg-secondary"
                      style={{ width: `${p.progress ?? 0}%` }}
                    />
                  </div>
                </div>
                <h3 className="font-serif font-bold text-primary group-hover:text-secondary transition-colors">
                  {p.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Recent library */}
      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">
          Library
        </h2>
        <div className="divide-y divide-outline-variant/20">
          {recentPractices.map((p) => (
            <Link
              key={p.id}
              href={`/practice/${p.id}`}
              className="flex items-center gap-5 py-5 group"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                <Image
                  src={p.thumbnailUrl}
                  alt={p.title}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif font-bold text-primary group-hover:text-secondary transition-colors truncate">
                  {p.title}
                </h3>
                <p className="text-sm text-on-surface-variant">
                  {p.duration} min · {p.level} · {p.category}
                </p>
              </div>
              <ChevronRight
                size={18}
                className="text-on-surface-variant group-hover:text-primary transition-colors shrink-0"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Subscription CTA if free */}
      {MOCK_USER.subscriptionStatus === "free" && (
        <section className="bg-gradient-to-br from-primary to-primary-container rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-on-primary">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-bold">
              Unlock unlimited access.
            </h2>
            <p className="text-on-primary/70 max-w-md">
              Subscribe to Root and access every practice, recipe, and exclusive
              live session.
            </p>
          </div>
          <Link
            href="/pricing"
            className="bg-on-primary text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-fixed transition-all shrink-0"
          >
            View Plans
          </Link>
        </section>
      )}
    </div>
  );
}
