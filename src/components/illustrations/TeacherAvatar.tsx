interface TeacherAvatarProps {
  gender: 'male' | 'female';
  /** Varies the clothing colour so a grid of avatars does not look cloned. */
  variant?: number;
  className?: string;
}

const palettes = [
  { cloth: '#315B48', soft: '#547B60' },
  { cloth: '#234C3A', soft: '#315B48' },
  { cloth: '#547B60', soft: '#7C9E86' },
  { cloth: '#6B7F5A', soft: '#8FA47E' },
];

/** Neutral illustrated placeholder shown when a teacher has no photo yet. */
export function TeacherAvatar({ gender, variant = 0, className }: TeacherAvatarProps) {
  const { cloth, soft } = palettes[variant % palettes.length];
  const skin = '#E9BE94';
  return (
    // "slice" fills the whole card instead of letterboxing the portrait.
    <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <rect x="-200" y="-200" width="600" height="640" fill="#DCE8DB" />
      <circle cx="160" cy="40" r="60" fill="#FAF8F1" fillOpacity=".5" />
      {gender === 'male' ? (
        <g>
          <path d="M30 240c0-56 28-84 70-84s70 28 70 84z" fill="#FFFFFF" />
          <path d="M84 156h32l-6 34H90z" fill="#F0ECE0" />
          <rect x="86" y="128" width="28" height="34" rx="10" fill={skin} />
          <circle cx="100" cy="100" r="36" fill={skin} />
          <path d="M66 108c2 34 18 50 34 50s32-16 34-50c-8 8-20 12-34 12s-26-4-34-12z" fill="#3A2B22" />
          <path d="M66 90a36 32 0 0 1 68 0c-12-8-56-8-68 0z" fill="#FFFFFF" />
          <circle cx="86" cy="104" r="3" fill="#3A2B22" />
          <circle cx="114" cy="104" r="3" fill="#3A2B22" />
          <path d="M92 124q8 5 16 0" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M30 240c0-56 28-84 70-84s70 28 70 84z" fill={cloth} />
          <path d="M56 100a44 48 0 0 1 88 0c0 30-10 56-18 74H74c-8-18-18-44-18-74z" fill={soft} />
          <ellipse cx="100" cy="108" rx="28" ry="32" fill={skin} />
          <circle cx="90" cy="108" r="3" fill="#3A2B22" />
          <circle cx="110" cy="108" r="3" fill="#3A2B22" />
          <path d="M93 122q7 5 14 0" stroke="#3A2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
