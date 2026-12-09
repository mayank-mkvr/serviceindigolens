import { ArrowRight } from 'lucide-react';
import {
  TARGET_CLIENTS,
  type ClientNicheId,
  type PackageId,
} from '../data/agencyData';
import { formatInr, getPackageById } from '../utils/agencyLogic';

interface TargetClientsSectionProps {
  onSelectClientNiche: (nicheId: ClientNicheId, packageId: PackageId) => void;
}

export function TargetClientsSection({
  onSelectClientNiche,
}: TargetClientsSectionProps) {
  return (
    <section id="clients" className="scroll-mt-20 py-20 lg:py-24 bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8E3B53] mb-3">
            Built for High-Growth Teams
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance">
            Who We Create{' '}
            <em className="italic font-medium text-[#8E3B53]">Commercials For</em>
          </h2>
          <p className="mt-3 text-base text-[#5C5C60] leading-relaxed">
            Whether you are launching your first paid Reel or shipping five client campaigns a
            month, every format is tailored to your audience.
          </p>
        </div>

        <div className="mt-12 border-t border-[#E7E5E0] divide-y divide-[#E7E5E0]">
          {TARGET_CLIENTS.map((client) => {
            const recommendedPkg = getPackageById(client.recommendedPackageId);
            return (
              <div
                key={client.id}
                className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center"
              >
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-serif text-xl font-medium text-[#8E3B53] tabular-nums shrink-0">
                    {client.number}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#111111]">
                    {client.name}
                  </h3>
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <p className="text-sm sm:text-base leading-relaxed text-[#1A1A1A]">
                    {client.summary}
                  </p>
                  <p className="text-xs text-[#5C5C60]">
                    Typical spots: {client.deliverableExample}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-col lg:items-end gap-2">
                  <p className="text-xs text-[#5C5C60] tabular-nums">
                    Recommended: {recommendedPkg.name} ({formatInr(recommendedPkg.priceInr, recommendedPkg.billing)})
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectClientNiche(client.id, client.recommendedPackageId)
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8E3B53] hover:text-[#702B3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3B53] rounded-sm"
                  >
                    <span>{client.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
