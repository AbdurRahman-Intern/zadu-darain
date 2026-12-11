/**
 * Data contracts shared by the UI, the mock services and (later) the Laravel API.
 * The Laravel resources should return JSON that matches these shapes
 * (the adapter layer converts snake_case keys to camelCase).
 */

export type Language = 'en' | 'ar' | 'ps' | 'fa';

/** Text translated into the supported languages. English is always required. */
export type LocalizedString = { en: string } & Partial<Record<Exclude<Language, 'en'>, string>>;
export type LocalizedList = { en: string[] } & Partial<Record<Exclude<Language, 'en'>, string[]>>;

/** Standard response envelope, matching Laravel API Resources ({ data, meta }). */
export interface ApiResponse<T> {
  data: T;
  meta?: { total?: number };
}

export type AgeGroup = 'children' | 'teens' | 'adults' | 'all';
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced' | 'all';
export type CourseCategory = 'quran' | 'arabic' | 'islamic-studies' | 'character';
export type CourseIconKey =
  | 'quran-reading'
  | 'noorani-qaida'
  | 'tajweed'
  | 'hifz'
  | 'aqeedah'
  | 'islamic-studies'
  | 'akhlaq'
  | 'arabic-sarf'
  | 'tafseer';

export interface Course {
  id: string;
  slug: string;
  category: CourseCategory;
  iconKey: CourseIconKey;
  title: LocalizedString;
  summary: LocalizedString;
  overview: LocalizedString;
  objectives: LocalizedList;
  audience: LocalizedString;
  ageGroups: AgeGroup[];
  levels: CourseLevel[];
  curriculum: LocalizedList;
  teachingApproach: LocalizedString;
  features: LocalizedList;
  relatedSlugs: string[];
}

export interface Teacher {
  id: string;
  slug: string;
  gender: 'male' | 'female';
  name: LocalizedString;
  specialities: LocalizedString;
  qualifications: LocalizedList;
  languages: Language[];
  experienceYears: number | null;
  bio: LocalizedString;
  courseSlugs: string[];
  /** null means "no photo yet": the UI shows an illustrated avatar. */
  photoUrl: string | null;
  /** true while the profile is sample content and must be labelled as such. */
  isPlaceholder: boolean;
}

export type TestimonialType = 'written' | 'parent' | 'video';

export interface Testimonial {
  id: string;
  type: TestimonialType;
  quote: LocalizedString;
  authorName: LocalizedString;
  authorRole: LocalizedString;
  authorPhoto?: string;
  videoUrl: string | null;
  isPlaceholder: boolean;
}


export type PricingPlanKind = 'individual' | 'family' | 'custom';

export interface PricingPlan {
  id: string;
  kind: PricingPlanKind;
  name: LocalizedString;
  tagline: LocalizedString;
  features: LocalizedList;
  /** null means "contact us for pricing". */
  price: { amount: number; currency: string; period: 'month' | 'class' } | null;
  highlighted: boolean;
}

export interface FamilyPlan extends PricingPlan {
  kind: 'family';
  maxStudents: number | null;
}



export interface PricingCurrency {
  code: string;
  name: string;
  symbol: string;
}

export interface SiblingDiscountTier {
  children: number;
  percentage: number;
}

export interface PricingConfiguration {
  weeklyFrequencies: number[];
  classDurations: number[];
  billingPeriod: 'monthly';
  trialAvailable: boolean;
  features: LocalizedList;

  currencies: PricingCurrency[];
  defaultCurrency: string;
  siblingDiscounts: SiblingDiscountTier[];
}



export type ProgramKind = 'weekly' | 'family' | 'revision' | 'special' | 'seasonal';

export interface Program {
  id: string;
  kind: ProgramKind;
  title: LocalizedString;
  summary: LocalizedString;
  schedule: LocalizedString;
}

export type FaqCategory = 'general' | 'classes' | 'teachers' | 'pricing' | 'technical';

export interface Faq {
  id: string;
  category: FaqCategory;
  question: LocalizedString;
  answer: LocalizedString;
}

export type InquiryAgeGroup = Exclude<AgeGroup, 'all'>;
export type PreferredSchedule = 'morning' | 'afternoon' | 'evening' | 'weekend' | 'flexible';

/** Payload sent to POST /api/v1/inquiries. Guardian contact only for children. */
export interface InquiryInput {
  contactName: string;
  phone: string;
  country: string;
  preferredLanguage: Language;
  ageGroup: InquiryAgeGroup;
  /** Course slug, or "" when the visitor is not sure yet. */
  courseSlug: string;
  preferredSchedule: PreferredSchedule;
  message?: string;
  consent: boolean;
}

export interface InquiryReceipt {
  id: string;
  receivedAt: string;
}
