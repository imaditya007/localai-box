"use client";

import { useState, useEffect, useRef } from "react";

const faqs = [
  {
    q: "How does the AI quality compare to ChatGPT?",
    a: "For most business tasks — drafting emails, summarizing documents, answering questions from your data — local models like Qwen 3 and Llama 3.3 perform on par with GPT-4 class models. The gap has closed dramatically. For highly specialized tasks, you can always use cloud AI selectively while keeping sensitive work local.",
  },
  {
    q: "Does it need internet access?",
    a: "The AI brain runs 100% locally — no internet needed for core AI tasks. However, optional features like web search (SearXNG), email sending, and API integrations do use internet. You choose what connects and what stays air-gapped. Think of it as: AI is local, tools are optional.",
  },
  {
    q: "Can it work completely offline?",
    a: "Yes. In Air-Gap Mode, the entire system runs without any internet connection. AI inference, document RAG, and local workflows all function offline. Perfect for defense, legal, and high-security environments.",
  },
  {
    q: "How does this help with DPDP Act compliance?",
    a: "India's Digital Personal Data Protection Act holds data fiduciaries (you) responsible for how personal data is processed. When you send client data to OpenAI or Google, you're transferring it to a foreign processor. With LocalAI Box, personal data never leaves your premises — eliminating cross-border transfer concerns entirely.",
  },
  {
    q: "What about electricity costs?",
    a: "The Mac Mini draws just 30-50W under AI workload — that's less than a light bulb. At Indian electricity rates, running it 24/7 costs approximately ₹200-400/month. The Mac Studio (Enterprise tier) draws ~150W, costing about ₹800/month.",
  },
  {
    q: "Can I upgrade later?",
    a: "Yes. You can upgrade to a higher tier at any time. We'll help migrate your data, models, and workflows to the new hardware. Your existing box can be repurposed as a backup or secondary node.",
  },
  {
    q: "Do I need technical knowledge to use this?",
    a: "No. Everything is accessed through a web browser — just like using ChatGPT. Open WebUI provides a familiar chat interface. n8n provides visual drag-and-drop workflow automation. We handle all the technical setup during delivery.",
  },
];

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
    <section ref={ref} id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Frequently asked questions
      </h2>

      <div className="mt-14 space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border-default bg-bg-secondary"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between px-6 py-5 text-left"
            >
              <span className="pr-4 text-sm font-semibold sm:text-base">
                {faq.q}
              </span>
              <span className="shrink-0 text-text-muted transition-transform" style={{
                transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)",
              }}>
                +
              </span>
            </button>
            {openIndex === i && (
              <div className="px-6 pb-5">
                <p className="text-sm leading-relaxed text-text-secondary">
                  {faq.a}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
