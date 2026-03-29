"use client";

import { useEffect, useRef } from "react";

const stats = [
  { value: "₹0", label: "Monthly AI cost" },
  { value: "100%", label: "Data stays local" },
  { value: "30W", label: "Power draw" },
  { value: "5 min", label: "Setup time" },
];

export default function Hero() {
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
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center"
    >
      {/* Badge */}
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border-default bg-bg-secondary px-4 py-1.5">
        <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent-green" />
        <span className="font-[family-name:var(--font-space-mono)] text-xs text-text-secondary">
          Now accepting signups
        </span>
      </div>

      {/* Headline */}
      <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
        Your data never leaves{" "}
        <span className="bg-gradient-to-r from-accent-green to-emerald-400 bg-clip-text text-transparent">
          your building.
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary sm:text-xl">
        A plug-and-play AI agent that runs entirely on your desk. No cloud. No
        data leakage. No recurring API bills. Just private, powerful AI for your
        business.
      </p>

      {/* CTAs */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a
          href="#waitlist"
          className="rounded-full bg-accent-green px-8 py-3.5 text-sm font-semibold text-bg-primary transition-opacity hover:opacity-90"
        >
          Join the Waitlist
        </a>
        <a
          href="#tiers"
          className="rounded-full border border-border-hover px-8 py-3.5 text-sm font-semibold text-text-primary transition-colors hover:border-text-muted"
        >
          See All Tiers
        </a>
      </div>

      {/* Stats */}
      <div className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border-default bg-bg-secondary p-5"
          >
            <div className="font-[family-name:var(--font-space-mono)] text-2xl font-bold text-accent-green">
              {stat.value}
            </div>
            <div className="mt-1 text-sm text-text-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
