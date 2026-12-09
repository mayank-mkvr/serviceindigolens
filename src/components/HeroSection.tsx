import { useState } from 'react';
import { ArrowRight, Film } from 'lucide-react';
import { HERO_VISUAL, STUDIO_METRICS } from '../data/agencyData';

interface HeroSectionProps {
  onExplorePackages: () => void;
  onStartBrief: () => void;
}

export function HeroSection({ onExplorePackages, onStartBrief }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#8E3B53] mb-4">
              AI Commercials Agency · By IndigoLens
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,4.1vw,3.7rem)] font-semibold leading-[1.08] tracking-tight text-[#111111] text-balance">
              Studio-Grade Ads,{' '}
              <em className="italic font-medium text-[#8E3B53]">Built at AI Speed</em>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5C5C60] max-w-xl">
              We script, direct, and deliver 15–39 second AI commercials for Shopify D2C brands,
              coaches, SaaS startups, creators, and local businesses—starting at{' '}
              <span className="font-semibold text-[#111111] tabular-nums">Rs 2,999</span> with
              zero studio overhead.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplorePackages}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#8E3B53] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3B53]"
              >
                <span>View Ad Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onStartBrief}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#111111] hover:text-[#8E3B53] border border-[#D9D5CE] hover:border-[#8E3B53] bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3B53]"
              >
                Start a 2-Minute Brief
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7E5E0] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C5C60]">
              <span>48–72 hr delivery</span>
              <span aria-hidden="true">·</span>
              <span>Full ad rights</span>
              <span aria-hidden="true">·</span>
              <span>Transparent INR pricing</span>
            </div>
          </div>

          {/* Right stretched editorial showcase frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E7E5E0] bg-[#FDFBF7]">
              {!imgFailed ? (
                <img
                  src={HERO_VISUAL.imageUrl}
                  alt={HERO_VISUAL.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-[#FDFBF7] to-[#FCEEEF] text-[#8E3B53]">
                  <Film className="w-10 h-10" aria-hidden="true" />
                  <span className="font-serif text-xl text-[#111111]">
                    IndigoLens Commercial Production
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-16 text-white">
                <p className="text-xs font-medium text-white/85">
                  IndigoLens Studio Production · 15–39 sec Masters
                </p>
                <p className="mt-1 font-serif text-lg sm:text-xl leading-snug text-white">
                  Cinema-grade product lighting &amp; storytelling—without booking a set.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column studio specs strip */}
      <div className="border-y border-[#E7E5E0] bg-[#FDFBF7]">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#8E3B53]">{metric.label}</p>
              <p className="text-xs leading-relaxed text-[#5C5C60]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
