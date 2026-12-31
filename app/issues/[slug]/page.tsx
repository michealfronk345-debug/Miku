import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FinishIssue } from "@/components/finish-issue"
import { IssueGate } from "@/components/issue-gate"
import { RichText } from "@/components/rich-text"
import { getIssue, issues } from "@/lib/issues"

export function generateStaticParams() {
  return issues.map((issue) => ({ slug: issue.slug }))
}

export async function generateMetadata({ params }: PageProps<"/issues/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const issue = getIssue(slug)
  if (!issue) return {}
  return {
    title: `العدد ${issue.slug}: ${issue.title} | نشرة فايدرين ورين`,
    description: issue.tagline,
  }
}

export default async function IssuePage({ params }: PageProps<"/issues/[slug]">) {
  const { slug } = await params
  const issue = getIssue(slug)
  if (!issue) notFound()

  const next = issues.find((candidate) => candidate.number === issue.number + 1) ?? null

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 pb-20">
      <IssueGate number={issue.number}>
        <article className="mx-auto flex max-w-3xl flex-col overflow-hidden rounded-3xl border-4 border-ink bg-paper text-ink hard-shadow">
          <header className="flex flex-col gap-4 border-b-4 border-ink p-6 md:p-10">
            <div className="flex items-center justify-between gap-4 text-sm font-bold text-muted-foreground">
              <span className="rounded-full border-2 border-ink bg-accent px-3 py-1 font-display text-lg text-accent-foreground">
                العدد {issue.slug}
              </span>
              <span>{issue.date}</span>
            </div>
            <h1
              className="font-display text-5xl leading-tight text-balance md:text-6xl"
              lang={issue.villain ? "en" : undefined}
            >
              {issue.title}
            </h1>
            <p className="text-lg leading-relaxed text-pretty">{issue.tagline}</p>
          </header>

          <div className="relative aspect-[4/3] border-b-4 border-ink bg-sky-deep">
            <Image
              src={issue.cover.src}
              alt={issue.cover.alt}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-10 p-6 md:p-10">
            {issue.intro.length > 0 && (
              <div className="flex flex-col gap-4 text-lg leading-relaxed">
                {issue.intro.map((paragraph, index) => (
                  <p key={index} className="text-pretty">
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            )}

            {issue.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-4 border-t-4 border-dashed border-ink/20 pt-8">
                <h2 className="font-display text-3xl leading-tight text-balance text-primary">
                  {section.heading}
                </h2>
                <p className="text-sm font-bold italic text-muted-foreground">{section.byline}</p>
                {section.image && (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-ink">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      fill
                      sizes="(min-width: 768px) 700px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed text-pretty">
                    <RichText text={paragraph} />
                  </p>
                ))}
              </section>
            ))}

            {issue.villain && issue.sections.length === 0 && (
              <p className="rounded-3xl bg-ink p-8 text-center font-display text-3xl text-paper">
                قريباً... جهّزوا نفسكم.
              </p>
            )}

            {issue.closing && (
              <p className="rounded-3xl border-4 border-ink bg-accent p-6 text-center font-display text-2xl leading-relaxed text-accent-foreground">
                {issue.closing}
              </p>
            )}

            <div className="flex flex-col items-center gap-4">
              <FinishIssue nextNumber={next?.number ?? null} nextSlug={next?.slug ?? null} />
              <Link href="/" className="font-bold underline underline-offset-4 hover:text-primary">
                كل النشرات
              </Link>
            </div>
          </div>
        </article>
      </IssueGate>
    </main>
  )
}
