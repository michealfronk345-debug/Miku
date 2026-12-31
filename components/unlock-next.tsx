"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { KeyRound, X } from "lucide-react"
import { BULLETINS, issueNumber } from "@/lib/bulletins"
import { unlockBulletin } from "@/lib/unlock-store"
import { cn } from "@/lib/utils"
import { LockOverlay, type LockState } from "@/components/lock-overlay"

const SEQUENCE: [LockState, number][] = [
  ["turning", 350],
  ["lifting", 850],
  ["dissolving", 1650],
  ["opened", 2350],
]

export function UnlockNext({ current }: { current: number }) {
  const next = BULLETINS.find((b) => b.number === current + 1)
  const [open, setOpen] = useState(false)
  const [lockState, setLockState] = useState<LockState>("locked")
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open || !next) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    setLockState("locked")
    const timers = SEQUENCE.map(([state, ms]) =>
      window.setTimeout(() => {
        setLockState(state)
        if (state === "opened") unlockBulletin(next.number)
      }, ms),
    )
    return () => {
      window.removeEventListener("keydown", onKey)
      timers.forEach(clearTimeout)
    }
  }, [open, next])

  if (!next) return null

  const num = issueNumber(next.number)
  const opened = lockState === "opened"

  return (
    <>
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <p className="font-display text-3xl">خلّصت هالنشرة؟</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-3 border-4 border-ink bg-primary px-8 py-3 font-display text-2xl text-primary-foreground shadow-[0_6px_0_0_var(--ink)] transition-transform hover:-translate-y-1 active:translate-y-1 active:shadow-none"
        >
          <KeyRound className="size-6" aria-hidden="true" />
          افتح النشرة التالية
        </button>
        <span className="text-sm font-bold tracking-[0.3em] text-foreground/70" lang="en" dir="ltr">
          OPEN NEXT BULLETIN
        </span>
      </div>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-sky-deep/90 p-4 backdrop-blur-md"
        >
          <div className="rise-in relative flex w-full max-w-2xl flex-col items-stretch gap-5">
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="absolute -top-14 left-0 grid size-10 place-items-center rounded-full border-2 border-ink bg-paper text-ink"
              aria-label="إغلاق"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <h2
              id="unlock-title"
              className="banner-drop bg-primary px-4 py-3 text-center font-display text-3xl leading-tight text-primary-foreground md:text-4xl"
            >
              {opened ? next.title : "جاري فك القفل..."}
              <span className="block" dir="ltr">{`#${num}`}</span>
            </h2>
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl">
              <Image
                src={next.cover.src}
                alt={next.cover.alt}
                fill
                sizes="(min-width: 768px) 672px, 100vw"
                className={cn(
                  "object-cover transition-[filter,transform] duration-700 ease-out",
                  opened ? "scale-100 blur-0 brightness-100" : "scale-110 blur-md brightness-75",
                )}
              />
              <LockOverlay state={lockState} size="w-[17%] min-w-16 max-w-28" shineDelay={500} />
            </div>
            <p className="min-h-7 text-center text-lg font-bold" aria-live="polite">
              {opened ? `انفتحت النشرة #${num}!` : ""}
            </p>
            <Link
              href={`/bulletin/${next.slug}`}
              aria-disabled={!opened}
              tabIndex={opened ? 0 : -1}
              className={cn(
                "border-4 border-ink bg-accent px-8 py-3 text-center font-display text-2xl text-accent-foreground shadow-[0_6px_0_0_var(--ink)] transition-all delay-700 duration-500",
                opened ? "opacity-100 hover:-translate-y-1" : "pointer-events-none translate-y-3 opacity-0",
              )}
            >
              {`اقرأ النشرة #${num}`}
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
