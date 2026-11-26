import { ContactFormData, FormErrors } from '../types';

export const WHATSAPP_DEFAULT_NUMBER = '4915730225786';
export const LEAD_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzSpczjp8QNbRBWC9c5thp7AaIcz07KoMrnoWfEyINJnWRv4eKCvHfOjto7vAz6BLqB/exec';

export interface LeadWebhookPayload {
  name: string;
  contact: string;
  package: string;
  addons: string[];
  total: number;
  monthlyTotal?: number;
  timeline?: string;
  budget?: string;
  message?: string;
  source?: 'contact_form' | 'calculator';
}

export async function submitLeadToWebhook(payload: LeadWebhookPayload): Promise<void> {
  const cleanPayload: LeadWebhookPayload = {
    name: payload.name.trim(),
    contact: payload.contact.trim(),
    package: payload.package.trim(),
    addons: Array.isArray(payload.addons) ? payload.addons.map((a) => a.trim()).filter(Boolean) : [],
    total: Number.isFinite(payload.total) ? Math.max(0, Math.round(payload.total)) : 0,
    ...(typeof payload.monthlyTotal === 'number' && payload.monthlyTotal > 0
      ? { monthlyTotal: Math.round(payload.monthlyTotal) }
      : {}),
    ...(payload.timeline ? { timeline: payload.timeline.trim() } : {}),
    ...(payload.budget ? { budget: payload.budget.trim() } : {}),
    ...(payload.message ? { message: payload.message.trim() } : {}),
    ...(payload.source ? { source: payload.source } : {}),
  };

  await fetch(LEAD_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(cleanPayload),
  });
}

export interface EstimateOptions {
  serviceType: 'landingpage' | 'website_ads' | 'shopify';
  additionalFeatures: string[];
  maintenanceRetainer: boolean;
  adsManagement: boolean;
}

export function getEffectiveAddOns(
  serviceType: EstimateOptions['serviceType'],
  additionalFeatures: string[]
): string[] {
  if (serviceType === 'website_ads') {
    return additionalFeatures.filter((feature) => feature !== 'google_ads_setup');
  }
  return additionalFeatures;
}

export function calculateProjectEstimate(options: EstimateOptions): {
  basePrice: number;
  addOnPrice: number;
  monthlyRetainer: number;
  totalOneTime: number;
  estimatedWeeks: number;
} {
  let basePrice = 500;
  let estimatedWeeks = 1;

  switch (options.serviceType) {
    case 'landingpage':
      basePrice = 500;
      estimatedWeeks = 1;
      break;
    case 'website_ads':
      basePrice = 750;
      estimatedWeeks = 1;
      break;
    case 'shopify':
      basePrice = 950;
      estimatedWeeks = 2;
      break;
  }

  const effectiveFeatures = getEffectiveAddOns(options.serviceType, options.additionalFeatures);
  let addOnPrice = 0;
  for (const feature of effectiveFeatures) {
    switch (feature) {
      case 'photo_video_nrw':
        addOnPrice += 350;
        break;
      case 'social_strategy_plan':
        addOnPrice += 450;
        break;
      case 'google_ads_setup':
        addOnPrice += 250;
        break;
      case 'meta_ads_setup':
        addOnPrice += 350;
        break;
      case 'crm_integration':
        addOnPrice += 290;
        break;
      case 'extra_products':
        addOnPrice += 350;
        break;
      default:
        addOnPrice += 250;
    }
  }

  let monthlyRetainer = 0;
  if (options.maintenanceRetainer) {
    monthlyRetainer += 90;
  }
  if (options.adsManagement) {
    monthlyRetainer += 250;
  }

  return {
    basePrice,
    addOnPrice,
    monthlyRetainer,
    totalOneTime: basePrice + addOnPrice,
    estimatedWeeks,
  };
}

