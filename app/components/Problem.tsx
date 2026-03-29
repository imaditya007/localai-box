"use client";

import { useEffect, useRef } from "react";

const cards = [
  {
    icon: "⚠️",
    title: "DPDP Act Exposure",
    desc: "India's Digital Personal Data Protection Act makes YOU liable when client data is processed by foreign AI providers. Fines up to ₹250 crore.",
    accent: false,
  },
  {
    icon: "💸",
    title: "Recurring API Costs",
    desc: "ChatGPT Team costs ₹2,000/user/month. For a 10-person team, that's ₹2.4L/year — and prices only go up.",
    accent: false,
  },
  {
    icon: "🌐",
    title: "Internet Dependency",
    desc: "Cloud AI stops working when your internet goes down. In India, that's not a theoretical risk — it's Tuesday.",
    accent: false,
  },
  {
    icon: "✅",
    title: "Our Solution",
    desc: "One box on your desk. Your AI, your data, your control. Works offline. One-time cost. DPDP compliant by design.",
    accent: true,
  },
];

export default function Problem() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("animate-fade-in-up");
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Every time you use ChatGPT, your client&apos;s data goes to OpenAI.
      </h2>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${
              card.accent
                ? "border-accent-green/30 bg-accent-green/5"
                : "border-border-default bg-bg-secondary"
            }`}
          >
            <div className="text-3xl">{card.icon}</div>
            <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
