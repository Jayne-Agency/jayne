"use client";

import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getActiveCohorts } from "../cohort-schedule";

export default function EssentialsRegistration() {
  useScrollReveal();

  const activeCohorts = getActiveCohorts("essentials");

  return (
    <main className="font-[family-name:var(--font-playfair)]">
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/clarity-university"
            className="text-[#f57214] hover:text-[#1a1a1a] transition-colors font-[family-name:var(--font-open-sans)] text-sm mb-6 inline-flex items-center gap-2"
          >
            <span>←</span> Back to packages
          </Link>
          <h1 className="text-4xl md:text-6xl leading-[1.05] text-[#1a1a1a] opacity-0 animate-fade-in mb-8 tracking-wide">
            Essentials Package Cohort Registration and Payment
          </h1>
          <p className="text-xl md:text-2xl text-[#8a8178] opacity-0 animate-fade-in animation-delay-100 font-[family-name:var(--font-open-sans)] leading-relaxed">
            Ideal for those who value independence and control over the branding process, these sessions are designed to provide the essential tools and insights you need to get started on your brand strategy without a heavy time commitment. Dive into the &ldquo;why&rdquo; of effective branding and learn how to apply these principles in your own way, at your own pace.
          </p>
        </div>
      </section>

      {/* Select Month */}
      <section className="py-16 lg:py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="reveal text-3xl md:text-4xl text-[#1a1a1a] leading-tight mb-12">
            Select your month below:
          </h2>

          <div className="space-y-8">
            {activeCohorts.map((cohort) => (
              <div
                key={cohort.month}
                className="reveal bg-[#faf9f7] rounded-2xl p-8 lg:p-10"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pb-6 border-b border-[#e5e0d8]">
                  <h3 className="text-2xl md:text-3xl text-[#1a1a1a]">{cohort.month}</h3>
                  <span className={`text-sm font-semibold uppercase tracking-widest font-[family-name:var(--font-open-sans)] ${
                    cohort.status === "OPEN" ? "text-[#f57214]" : "text-[#8a8178]"
                  }`}>
                    ESSENTIALS – {cohort.status}
                  </span>
                </div>

                {/* Week Schedule */}
                <div className="space-y-4 mb-8">
                  {cohort.weeks.map((week) => (
                    <div key={week.week} className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
                      <span className="text-[#f57214] font-semibold font-[family-name:var(--font-open-sans)] md:w-20 shrink-0">
                        Week {week.week}:
                      </span>
                      <div className="flex-1">
                        <p className="text-[#1a1a1a] font-medium font-[family-name:var(--font-open-sans)]">
                          {week.title}
                        </p>
                        <p className="text-[#8a8178] text-sm font-[family-name:var(--font-open-sans)]">
                          {week.date} | {week.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                {cohort.status === "OPEN" ? (
                  <a
                    href={cohort.stripeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg bg-[#f57214] text-white rounded-lg transition-all duration-300 w-full md:w-auto"
                  >
                    Secure Your Spot
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-3 px-8 py-4 text-lg bg-[#ccc] text-white rounded-lg w-full md:w-auto cursor-not-allowed">
                    Registration Closed
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back CTA */}
      <section className="py-24 lg:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="reveal text-4xl md:text-5xl text-[#1a1a1a] leading-tight mb-6">
            Not sure if Essentials is right for you?
          </h2>
          <p className="reveal text-xl text-[#8a8178] mb-10 font-[family-name:var(--font-open-sans)]">
            Talk it through with us.
          </p>
          <div className="reveal">
            <a
              href="https://form.typeform.com/to/Bsx0IpzP"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 text-lg bg-[#1a1a1a] text-white rounded-lg transition-all duration-300"
            >
              Book a call
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
