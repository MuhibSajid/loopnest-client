import { ClipboardList, CreditCard, Recycle, ShieldCheck, Truck } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { LoopStepsLine } from '@/components/brand/loop-motif'

const steps = [
  {
    title: 'Submit request',
    description: 'Pick your categories, add estimated weights and choose a date and time slot.',
    icon: ClipboardList,
  },
  {
    title: 'Admin approves',
    description: 'We review the request and assign a verified operator for your area.',
    icon: ShieldCheck,
  },
  {
    title: 'Operator collects',
    description: 'Your operator confirms the schedule, arrives on time and weighs each stream.',
    icon: Truck,
  },
  {
    title: 'Customer pays',
    description: 'Pay the final fee securely by card, mobile money or bank transfer.',
    icon: CreditCard,
  },
  {
    title: 'Sorted & recycled',
    description: 'Waste is sorted at a partner facility and you receive a recycling receipt.',
    icon: Recycle,
  },
]

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden border-y border-border/70 bg-card/60">
      <div className="bg-grid-soft pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title={
              <>
                From doorstep to second life in <span className="marker-lime">five steps</span>.
              </>
            }
            description="A single loop that keeps you informed at every turn — and closes with proof that your waste was recycled."
          />
        </Reveal>

        <div className="relative mt-16">
          <LoopStepsLine className="pointer-events-none absolute top-0 left-0 hidden h-14 w-full lg:block" />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08}>
                <li className="flex flex-col items-center gap-4 text-center">
                  <div className="relative flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-forest bg-card font-display text-lg font-bold text-forest shadow-[0_0_0_6px_var(--background)]">
                    {index + 1}
                    <span className="absolute -top-1.5 -right-1.5 flex size-7 items-center justify-center rounded-full bg-lime text-forest ring-2 ring-background">
                      <step.icon className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-lg font-semibold tracking-tight">{step.title}</h3>
                    <p className="mx-auto max-w-[15rem] text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
