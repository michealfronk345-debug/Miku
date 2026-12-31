import { IssuesGrid } from "@/components/issues-grid"

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-20">
      <section className="flex flex-col items-center gap-3 py-12 text-center md:py-16">
        <h1
          className="banner-drop font-display text-8xl leading-none text-paper text-outline md:text-9xl"
          lang="en"
        >
          NEWS
        </h1>
        <p className="rise-in font-display text-3xl" style={{ animationDelay: "150ms" }}>
          نشرة فايدرين ورين
        </p>
        <p
          className="rise-in max-w-xl text-lg leading-relaxed text-pretty text-foreground/85"
          style={{ animationDelay: "250ms" }}
        >
          حكاية فايدرين ورين، عدد ورا عدد. كل نشرة تنفتح لما تخلص اللي قبلها.
        </p>
        <p
          className="rise-in text-sm font-bold italic text-foreground/70"
          style={{ animationDelay: "320ms" }}
        >
          بقلم ستوديو فايدرين
        </p>
      </section>
      <IssuesGrid />
    </main>
  )
}
