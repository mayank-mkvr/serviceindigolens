import test from 'node:test';
import assert from 'node:assert/strict';
import { PACKAGES, SAMPLE_COMMERCIALS, TARGET_CLIENTS } from '../data/agencyData';
import {
  calculateOrderTotal,
  createBriefReferenceId,
  filterCommercials,
  formatBriefSummaryText,
  formatInr,
  getRecommendedPackageForClient,
  validateBriefForm,
  type BriefFormInput,
} from './agencyLogic';

test('contains all 4 requested pricing packages with exact INR amounts', () => {
  assert.equal(PACKAGES.length, 4);
  const byId = Object.fromEntries(PACKAGES.map((p) => [p.id, p]));
  assert.equal(byId.starter.priceInr, 2999);
  assert.equal(byId.standard.priceInr, 5999);
  assert.equal(byId['full-funnel'].priceInr, 14999);
  assert.equal(byId['white-label'].priceInr, 24999);
  assert.equal(byId['white-label'].billing, 'monthly');
});

test('contains all 5 requested targeted client groups', () => {
  assert.equal(TARGET_CLIENTS.length, 5);
  assert.deepEqual(
    TARGET_CLIENTS.map((c) => c.id),
    ['d2c', 'coaches', 'saas', 'creators', 'local']
  );
});

test('formatInr renders Indian comma formatting and monthly suffix accurately', () => {
  assert.equal(formatInr(2999), 'Rs 2,999');
  assert.equal(formatInr(14999), 'Rs 14,999');
  assert.equal(formatInr(24999, 'monthly'), 'Rs 24,999/mo');
});

test('calculateOrderTotal applies rush & dual ratio add-ons and waives dual ratio fee on Full Funnel Pack', () => {
  const starterWithAddons = calculateOrderTotal('starter', {
    rushDelivery: true,
    dualAspectRatio: true,
  });
  assert.equal(starterWithAddons.basePriceInr, 2999);
  assert.equal(starterWithAddons.rushFeeInr, 1500);
  assert.equal(starterWithAddons.dualRatioFeeInr, 750);
  assert.equal(starterWithAddons.totalInr, 5249);

  const fullFunnelWithDual = calculateOrderTotal('full-funnel', {
    rushDelivery: false,
    dualAspectRatio: true,
  });
  assert.equal(fullFunnelWithDual.dualRatioFeeInr, 0);
  assert.equal(fullFunnelWithDual.totalInr, 14999);
});

test('getRecommendedPackageForClient maps each niche to an appropriate starting package', () => {
  assert.equal(getRecommendedPackageForClient('d2c'), 'full-funnel');
  assert.equal(getRecommendedPackageForClient('coaches'), 'standard');
  assert.equal(getRecommendedPackageForClient('saas'), 'standard');
  assert.equal(getRecommendedPackageForClient('creators'), 'starter');
  assert.equal(getRecommendedPackageForClient('local'), 'starter');
  assert.equal(getRecommendedPackageForClient('agency'), 'white-label');
});

test('filterCommercials returns all samples for "all" and narrows accurately by category', () => {
  assert.equal(filterCommercials(SAMPLE_COMMERCIALS, 'all').length, 4);
  const saasOnly = filterCommercials(SAMPLE_COMMERCIALS, 'saas');
  assert.equal(saasOnly.length, 1);
  assert.equal(saasOnly[0].id, 'saas-workflow');
});

test('validateBriefForm catches missing or malformed fields and passes valid submissions', () => {
  const invalid: BriefFormInput = {
    packageId: 'starter',
    clientNiche: 'd2c',
    fullName: 'A',
    brandName: '',
    email: 'not-an-email',
    phone: '12345',
    aspectRatio: '9:16 Vertical',
    projectBrief: 'Too short',
    rushDelivery: false,
    dualAspectRatio: false,
  };
  const invalidResult = validateBriefForm(invalid);
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.brandName);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.projectBrief);

  const valid: BriefFormInput = {
    ...invalid,
    fullName: 'Aarav Sharma',
    brandName: 'Sora Botanicals',
    email: 'aarav@sorabotanicals.in',
    phone: '+91 98765 43210',
    projectBrief: 'Launching a vitamin C serum on Shopify targeting women 24-38 on Instagram Reels.',
  };
  const validResult = validateBriefForm(valid);
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('createBriefReferenceId and formatBriefSummaryText produce deterministic structured receipts', () => {
  const ref = createBriefReferenceId(Date.UTC(2026, 11, 9, 10, 0, 0) + 421);
  assert.equal(ref, 'IL-2026-0421');

  const summary = formatBriefSummaryText({
    referenceId: ref,
    createdAtIso: '2026-12-09T10:00:00.000Z',
    packageId: 'full-funnel',
    packageName: 'Full Funnel Pack',
    totalInr: 14999,
    billing: 'one-time',
    clientNiche: 'd2c',
    fullName: 'Meera Deshmukh',
    brandName: 'Sora Botanicals',
    email: 'meera@sora.in',
    phone: '9876543210',
    aspectRatio: 'Both 9:16 & 16:9',
    projectBrief: '3 Meta ads for our flagship night serum launch.',
    rushDelivery: false,
    dualAspectRatio: true,
  });

  assert.match(summary, /IL-2026-0421/);
  assert.match(summary, /Full Funnel Pack \(Rs 14,999\)/);
  assert.match(summary, /Meera Deshmukh — Sora Botanicals/);
});
