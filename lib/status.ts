import type { PaymentStatus, RequestStatus } from '@/lib/data'

export type StatusMeta = {
  label: string
  tone: string
  description: string
}

export const requestStatusMeta: Record<RequestStatus, StatusMeta> = {
  REQUESTED: {
    label: 'Requested',
    tone: '#5BA8C7',
    description: 'Waiting for an admin to review and assign an operator.',
  },
  APPROVED: {
    label: 'Approved',
    tone: '#9BCB1F',
    description: 'Approved and assigned. The operator will confirm a schedule.',
  },
  REJECTED: {
    label: 'Rejected',
    tone: '#D9653B',
    description: 'This request could not be accepted. See the reason below.',
  },
  SCHEDULED: {
    label: 'Scheduled',
    tone: '#5B6FD6',
    description: 'A pickup date and time slot have been confirmed.',
  },
  COLLECTED: {
    label: 'Collected',
    tone: '#2A9D8F',
    description: 'The operator has collected and weighed your waste.',
  },
  AWAITING_PAYMENT: {
    label: 'Awaiting payment',
    tone: '#E0A030',
    description: 'Your final fee is ready. Pay to complete the loop.',
  },
  PAID: {
    label: 'Paid',
    tone: '#2F9E5B',
    description: 'Payment received. Your waste is heading to sorting.',
  },
  COMPLETED: {
    label: 'Completed',
    tone: '#0F3D2E',
    description: 'Sorted and recycled. Your recycling receipt is ready.',
  },
  CANCELLED: {
    label: 'Cancelled',
    tone: '#7A7F87',
    description: 'This request was cancelled.',
  },
}

export const paymentStatusMeta: Record<PaymentStatus, StatusMeta> = {
  UNPAID: { label: 'Unpaid', tone: '#8A8578', description: 'No payment has been made yet.' },
  PENDING: { label: 'Pending', tone: '#E0A030', description: 'Payment is being processed.' },
  PAID: { label: 'Paid', tone: '#2F9E5B', description: 'Payment confirmed.' },
  FAILED: { label: 'Failed', tone: '#D9653B', description: 'The payment attempt did not go through.' },
}

export const requestStatusOrder: RequestStatus[] = [
  'REQUESTED',
  'APPROVED',
  'SCHEDULED',
  'COLLECTED',
  'AWAITING_PAYMENT',
  'PAID',
  'COMPLETED',
]

export const allRequestStatuses: RequestStatus[] = [
  'REQUESTED',
  'APPROVED',
  'REJECTED',
  'SCHEDULED',
  'COLLECTED',
  'AWAITING_PAYMENT',
  'PAID',
  'COMPLETED',
  'CANCELLED',
]

export const allPaymentStatuses: PaymentStatus[] = ['UNPAID', 'PENDING', 'PAID', 'FAILED']
