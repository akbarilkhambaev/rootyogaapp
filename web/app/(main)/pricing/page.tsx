import Link from "next/link";
import { Check } from "lucide-react";
import { SUBSCRIPTION_PLANS } from "@/lib/mock-data";

export default function PricingPage() {
  return (
    <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-secondary text-xs font-bold uppercase tracking-widest">
          Subscription
        </span>
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary leading-tight">
          Choose your path.
        </h1>
        <p className="text-on-surface-variant text-lg leading-relaxed">
          Every plan includes access to our growing library of yoga practices
          and recipes. No hidden fees. Cancel anytime.
        </p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-3xl p-8 space-y-8 transition-shadow ${
              plan.isPopular
                ? "bg-primary text-on-primary shadow-2xl scale-[1.04]"
                : "bg-surface-container-low"
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                Most Popular
              </span>
            )}

            <div className="space-y-2">
              <h2
                className={`text-2xl font-serif font-bold ${
                  plan.isPopular ? "text-on-primary" : "text-primary"
                }`}
              >
                {plan.name}
              </h2>
              <div className="flex items-end gap-1">
                <span
                  className={`text-5xl font-serif font-bold ${
                    plan.isPopular ? "text-on-primary" : "text-primary"
                  }`}
                >
                  {plan.price === 0 ? "Free" : `$${plan.price}`}
                </span>
                {plan.price > 0 && (
                  <span
                    className={`text-sm mb-2 ${
                      plan.isPopular
                        ? "text-on-primary/70"
                        : "text-on-surface-variant"
                    }`}
                  >
                    / {plan.interval}
                  </span>
                )}
              </div>
            </div>

            <ul className="space-y-4">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check
                    size={16}
                    className={`mt-0.5 shrink-0 ${
                      plan.isPopular ? "text-secondary-container" : "text-secondary"
                    }`}
                  />
                  <span
                    className={`text-sm leading-snug ${
                      plan.isPopular
                        ? "text-on-primary/90"
                        : "text-on-surface-variant"
                    }`}
                  >
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={plan.price === 0 ? "/register" : `/subscribe/${plan.id}`}
              className={`block text-center py-4 rounded-full font-bold text-lg transition-all ${
                plan.isPopular
                  ? "bg-on-primary text-primary hover:bg-primary-fixed"
                  : "bg-primary text-on-primary hover:bg-primary-container"
              }`}
            >
              {plan.price === 0 ? "Start Free" : "Get Started"}
            </Link>
          </div>
        ))}
      </div>

      {/* FAQ teaser */}
      <div className="text-center pt-8 space-y-4">
        <p className="text-on-surface-variant text-sm">
          Questions? Read our{" "}
          <Link href="#" className="text-primary underline hover:no-underline">
            FAQ
          </Link>{" "}
          or{" "}
          <Link href="#" className="text-primary underline hover:no-underline">
            contact support
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
