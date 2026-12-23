import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The terms that apply when you use LoopNest to collect and recycle your waste.',
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms and Conditions"
      updated="December 1, 2026"
      intro="These terms explain how pickups, pricing, cancellations and recycling receipts work when you use LoopNest."
      sections={[
        {
          heading: '1. Service overview',
          body: (
            <p>
              LoopNest connects households and businesses with trained collection operators. We collect accepted
              materials from the address on your request, weigh them on site and deliver them to partner recycling
              facilities.
            </p>
          ),
        },
        {
          heading: '2. Estimates and final fees',
          body: (
            <>
              <p>
                The estimated fee shown when you submit a request is based on the weights you enter and is used only
                for approval. Your final fee is calculated from the actual weight recorded by the operator, using the
                published per-kg rates.
              </p>
              <p>
                If the actual weight differs from your estimate, the final fee replaces the estimate. You are never
                charged more than the published rate for the weight recorded.
              </p>
            </>
          ),
        },
        {
          heading: '3. Accepted materials',
          body: (
            <p>
              Only materials listed as accepted for each category may be placed out for collection. Operators may
              refuse items that are hazardous, contaminated or not accepted. Rejected items are left with you and are
              not charged.
            </p>
          ),
        },
        {
          heading: '4. Scheduling and cancellations',
          body: (
            <p>
              You may cancel a request free of charge until the operator marks it as collected. Once collection has
              happened, the final fee is payable. If we miss a confirmed slot, we will reschedule at no extra cost.
            </p>
          ),
        },
        {
          heading: '5. Payments',
          body: (
            <p>
              Payments are due once a request reaches the Awaiting Payment status. We accept card, mobile money and
              bank transfer. Failed payments can be retried from the Payments page without losing your request.
            </p>
          ),
        },
        {
          heading: '6. Recycling receipts',
          body: (
            <p>
              After sorting, we publish a receipt showing collected weight, recyclable weight and the facility that
              processed each category. Figures come from partner weighbridge and sorting reports.
            </p>
          ),
        },
      ]}
    />
  )
}
