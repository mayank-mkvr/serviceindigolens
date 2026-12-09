import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, PROCESS_STEPS, TESTIMONIALS } from '../data/agencyData';

export function ProcessAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="process"
      className="scroll-mt-20 py-20 lg:py-24 bg-[#FDFBF7] border-t border-[#E7E5E0]"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* 3-Step Smooth Client Process */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8E3B53] mb-3">
            Simple Three-Step Workflow
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance">
            From Brief to Live Ad in{' '}
            <em className="italic font-medium text-[#8E3B53]">Three Quiet Steps</em>
          </h2>
          <p className="mt-3 text-base text-[#5C5C60] leading-relaxed">
            No back-and-forth agency retainers or multi-week shoot logistics. Share your offer once
            and receive ready-to-run commercials.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#E7E5E0] rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-2xl font-semibold text-[#8E3B53] tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-[#5C5C60]">
                    {step.timeframe}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#111111] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5C60]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Client Proof */}
        <div className="mt-20 pt-16 border-t border-[#E7E5E0]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8E3B53] mb-2">
              Client Outcomes
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
              Trusted by Brands, Coaches &amp; Agencies
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-[#E7E5E0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#8E3B53] tabular-nums">
                    {item.outcome}
                  </p>
                  <blockquote className="mt-3 text-sm leading-relaxed text-[#1A1A1A]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#F0ECE6]">
                  <p className="text-sm font-semibold text-[#111111]">{item.author}</p>
                  <p className="text-xs text-[#5C5C60]">
                    {item.role} · {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 pt-16 border-t border-[#E7E5E0] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#8E3B53] mb-2">
              Quick Answers
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
              Common Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5C60]">
              Everything you need to know about assets, turnaround times, ad ownership, and agency
              white-label confidentiality.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0]">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3B53] rounded-sm"
                  >
                    <span className="text-base font-semibold text-[#111111]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8E3B53] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      className="pb-5 pr-8 text-sm leading-relaxed text-[#5C5C60]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
