import Image from "next/image"
import Link from "next/link"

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
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-xl text-ink hover:text-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
              aria-hidden="true"
            >
              <path d="M15 18h-5" />
              <path d="M18 14h-8" />
              <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
              <rect width="8" height="4" x="10" y="6" rx="1" />
            </svg>
            <span>النشرات</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
