"use client";

import { useEffect, useRef } from "react";

const tiers = [
  {
    name: "Starter",
    color: "tier-green",
    colorHex: "#22C55E",
    device: "Mac Mini M4",
    price: "₹1,50,000",
    specs: [
      "16GB unified memory",
      "256GB SSD",
      "8B models (Qwen 3 8B, Llama 3.1 8B, Phi-4)",
      "28-35 tokens/sec",
      "1-2 concurrent users",
      "1 agent",
      "30W silent operation",
    ],
    support: "₹5,000/mo support",
    targets: ["Solo CA", "Small clinic", "Freelancer"],
    popular: false,
    tierValue: "Tier 1: Starter (₹1,50,000)",
  },
  {
    name: "Professional",
    color: "tier-blue",
    colorHex: "#3B82F6",
    device: "Mac Mini M4 Pro",
    price: "₹2,75,000",
    specs: [
      "24GB unified memory",
      "512GB SSD",
      "14B models (Qwen 3 14B, DeepSeek-R1 14B)",
      "20-35 tokens/sec",
      "2-4 concurrent users",
      "1 agent",
      "40W silent operation",
    ],
    support: "₹8,000/mo support",
    targets: ["CA firm (3-8)", "Small law firm", "Startup"],
    popular: false,
    tierValue: "Tier 2: Professional (₹2,75,000)",
  },
  {
    name: "Business",
    color: "tier-amber",
    colorHex: "#F59E0B",
    device: "Mac Mini M4 Pro",
    price: "₹4,00,000",
    specs: [
      "48GB unified memory",
      "1TB SSD",
      "32B-70B models (Qwen 3 32B, Llama 3.3 70B)",
      "15-22 tokens/sec",
      "4-8 concurrent users",
      "2-3 agents",
      "50W silent operation",
    ],
    support: "₹15,000/mo support",
    targets: ["Mid law firm", "Fintech/NBFC", "Manufacturer"],
    popular: true,
    tierValue: "Tier 3: Business (₹4,00,000)",
  },
  {
    name: "Enterprise",
    color: "tier-purple",
    colorHex: "#A855F7",
    device: "Mac Studio M4 Ultra",
    price: "₹8,50,000",
    specs: [
      "192GB unified memory",
      "1TB+ SSD",
      "70B+ full precision models",
      "15-25 tokens/sec",
      "8-15 concurrent users",
      "3-5 agents",
      "150W light fan",
    ],
    support: "₹25,000/mo support",
    targets: ["Large law firm", "Hospital", "Bank/Govt"],
    popular: false,
    tierValue: "Tier 4: Enterprise (₹8,50,000)",
  },
];

export default function Tiers() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("animate-fade-in-up");
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleClick = (tierValue: string) => {
    const form = document.getElementById("waitlist");
    if (form) {
      form.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const select = document.getElementById("tier") as HTMLSelectElement;
        if (select) {
          select.value = tierValue;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }, 500);
    }
  };

  return (
    <section ref={ref} id="tiers" className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Choose your tier
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-text-secondary">
        Every tier includes pre-installed Ollama, Open WebUI, ChromaDB, n8n, and
        Docker. One-time hardware cost + optional monthly support.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${
              tier.popular
                ? "border-accent-green bg-bg-secondary"
                : "border-border-default bg-bg-secondary"
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-green px-4 py-1 text-xs font-bold text-bg-primary">
                Most Popular
              </div>
            )}

            <div
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: tier.colorHex }}
            >
              {tier.name}
            </div>
            <div className="mt-1 text-sm text-text-muted">{tier.device}</div>
            <div className="mt-4 font-[family-name:var(--font-space-mono)] text-3xl font-bold">
              {tier.price}
            </div>
            <div className="mt-1 text-xs text-text-muted">{tier.support}</div>

            <ul className="mt-6 flex-1 space-y-2">
              {tier.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="mt-0.5 text-accent-green">✓</span>
                  {spec}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {tier.targets.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border-default px-3 py-1 text-xs text-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => handleClick(tier.tierValue)}
              className="mt-6 w-full rounded-full border py-2.5 text-sm font-semibold transition-colors"
              style={{
                borderColor: tier.colorHex,
                color: tier.colorHex,
              }}
            >
              Join Waitlist →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
