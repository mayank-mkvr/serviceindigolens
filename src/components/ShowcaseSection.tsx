import { useState } from 'react';
import { Eye, Film } from 'lucide-react';
import {
  SAMPLE_COMMERCIALS,
  SHOWCASE_FILTERS,
  type ClientNicheId,
  type CommercialSample,
  type PackageId,
  type ShowcaseFilter,
} from '../data/agencyData';
import { filterCommercials } from '../utils/agencyLogic';

interface ShowcaseSectionProps {
  onPreviewCommercial: (sample: CommercialSample) => void;
  onOrderSimilar: (packageId: PackageId, nicheId: ClientNicheId) => void;
}

export function ShowcaseSection({
  onPreviewCommercial,
  onOrderSimilar,
}: ShowcaseSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ShowcaseFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleSamples = filterCommercials(SAMPLE_COMMERCIALS, activeFilter);

  return (
    <section id="work" className="scroll-mt-20 py-20 lg:py-24 bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8E3B53] mb-3">
              Selected Ad Formats
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance">
              Commercial Concepts Built to{' '}
              <em className="italic font-medium text-[#8E3B53]">Stop the Scroll</em>
            </h2>
            <p className="mt-3 text-base text-[#5C5C60] leading-relaxed">
              Filter by industry and inspect the hook, pacing, and call-to-action breakdown behind
              our AI commercial formats.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter commercial samples by industry"
            className="flex flex-wrap items-center gap-2"
          >
            {SHOWCASE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3B53] ${
                    isActive
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#5C5C60] border-[#E7E5E0] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="showcase-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {visibleSamples.map((sample) => (
            <article
              key={sample.id}
              className="group bg-white border border-[#E7E5E0] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#D3C6C9]"
            >
              <div>
                <div className="relative aspect-[4/3] bg-[#FDFBF7] overflow-hidden border-b border-[#E7E5E0]">
                  {!failedImages[sample.id] ? (
                    <img
                      src={sample.imageUrl}
                      alt={sample.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [sample.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FDFBF7] to-[#FCEEEF] text-[#8E3B53] p-6">
                      <Film className="w-8 h-8" aria-hidden="true" />
                      <span className="font-serif text-lg text-[#111111] text-center">
                        {sample.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#8E3B53]">
                    <span>{sample.brandType}</span>
                    <span aria-hidden="true" className="text-[#C7C2BA]">
                      ·
                    </span>
                    <span className="text-[#5C5C60] tabular-nums">{sample.duration}</span>
                    <span aria-hidden="true" className="text-[#C7C2BA]">
                      ·
                    </span>
                    <span className="text-[#5C5C60]">{sample.aspectRatio}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#111111] leading-snug">
                    {sample.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C60]">
                    {sample.outcomeNote}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onPreviewCommercial(sample)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#111111] bg-[#FDFBF7] hover:bg-[#FCEEEF] border border-[#E7E5E0] hover:border-[#ECCED2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3B53]"
                >
                  <Eye className="w-4 h-4 text-[#8E3B53]" aria-hidden="true" />
                  <span>Preview Storyboard</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOrderSimilar(sample.recommendedPackageId, sample.nicheId)
                  }
                  className="text-sm font-semibold text-[#8E3B53] hover:text-[#702B3F] underline underline-offset-4 py-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3B53] rounded-sm"
                >
                  Order similar ad
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
