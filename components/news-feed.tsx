"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Lock } from "lucide-react"
import { AUTHOR, BULLETINS, issueNumber, type Bulletin } from "@/lib/bulletins"
import { relockAll, useUnlocked } from "@/lib/unlock-store"
import { cn } from "@/lib/utils"
import { LockOverlay, type LockState } from "@/components/lock-overlay"

function BulletinCard({ bulletin, locked, delay }: { bulletin: Bulletin; locked: boolean; delay: number }) {
  const [lockState, setLockState] = useState<LockState>("locked")
  const num = issueNumber(bulletin.number)

  const content = (
    <>
      <p className="bg-primary px-3 py-2 text-center font-display text-2xl leading-tight text-primary-foreground transition-transform group-hover:-translate-y-0.5">
        {bulletin.title}
        <span className="block" dir="ltr">{`#${num}`}</span>
      </p>
      <div className="relative aspect-video overflow-hidden rounded-3xl">
        <Image
          src={bulletin.cover.src}
          alt={bulletin.cover.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "object-cover transition-transform duration-500",
            locked ? "scale-110 blur-md brightness-75" : "group-hover:scale-105",
          )}
        />
        {locked && <LockOverlay state={lockState} />}
      </div>
      <p className="text-2xl font-black">{bulletin.date}</p>
      <p className="leading-relaxed text-foreground/85 text-pretty" dir={bulletin.villain ? "ltr" : undefined}>
        {bulletin.villain ? "??? · UNEXPECTED POWER · ???" : bulletin.tagline}
      </p>
      <p className="text-sm font-bold italic text-foreground/70">{`بقلم ${AUTHOR}`}</p>
      <div className="mt-auto pt-1">
        {locked ? (
          <span className="flex items-center justify-center gap-2 border-4 border-ink bg-box px-4 py-2 font-display text-lg text-ink/70">
            <Lock className="size-4" aria-hidden="true" />
            مقفلة: خلّص النشرة اللي قبلها
          </span>
        ) : (
          <span className="block border-4 border-ink bg-accent px-4 py-2 text-center font-display text-xl text-accent-foreground shadow-[0_5px_0_0_var(--ink)] transition-transform group-hover:-translate-y-0.5 group-active:translate-y-1 group-active:shadow-none">
            اقرأ المزيد
          </span>
        )}
      </div>
    </>
  )

  const base = "group rise-in flex h-full flex-col gap-3 text-start"

  if (locked) {
    return (
      <button
        type="button"
        onClick={() => {
          setLockState("denied")
          window.setTimeout(() => setLockState("locked"), 850)
        }}
        aria-label={`${bulletin.title}: مقفلة`}
        className={cn(base, "cursor-not-allowed")}
        style={{ animationDelay: `${delay}ms` }}
      >
        {content}
      </button>
    )
  }

  return (
    <Link
      href={`/bulletin/${bulletin.slug}`}
      className={cn(base, "transition-transform active:scale-[0.97]")}
      style={{ animationDelay: `${delay}ms` }}
    >
      {content}
    </Link>
  )
}

export function NewsFeed() {
  const unlocked = useUnlocked()

  if (unlocked === null) {
    return (
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {BULLETINS.map((b) => (
          <div key={b.slug} className="h-96 animate-pulse rounded-3xl bg-paper/10" />
        ))}
      </div>
    )
  }

  return (
    <>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {BULLETINS.map((b, i) => (
          <BulletinCard key={b.slug} bulletin={b} locked={b.number > unlocked} delay={110 * i} />
        ))}
      </div>
      {unlocked > 1 && (
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={relockAll}
            className="text-sm text-foreground/70 underline underline-offset-4 hover:text-foreground"
          >
            إعادة قفل كل النشرات
          </button>
        </div>
      )}
    </>
  )
}
