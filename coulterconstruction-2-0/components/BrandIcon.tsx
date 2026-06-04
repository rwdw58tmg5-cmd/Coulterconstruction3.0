export function BrandIcon({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 38" className={className} aria-hidden="true">
      <path
        d="M7.5 19.5 19 9l11.5 10.5M11 18.5V31h16V18.5M15.5 31v-8h7v8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
      <path
        d="M25 12.5V8.8h4.2v7.6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
    </svg>
  );
}
