import { cn } from "@/lib/utils"

export function EngineLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-6", className)}
      aria-hidden="true"
    >
      <circle cx="4.5" cy="5.5" r="0.9" className="opacity-30" fill="currentColor" stroke="none" />
      <circle cx="6" cy="3.6" r="0.7" className="opacity-50" fill="currentColor" stroke="none" />
      <path d="M3 4.5h2" />
      <path d="M6 6v3.5" />
      <rect x="6.75" y="7" width="4.5" height="6" rx="1" />
      <rect x="8.25" y="8.75" width="1.75" height="1.75" rx="0.3" />
      <path d="M11.25 9.5h7.25a2.5 2.5 0 0 1 2.5 2.5v1.5H11.25Z" />
      <circle cx="19.5" cy="11.75" r="0.6" fill="currentColor" stroke="none" />
      <path d="M6.75 13.5h14" />
      <circle cx="9" cy="16" r="1.6" />
      <circle cx="13.5" cy="16" r="1.6" />
      <circle cx="18" cy="16" r="1.6" />
      <path d="M2.5 13.5h1.5" />
    </svg>
  )
}
