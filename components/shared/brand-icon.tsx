import { brandPaths, type BrandIconName } from "@/data/brand-icons";

export function BrandIcon({
  name,
  className = "size-4",
}: {
  name: BrandIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={brandPaths[name]} />
    </svg>
  );
}
