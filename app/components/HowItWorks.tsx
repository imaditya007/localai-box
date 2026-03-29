"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Plug in power + ethernet",
    desc: "Connect the Mac Mini to power and your office router. That's the entire hardware setup.",
    time: "30 seconds",
  },
  {
    num: "02",
    title: "Open any browser",
    desc: "Navigate to the local address on any device — phone, laptop, tablet. No software to install.",
    time: "2 minutes",
  },
  {
    num: "03",
    title: "Upload your documents",
    desc: "Drag and drop your files. The AI indexes them locally and starts answering questions immediately.",
    time: "5 minutes",
  },
];

export default function HowItWorks() {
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
      id="how-it-works"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Up and running in under 10 minutes
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-text-secondary">
        No IT team required. No terminal commands. No configuration files.
      </p>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.num}
            className="rounded-2xl border border-border-default bg-bg-secondary p-8"
          >
            <div className="font-[family-name:var(--font-space-mono)] text-5xl font-bold text-bg-tertiary">
              {step.num}
            </div>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {step.desc}
            </p>
            <div className="mt-4 inline-block rounded-full bg-accent-green/10 px-3 py-1 font-[family-name:var(--font-space-mono)] text-xs font-bold text-accent-green">
              {step.time}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
