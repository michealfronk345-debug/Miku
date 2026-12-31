import type { Metadata, Viewport } from "next"
import { Cairo, Lalezar } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SkyBackdrop } from "@/components/sky-backdrop"
import "./globals.css"

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
})

const lalezar = Lalezar({
  variable: "--font-lalezar",
  weight: "400",
  subsets: ["arabic", "latin"],
})

export const metadata: Metadata = {
  title: "NEWS | نشرة فايدرين ورين — Faydrin & Reine",
  description:
    "نشرات قصة فايدرين ورين بقلم ستوديو فايدرين: مهمة مجهولة من المغرب إلى الأردن، عدد ورا عدد. افتح كل نشرة لما تخلص اللي قبلها.",
  icons: {
    icon: "/images/logo-faydrin.png",
    apple: "/images/logo-faydrin.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#1c3fb8",
  colorScheme: "light",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`bg-background ${cairo.variable} ${lalezar.variable}`}
    >
      <body className="font-sans antialiased">
        <div className="relative flex min-h-dvh flex-col">
          <SkyBackdrop />
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
