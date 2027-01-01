import type { Metadata, Viewport } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SkyBackdrop } from "@/components/sky-backdrop"
import "./fonts.css"
import "./globals.css"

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
      className="bg-background"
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
