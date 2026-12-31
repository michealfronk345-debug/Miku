"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { unlockIssue } from "@/lib/progress"

export function FinishIssue({
  nextNumber,
  nextSlug,
}: {
  nextNumber: number | null
  nextSlug: string | null
}) {
  const router = useRouter()

  if (nextNumber === null || nextSlug === null) {
    return (
      <Link
        href="/"
        className="rounded-full border-4 border-ink bg-primary px-8 py-3 font-display text-2xl text-primary-foreground hard-shadow"
      >
        رجوع للنشرات
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        unlockIssue(nextNumber)
        router.push(`/issues/${nextSlug}`)
      }}
      className="rounded-full border-4 border-ink bg-primary px-8 py-3 font-display text-2xl text-primary-foreground transition-transform hard-shadow hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-accent"
    >
      خلصت! افتح العدد {nextSlug}
    </button>
  )
}
