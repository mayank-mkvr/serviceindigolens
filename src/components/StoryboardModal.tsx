import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { ClientNicheId, CommercialSample, PackageId } from '../data/agencyData';

interface StoryboardModalProps {
  sample: CommercialSample | null;
  onClose: () => void;
  onOrderSimilar: (packageId: PackageId, nicheId: ClientNicheId) => void;
}

export function StoryboardModal({
  sample,
  onClose,
  onOrderSimilar,
}: StoryboardModalProps) {
  useEffect(() => {
    if (!sample) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sample, onClose]);

  if (!sample) return null;

  const handleOrder = () => {
    const pkgId = sample.recommendedPackageId;
    const nicheId = sample.nicheId;
    onClose();
    onOrderSimilar(pkgId, nicheId);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storyboard-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E7E5E0] rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-[#E7E5E0]">
          <div>
            <p className="text-xs font-medium text-[#8E3B53]">
              {sample.brandType} · {sample.duration} · {sample.aspectRatio}
            </p>
            <h3
              id="storyboard-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#111111]"
            >
              {sample.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close storyboard preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7E5E0] text-[#5C5C60] hover:text-[#111111] hover:bg-[#FDFBF7] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#E7E5E0] bg-[#FDFBF7]">
            <img
              src={sample.imageUrl}
              alt={sample.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 divide-y divide-[#F0ECE6]">
            <div className="pt-1">
              <p className="text-sm font-semibold text-[#8E3B53]">
                01. Opening Hook
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1A1A1A]">
                {sample.storyboard.hook}
              </p>
            </div>

            <div className="pt-4">
              <p className="text-sm font-semibold text-[#8E3B53]">
                02. Visual Narrative &amp; Pacing
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1A1A1A]">
                {sample.storyboard.body}
              </p>
            </div>

            <div className="pt-4">
              <p className="text-sm font-semibold text-[#8E3B53]">
                03. Conversion End-Card
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1A1A1A]">
                {sample.storyboard.cta}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#E7E5E0] text-sm text-[#5C5C60]">
            {sample.storyboard.deliverablesIncluded}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-[#E7E5E0] bg-[#FDFBF7]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-[#5C5C60] hover:text-[#111111] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleOrder}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#8E3B53] hover:bg-[#702B3F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Order This Style</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
