export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* B */}
        <path
          d="M12 10 L12 38 L24 38 C28 38 30 36 30 32 C30 29 28 27 26 27 C28 27 29 25 29 22 C29 18 27 10 22 10 Z M16 14 L22 14 C24 14 25 16 25 19 C25 22 24 24 22 24 L16 24 Z M16 28 L23 28 C25 28 26 30 26 32 C26 34 25 34 23 34 L16 34 Z"
          fill="#ff6b35"
        />
        
        {/* A */}
        <path
          d="M32 38 L36 38 L37 32 L44 32 L45 38 L49 38 L42 10 L38 10 Z M38 28 L40.5 16 L43 28 Z"
          fill="#ff6b35"
        />
        
        {/* Accent line */}
        <rect x="10" y="6" width="28" height="2" fill="#ff8c42" />
      </svg>
    </div>
  );
}
