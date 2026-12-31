import { Fragment } from "react"

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==)/g

export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-black text-ink">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith("==") && part.endsWith("==")) {
          return (
            <strong key={i} className="font-black text-primary">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}