export interface WhatsAppInquiryParams {
  phone?: string;
  language?: 'de' | 'en';
  basePackageLabel: string;
  basePriceLabel?: string;
  addOns?: Array<{ label: string; cost: string }>;
  monthlyOptions?: Array<{ label: string; cost: string }>;
  totalOneTime?: number;
  monthlyTotal?: number;
  customerName?: string;
  customerContact?: string;
  customNote?: string;
}

export function buildWhatsAppInquiryUrl(params: WhatsAppInquiryParams): string {
  const cleanPhone = (params.phone || WHATSAPP_DEFAULT_NUMBER).replace(/[^\d]/g, '') || WHATSAPP_DEFAULT_NUMBER;
  const lang = params.language === 'en' ? 'en' : 'de';

  const lines: string[] = [];
  if (lang === 'de') {
    lines.push('Hallo Milky BOSS Team, ich möchte folgendes Projekt anfragen:');
    lines.push('');
    if (params.customerName?.trim()) {
      lines.push(`• Name: ${params.customerName.trim()}`);
    }
    if (params.customerContact?.trim()) {
      lines.push(`• Kontakt: ${params.customerContact.trim()}`);
    }
    lines.push(
      `• Basis-Paket: ${params.basePackageLabel}${params.basePriceLabel ? ` (${params.basePriceLabel})` : ''}`
    );
    if (params.addOns && params.addOns.length > 0) {
      lines.push('• Zusatz-Leistungen:');
      for (const addon of params.addOns) {
        lines.push(`  - ${addon.label} (${addon.cost})`);
      }
    }
    if (params.monthlyOptions && params.monthlyOptions.length > 0) {
      lines.push('• Laufende Betreuung (optional):');
      for (const opt of params.monthlyOptions) {
        lines.push(`  - ${opt.label} (${opt.cost})`);
      }
    }
    if (typeof params.totalOneTime === 'number') {
      lines.push('');
      lines.push(`• Gesamtpreis einmalig: ${params.totalOneTime.toLocaleString('de-DE')} € (Endpreis gem. § 19 UStG)`);
    }
    if (typeof params.monthlyTotal === 'number' && params.monthlyTotal > 0) {
      lines.push(`• Monatlich optional: ${params.monthlyTotal.toLocaleString('de-DE')} €/Monat (gem. § 19 UStG)`);
    }
    if (params.customNote && params.customNote.trim()) {
      lines.push('');
      lines.push(`Hinweis: ${params.customNote.trim()}`);
    }
  } else {
    lines.push('Hello Milky BOSS Team, I would like to inquire about the following project:');
    lines.push('');
    if (params.customerName?.trim()) {
      lines.push(`• Name: ${params.customerName.trim()}`);
    }
    if (params.customerContact?.trim()) {
      lines.push(`• Contact: ${params.customerContact.trim()}`);
    }
    lines.push(
      `• Base Package: ${params.basePackageLabel}${params.basePriceLabel ? ` (${params.basePriceLabel})` : ''}`
    );
    if (params.addOns && params.addOns.length > 0) {
      lines.push('• Add-On Modules:');
      for (const addon of params.addOns) {
        lines.push(`  - ${addon.label} (${addon.cost})`);
      }
    }
    if (params.monthlyOptions && params.monthlyOptions.length > 0) {
      lines.push('• Optional Monthly Support:');
      for (const opt of params.monthlyOptions) {
        lines.push(`  - ${opt.label} (${opt.cost})`);
      }
    }
    if (typeof params.totalOneTime === 'number') {
      lines.push('');
      lines.push(`• Total One-Time Price: €${params.totalOneTime.toLocaleString('en-US')} (final price § 19 UStG)`);
    }
    if (typeof params.monthlyTotal === 'number' && params.monthlyTotal > 0) {
      lines.push(`• Optional Monthly: €${params.monthlyTotal.toLocaleString('en-US')}/month (§ 19 UStG)`);
    }
    if (params.customNote && params.customNote.trim()) {
      lines.push('');
      lines.push(`Note: ${params.customNote.trim()}`);
    }
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function suggestBudgetTier(amount: number): string {
  if (amount <= 1500) return '500 € – 1.500 €';
  if (amount <= 3000) return '1.500 € – 3.000 €';
  if (amount <= 5000) return '3.000 € – 5.000 €';
  return 'Über 5.000 €';
}

export function inferPackageTotalEur(serviceName: string, budget?: string): number {
  const normalized = serviceName.toLowerCase();
  if (normalized.includes('website + google ads')) return 750;
  if (normalized.includes('web-start') || normalized.includes('websites & landingpage')) return 500;
  if (normalized.includes('shopify')) return 950;
  if (normalized.includes('foto') || normalized.includes('photo') || normalized.includes('google & meta ads')) return 350;
  if (normalized.includes('social media')) return 450;

  if (budget) {
    const match = budget.replace(/\./g, '').match(/\d+/);
    if (match) {
      const parsed = Number(match[0]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  return 500;
}

export interface RoiInputs {
  monthlyVisitors: number;
  conversionRate: number; // in percentage, e.g. 1.8%
  averageOrderValue: number; // in EUR, e.g. 85 €
  targetLiftPercent: number; // in percentage boost, e.g. 35%
}

export function calculateConversionUplift(inputs: RoiInputs): {
  currentMonthlyOrders: number;
  currentMonthlyRevenue: number;
  projectedConversionRate: number;
  projectedMonthlyOrders: number;
  projectedMonthlyRevenue: number;
  monthlyExtraRevenue: number;
  annualExtraRevenue: number;
} {
  const currentRateDecimal = Math.max(0.1, inputs.conversionRate) / 100;
  const currentOrders = Math.round(inputs.monthlyVisitors * currentRateDecimal);
  const currentRevenue = currentOrders * inputs.averageOrderValue;

  const upliftMultiplier = 1 + inputs.targetLiftPercent / 100;
  const newRateDecimal = currentRateDecimal * upliftMultiplier;
  const projectedOrders = Math.round(inputs.monthlyVisitors * newRateDecimal);
  const projectedRevenue = projectedOrders * inputs.averageOrderValue;

  const monthlyExtraRevenue = Math.max(0, projectedRevenue - currentRevenue);
  const annualExtraRevenue = monthlyExtraRevenue * 12;

  return {
    currentMonthlyOrders: currentOrders,
    currentMonthlyRevenue: Math.round(currentRevenue),
    projectedConversionRate: Number((newRateDecimal * 100).toFixed(2)),
    projectedMonthlyOrders: projectedOrders,
    projectedMonthlyRevenue: Math.round(projectedRevenue),
    monthlyExtraRevenue: Math.round(monthlyExtraRevenue),
    annualExtraRevenue: Math.round(annualExtraRevenue),
  };
}

export function validateContactForm(
  data: Partial<ContactFormData>,
  language: 'de' | 'en' = 'de'
): {
  isValid: boolean;
  errors: FormErrors;
} {
  const errors: FormErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name =
      language === 'en'
        ? 'Please enter your full name.'
        : 'Bitte geben Sie Ihren vollständigen Namen an.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email =
      language === 'en'
        ? 'Please enter a valid email address.'
        : 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
  }

  if (data.phone && data.phone.trim().length > 0) {
    const phoneClean = data.phone.replace(/[\s\-\+\(\)]/g, '');
    if (phoneClean.length < 6 || !/^\d+$/.test(phoneClean)) {
      errors.phone =
        language === 'en'
          ? 'Please enter a valid phone number.'
          : 'Bitte geben Sie eine gültige Telefonnummer ein.';
    }
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message =
      language === 'en'
        ? 'Please briefly describe your project (min. 10 characters).'
        : 'Bitte beschreiben Sie kurz Ihr Vorhaben (mind. 10 Zeichen).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
