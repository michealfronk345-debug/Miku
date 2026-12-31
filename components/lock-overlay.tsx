import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

export type LockState = "locked" | "denied" | "turning" | "lifting" | "dissolving" | "opened"

const BITS: [number, number, number, number, string][] = [
  [-95, -70, 14, -140, "var(--lock)"],
  [-60, -110, 10, 90, "var(--lock-dark)"],
  [-10, -125, 12, -60, "var(--metal)"],
  [45, -105, 9, 160, "var(--lock)"],
  [95, -65, 13, -110, "var(--lock-dark)"],
  [120, -5, 10, 70, "var(--lock)"],
  [100, 60, 14, -170, "var(--lock-dark)"],
  [55, 105, 9, 120, "var(--lock)"],
  [0, 120, 12, -90, "var(--lock-dark)"],
  [-55, 100, 10, 140, "var(--lock)"],
  [-105, 55, 13, -40, "var(--lock-dark)"],
  [-125, -5, 9, 100, "var(--metal)"],
  [-30, -40, 8, 60, "var(--ink)"],
  [35, 30, 8, -80, "var(--ink)"],
]

function PadlockIcon() {
  return (
    <svg viewBox="0 0 100 124" className="h-auto w-full overflow-visible" aria-hidden="true">
      <ellipse cx="50" cy="118" rx="40" ry="5" fill="var(--ink)" opacity="0.25" />
      <g className="lock-shackle">
        <path d="M30 72 V36 a20 20 0 0 1 40 0 V54" fill="none" stroke="var(--ink)" strokeWidth="17" strokeLinecap="round" />
        <path d="M30 72 V36 a20 20 0 0 1 40 0 V54" fill="none" stroke="var(--metal)" strokeWidth="8" strokeLinecap="round" />
        <path
          d="M32.5 50 V37 a17.5 17.5 0 0 1 11 -16"
          fill="none"
          stroke="var(--paper)"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.9"
        />
      </g>
      <rect x="11" y="52" width="78" height="62" rx="12" fill="var(--lock)" stroke="var(--ink)" strokeWidth="6" />
      <path d="M50 55 H77 a9 9 0 0 1 9 9 V102 a9 9 0 0 1 -9 9 H50 Z" fill="var(--lock-dark)" />
      <rect x="11" y="52" width="78" height="62" rx="12" fill="none" stroke="var(--ink)" strokeWidth="6" />
      <circle cx="50" cy="78" r="7.5" fill="var(--ink)" />
      <rect x="46.5" y="80" width="7" height="17" rx="3.5" fill="var(--ink)" />
    </svg>
  )
}

export function LockOverlay({
  state,
  className,
  size = "w-[18%] min-w-14 max-w-32",
  shineDelay = 450,
}: {
  state: LockState
  className?: string
  size?: string
  shineDelay?: number
}) {
  return (
    <div data-lock-state={state} className={cn("pointer-events-none absolute inset-0", className)} aria-hidden="true">
      <div className="absolute inset-0 grid place-items-center">
        <div className={cn("relative", size)}>
          <div className="lock-wrap drop-shadow-[0_6px_0_rgb(17_17_17/0.35)]">
            <PadlockIcon />
          </div>
          {state === "dissolving" &&
            BITS.map(([x, y, s, r, c], i) => (
              <span
                key={i}
                className="lock-bit"
                style={
                  {
                    "--x": `${x}px`,
                    "--y": `${y}px`,
                    "--s": `${s}px`,
                    "--r": `${r}deg`,
                    "--c": c,
                    "--d": `${(i % 5) * 25}ms`,
                  } as CSSProperties
                }
              />
            ))}
        </div>
      </div>
      {state === "opened" && (
        <span className="shine-sweep" style={{ "--shine-delay": `${shineDelay}ms` } as CSSProperties} />
      )}
    </div>
  )
}
