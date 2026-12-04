"use client";

import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    name: "Monthly",
    price: "£9",
    period: "/month",
    description: "Full access, cancel anytime.",
    features: [
      "All guided reflections",
      "Activities and prompts",
      "Community access",
      "Progress tracking",
      "30-day journeys",
    ],
    cta: "Start monthly",
    popular: false,
  },
  {
    name: "Yearly",
    price: "£79",
    period: "/year",
    description: "Save two months.",
    features: [
      "Everything in Monthly",
      "Priority support",
      "Early access to new features",
    ],
    cta: "Start yearly",
    popular: true,
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/login" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B]">Log in</Link>
            <Link href="/signup" className="bg-[#4E5C4B] text-[#F7F1E9] rounded-full px-5 py-2">Begin</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif mb-4">Simple pricing</h1>
          <p className="text-[#4E5C4B]/70 text-lg">
            One place to begin. Cancel anytime.
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="bg-white/50 border border-[#EBDCC4] rounded-full p-1 flex text-sm">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-6 py-2 rounded-full transition ${
                billing === "monthly" ? "bg-[#4E5C4B] text-[#F7F1E9]" : "text-[#4E5C4B]/70"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={`px-6 py-2 rounded-full transition ${
                billing === "yearly" ? "bg-[#4E5C4B] text-[#F7F1E9]" : "text-[#4E5C4B]/70"
              }`}
            >
              Yearly <span className="text-xs opacity-70 ml-1">save 2 months</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white/60 border rounded-3xl p-8 ${
                plan.popular ? "border-[#4E5C4B]" : "border-[#EBDCC4]"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4E5C4B] text-[#F7F1E9] text-xs px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <h2 className="text-2xl font-serif mb-1">{plan.name}</h2>
              <p className="text-sm text-[#4E5C4B]/60 mb-6">{plan.description}</p>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-5xl font-serif tracking-tight">{plan.price}</span>
                <span className="text-[#4E5C4B]/50 text-lg">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-[#ABBFA1] mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-[#4E5C4B] text-[#F7F1E9] rounded-full py-3 text-sm font-medium hover:opacity-95 transition">
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-[#4E5C4B]/50 mt-12">
          Payments powered by Stripe. Cancel anytime from your profile.
        </p>
      </main>
    </div>
  );
}