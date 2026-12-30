import { monogramPath } from "@/lib/monogram";

export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={monogramPath} />
    </svg>
  );
}
