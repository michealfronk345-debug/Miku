import type { Metadata, Viewport } from "next"
import { Amiri, Cairo, Lalezar } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import "./globals.css"

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" })
const lalezar = Lalezar({ subsets: ["arabic", "latin"], weight: "400", variable: "--font-lalezar" })
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-amiri" })

export const metadata: Metadata = {
  title: "NEWS | نشرة فايدرين ورين — Faydrin & Reine",
  description:
    "نشرات قصة فايدرين ورين بقلم ستوديو فايدرين: مهمة مجهولة من المغرب إلى الأردن، عدد ورا عدد. افتح كل نشرة لما تخلص اللي قبلها.",
  icons: { icon: "/images/logo-faydrin.png", apple: "/images/logo-faydrin.png" },
}

export const viewport: Viewport = {
  themeColor: "#1c3fb8",
  colorScheme: "light",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`bg-background ${cairo.variable} ${lalezar.variable} ${amiri.variable}`}
    >
      <body className="antialiased">
        <div className="relative min-h-dvh">
          <div
            className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-sky-deep via-sky to-sky"
            aria-hidden="true"
          >
            <div className="absolute top-[22%] -left-40 size-72 rounded-full bg-paper/85 shadow-[0_0_80px_30px_rgb(255_255_255/0.35)] md:-left-28" />
            <div className="sky-snow absolute inset-0" />
          </div>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
