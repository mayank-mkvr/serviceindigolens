import { PACKAGES, type PackageId } from '../data/agencyData';
import { formatInr } from '../utils/agencyLogic';

interface PricingSectionProps {
  selectedPackageId: PackageId;
  onSelectPackage: (packageId: PackageId) => void;
}

export function PricingSection({
  selectedPackageId,
  onSelectPackage,
}: PricingSectionProps) {
  return (
    <section
      id="packages"
      className="scroll-mt-20 py-20 lg:py-24 bg-[#FDFBF7] border-y border-[#E7E5E0]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8E3B53] mb-3">
            Simple Packages · Transparent INR Pricing
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance">
            Choose Your{' '}
            <em className="italic font-medium text-[#8E3B53]">Commercial Pack</em>
          </h2>
          <p className="mt-3 text-base text-[#5C5C60] leading-relaxed">
            Four clear tiers with no hidden production fees. Select any package to pre-fill your
            brief and see your live summary below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const isFeatured = Boolean(pkg.featured);

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between p-6 sm:p-7 rounded-2xl transition-colors duration-150 ${
                  isFeatured
                    ? 'bg-white border-2 border-[#8E3B53]'
                    : 'bg-white border border-[#E7E5E0] hover:border-[#CFC8BE]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isFeatured ? 'text-[#8E3B53]' : 'text-[#5C5C60]'
                    }`}
                  >
                    {pkg.tierLabel}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#111111]">
                    {pkg.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold tracking-tight text-[#111111] tabular-nums">
                      {formatInr(pkg.priceInr, pkg.billing)}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-[#5C5C60]">
                    {pkg.durationSpec} · {pkg.turnaround}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#5C5C60]">
                    {pkg.tagline}
                  </p>

                  <div className="my-5 border-t border-[#EEEAE4]" />

                  <ul className="space-y-2.5 text-sm text-[#1A1A1A]">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-snug">
                        <span
                          aria-hidden="true"
                          className="text-[#8E3B53] font-semibold select-none shrink-0"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#F2EFEA]">
                  <p className="text-xs text-[#5C5C60] mb-4">
                    Best for: <span className="text-[#1A1A1A] font-medium">{pkg.bestFor}</span>
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    aria-pressed={isSelected}
                    aria-label={isSelected ? `${pkg.name} selected` : `Select ${pkg.name}`}
                    className={`w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3B53] ${
                      isFeatured
                        ? 'bg-[#8E3B53] text-white hover:bg-[#702B3F]'
                        : isSelected
                        ? 'bg-[#111111] text-white hover:bg-[#8E3B53]'
                        : 'bg-[#FAFAF9] text-[#111111] border border-[#D9D5CE] hover:bg-[#111111] hover:text-white hover:border-[#111111]'
                    }`}
                  >
                    {isSelected ? 'Selected' : `Select ${pkg.shortLabel}`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
