import { useState, type FormEvent } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  PACKAGES,
  type ClientNicheId,
  type PackageId,
} from '../data/agencyData';
import {
  DUAL_RATIO_FEE_INR,
  RUSH_DELIVERY_FEE_INR,
  calculateOrderTotal,
  createBriefReferenceId,
  formatBriefSummaryText,
  formatInr,
  validateBriefForm,
  type BriefFormInput,
  type BriefValidationErrors,
  type SubmittedBrief,
} from '../utils/agencyLogic';

interface BookingSectionProps {
  selectedPackageId: PackageId;
  selectedNiche: ClientNicheId;
  onChangePackage: (packageId: PackageId) => void;
  onChangeNiche: (nicheId: ClientNicheId) => void;
  savedBriefs: SubmittedBrief[];
  onSaveBrief: (brief: SubmittedBrief) => void;
}

const CLIENT_NICHE_OPTIONS: { id: ClientNicheId; label: string }[] = [
  { id: 'd2c', label: 'Shopify & D2C Brand' },
  { id: 'coaches', label: 'Coach or Course Creator' },
  { id: 'saas', label: 'SaaS Startup' },
  { id: 'creators', label: 'YouTuber or Creator' },
  { id: 'local', label: 'Local Business Going Digital' },
  { id: 'agency', label: 'Marketing Agency (White Label)' },
];

const ASPECT_RATIO_OPTIONS: BriefFormInput['aspectRatio'][] = [
  '9:16 Vertical',
  '16:9 Horizontal',
  'Both 9:16 & 16:9',
];

