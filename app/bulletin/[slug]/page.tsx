import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BulletinReader } from "@/components/bulletin-reader"
import { BULLETINS, getBulletin, issueNumber } from "@/lib/bulletins"

export function generateStaticParams() {
  return BULLETINS.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const bulletin = getBulletin(slug)
  if (!bulletin) return {}
  return {
    title: `${bulletin.title} #${issueNumber(bulletin.number)} | نشرة فايدرين ورين`,
    description: bulletin.villain ? "??? · UNEXPECTED POWER · ???" : bulletin.tagline,
  }
}

export default async function BulletinPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const bulletin = getBulletin(slug)
  if (!bulletin) notFound()

  return (
    <main className="px-4 py-10 md:py-14">
      <BulletinReader bulletin={bulletin} />
    </main>
  )
}
