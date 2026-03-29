"use client";

import { useState, useEffect, useRef, FormEvent } from "react";

const industries = [
  "CA / Tax",
  "Law / Legal",
  "Healthcare / Clinic",
  "Finance / NBFC / Fintech",
  "Manufacturing",
  "Real Estate",
  "EdTech / Education",
  "IT / Software",
  "Government",
  "Other",
];

const tierOptions = [
  "Tier 1: Starter (₹1,50,000)",
  "Tier 2: Professional (₹2,75,000)",
  "Tier 3: Business (₹4,00,000)",
  "Tier 4: Enterprise (₹8,50,000)",
  "Not sure — need a demo",
];

const teamSizes = [
  "Just me",
  "Small (2-5)",
  "Medium (5-15)",
  "Department (15-50)",
  "Organization (50+)",
];

export default function WaitlistForm() {
  const ref = useRef<HTMLElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [position, setPosition] = useState(0);
  const [error, setError] = useState("");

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

  // Listen for tier selection from tier buttons
  useEffect(() => {
    const tierSelect = document.getElementById("tier") as HTMLSelectElement;
    if (!tierSelect) return;
    const handler = () => {
      // Force React to pick up the change
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLSelectElement.prototype,
        "value"
      )?.set;
      if (nativeInputValueSetter) {
        nativeInputValueSetter.call(tierSelect, tierSelect.value);
      }
    };
    tierSelect.addEventListener("change", handler);
    return () => tierSelect.removeEventListener("change", handler);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      business: (form.elements.namedItem("business") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value.trim(),
      industry: (form.elements.namedItem("industry") as HTMLSelectElement).value,
      tier: (form.elements.namedItem("tier") as HTMLSelectElement).value,
      teamSize: (form.elements.namedItem("teamSize") as HTMLSelectElement).value,
    };

    if (!data.name || !data.email) {
      setError("Name and email are required.");
      setLoading(false);
      return;
    }

    if (!data.email.includes("@")) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setSuccess(true);
        setPosition(json.position);
      } else {
        setError(json.error || "Something went wrong.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="waitlist" className="mx-auto max-w-2xl px-6 py-24 text-center">
        <div className="rounded-2xl border border-accent-green/30 bg-accent-green/5 p-12">
          <div className="text-5xl">🎉</div>
          <h3 className="mt-6 text-2xl font-bold">You&apos;re on the list!</h3>
          <p className="mt-4 text-text-secondary">
            You&apos;re #{position} in the queue. We&apos;ll reach out when your
            LocalAI Box is ready.
          </p>
        </div>
      </section>
    );
  }

  const inputClass =
    "w-full rounded-[10px] border border-border-default bg-bg-tertiary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-green focus:outline-none transition-colors";
  const selectClass =
    "w-full rounded-[10px] border border-border-default bg-bg-tertiary px-4 py-3 text-sm text-text-primary focus:border-accent-green focus:outline-none transition-colors";

  return (
    <section ref={ref} id="waitlist" className="mx-auto max-w-2xl px-6 py-24">
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Reserve your LocalAI Box
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-center text-text-secondary">
        Join the waitlist. No payment required. We&apos;ll notify you when your
        tier is available for order.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Rahul Sharma"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="business" className="mb-1.5 block text-sm font-medium">
              Business Name
            </label>
            <input
              id="business"
              name="business"
              type="text"
              placeholder="Sharma & Associates"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
              Email <span className="text-red-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="rahul@example.com"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="industry" className="mb-1.5 block text-sm font-medium">
            Industry
          </label>
          <select id="industry" name="industry" className={selectClass}>
            <option value="">Select your industry</option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tier" className="mb-1.5 block text-sm font-medium">
              Interested Tier
            </label>
            <select id="tier" name="tier" className={selectClass}>
              <option value="">Select a tier</option>
              {tierOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="teamSize" className="mb-1.5 block text-sm font-medium">
              Team Size
            </label>
            <select id="teamSize" name="teamSize" className={selectClass}>
              <option value="">Select team size</option>
              {teamSizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-accent-green py-3.5 text-sm font-semibold text-bg-primary transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Join the Waitlist"}
        </button>
      </form>
    </section>
  );
}
