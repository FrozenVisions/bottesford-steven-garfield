export type FaqItem = {
  question: string
  answer: string
}

/** Visible Q&As in static HTML, matching FAQPage JSON-LD. */
export function FaqList({
  items,
  heading = "What people ask me",
  headingId = "questions",
}: {
  items: FaqItem[]
  heading?: string
  headingId?: string
}) {
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="text-3xl sm:text-4xl">
        {heading}
      </h2>
      <dl className="mt-6 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <div key={item.question} className="py-4">
            <dt className="text-lg font-heading">{item.question}</dt>
            <dd className="mt-3 max-w-3xl leading-7 text-muted-foreground">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function faqJsonLd(items: FaqItem[], url: string) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#questions`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}
