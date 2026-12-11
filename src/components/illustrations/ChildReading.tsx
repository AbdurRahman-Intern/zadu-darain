import type { SVGProps } from 'react';

/** Friendly child holding a book. Used beside the FAQ to soften the page. */
export function ChildReading(props: SVGProps<SVGSVGElement>) {
  const skin = '#E9BE94';
  return (
    <svg viewBox="0 0 220 260" aria-hidden="true" {...props}>
      <path d="M10 260V110a100 100 0 0 1 200 0v150z" fill="#DCE8DB" />
      <text x="170" y="64" fontFamily="'Playfair Display Variable', serif" fontSize="44" fill="#C69A53" fillOpacity=".7">?</text>
      <text x="36" y="90" fontFamily="'Playfair Display Variable', serif" fontSize="30" fill="#C69A53" fillOpacity=".5">?</text>
      <path d="M50 260c-4-50 8-84 36-92h48c28 8 40 42 36 92z" fill="#FFFFFF" />
      <circle cx="110" cy="116" r="38" fill={skin} />
      <path d="M72 104a38 32 0 0 1 76 0c-14-8-62-8-76 0z" fill="#FFFFFF" />
      <path d="M72 100a38 34 0 0 1 76 0v-6a38 30 0 0 0-76 0z" fill="#E7E1D0" />
      <circle cx="96" cy="124" r="3.5" fill="#3A2B22" />
      <circle cx="124" cy="124" r="3.5" fill="#3A2B22" />
      <path d="M100 138q10 8 20 0" stroke="#3A2B22" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="64" y="176" width="92" height="62" rx="6" fill="#234C3A" />
      <rect x="64" y="176" width="10" height="62" rx="4" fill="#315B48" />
      <g transform="translate(112 207)" fill="none" stroke="#C69A53" strokeWidth="2">
        <rect x="-11" y="-11" width="22" height="22" />
        <rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" />
      </g>
      <circle cx="62" cy="212" r="10" fill={skin} />
      <circle cx="158" cy="212" r="10" fill={skin} />
    </svg>
  );
}
