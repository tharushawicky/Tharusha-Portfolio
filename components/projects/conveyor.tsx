"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { m, MotionConfig, useInView } from "framer-motion";
import { useStill } from "@/hooks/use-still";
import { cn } from "@/lib/utils";

const steps = [
  "Box enters",
  "IR sensor detects it",
  "Weight is measured",
  "Compared with the threshold",
  "Box is sorted",
];
/** Where the box stands on the belt at each step. */
const stops = [36, 150, 256, 256, 420];
/** Simulated weights the compact version cycles through. */
const samples = [72, 34, 58, 21];

function Slider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between text-[0.9375rem]">
        {label}
        <output className="font-mono text-primary">{value}</output>
      </span>
      <input
        type="range"
        min={1}
        max={100}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--fill": value + "%" } as CSSProperties}
      />
    </label>
  );
}

/**
 * The IntelliSort decision, seen from above: heavier than the threshold goes
 * left, everything else goes right. Weights are simulated, without units.
 */
export function Conveyor({ controls = false }: { controls?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.4 });
  const still = useStill();
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [chosen, setChosen] = useState(72);
  const [threshold, setThreshold] = useState(50);
  const weight = controls ? chosen : samples[run % samples.length];
  const left = weight > threshold;

  useEffect(() => {
    if (!visible || still) return;
    const timer = setTimeout(
      () => {
        if (step === steps.length - 1) {
          setStep(0);
          setRun((n) => n + 1);
        } else setStep(step + 1);
      },
      step === steps.length - 1 ? 1700 : 1150,
    );
    return () => clearTimeout(timer);
  }, [step, visible, still]);

  // Without motion, rest on the outcome so the picture still explains itself.
  const at = still ? steps.length - 1 : step;
  const sorted = at === steps.length - 1;
  const lane = left ? "left" : "right";

  return (
    <div ref={root}>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      >
        <svg
          viewBox="0 0 480 200"
          fill="none"
          role="img"
          aria-label={`Simulation of the sorter. Weight ${weight}, threshold ${threshold}: the box is sorted ${lane}.`}
          className="w-full"
        >
          <path
            d="M20 74H292L350 26H460M20 126H292L350 174H460M330 100 376 66H460M330 100 376 134H460"
            stroke="white"
            strokeOpacity=".22"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              d={`M${36 + i * 24} 80V120`}
              stroke="white"
              strokeOpacity=".08"
            />
          ))}
          {/* Infrared gate */}
          <path
            d="M150 62V138"
            stroke="var(--color-primary)"
            strokeWidth={at === 1 ? 2.5 : 1.25}
            strokeOpacity={at === 1 ? 1 : 0.4}
            strokeDasharray="4 5"
          />
          {/* Weight sensor */}
          <rect
            x="226"
            y="70"
            width="60"
            height="60"
            rx="5"
            stroke="var(--color-primary)"
            strokeWidth={at === 2 || at === 3 ? 2.5 : 1.25}
            strokeOpacity={at === 2 || at === 3 ? 1 : 0.4}
          />
          {(["left", "right"] as const).map((side) => (
            <text
              key={side}
              x="456"
              y={(side === "left" ? 47 : 153) + (controls ? 5 : 8)}
              textAnchor="end"
              fontSize={controls ? 15 : 24}
              fill="currentColor"
              opacity={sorted ? (side === lane ? 0 : 0.35) : 0.6}
            >
              {side === "left" ? "Left" : "Right"}
            </text>
          ))}
          <m.g
            key={run}
            initial={{ x: -30, y: 100, opacity: 0 }}
            animate={{
              x: stops[at],
              y: sorted ? (left ? 47 : 153) : 100,
              opacity: 1,
            }}
          >
            <rect
              x="-19"
              y="-19"
              width="38"
              height="38"
              rx="4"
              fill={sorted ? "var(--color-primary)" : "var(--color-raised)"}
              stroke="var(--color-primary)"
              strokeWidth="1.5"
              className="transition-[fill] duration-500"
            />
            {at >= 2 && (
              <text
                textAnchor="middle"
                y={controls ? 5.5 : 8}
                fontSize={controls ? 16 : 23}
                fontWeight="600"
                fill={
                  sorted ? "var(--color-background)" : "var(--color-foreground)"
                }
              >
                {weight}
              </text>
            )}
          </m.g>
        </svg>
      </MotionConfig>

      {controls ? (
        <div className="mt-6 grid gap-x-12 gap-y-8 border-t pt-6 md:grid-cols-2">
          <div className="space-y-3">
            <Slider
              label="Simulated weight"
              value={chosen}
              onChange={setChosen}
            />
            <Slider
              label="Threshold"
              value={threshold}
              onChange={setThreshold}
            />
            <p className="leading-relaxed text-muted-foreground">
              {weight} is {left ? "above" : "not above"} {threshold}, so the box
              is sorted{" "}
              <strong className="font-medium text-foreground">{lane}</strong>.
            </p>
          </div>
          <ol className="space-y-2.5 text-[0.9375rem]">
            {steps.map((label, i) => (
              <li
                key={label}
                className={cn(
                  "flex items-center gap-3 transition-colors duration-300",
                  i === at ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full transition-colors duration-300",
                    i <= at ? "bg-primary" : "bg-white/20",
                  )}
                />
                {label}
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="mt-1 text-sm text-muted-foreground" aria-hidden="true">
          {sorted
            ? `${weight} ${left ? ">" : "≤"} ${threshold}, sorted ${lane}`
            : steps[at]}
        </p>
      )}
    </div>
  );
}
