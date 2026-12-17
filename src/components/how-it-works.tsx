const steps = [
  {
    title: "Tell me what you have",
    text: "A short note is enough. Fifty rock LPs in Grantham, a shelf of soul, or boxes from a clearance. Leave a phone number or an email.",
  },
  {
    title: "I make a fair offer",
    text: "I look at the records and tell you what I can pay. You do not need a full list before I come.",
  },
  {
    title: "I visit, and I pay you there",
    text: "Within 50 miles of Bottesford I come to your home. If you accept, I pay cash or by bank transfer on the spot.",
  },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how" className="rounded-3xl bg-[#1a2c22] px-5 py-10 text-[#faf6ee] sm:px-8">
      <h2 id="how" className="text-3xl uppercase tracking-wide text-[#f3c6d4] sm:text-4xl">How selling works</h2>
      <ol className="mt-6 grid gap-6 md:grid-cols-3">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="flex flex-col gap-3 rounded-2xl bg-[#faf6ee] p-5 text-[#1a2418]">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-[#1e4632] text-lg font-bold text-[#faf6ee]">{i + 1}</span>
            </div>
            <h3 className="text-xl uppercase">{title}</h3>
            <p className="leading-7 text-[#3a4636]">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