export function BookingSection({
  selectedPackageId,
  selectedNiche,
  onChangePackage,
  onChangeNiche,
  savedBriefs,
  onSaveBrief,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [aspectRatio, setAspectRatio] =
    useState<BriefFormInput['aspectRatio']>('9:16 Vertical');
  const [projectBrief, setProjectBrief] = useState('');
  const [rushDelivery, setRushDelivery] = useState(false);
  const [dualAspectRatio, setDualAspectRatio] = useState(false);

  const [errors, setErrors] = useState<BriefValidationErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<SubmittedBrief | null>(null);
  const [copied, setCopied] = useState(false);

  const effectiveDualRatio =
    dualAspectRatio || aspectRatio === 'Both 9:16 & 16:9';

  const breakdown = calculateOrderTotal(selectedPackageId, {
    rushDelivery,
    dualAspectRatio: effectiveDualRatio,
  });

  const handleAspectRatioSelect = (ratio: BriefFormInput['aspectRatio']) => {
    setAspectRatio(ratio);
    setDualAspectRatio(ratio === 'Both 9:16 & 16:9');
  };

  const handleDualCheckbox = (checked: boolean) => {
    setDualAspectRatio(checked);
    if (checked) {
      setAspectRatio('Both 9:16 & 16:9');
    } else if (aspectRatio === 'Both 9:16 & 16:9') {
      setAspectRatio('9:16 Vertical');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input: BriefFormInput = {
      packageId: selectedPackageId,
      clientNiche: selectedNiche,
      fullName,
      brandName,
      email,
      phone,
      aspectRatio,
      projectBrief,
      rushDelivery,
      dualAspectRatio: effectiveDualRatio,
    };

    const validation = validateBriefForm(input);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const now = Date.now();
    const record: SubmittedBrief = {
      ...input,
      referenceId: createBriefReferenceId(now),
      createdAtIso: new Date(now).toISOString(),
      totalInr: breakdown.totalInr,
      packageName: breakdown.pkg.name,
      billing: breakdown.billing,
    };

    setErrors({});
    setSubmittedBrief(record);
    setCopied(false);
    onSaveBrief(record);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    const text = formatBriefSummaryText(submittedBrief);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setFullName('');
    setBrandName('');
    setEmail('');
    setPhone('');
    setProjectBrief('');
    setRushDelivery(false);
    setDualAspectRatio(false);
    setAspectRatio('9:16 Vertical');
    setErrors({});
    setCopied(false);
  };

  return (
    <section id="book" className="scroll-mt-20 py-20 lg:py-24 bg-[#FAFAF9] border-t border-[#E7E5E0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8E3B53] mb-3">
            Start Your Commercial
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance">
            Share a 2-Minute Brief &amp;{' '}
            <em className="italic font-medium text-[#8E3B53]">Lock Your Slot</em>
          </h2>
          <p className="mt-3 text-base text-[#5C5C60] leading-relaxed">
            No upfront payment required to submit your brief. We review your offer and send your
            script concept &amp; UPI/invoice link within 4 business hours.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Live Order Summary + Persisted Recent Briefs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FDFBF7] border border-[#E7E5E0] rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-medium text-[#8E3B53]">
                Live Package Summary
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl font-semibold text-[#111111]">
                  {breakdown.pkg.name}
                </h3>
                <span className="text-lg font-bold text-[#111111] tabular-nums whitespace-nowrap">
                  {formatInr(breakdown.basePriceInr, breakdown.billing)}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5C5C60]">
                {breakdown.pkg.durationSpec} · Standard turnaround: {breakdown.pkg.turnaround}
              </p>

              <ul className="mt-5 pt-5 border-t border-[#E7E5E0] space-y-2 text-sm text-[#1A1A1A]">
                {breakdown.pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-snug">
                    <span aria-hidden="true" className="text-[#8E3B53] font-semibold">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#E7E5E0] space-y-3">
                <p className="text-xs font-semibold text-[#111111]">Optional Add-Ons</p>

                <label className="flex items-start justify-between gap-3 text-sm cursor-pointer">
                  <span className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={rushDelivery}
                      onChange={(e) => setRushDelivery(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#C7C2BA] accent-[#8E3B53] cursor-pointer"
                    />
                    <span className="text-[#1A1A1A]">
                      24-Hour Priority Rush Delivery
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-[#5C5C60] tabular-nums whitespace-nowrap">
                    +{formatInr(RUSH_DELIVERY_FEE_INR)}
                  </span>
                </label>

                <label className="flex items-start justify-between gap-3 text-sm cursor-pointer">
                  <span className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={effectiveDualRatio}
                      onChange={(e) => handleDualCheckbox(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#C7C2BA] accent-[#8E3B53] cursor-pointer"
                    />
                    <span className="text-[#1A1A1A]">
                      Dual Aspect Ratios (9:16 + 16:9)
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-[#5C5C60] tabular-nums whitespace-nowrap">
                    {breakdown.pkg.includesDualRatio
                      ? 'Included'
                      : `+${formatInr(DUAL_RATIO_FEE_INR)}`}
                  </span>
                </label>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7E5E0] flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#111111]">Estimated Total</p>
                  <p className="text-xs text-[#5C5C60]">All prices in INR · Pay after brief review</p>
                </div>
                <p
                  data-testid="order-total"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#8E3B53] tabular-nums whitespace-nowrap"
                >
                  {formatInr(breakdown.totalInr, breakdown.billing)}
                </p>
              </div>
            </div>

            {savedBriefs.length > 0 && (
              <div
                data-testid="recent-briefs"
                className="bg-white border border-[#E7E5E0] rounded-2xl p-6"
              >
                <p className="text-xs font-semibold text-[#8E3B53]">
                  Your Recent Submitted Briefs ({savedBriefs.length})
                </p>
                <ul className="mt-3 divide-y divide-[#F0ECE6]">
                  {savedBriefs.slice(0, 3).map((item) => (
                    <li key={item.referenceId} className="py-3 first:pt-1 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#111111]">
                          {item.brandName}
                        </span>
                        <span className="text-xs font-medium text-[#8E3B53] tabular-nums">
                          {item.referenceId}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5C5C60] tabular-nums">
                        {item.packageName} · {formatInr(item.totalInr, item.billing)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: Brief Form OR Confirmed Receipt */}
          <div className="lg:col-span-7">
            {submittedBrief ? (
              <div
                data-testid="brief-confirmation"
                className="bg-white border border-[#ECCED2] rounded-2xl p-7 sm:p-9 space-y-6"
              >
                <div>
                  <p className="text-sm font-semibold text-[#8E3B53]">
                    Brief Received · Reference {submittedBrief.referenceId}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
                    Thank you, {submittedBrief.fullName}. Your slot is reserved.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5C60]">
                    Our producer will review your brief for{' '}
                    <span className="font-semibold text-[#111111]">
                      {submittedBrief.brandName}
                    </span>{' '}
                    and reach out at{' '}
                    <span className="font-medium text-[#111111]">{submittedBrief.email}</span> and{' '}
                    <span className="font-medium text-[#111111]">{submittedBrief.phone}</span>{' '}
                    within 4 business hours.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#FDFBF7] border border-[#E7E5E0] text-sm">
                  <div>
                    <dt className="text-xs text-[#5C5C60]">Selected Package</dt>
                    <dd className="mt-0.5 font-semibold text-[#111111]">
                      {submittedBrief.packageName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C60]">Estimated Total</dt>
                    <dd className="mt-0.5 font-semibold text-[#8E3B53] tabular-nums">
                      {formatInr(submittedBrief.totalInr, submittedBrief.billing)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C60]">Delivery Ratio</dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {submittedBrief.aspectRatio}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5C60]">Turnaround Mode</dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {submittedBrief.rushDelivery ? '24-Hour Priority Rush' : 'Standard Studio Queue'}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#8E3B53] rounded-lg transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Brief Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Brief Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] bg-[#FAFAF9] hover:bg-[#FDFBF7] border border-[#D9D5CE] rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Another Brief</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#E7E5E0] rounded-2xl p-7 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="brief-package"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Selected Package
                    </label>
                    <select
                      id="brief-package"
                      value={selectedPackageId}
                      onChange={(e) => onChangePackage(e.target.value as PackageId)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {formatInr(pkg.priceInr, pkg.billing)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-niche"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Business Category
                    </label>
                    <select
                      id="brief-niche"
                      value={selectedNiche}
                      onChange={(e) => onChangeNiche(e.target.value as ClientNicheId)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors"
                    >
                      {CLIENT_NICHE_OPTIONS.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aarav Mehta"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'brief-name-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors"
                    />
                    {errors.fullName && (
                      <p
                        id="brief-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-brand"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Brand, Store or Channel Name
                    </label>
                    <input
                      id="brief-brand"
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g. Sora Botanicals"
                      aria-invalid={Boolean(errors.brandName)}
                      aria-describedby={errors.brandName ? 'brief-brand-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors"
                    />
                    {errors.brandName && (
                      <p
                        id="brief-brand-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.brandName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'brief-email-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors"
                    />
                    {errors.email && (
                      <p
                        id="brief-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-phone"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      WhatsApp / Phone Number
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'brief-phone-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors"
                    />
                    {errors.phone && (
                      <p
                        id="brief-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#111111] mb-2">
                    Preferred Video Ratio
                  </span>
                  <div
                    role="group"
                    aria-label="Preferred video aspect ratio"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                  >
                    {ASPECT_RATIO_OPTIONS.map((option) => {
                      const active = aspectRatio === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleAspectRatioSelect(option)}
                          aria-pressed={active}
                          className={`py-2.5 px-3 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#111111] text-white border-[#111111]'
                              : 'bg-[#FAFAF9] text-[#5C5C60] border-[#D9D5CE] hover:border-[#111111] hover:text-[#111111]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-details"
                    className="block text-sm font-semibold text-[#111111] mb-1.5"
                  >
                    Product Link, Offer &amp; Ad Goal
                  </label>
                  <textarea
                    id="brief-details"
                    rows={4}
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Share your website/product URL, what you want to promote, and any tone or offer details (e.g., 15% launch discount for Instagram Reels)."
                    aria-invalid={Boolean(errors.projectBrief)}
                    aria-describedby={errors.projectBrief ? 'brief-details-error' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm text-[#111111] bg-[#FAFAF9] border border-[#D9D5CE] rounded-lg focus:outline-none focus:border-[#8E3B53] focus:bg-white transition-colors resize-y"
                  />
                  {errors.projectBrief && (
                    <p
                      id="brief-details-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.projectBrief}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5C5C60]">
                    Zero upfront charge · Script &amp; timeline confirmed within 4 hours
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold text-white bg-[#8E3B53] hover:bg-[#702B3F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    Submit Brief &amp; Lock Slot
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
