import Image from "next/image"
import Link from "next/link"
import { Newspaper } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper text-ink shadow-[0_4px_0_0_rgb(17_17_17/0.25)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href="/" className="flex items-center" aria-label="Faydrin & Reine - الرئيسية">
          <Image
            src="/images/logo-faydrin.png"
            alt="Faydrin & Reine"
            width={997}
            height={670}
            priority
            className="h-14 w-auto md:h-16"
          />
        </Link>
        <nav aria-label="القائمة الرئيسية">
          <Link href="/" className="flex items-center gap-2 font-display text-xl text-ink hover:text-primary">
            <Newspaper className="size-6" aria-hidden="true" />
            <span lang="en">NEWS</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
