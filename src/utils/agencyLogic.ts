import {
  PACKAGES,
  TARGET_CLIENTS,
  type AdPackage,
  type ClientNicheId,
  type CommercialSample,
  type PackageId,
  type ShowcaseFilter,
} from '../data/agencyData';

export const RUSH_DELIVERY_FEE_INR = 1500;
export const DUAL_RATIO_FEE_INR = 750;

export interface OrderAddons {
  rushDelivery: boolean;
  dualAspectRatio: boolean;
}

export interface OrderBreakdown {
  pkg: AdPackage;
  basePriceInr: number;
  rushFeeInr: number;
  dualRatioFeeInr: number;
  totalInr: number;
  billing: 'one-time' | 'monthly';
}

export interface BriefFormInput {
  packageId: PackageId;
  clientNiche: ClientNicheId;
  fullName: string;
  brandName: string;
  email: string;
  phone: string;
  aspectRatio: '9:16 Vertical' | '16:9 Horizontal' | 'Both 9:16 & 16:9';
  projectBrief: string;
  rushDelivery: boolean;
  dualAspectRatio: boolean;
}

export interface BriefValidationErrors {
  fullName?: string;
  brandName?: string;
  email?: string;
  phone?: string;
  projectBrief?: string;
}

export interface BriefValidationResult {
  isValid: boolean;
  errors: BriefValidationErrors;
}

export interface SubmittedBrief extends BriefFormInput {
  referenceId: string;
  createdAtIso: string;
  totalInr: number;
  packageName: string;
  billing: 'one-time' | 'monthly';
}

export function formatInr(amount: number, billing: 'one-time' | 'monthly' = 'one-time'): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);
  return billing === 'monthly' ? `Rs ${formatted}/mo` : `Rs ${formatted}`;
}

export function getPackageById(id: PackageId): AdPackage {
  const found = PACKAGES.find((pkg) => pkg.id === id);
  return found ?? PACKAGES[0];
}

export function getRecommendedPackageForClient(clientId: ClientNicheId): PackageId {
  if (clientId === 'agency') {
    return 'white-label';
  }
  const niche = TARGET_CLIENTS.find((c) => c.id === clientId);
  return niche ? niche.recommendedPackageId : 'standard';
}

export function calculateOrderTotal(packageId: PackageId, addons: OrderAddons): OrderBreakdown {
  const pkg = getPackageById(packageId);
  const rushFeeInr = addons.rushDelivery ? RUSH_DELIVERY_FEE_INR : 0;
  // Full Funnel Pack already includes both 9:16 and 16:9 masters at no extra charge
  const dualRatioFeeInr =
    addons.dualAspectRatio && !pkg.includesDualRatio ? DUAL_RATIO_FEE_INR : 0;
  const totalInr = pkg.priceInr + rushFeeInr + dualRatioFeeInr;

  return {
    pkg,
    basePriceInr: pkg.priceInr,
    rushFeeInr,
    dualRatioFeeInr,
    totalInr,
    billing: pkg.billing,
  };
}

export function filterCommercials(
  commercials: CommercialSample[],
  category: ShowcaseFilter
): CommercialSample[] {
  if (category === 'all') {
    return commercials;
  }
  return commercials.filter((item) => item.filterKey === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBriefForm(input: BriefFormInput): BriefValidationResult {
  const errors: BriefValidationErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name (at least 2 characters).';
  }

  if (input.brandName.trim().length < 2) {
    errors.brandName = 'Please enter your brand, store, or channel name.';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work or personal email address.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10-digit WhatsApp or phone number.';
  }

  if (input.projectBrief.trim().length < 15) {
    errors.projectBrief =
      'Share at least a short sentence about your product, offer, or campaign goal (15+ characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createBriefReferenceId(timestampMs: number): string {
  const year = new Date(timestampMs).getFullYear();
  const suffix = String(timestampMs % 10000).padStart(4, '0');
  return `IL-${year}-${suffix}`;
}

export function formatBriefSummaryText(brief: SubmittedBrief): string {
  const addons: string[] = [];
  if (brief.rushDelivery) addons.push('24h Priority Rush');
  if (brief.dualAspectRatio) addons.push('Dual Aspect Ratios (9:16 + 16:9)');

  return [
    `IndigoLens Ads — Campaign Brief (${brief.referenceId})`,
    `Package: ${brief.packageName} (${formatInr(brief.totalInr, brief.billing)})`,
    `Client: ${brief.fullName} — ${brief.brandName}`,
    `Category: ${brief.clientNiche.toUpperCase()}`,
    `Email: ${brief.email} | WhatsApp/Phone: ${brief.phone}`,
    `Format: ${brief.aspectRatio}`,
    addons.length > 0 ? `Add-ons: ${addons.join(', ')}` : 'Add-ons: Standard delivery',
    `Brief: ${brief.projectBrief}`,
  ].join('\n');
}
