interface MarkProps {
  className?: string;
}

/**
 * Emblema minimalista de folhas de manjericão para a marca.
 */
export function BasilLogoMark({ className = 'w-7 h-7' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 32V15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M18 16C18 8.8 23.6 4.5 29 4C29.4 10.6 25.4 16.4 18 16Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 16L25.2 8.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M18 22C18 14.8 12.4 10.5 7 10C6.6 16.6 10.6 22.4 18 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 22L10.8 14.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M18 15C15.5 11.2 15.8 6.8 18 3.5C20.2 6.8 20.5 11.2 18 15Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Ilustração botânica em traço fino para molduras editoriais reservadas às fotografias.
 */
export function BasilSprigIllustration({ className = 'w-28 h-36' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 140 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Haste central orgânica */}
      <path
        d="M70 166C70 132 69 96 71 42"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Folha superior central */}
      <path
        d="M71 48C56 36 58 18 71 10C84 18 86 36 71 48Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M71 48V18"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {/* Par de folhas superiores */}
      <path
        d="M70 74C71 54 91 40 112 42C109 64 92 78 70 74Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M70 74C83 64 95 55 105 48"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M70 80C69 60 49 46 28 48C31 70 48 84 70 80Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M70 80C57 70 45 61 35 54"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {/* Par de folhas inferiores */}
      <path
        d="M70 116C74 96 98 85 122 92C114 115 92 126 70 116Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M70 116C86 108 100 102 112 97"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M70 124C66 104 42 93 18 100C26 123 48 134 70 124Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M70 124C54 116 40 110 28 105"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {/* Pequenos detalhes de nervura */}
      <path
        d="M84 64L88 56M93 58L98 59M56 70L52 62M47 64L42 65"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M89 107L95 99M99 103L106 107M51 115L45 107M41 111L34 115"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Ramo horizontal discreto para separação editorial entre blocos.
 */
export function HerbDivider({ className = 'w-12 h-4' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 9H24M40 9H62"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M32 14C28.5 11.5 27.5 6.5 32 3C36.5 6.5 35.5 11.5 32 14Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M32 14V6"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
