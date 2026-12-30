export type ServiceCategory =
  | 'shopify'
  | 'landingpage'
  | 'photo-video'
  | 'corporate'
  | 'marketing'
  | 'meta-ads'
  | 'social-audit'
  | 'strategic-analysis'
  | 'crm-ai';

export interface ServiceItem {
  id: ServiceCategory;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  technologies: string[];
  metricsHighlight: string;
  idealFor: string;
}

export interface CaseStudyKpiCard {
  label: string;
  value: string;
  detail?: string;
}

export interface CaseStudyPillar {
  title: string;
  desc: string;
}

export interface CaseStudyPresentation {
  headerSubtitle?: string;
  kpiCards: CaseStudyKpiCard[];
  auditTitle: string;
  auditPoints: string[];
  strategyTitle: string;
  strategyPillars: CaseStudyPillar[];
  resultsTitle: string;
  resultsSummary: string;
  recommendations: string[];
  ctaLabel: string;
  ctaServiceTitle: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  client: string;
  location: string;
  category: 'shopify' | 'landingpage' | 'corporate' | 'smm';
  categoryLabel: string;
  image: string;
  overview: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  duration: string;
  year: string;
  liveUrl?: string;
  linkRel?: string;
  ownershipBadge?: string;
  metricsImage?: string;
  hoverMetric?: string;
  caseStudyPresentation?: CaseStudyPresentation;
}


export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceNote?: string;
  monthlyPrice?: string;
  period?: string;
  recommended?: boolean;
  deliveryTime: string;
  features: string[];
  suitableFor: string;
}

export interface AddonServiceItem {
  id: string;
  badge: string;
  name: string;
  price: string;
  description: string;
}

export interface ContactFormData {
  service: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  crmInterest: boolean;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export type InquiryStatus = 'new' | 'in_review' | 'contacted' | 'archived';

export interface ProjectInquiryRecord {
  id: string;
  requestedService: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  crmInterest: boolean;
  language: 'de' | 'en';
  status: InquiryStatus;
  userId: string;
  adminNote: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export type LeadStatus = 'Новая' | 'В работе' | 'Закрыта';

export interface LeadRecord {
  id: string;
  requestedService: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  crmInterest: boolean;
  language: 'de' | 'en';
  status: LeadStatus;
  userId: string;
  adminNote: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  photoURL: string;
  role: 'client' | 'admin';
}

export interface ContactPrefillState {
  service?: string;
  message?: string;
  budget?: string;
  addons?: string[];
  total?: number;
}
