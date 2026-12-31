"use client"

import { IssueCard } from "@/components/issue-card"
import { issues } from "@/lib/issues"
import { useUnlockedIssue } from "@/lib/progress"

export function IssuesGrid() {
  const unlocked = useUnlockedIssue()

  if (unlocked === null) {
    return (
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {issues.map((issue) => (
          <div key={issue.slug} className="h-96 animate-pulse rounded-3xl bg-paper/10" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {issues.map((issue, index) => (
        <IssueCard
          key={issue.slug}
          issue={issue}
          index={index}
          locked={issue.number > unlocked}
        />
      ))}
    </div>
  )
}
