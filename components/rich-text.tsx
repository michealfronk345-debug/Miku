import { Fragment } from "react"

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==)/g

export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>
        }
        if (part.startsWith("==") && part.endsWith("==")) {
          return <mark key={index}>{part.slice(2, -2)}</mark>
        }
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}
