"use client"

import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowRight } from "lucide-react"
import { AUTHOR, issueNumber, type Bulletin } from "@/lib/bulletins"
import { useUnlocked } from "@/lib/unlock-store"
import { LockOverlay } from "@/components/lock-overlay"
import { RichText } from "@/components/rich-text"
import { UnlockNext } from "@/components/unlock-next"
import { VillainBulletin } from "@/components/villain-bulletin"

function BackToNews() {
  return (
    <Link
      href="/"
      className="flex items-center justify-center gap-4 bg-accent px-6 py-4 font-display text-2xl tracking-wide text-accent-foreground transition-transform hover:-translate-y-0.5"
    >
      <ArrowRight className="size-6" aria-hidden="true" />
      العودة للأخبار
    </Link>
  )
}

export function BulletinReader({ bulletin }: { bulletin: Bulletin }) {
  const unlocked = useUnlocked()
  const num = issueNumber(bulletin.number)

  if (unlocked === null) {
    return <div className="mx-auto h-[70vh] max-w-2xl animate-pulse rounded-3xl bg-paper/10" aria-busy="true" />
  }

  if (bulletin.number > unlocked) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-6 py-6 text-center">
        <p className="bg-primary px-4 py-3 font-display text-3xl text-primary-foreground">
          {bulletin.title}
          <span className="block" dir="ltr">{`#${num}`}</span>
        </p>
        <div className="relative aspect-video w-full overflow-hidden rounded-3xl">
          <Image
            src={bulletin.cover.src}
            alt=""
            fill
            sizes="672px"
            className="scale-110 object-cover blur-md brightness-75"
          />
          <LockOverlay state="locked" />
        </div>
        <p className="font-display text-3xl">هالنشرة لسا مقفلة</p>
        <p className="text-lg">خلّص النشرة اللي قبلها واضغط «افتح النشرة التالية».</p>
        <BackToNews />
      </div>
    )
  }

  if (bulletin.villain) {
    return (
      <>
        <VillainBulletin bulletin={bulletin} />
        <div className="mx-auto mt-10 max-w-2xl">
          <BackToNews />
        </div>
      </>
    )
  }

  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="banner-drop bg-primary px-4 py-3 text-center font-display text-4xl leading-tight text-primary-foreground md:text-5xl">
        {bulletin.title}
        <span className="block" dir="ltr">{`#${num}`}</span>
      </h1>
      <div className="cover-in relative aspect-video overflow-hidden rounded-3xl" style={{ animationDelay: "120ms" }}>
        <Image
          src={bulletin.cover.src}
          alt={bulletin.cover.alt}
          fill
          priority
          sizes="(min-width: 768px) 672px, 100vw"
          className="object-cover"
        />
        <span className="shine-sweep" style={{ "--shine-delay": "800ms" } as CSSProperties} aria-hidden="true" />
      </div>
      <p className="rise-in text-3xl font-black md:text-4xl" style={{ animationDelay: "220ms" }}>
        {bulletin.date}
      </p>
      <div
        className="rise-in border-4 border-[#3d3d3d] bg-paper px-5 py-8 text-ink md:px-8"
        style={{ animationDelay: "320ms" }}
      >
        <header className="flex flex-col items-center gap-4 pb-8 text-center">
          <p className="font-serif text-5xl leading-tight font-bold text-balance md:text-6xl">نشرة فايدرين ورين</p>
          <p className="font-serif text-xl leading-relaxed text-ink/75 italic text-pretty">{bulletin.tagline}</p>
          <p className="font-bold text-ink/80">{`العدد: ${num} | ${bulletin.date}`}</p>
          <p className="text-sm font-bold text-muted-foreground italic">{`بقلم ${AUTHOR}`}</p>
        </header>
        <div className="flex flex-col gap-4 border-s-8 border-primary bg-callout p-5 text-lg leading-loose">
          {bulletin.intro.map((p, i) => (
            <p key={i} className="text-pretty">
              <RichText text={p} />
            </p>
          ))}
        </div>
        {bulletin.sections.map((section) => (
          <section key={section.heading} className="reveal-on-scroll mt-8 border-t-4 border-ink pt-8">
            <div className="flex flex-col gap-4 bg-box p-5">
              <h2 className="text-3xl leading-snug font-black text-balance">{section.heading}</h2>
              <p className="font-bold text-muted-foreground italic">{section.byline}</p>
              {section.image && (
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-lg leading-loose text-pretty">
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-8 border-t-4 border-ink pt-8 text-center font-serif text-xl leading-relaxed italic text-pretty">
          {bulletin.closing}
        </p>
      </div>
      <UnlockNext current={bulletin.number} />
      <BackToNews />
    </article>
  )
}
