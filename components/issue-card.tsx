import Image from "next/image"
import Link from "next/link"
import type { Issue } from "@/lib/issues"

function LockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lock-icon size-10"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

export function IssueCard({
  issue,
  locked,
  index,
}: {
  issue: Issue
  locked: boolean
  index: number
}) {
  const cover = (
    <div className="relative aspect-[4/5] overflow-hidden border-b-4 border-ink bg-sky-deep">
      <Image
        src={issue.cover.src}
        alt={locked ? "" : issue.cover.alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className={`object-cover transition-transform duration-500 ${
          locked ? "scale-105 blur-md brightness-50" : "group-hover:scale-105"
        }`}
      />
      <span className="absolute top-3 right-3 rounded-full border-2 border-ink bg-accent px-3 py-1 font-display text-lg text-accent-foreground">
        العدد {issue.slug}
      </span>
      {locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-paper">
          <LockIcon />
          <span className="font-display text-xl">مقفولة</span>
        </div>
      )}
    </div>
  )

  const body = (
    <div className="flex flex-col gap-2 p-5">
      <p className="text-sm font-bold text-muted-foreground">{issue.date}</p>
      <h2
        className="font-display text-3xl leading-tight text-balance"
        lang={issue.villain ? "en" : undefined}
      >
        {issue.title}
      </h2>
      <p className="leading-relaxed text-pretty">
        {locked ? "خلّص النشرة اللي قبلها عشان تنفتح هذي." : issue.tagline}
      </p>
    </div>
  )

  const className =
    "cover-in group flex flex-col overflow-hidden rounded-3xl border-4 border-ink bg-paper text-ink hard-shadow"
  const style = { animationDelay: `${index * 90}ms` }

  if (locked) {
    return (
      <article
        className={`${className} lock-wiggle cursor-not-allowed`}
        style={style}
        aria-label={`العدد ${issue.slug} مقفول`}
      >
        {cover}
        {body}
      </article>
    )
  }

  return (
    <article className={className} style={style}>
      <Link
        href={`/issues/${issue.slug}`}
        className="flex flex-col transition-transform focus-visible:outline-4 focus-visible:outline-accent hover:-translate-y-1"
      >
        {cover}
        {body}
      </Link>
    </article>
  )
}
