import type { SVGProps } from 'react';

/**
 * Hero artwork: a family reading the Quran in front of a mosque.
 * Original flat vector illustration. To use real artwork later, replace this
 * component's usage in HeroSection with an <img> and keep the same alt text.
 */
export function HeroIllustration(props: SVGProps<SVGSVGElement>) {
  const skin = '#E9BE94';
  const skinDark = '#D9A57A';
  const hair = '#3A2B22';
  return (
    <svg viewBox="0 0 560 480" role="img" {...props}>
      <defs>
        {/* Everything is clipped to the arch so the scene reads as one framed window. */}
        <clipPath id="hero-arch">
          <path d="M40 480V190a240 240 0 0 1 480 0v290z" />
        </clipPath>
      </defs>
      {/* arch + glow */}
      <path d="M40 480V190a240 240 0 0 1 480 0v290z" fill="#F5F0E4" />
      <g clipPath="url(#hero-arch)">
      <path d="M70 480V196a210 210 0 0 1 420 0v284z" fill="#DCE8DB" fillOpacity=".7" />
      <path d="M40 480V190a240 240 0 0 1 480 0v290z" fill="none" stroke="#C69A53" strokeOpacity=".5" strokeWidth="2" />

      {/* mosque in the distance */}
      <g fill="#B9CFBC">
        <rect x="76" y="190" width="14" height="150" />
        <path d="M74 190l9-26 9 26z" />
        <rect x="470" y="210" width="14" height="130" />
        <path d="M468 210l9-24 9 24z" />
        <path d="M200 340v-60a80 80 0 0 1 160 0v60z" />
        <rect x="276" y="186" width="8" height="22" />
        <path d="M120 340v-34a34 34 0 0 1 68 0v34z" />
        <path d="M372 340v-34a34 34 0 0 1 68 0v34z" />
      </g>
      <circle cx="280" cy="184" r="5" fill="#C69A53" />

      {/* hanging lantern */}
      <path d="M470 40v60" stroke="#C69A53" strokeWidth="2" />
      <path d="M458 100h24l-4 36h-16z" fill="#C69A53" />
      <path d="M463 110h14l-2 20h-10z" fill="#FBE9B8" />

      {/* ground */}
      <path d="M0 400c120-30 260-40 400-20 60 8 120 20 160 40v60H0z" fill="#315B48" />
      <path d="M0 430c140-20 300-20 560 10v40H0z" fill="#234C3A" />
      </g>
      {/* people and book stay unclipped-looking because they sit well inside the arch */}

      {/* father */}
      <g>
        <path d="M205 430c-8-60 4-120 40-150h90c36 30 48 90 40 150z" fill="#FFFFFF" />
        <path d="M245 280h90l-12 60h-66z" fill="#F0ECE0" />
        <rect x="272" y="246" width="36" height="40" rx="12" fill={skin} />
        <circle cx="290" cy="212" r="40" fill={skin} />
        <path d="M252 222c2 36 20 56 38 56s36-20 38-56c-8 10-24 14-38 14s-30-4-38-14z" fill={hair} />
        <path d="M254 196a38 34 0 0 1 72 0c-14-8-58-8-72 0z" fill="#FFFFFF" />
        <path d="M252 190a40 36 0 0 1 76 0v-4a38 30 0 0 0-76 0z" fill="#E7E1D0" />
        <circle cx="276" cy="214" r="3" fill={hair} />
        <circle cx="304" cy="214" r="3" fill={hair} />
        <path d="M282 232q8 6 16 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* boy */}
      <g>
        <path d="M120 440c-4-50 6-92 40-108h50c30 14 40 58 36 108z" fill="#547B60" />
        <circle cx="178" cy="296" r="30" fill={skinDark} />
        <path d="M150 288a28 24 0 0 1 56 0c-10-6-46-6-56 0z" fill="#FFFFFF" />
        <circle cx="168" cy="300" r="2.5" fill={hair} />
        <circle cx="190" cy="300" r="2.5" fill={hair} />
        <path d="M172 312q6 5 12 0" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* girl */}
      <g>
        <path d="M350 440c-4-48 6-88 38-104h50c32 16 42 56 38 104z" fill="#315B48" />
        <path d="M382 276a38 40 0 0 1 76 0c0 20-8 38-14 52h-48c-6-14-14-32-14-52z" fill="#3E7A58" />
        <ellipse cx="420" cy="298" rx="24" ry="27" fill={skin} />
        <circle cx="411" cy="298" r="2.5" fill={hair} />
        <circle cx="430" cy="298" r="2.5" fill={hair} />
        <path d="M414 311q6 5 12 0" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* Quran on a rehal */}
      <g>
        <path d="M200 440l40-34h80l40 34z" fill="#8A6A3C" />
        <path d="M210 360l70 14v54l-70-14z" fill="#FFFFFF" stroke="#C69A53" strokeWidth="2" />
        <path d="M350 360l-70 14v54l70-14z" fill="#F5F0E4" stroke="#C69A53" strokeWidth="2" />
        <path d="M280 374v54" stroke="#C69A53" strokeWidth="2" />
        <g stroke="#547B60" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round">
          <path d="M222 378l46 10M222 390l46 10M222 402l40 8" />
          <path d="M338 378l-46 10M338 390l-46 10M338 402l-40 8" />
        </g>
        {/* hands */}
        <circle cx="196" cy="372" r="9" fill={skinDark} />
        <circle cx="364" cy="372" r="9" fill={skin} />
      </g>
    </svg>
  );
}
