const materials = [
  ['Plastic', 'Sorted by type, washed, shredded into flakes and melted into pellets for new products.'],
  ['Paper', 'Pulped with water, cleaned of ink and staples, then pressed and dried into new paper or board.'],
  ['Glass', 'Sorted by colour, crushed into cullet and melted into new bottles and jars.'],
  ['Metal', 'Separated by type, shredded, melted and cast for reuse.'],
]

const faqs = [
  ['How do I request a pickup?', 'Log in, open Request pickup, add your items, enter your address and time slot, then submit.'],
  ['When do I pay?', 'After the operator records the actual weight. The final fee appears on your request.'],
  ['How is the fee calculated?', 'Each category has its own price per kg in taka, multiplied by the collected weight.'],
  ['Can I track my request?', 'Yes. Your dashboard shows the status and timeline of every request.'],
]

export function ExtraSections() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold">How materials are recycled</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map(([name, text]) => (
            <article key={name} className="rounded-3xl border border-border/70 bg-card p-6">
              <h3 className="font-display text-xl font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold">Common questions</h2>
        <div className="mt-6 grid gap-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-border/70 bg-card p-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}