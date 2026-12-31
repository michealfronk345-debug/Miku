"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { useUnlockedIssue } from "@/lib/progress"

export function IssueGate({ number, children }: { number: number; children: ReactNode }) {
  const unlocked = useUnlockedIssue()

  if (unlocked === null) {
    return <div className="mx-auto h-[60vh] max-w-3xl animate-pulse rounded-3xl bg-paper/10" aria-busy="true" />
  }

  if (number > unlocked) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-3xl border-4 border-ink bg-paper p-10 text-center text-ink hard-shadow">
        <h1 className="font-display text-4xl">النشرة مقفولة</h1>
        <p className="leading-relaxed">خلّص العدد اللي قبلها أول، وبعدين ترجع هنا.</p>
        <Link
          href="/"
          className="rounded-full border-4 border-ink bg-primary px-6 py-2 font-display text-xl text-primary-foreground"
        >
          رجوع للنشرات
        </Link>
      </div>
    )
  }

  return <>{children}</>
}
