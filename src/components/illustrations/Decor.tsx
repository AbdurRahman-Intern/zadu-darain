import type { SVGProps } from 'react';

/** Botanical sprig used in section corners. Decorative only. */
export function LeafSprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 160" fill="none" aria-hidden="true" {...props}>
      <path d="M60 158C58 110 62 60 78 6" stroke="#963961" strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#963961" fillOpacity=".55">
        <path d="M60 130C36 126 22 108 20 90c24 2 40 18 40 40z" />
        <path d="M62 100c24-4 38-22 40-40-24 2-40 18-40 40z" fill="#662742" fillOpacity=".5" />
        <path d="M66 74C44 70 32 54 30 38c22 2 36 16 36 36z" />
        <path d="M72 46c18-4 28-18 30-32-18 2-30 14-30 32z" fill="#662742" fillOpacity=".5" />
      </g>
    </svg>
  );
}

/**
 * Wide mosque skyline silhouette. `fill` takes any CSS colour so it works on any background.
 * Its height follows the viewport width (clamp) so the domes are never cropped.
 */
export function MosqueSkyline({ fill = '#F1C8DA', style, ...props }: SVGProps<SVGSVGElement> & { fill?: string }) {
  return (
    <svg
      viewBox="0 0 1600 160"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      style={{ height: 'clamp(4rem, 10vw, 10rem)', ...style }}
      {...props}
    >
      <g fill={fill}>
        {/* minarets */}
        <rect x="293" y="46" width="14" height="114" />
        <path d="M291 46l9-28 9 28z" />
        <rect x="288" y="78" width="24" height="6" />
        <rect x="1293" y="46" width="14" height="114" />
        <path d="M1291 46l9-28 9 28z" />
        <rect x="1288" y="78" width="24" height="6" />
        {/* small domes */}
        <path d="M440 160v-40a44 44 0 0 1 88 0v40z" />
        <path d="M1072 160v-40a44 44 0 0 1 88 0v40z" />
        <path d="M60 160v-30a34 34 0 0 1 68 0v30z" />
        <path d="M1472 160v-30a34 34 0 0 1 68 0v30z" />
        {/* main dome */}
        <path d="M710 160V92a90 90 0 0 1 180 0v68z" />
        <rect x="796" y="0" width="8" height="12" />
        <circle cx="800" cy="6" r="5" />
        {/* base */}
        <rect x="0" y="144" width="1600" height="16" />
      </g>
    </svg>
  );
}

/** Eight-point star motif, used as a small ornamental divider. */
export function StarOrnament(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <g fill="none" stroke="#C69A53" strokeWidth="1.5">
        <rect x="9" y="9" width="22" height="22" />
        <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
      </g>
    </svg>
  );
}
