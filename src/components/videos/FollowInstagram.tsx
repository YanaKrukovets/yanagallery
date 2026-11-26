import { shop } from "@/content/site";

/** A dark "Follow me on Instagram" button. The handle shows from small tablets up, where it fits. */
export function FollowInstagram({ className = "" }: { className?: string }) {
  return (
    <a
      href={shop.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-3 rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.18em] text-cream transition-colors hover:bg-bronze ${className}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
      Follow me on Instagram
      <span className="hidden normal-case tracking-normal sm:inline">@{shop.instagramHandle}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
