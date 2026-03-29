"use client";

import { useEffect, useRef } from "react";

const features = [
  {
    icon: "🔍",
    title: "Private Web Search",
    desc: "Search the web through SearXNG — a self-hosted, privacy-respecting search engine. No tracking, no profiling.",
  },
  {
    icon: "✉️",
    title: "Email Drafting & Sending",
    desc: "Draft and send emails through your own SMTP server. AI-assisted writing without exposing your inbox.",
  },
  {
    icon: "💬",
    title: "WhatsApp / Telegram Bot",
    desc: "Connect a business bot to WhatsApp or Telegram. Auto-respond to customer queries using your private AI.",
  },
  {
    icon: "📄",
    title: "Document RAG",
    desc: "Upload contracts, filings, medical records. The AI indexes them locally via ChromaDB and answers questions instantly.",
  },
  {
    icon: "🔗",
    title: "API Integrations",
    desc: "Connect to Tally, Zoho, ERPNext, or any REST API via n8n workflows. Automate data flows end to end.",
  },
  {
    icon: "⏰",
    title: "Scheduled Workflows",
    desc: "Set up cron-based automations: daily report generation, weekly summaries, automated data extraction.",
  },
  {
    icon: "🔒",
    title: "Air-Gap Mode",
    desc: "Disconnect from the internet entirely. The AI brain runs fully offline for maximum security environments.",
  },
  {
    icon: "📱",
    title: "Any Device Access",
    desc: "Access from any device on your local network — phones, tablets, laptops. No app install needed.",
  },
  {
    icon: "🛡️",
    title: "Admin Dashboard",
    desc: "Manage users, models, permissions, and usage stats from a clean web-based admin panel.",
  },
];

export default function Features() {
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

  return (
    <section
      ref={ref}
      id="features"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Everything your business needs
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-text-secondary">
        All software is free and open-source. Pre-installed. Ready to use.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-border-default bg-bg-secondary p-6 transition-transform hover:-translate-y-1"
          >
            <div className="text-3xl">{f.icon}</div>
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
