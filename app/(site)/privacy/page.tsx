import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How LoopNest collects, uses and protects your personal information.',
}

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="December 1, 2026"
      intro="We collect only what we need to pick up, weigh and recycle your waste — and we never sell your personal information."
      sections={[
        {
          heading: '1. Information we collect',
          body: (
            <>
              <p>
                When you create an account we collect your name, email address, phone number and service address. When
                you request a pickup we also store the categories, estimated weights, photos you upload and any
                instructions you add.
              </p>
              <p>
                Payment details are processed by our payment partners. LoopNest stores only the transaction reference,
                amount, method label and status — never full card numbers.
              </p>
            </>
          ),
        },
        {
          heading: '2. How we use your information',
          body: (
            <p>
              We use your information to schedule and complete pickups, assign operators to your area, calculate fees
              from actual weights, send status notifications and produce your recycling receipts. We also use
              aggregated, de-identified data to report community impact.
            </p>
          ),
        },
        {
          heading: '3. Sharing with operators',
          body: (
            <p>
              Assigned operators see your name, phone number, address, pickup instructions and the categories in your
              request. They do not see your payment details or your account history.
            </p>
          ),
        },
        {
          heading: '4. Photos and proof of collection',
          body: (
            <p>
              Photos you upload help operators prepare for your pickup. Proof-of-collection photos taken by operators
              are stored with the request record and are visible only to you and LoopNest staff.
            </p>
          ),
        },
        {
          heading: '5. Your choices',
          body: (
            <p>
              You can update your profile at any time from your dashboard, opt out of non-essential notifications, or
              request a copy or deletion of your account data by emailing hello@loopnest.co.
            </p>
          ),
        },
        {
          heading: '6. Contact us',
          body: (
            <p>
              Questions about this policy? Write to LoopNest, 18 Sprout Street, Maple City, or email
              hello@loopnest.co. We respond to privacy requests within 30 days.
            </p>
          ),
        },
      ]}
    />
  )
}
