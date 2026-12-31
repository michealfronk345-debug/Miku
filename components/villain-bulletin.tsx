import Image from "next/image"
import type { CSSProperties } from "react"
import { issueNumber, type Bulletin } from "@/lib/bulletins"

const MARKS = ["̶", "̴", "̷", "͒", "͓", "͜", "҉", "̾", "͇"]

function corrupt(text: string, every = 3) {
  return Array.from(text)
    .map((ch, i) => (ch !== " " && i % every === 0 ? ch + MARKS[i % MARKS.length] + MARKS[(7 * i) % MARKS.length] : ch))
    .join("")
}

const GLYPHS = [
  { left: "6%", top: "8%", text: "‡⌁⟟⋔⍜⎍⌇⟒⍀⎅⟟⋏" },
  { left: "18%", top: "38%", text: "⊑⟒⌇⟒⟒⟟⋏⌇⍜⎍⍀⟟⋔" },
  { left: "71%", top: "4%", text: "⍜⌿⟒⋏⟒⎅⟟⏁⟟⌇⟟⏁⍜⎍" },
  { left: "83%", top: "30%", text: "⌇⊑⏃⎅⍜⍙⍜⎐⟒⍀⏁⊑⟒⌇⟒⏃" },
  { left: "92%", top: "12%", text: "⟟⍙⏃⌇⏁⊑⟒⍀⟒⟒⍀⍀⍜⍀" },
]

function FloatingGlyphs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {GLYPHS.map((g, i) => (
        <span
          key={i}
          className="flicker absolute font-mono text-xs leading-none text-ink/45 [writing-mode:vertical-rl]"
          style={{ left: g.left, top: g.top, animationDelay: `${0.7 * i}s` }}
        >
          {g.text}
        </span>
      ))}
    </div>
  )
}

export function VillainBulletin({ bulletin }: { bulletin: Bulletin }) {
  const num = issueNumber(bulletin.number)

  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="banner-drop bg-primary px-4 py-3 text-center font-display text-4xl leading-tight text-primary-foreground md:text-5xl">
        <span className="glitch inline-block" data-text={bulletin.title}>
          {bulletin.title}
        </span>
        <span className="block" dir="ltr">{`#${num}`}</span>
      </h1>
      <div className="cover-in relative aspect-video overflow-hidden rounded-3xl" style={{ animationDelay: "120ms" }}>
        <Image
          src={bulletin.cover.src}
          alt={bulletin.cover.alt}
          fill
          priority
          sizes="(min-width: 768px) 672px, 100vw"
          className="object-cover"
        />
        <span className="shine-sweep" style={{ "--shine-delay": "800ms" } as CSSProperties} aria-hidden="true" />
      </div>
      <div
        className="rise-in villain-grain relative overflow-hidden border-8 border-[#2a2a2a] text-ink outline-4 -outline-offset-[14px] outline-ink/80"
        style={{ animationDelay: "300ms" }}
      >
        <FloatingGlyphs />
        <header className="relative flex flex-col items-center gap-5 px-5 pt-10 pb-8 text-center" dir="ltr">
          <p className="font-serif text-2xl font-bold">
            {"نشرة "}
            <span className="text-ink/40 line-through decoration-primary decoration-4">فايدرين ورين</span>
          </p>
          <h2 className="flex flex-col items-center font-serif leading-[0.85] font-bold tracking-tight uppercase" lang="en">
            <span className="text-3xl">
              {"THE "}
              <span className="text-ink/40 line-through decoration-primary decoration-4">FAYDRIN</span>
            </span>
            <span
              className="glitch inline-block -rotate-2 text-6xl [text-shadow:3px_3px_0_rgb(17_17_17/0.15)] md:text-8xl"
              data-text="UNEXPECTED"
            >
              UNEXPECTED
            </span>
            <span className="inline-flex items-baseline text-7xl md:text-9xl">
              <span className="inline-block rotate-6">P</span>
              <span className="inline-block -translate-y-2 text-primary">O</span>
              <span className="inline-block -rotate-3">W</span>
              <span className="inline-block translate-y-2 scale-y-125">E</span>
              <span className="inline-block rotate-12 text-ink/80">R</span>
            </span>
          </h2>
          <div className="flex flex-col gap-2 font-serif text-xl leading-relaxed uppercase md:text-2xl" lang="en">
            <p>{corrupt("HEY. FAYDRIN. R U SEEING THIS.", 4)}</p>
            <p>
              {"I SAID "}
              <span className="line-through decoration-2">{"DON'T OPEN IT"}</span>
              {". YOU OPENED IT."}
            </p>
            <p className="text-ink/70">{corrupt("THE SHADOW OVER THE SEA? THAT WAS ME.", 3)}</p>
          </div>
          <div className="flex flex-col gap-2 text-xl leading-relaxed font-bold" dir="rtl">
            <p>{corrupt("الهدية وصلت... بس مو للشخص الصح.", 5)}</p>
            <p className="line-through decoration-primary decoration-2">المنظمة ما تنسى.</p>
            <p>{corrupt("استمتعوا بالغروب. آخر غروب هادي.", 4)}</p>
          </div>
          <p className="text-sm font-black tracking-[0.2em] text-ink/80 uppercase" lang="en">
            {`ISSUE: ${num} | DATE: ██/01/2027 | ACCESS LEVEL: ${corrupt("UNKNOWN", 2)}`}
          </p>
        </header>
        <div className="relative border-t-4 border-double border-ink bg-paper/40 px-5 py-8" dir="ltr">
          <h3 className="font-sans text-5xl font-black uppercase italic md:text-6xl" lang="en">
            NO MORE SECRETS!!!!!!!
          </h3>
          <p className="mt-2 font-bold tracking-wide text-ink/60 uppercase italic" lang="en">
            BY ███ OF THE ORGANIZATION
          </p>
          <div className="mt-6 flex flex-col gap-4 text-lg leading-loose" dir="rtl">
            <p>فايدرين. كنت تحسب إن المهمة خلصت لما انفتحت الهدية على الصخرة؟</p>
            <p>
              {"الخريطة اللي طارت من الجبل؟ "}
              <strong className="font-black text-primary">لقيتها.</strong>
              {" والورقة اللي مكتوب فيها «لا تفتحها»؟ لقيتها بعد."}
            </p>
            <p className="font-serif text-2xl italic">{corrupt("وعندي هدية ثانية... بس هالمرة أنا اللي بسلّمها.", 6)}</p>
          </div>
        </div>
      </div>
      <section
        className="reveal-on-scroll relative mt-6 flex flex-col items-center gap-6 overflow-hidden py-10 text-center"
        aria-label="Coming soon"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-3xl border-4 border-primary/60">
          <Image
            src={bulletin.cover.src}
            alt=""
            fill
            sizes="672px"
            className="scale-125 object-cover object-right brightness-75 saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-villain via-villain/30 to-transparent" />
        </div>
        <p
          className="glitch -mt-24 inline-block font-display text-6xl tracking-widest text-foreground md:text-8xl"
          lang="en"
          data-text="COMING SOON"
        >
          COMING SOON
        </p>
        <p className="flicker font-serif text-xl text-foreground/70 italic">...قريباً جداً</p>
      </section>
    </article>
  )
}
