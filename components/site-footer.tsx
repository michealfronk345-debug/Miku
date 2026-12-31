import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="bg-box text-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center">
        <Image
          src="/images/logo-faydrin.png"
          alt=""
          width={997}
          height={670}
          className="h-16 w-auto"
        />
        <p className="font-bold">بقلم ستوديو فايدرين</p>
        <p className="text-sm text-muted-foreground" dir="ltr">
          © 2026 Studio Faydrin · Faydrin &amp; Reine
        </p>
      </div>
    </footer>
  )
}
