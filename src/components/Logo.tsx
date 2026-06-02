/**
 * Knowledge Center brand mark. Paths sourced from the official "Logo Light.svg"
 * (re-coloured to `currentColor` so the same component renders correctly on
 * both light and dark backgrounds).
 *
 * Aspect ratio: ~76 × 37 (≈ 2:1). Sized via `className` (height-only is fine,
 * width will scale to match).
 */
export function Logo({
  className = "",
  showWordmark = false,
  wordmarkClassName = "",
}: {
  className?: string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
}) {
  return (
    <span className="inline-flex flex-col items-center">
      <svg
        viewBox="0 0 76 37"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Knowledge Center"
      >
        {/* K */}
        <path d="M12.2257 36.2672L24.1889 20.5529V36.2672H32.8571V0.681806H24.1889V16.2948L12.3271 0.681806H2.1381L15.9262 18.1197L1.63119 36.2672H12.2257Z" />
        {/* C */}
        <path d="M34.5348 18.4238C34.5348 14.9092 35.2951 11.7832 36.8159 9.0459C38.3366 6.27476 40.4488 4.12883 43.1523 2.60808C45.8896 1.05354 48.9818 0.276274 52.4288 0.276274C56.6531 0.276274 60.2691 1.39149 63.2768 3.62191C66.2845 5.85233 68.2953 8.89382 69.3091 12.7464H59.7791C59.0694 11.2594 58.0556 10.1273 56.7376 9.35005C55.4534 8.57278 53.9834 8.18414 52.3275 8.18414C49.6577 8.18414 47.4949 9.11349 45.839 10.9722C44.183 12.8309 43.3551 15.3147 43.3551 18.4238C43.3551 21.5329 44.183 24.0168 45.839 25.8755C47.4949 27.7341 49.6577 28.6635 52.3275 28.6635C53.9834 28.6635 55.4534 28.2749 56.7376 27.4976C58.0556 26.7203 59.0694 25.5882 59.7791 24.1013H69.3091C68.2953 27.9538 66.2845 30.9953 63.2768 33.2257C60.2691 35.4224 56.6531 36.5207 52.4288 36.5207C48.9818 36.5207 45.8896 35.7603 43.1523 34.2396C40.4488 32.685 38.3366 30.5391 36.8159 27.8017C35.2951 25.0644 34.5348 21.9384 34.5348 18.4238Z" />
        {/* Inner arrow on K */}
        <path d="M7.15515 18.0711L3.59091 22.5935L3.59091 13.577L7.15515 18.0711Z" />
        {/* Dot in C */}
        <circle cx="51.8402" cy="18.2583" r="3.16822" />
        {/* TM */}
        <path d="M71.4739 0.0220328V0.338201H70.6621V3H70.2733V0.338201H69.4573V0.0220328H71.4739ZM74.9732 0.0433955V3H74.5844V0.795364L73.6017 3H73.3283L72.3413 0.791092V3H71.9525V0.0433955H72.3712L73.465 2.48729L74.5588 0.0433955H74.9732Z" />
      </svg>
      {showWordmark && (
        <span
          className={
            "mt-2 text-[10px] font-medium uppercase tracking-[0.38em] text-[var(--color-accent)] sm:text-[12px] " +
            wordmarkClassName
          }
        >
          Knowledge Center
        </span>
      )}
    </span>
  );
}
