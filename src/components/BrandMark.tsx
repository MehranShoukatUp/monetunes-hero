export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 34V17a12 12 0 1 1 12 12h-3V17"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M10 18a19 19 0 1 1 22 24"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="11" cy="35" r="6" stroke="currentColor" strokeWidth="4" />
    </svg>
  )
}
