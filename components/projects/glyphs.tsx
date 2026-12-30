import type { CSSProperties, ReactNode } from "react";

const vars = (n: number) => ({ "--n": n }) as CSSProperties;

/** Abstract line drawings, one per project idea. Never app screenshots. */
const glyphs: Record<string, ReactNode> = {
  moodquest: (
    <>
      {[30, 54, 78, 102].map((y) => (
        <path
          key={y}
          d={`M10 ${y}H310`}
          stroke="currentColor"
          strokeOpacity=".14"
        />
      ))}
      <path
        d="M10 96C50 96 60 40 100 40S150 104 190 104 240 30 310 30"
        stroke="currentColor"
        strokeOpacity=".55"
        strokeWidth="1.5"
      />
      <circle r="6" className="g-mood" fill="var(--color-primary)" />
    </>
  ),
  smartattend: Array.from({ length: 48 }, (_, i) => {
    const absent = [7, 18, 29, 41].includes(i);
    return (
      <rect
        key={i}
        className="g-cell"
        style={vars(i)}
        x={22 + (i % 12) * 24}
        y={20 + Math.floor(i / 12) * 24}
        width="15"
        height="15"
        rx="2"
        fill={absent ? "none" : "var(--color-primary)"}
        fillOpacity=".5"
        stroke={absent ? "currentColor" : "none"}
        strokeOpacity=".4"
      />
    );
  }),
  "gov-mate-ai": (
    <>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={34 + i * 16}
          y={12 + i * 8}
          width="118"
          height="92"
          rx="3"
          fill="var(--color-surface)"
          stroke="currentColor"
          strokeOpacity={0.18 + i * 0.16}
        />
      ))}
      {[46, 60, 74, 88, 102].map((y, i) => (
        <path
          key={y}
          d={`M80 ${y}h${[84, 70, 88, 58, 40][i]}`}
          stroke="currentColor"
          strokeOpacity=".35"
          strokeWidth="2"
        />
      ))}
      <path
        className="g-scan"
        d="M70 40h110"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />
      <path
        className="g-dash"
        d="M192 66h34"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />
      <path
        d="M234 46h62v38h-44l-10 10v-10h-8z"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </>
  ),
  "nexus-peopleops-ai": (
    <>
      <path
        className="g-dash"
        d="M52 65h84M184 65h84"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />
      <rect
        x="16"
        y="47"
        width="36"
        height="36"
        rx="4"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />
      <path
        d="M26 65h16M34 57v16"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />
      <circle
        cx="160"
        cy="65"
        r="34"
        stroke="currentColor"
        strokeOpacity=".22"
      />
      <circle
        cx="160"
        cy="65"
        r="24"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />
      <circle cx="160" cy="58" r="5.5" fill="var(--color-primary)" />
      <path
        d="M149 76c1.5-9 20.5-9 22 0"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="268"
        y="47"
        width="36"
        height="36"
        rx="4"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />
      <path
        d="m278 65 6 6 11-12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
};

export function ProjectGlyph({ id }: { id: string }) {
  if (!glyphs[id]) return null;
  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      aria-hidden="true"
      className="glyph w-full text-foreground"
    >
      {glyphs[id]}
    </svg>
  );
}
