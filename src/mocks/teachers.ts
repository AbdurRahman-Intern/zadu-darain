import { asset } from '@/lib/asset';
import { ll, ls } from '@/lib/localized';
import type { Teacher } from '@/types';

/*
 * MOCK DATA. Every teacher below is a clearly labelled placeholder
 * (isPlaceholder: true). Do not publish real-sounding names or credentials
 * until the academy provides verified details.
 */

const tbd = ll(
  ['Qualification details to be added'],
  ['ستُضاف تفاصيل المؤهلات'],
  ['د وړتیاوو جزئیات به اضافه شي'],
  ['جزئیات صلاحیت‌ها اضافه خواهد شد'],
);

const bioTbd = ls(
  'Biography to be added.',
  'ستُضاف النبذة التعريفية.',
  'ژوندلیک به اضافه شي.',
  'معرفی‌نامه اضافه خواهد شد.',
);

export const teachersMock: Teacher[] = [
  {
    id: 't1',
    slug: 'sample-teacher-1',
    gender: 'male',
    name: ls('Sample Teacher 1', 'معلم تجريبي ١', 'نمونه ښوونکی ۱', 'معلم نمونه ۱'),
    specialities: ls('Quran & Tajweed', 'القرآن والتجويد', 'قرآن او تجوید', 'قرآن و تجوید'),
    qualifications: tbd,
    languages: ['en', 'ar'],
    experienceYears: null,
    bio: bioTbd,
    courseSlugs: ['quran-reading', 'tajweed'],
    photoUrl: asset('images/teachers/sample-1.jpg'),
    isPlaceholder: true,
  },
  {
    id: 't2',
    slug: 'sample-teacher-2',
    gender: 'female',
    name: ls('Sample Teacher 2', 'معلمة تجريبية ٢', 'نمونه ښوونکې ۲', 'معلم نمونه ۲'),
    specialities: ls('Noorani Qaida & Akhlaq', 'القاعدة النورانية والأخلاق', 'نورانی قاعده او اخلاق', 'قاعدهٔ نورانی و اخلاق'),
    qualifications: tbd,
    languages: ['en', 'ps', 'fa'],
    experienceYears: null,
    bio: bioTbd,
    courseSlugs: ['noorani-qaida', 'akhlaq'],
    photoUrl: asset('images/teachers/sample-2.jpg'),
    isPlaceholder: true,
  },
  {
    id: 't3',
    slug: 'sample-teacher-3',
    gender: 'male',
    name: ls('Sample Teacher 3', 'معلم تجريبي ٣', 'نمونه ښوونکی ۳', 'معلم نمونه ۳'),
    specialities: ls('Arabic & Sarf', 'اللغة العربية والصرف', 'عربي او صرف', 'عربی و صرف'),
    qualifications: tbd,
    languages: ['ar', 'fa'],
    experienceYears: null,
    bio: bioTbd,
    courseSlugs: ['arabic-sarf', 'tafseer'],
    photoUrl: asset('images/teachers/sample-3.jpg'),
    isPlaceholder: true,
  },
  {
    id: 't4',
    slug: 'sample-teacher-4',
    gender: 'female',
    name: ls('Sample Teacher 4', 'معلمة تجريبية ٤', 'نمونه ښوونکې ۴', 'معلم نمونه ۴'),
    specialities: ls('Hifz & Islamic Studies', 'الحفظ والدراسات الإسلامية', 'حفظ او اسلامي زده کړې', 'حفظ و علوم اسلامی'),
    qualifications: tbd,
    languages: ['en', 'ar', 'ps'],
    experienceYears: null,
    bio: bioTbd,
    courseSlugs: ['hifz-ul-quran', 'islamic-studies', 'aqeedah'],
    photoUrl: asset('images/teachers/sample-4.jpg'),
    isPlaceholder: true,
  },
];
