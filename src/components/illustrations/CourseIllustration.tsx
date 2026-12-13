import type { CourseIconKey } from '@/types';

/*
 * One consistent flat style for all course tiles: a sage rounded tile with a
 * single gold-and-emerald object. Each drawing lives in a 120x96 box.
 */

const openBook = (
  <g>
    <path d="M20 70l40-8 40 8V34L60 26 20 34z" fill="#FFFFFF" stroke="#C69A53" strokeWidth="2" strokeLinejoin="round" />
    <path d="M60 26v36" stroke="#C69A53" strokeWidth="2" />
    <path d="M30 42l22 4M30 50l22 4M90 42l-22 4M90 50l-22 4" stroke="#963961" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M22 76h76l-10 8H32z" fill="#8A6A3C" />
  </g>
);

const closedBook = (
  <g>
    <rect x="34" y="14" width="52" height="68" rx="5" fill="#511E34" />
    <rect x="34" y="14" width="8" height="68" rx="3" fill="#662742" />
    <g transform="translate(64 48)" fill="none" stroke="#C69A53" strokeWidth="2">
      <rect x="-12" y="-12" width="24" height="24" />
      <rect x="-12" y="-12" width="24" height="24" transform="rotate(45)" />
    </g>
  </g>
);

const mosque = (
  <g fill="#511E34">
    <path d="M30 80V56a30 30 0 0 1 60 0v24z" />
    <rect x="58" y="14" width="4" height="12" fill="#C69A53" />
    <circle cx="60" cy="14" r="3.5" fill="#C69A53" />
    <rect x="16" y="40" width="9" height="40" fill="#963961" />
    <path d="M15 40l5.5-14 5.5 14z" fill="#963961" />
    <rect x="95" y="40" width="9" height="40" fill="#963961" />
    <path d="M94 40l5.5-14 5.5 14z" fill="#963961" />
    <path d="M52 80V66a8 8 0 0 1 16 0v14z" fill="#F1C8DA" />
  </g>
);

const illustrations: Record<CourseIconKey, React.ReactNode> = {
  'quran-reading': openBook,
  'noorani-qaida': (
    <g fontFamily="'Noto Naskh Arabic Variable', serif" fontWeight="700" fontSize="34" textAnchor="middle">
      <rect x="14" y="22" width="92" height="52" rx="8" fill="#FFFFFF" stroke="#C69A53" strokeWidth="2" />
      <text x="84" y="62" fill="#511E34">ا</text>
      <text x="60" y="62" fill="#C69A53">ب</text>
      <text x="36" y="62" fill="#963961">ت</text>
    </g>
  ),
  tajweed: closedBook,
  hifz: (
    <g>
      {closedBook}
      <path d="M60 66c-10-8-14-14-14-19a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 5-4 11-14 19z" fill="#C69A53" />
    </g>
  ),
  aqeedah: mosque,
  'islamic-studies': (
    <g>
      <rect x="22" y="58" width="76" height="14" rx="3" fill="#511E34" />
      <rect x="28" y="44" width="68" height="14" rx="3" fill="#963961" />
      <rect x="20" y="30" width="72" height="14" rx="3" fill="#C69A53" />
      <path d="M30 37h50" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  akhlaq: (
    <g>
      <path d="M60 78C34 60 24 46 24 34a17 17 0 0 1 36-6 17 17 0 0 1 36 6c0 12-10 26-36 44z" fill="#C69A53" />
      <path d="M60 70C42 56 34 46 34 38" stroke="#FFFFFF" strokeOpacity=".65" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  ),
  'arabic-sarf': (
    <g fontFamily="'Noto Naskh Arabic Variable', serif" fontWeight="700" textAnchor="middle">
      <circle cx="60" cy="48" r="34" fill="#FFFFFF" stroke="#C69A53" strokeWidth="2" />
      <text x="60" y="66" fontSize="52" fill="#511E34">ع</text>
    </g>
  ),
  tafseer: (
    <g>
      {openBook}
      <circle cx="86" cy="30" r="13" fill="#FAF8F1" stroke="#511E34" strokeWidth="3" />
      <path d="M96 40l10 10" stroke="#511E34" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
};

interface CourseIllustrationProps {
  iconKey: CourseIconKey;
  className?: string;
}

export function CourseIllustration({ iconKey, className }: CourseIllustrationProps) {
  // The tile is decorative; the course title next to it is the accessible name.
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true">
      <rect width="120" height="96" rx="14" fill="#F1C8DA" />
      <circle cx="102" cy="14" r="26" fill="#FAF8F1" fillOpacity=".55" />
      {illustrations[iconKey]}
    </svg>
  );
}
