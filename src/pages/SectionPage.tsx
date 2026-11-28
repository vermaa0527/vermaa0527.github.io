import { useEffect } from "react"
import { Link } from "react-router-dom"

type SectionPageProps = {
  title: string
  summary: string
}

export function SectionPage({ title, summary }: SectionPageProps) {
  useEffect(() => {
    document.title = `Aaryan Verma · ${title}`
  }, [title])

  return (
    <section className="section placeholder" aria-labelledby="section-title">
      <p className="eyebrow">In progress</p>
      <h1 id="section-title">{title}</h1>
      <p className="lede">{summary}</p>
      <Link className="button" to="/">
        Back to home
      </Link>
    </section>
  )
}
