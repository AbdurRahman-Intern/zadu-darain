// import { ll, ls } from '@/lib/localized';
// import type { PricingPlan } from '@/types';

// /*
//  * MOCK DATA. Prices are intentionally null ("contact us"): real prices must
//  * come from the academy. To show a price later, set
//  * price: { amount: 0, currency: 'USD', period: 'month' } or fetch it from the API.
//  */
// export const pricingMock: PricingPlan[] = [
//   {
//     id: 'p1',
//     kind: 'individual',
//     name: ls('Individual Plan', 'الخطة الفردية', 'انفرادي پلان', 'طرح فردی'),
//     tagline: ls('Perfect for one learner', 'مناسبة لمتعلّم واحد', 'د یو زده کوونکي لپاره مناسب', 'مناسب برای یک شاگرد'),
//     features: ll(
//       ['Personal lessons with your teacher', 'Choice of course', 'Progress updates'],
//       ['دروس شخصية مع معلمك', 'اختيار الدورة', 'تقارير عن التقدم'],
//       ['له ښوونکي سره شخصي درسونه', 'د کورس انتخاب', 'د پرمختګ راپورونه'],
//       ['درس‌های شخصی با معلم شما', 'انتخاب دوره', 'گزارش پیشرفت'],
//     ),
//     price: null,
//     highlighted: false,
//   },
//   {
//     id: 'p2',
//     kind: 'family',
//     name: ls('Family Plan', 'خطة العائلة', 'کورنی پلان', 'طرح خانوادگی'),
//     tagline: ls('Learn together', 'تعلّموا معًا', 'یوځای زده کړه وکړئ', 'با هم بیاموزید'),
//     features: ll(
//       ['Several family members', 'Flexible shared schedule', 'Progress updates for parents'],
//       ['عدة أفراد من الأسرة', 'جدول مشترك مرن', 'تقارير للوالدين'],
//       ['د کورنۍ څو غړي', 'انعطاف منونکی ګډ مهال ویش', 'د مور پلار لپاره د پرمختګ راپورونه'],
//       ['چند عضو خانواده', 'برنامهٔ مشترک منعطف', 'گزارش پیشرفت برای والدین'],
//     ),
//     price: null,
//     highlighted: true,
//   },
//   {
//     id: 'p3',
//     kind: 'custom',
//     name: ls('Custom Plan', 'خطة مخصصة', 'ځانګړی پلان', 'طرح اختصاصی'),
//     tagline: ls('For special needs', 'لاحتياجات خاصة', 'د ځانګړو اړتیاوو لپاره', 'برای نیازهای ویژه'),
//     features: ll(
//       ['A plan built around your goals', 'Flexible schedule', 'Dedicated support'],
//       ['خطة مبنية على أهدافك', 'جدول مرن', 'دعم مخصص'],
//       ['پلان ستاسو د موخو پر بنسټ', 'انعطاف منونکی مهال ویش', 'ځانګړی ملاتړ'],
//       ['طرحی بر اساس اهداف شما', 'برنامهٔ زمانی منعطف', 'پشتیبانی اختصاصی'],
//     ),
//     price: null,
//     highlighted: false,
//   },
// };



import type { ApiResponse, PricingConfiguration } from '@/types';

export const pricingMock: ApiResponse<PricingConfiguration> = {
  data: {
    weeklyFrequencies: [2, 3, 4, 5],
    classDurations: [30, 60],
    billingPeriod: 'monthly',
    trialAvailable: true,

    features: {
      en: [
        'Live teacher-led lessons',
        'Personal learning guidance',
        'Structured learning curriculum',
        'Progress updates',
      ],
      ar: [
        'دروس مباشرة بإشراف المعلمين',
        'إرشاد تعليمي شخصي',
        'منهج تعليمي منظم',
        'تحديثات التقدم',
      ],
      ps: [
        'د ښوونکي تر لارښوونې لاندې ژوندۍ زده کړې',
        'شخصي زده‌کړیزه لارښوونه',
        'منظم زده‌کړیز نصاب',
        'د پرمختګ راپورونه',
      ],
      fa: [
        'درس‌های زنده با راهنمایی استاد',
        'راهنمایی آموزشی شخصی',
        'برنامه آموزشی منظم',
        'گزارش پیشرفت',
      ],
    },

currencies: [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'AFN', name: 'Afghan Afghani', symbol: '؋' },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨' },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'ر.س' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
],

defaultCurrency: 'USD',

siblingDiscounts: [
  { children: 2, percentage: 10 },
  { children: 3, percentage: 15 },
  { children: 4, percentage: 20 },
],

  },
};
