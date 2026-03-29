"use client";

import { useEffect, useRef } from "react";

const rows = [
  {
    feature: "Data Privacy",
    local: "100% on-premise",
    chatgpt: "Sent to OpenAI servers",
    cloud: "Sent to vendor servers",
  },
  {
    feature: "Offline Capability",
    local: "Full offline mode",
    chatgpt: "No",
    cloud: "No",
  },
  {
    feature: "DPDP Compliance",
    local: "Compliant by design",
    chatgpt: "Your liability",
    cloud: "Your liability",
  },
  {
    feature: "Monthly Cost",
    local: "₹0 (own hardware)",
    chatgpt: "₹2,000/user/mo",
    cloud: "₹1,500-5,000/user/mo",
  },
  {
    feature: "Per-Query Cost",
    local: "₹0 unlimited",
    chatgpt: "Usage-based",
    cloud: "Per-token billing",
  },
  {
    feature: "3-Year TCO (10 users)",
    local: "₹4L one-time",
    chatgpt: "₹7.2L+",
    cloud: "₹5.4-18L",
  },
  {
    feature: "Vendor Lock-in",
    local: "None — open source",
    chatgpt: "High",
    cloud: "High",
  },
  {
    feature: "Setup Time",
    local: "< 10 minutes",
    chatgpt: "Minutes (cloud)",
    cloud: "Days to weeks",
  },
  {
    feature: "Customization",
    local: "Full — any model, any workflow",
    chatgpt: "Limited",
    cloud: "Varies",
  },
  {
    feature: "Hindi / Regional Support",
    local: "Yes — multilingual models",
    chatgpt: "Partial",
    cloud: "Varies",
  },
];

export default function Comparison() {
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
    <section ref={ref} id="compare" className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        How we compare
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-text-secondary">
        LocalAI Box vs ChatGPT Team vs Cloud SaaS AI
      </p>

      <div className="mt-14 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="border-b border-border-default">
              <th className="py-4 text-left text-sm font-medium text-text-muted">
                Feature
              </th>
              <th className="py-4 text-left text-sm font-bold text-accent-green">
                LocalAI Box
              </th>
              <th className="py-4 text-left text-sm font-medium text-text-muted">
                ChatGPT Team
              </th>
              <th className="py-4 text-left text-sm font-medium text-text-muted">
                Cloud SaaS
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.feature}
                className="border-b border-border-default"
              >
                <td className="py-4 pr-4 text-sm font-medium">
                  {row.feature}
                </td>
                <td className="py-4 pr-4 text-sm font-semibold text-accent-green">
                  {row.local}
                </td>
                <td className="py-4 pr-4 text-sm text-text-secondary">
                  {row.chatgpt}
                </td>
                <td className="py-4 text-sm text-text-secondary">
                  {row.cloud}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
