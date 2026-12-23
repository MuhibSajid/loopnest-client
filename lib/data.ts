export type RequestStatus =
  | 'REQUESTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'SCHEDULED'
  | 'COLLECTED'
  | 'AWAITING_PAYMENT'
  | 'PAID'
  | 'COMPLETED'
  | 'CANCELLED'

export type PaymentStatus = 'UNPAID' | 'PENDING' | 'PAID' | 'FAILED'

export type Category = {
  id: string
  slug: string
  name: string
  short: string
  description: string
  image: string
  pricePerKg: number
  examples: string[]
  notAccepted: string[]
  active: boolean
  recyclableShare: number
  color: string
  icon: 'plastic' | 'paper' | 'glass' | 'metal' | 'organic' | 'ewaste'
}

export type RequestItem = {
  categoryId: string
  estimatedKg: number
  actualKg?: number
  description?: string
  photo?: string
}

export type TimelineEntry = {
  status: RequestStatus
  at: string
  note?: string
}

export type RecyclingEntry = {
  categoryId: string
  collectedKg: number
  recyclableKg: number
  nonRecyclableKg: number
  center: string
  notes?: string
  status: 'PENDING' | 'PROCESSED'
}

export type PickupRequest = {
  id: string
  customer: { name: string; email: string; phone: string }
  operatorId?: string
  area: string
  address: string
  preferredDate: string
  timeSlot: string
  items: RequestItem[]
  status: RequestStatus
  paymentStatus: PaymentStatus
  estimatedFee: number
  finalFee?: number
  createdAt: string
  instructions?: string
  rejectionReason?: string
  timeline: TimelineEntry[]
  recycling?: RecyclingEntry[]
}

export type Operator = {
  id: string
  name: string
  email: string
  phone: string
  active: boolean
  joined: string
  zone: string
  completed: number
  assigned: number
  rating: number
}

export type Area = {
  id: string
  name: string
  city: string
  description: string
  active: boolean
  pickups: number
}

export type Payment = {
  id: string
  requestId: string
  transactionId: string
  amount: number
  method: string
  date: string
  status: PaymentStatus
}

export type NotificationItem = {
  id: string
  title: string
  body: string
  at: string
  read: boolean
  tone: 'success' | 'info' | 'warning' | 'error'
}

export const SERVICE_FEE = 2.5

export const categories: Category[] = [
  {
    id: 'plastic',
    slug: 'plastic',
    name: 'Plastic',
    short: 'Bottles, jugs, tubs and clean film.',
    description:
      'Rigid household plastics are sorted by resin type, baled and sent to local reprocessors that turn them into flakes and new packaging.',
    image: '/images/cat-plastic.webp',
    pricePerKg: 0.45,
    examples: ['Water & soda bottles', 'Milk jugs', 'Yogurt tubs', 'Detergent bottles', 'Clean plastic film'],
    notAccepted: ['Hazardous chemical containers', 'Medical waste', 'Styrofoam with food residue'],
    active: true,
    recyclableShare: 0.86,
    color: '#5BA8C7',
    icon: 'plastic',
  },
  {
    id: 'paper',
    slug: 'paper',
    name: 'Paper & Cardboard',
    short: 'Boxes, newspapers, office paper and cartons.',
    description:
      'Clean paper and cardboard are separated from contaminants, pressed into bales and pulped into recycled board and tissue.',
    image: '/images/cat-paper.webp',
    pricePerKg: 0.3,
    examples: ['Cardboard boxes', 'Newspapers & magazines', 'Office paper', 'Paper bags', 'Food cartons (rinsed)'],
    notAccepted: ['Greasy pizza boxes', 'Wax-coated paper', 'Used tissues & napkins'],
    active: true,
    recyclableShare: 0.92,
    color: '#D9653B',
    icon: 'paper',
  },
  {
    id: 'glass',
    slug: 'glass',
    name: 'Glass',
    short: 'Bottles and jars, sorted by colour.',
    description:
      'Glass is crushed into cullet, colour-sorted and melted into new bottles and jars — endlessly recyclable without losing quality.',
    image: '/images/cat-glass.webp',
    pricePerKg: 0.25,
    examples: ['Glass bottles', 'Food jars', 'Cosmetic jars', 'Glass containers'],
    notAccepted: ['Mirrors', 'Window panes', 'Ceramics & Pyrex', 'Light bulbs'],
    active: true,
    recyclableShare: 0.95,
    color: '#2F9E5B',
    icon: 'glass',
  },
  {
    id: 'metal',
    slug: 'metal',
    name: 'Metal',
    short: 'Cans, tins, foil and small scrap.',
    description:
      'Aluminium and steel are magnetically separated, cleaned and remelted. Recycled aluminium uses about 95% less energy than new metal.',
    image: '/images/cat-metal.webp',
    pricePerKg: 0.6,
    examples: ['Aluminium cans', 'Tin food cans', 'Metal lids & caps', 'Clean foil', 'Small metal scrap'],
    notAccepted: ['Pressurised gas cylinders', 'Paint tins with liquid', 'Car batteries'],
    active: true,
    recyclableShare: 0.9,
    color: '#8A8F98',
    icon: 'metal',
  },
  {
    id: 'organic',
    slug: 'organic',
    name: 'Organic',
    short: 'Food scraps, garden trimmings and leaves.',
    description:
      'Organic waste is composted and turned into nutrient-rich soil for community gardens and urban farms within three weeks.',
    image: '/images/cat-organic.webp',
    pricePerKg: 0.15,
    examples: ['Fruit & vegetable scraps', 'Coffee grounds', 'Eggshells', 'Garden trimmings', 'Leaves & grass'],
    notAccepted: ['Meat & dairy in large amounts', 'Cooked oils', 'Pet waste', 'Plastic bags'],
    active: true,
    recyclableShare: 0.78,
    color: '#7A9A3A',
    icon: 'organic',
  },
  {
    id: 'ewaste',
    slug: 'e-waste',
    name: 'E-Waste',
    short: 'Small electronics, cables and accessories.',
    description:
      'Electronics are dismantled safely. Precious metals are recovered and hazardous components are handled by certified partners.',
    image: '/images/cat-ewaste.webp',
    pricePerKg: 1.2,
    examples: ['Phones & tablets', 'Chargers & cables', 'Keyboards & mice', 'Headphones', 'Small appliances'],
    notAccepted: ['CRT televisions', 'Large appliances', 'Swollen or leaking batteries'],
    active: true,
    recyclableShare: 0.82,
    color: '#5B6FD6',
    icon: 'ewaste',
  },
]

export const categoryById = (id: string) => categories.find((c) => c.id === id)

export const operators: Operator[] = [
  { id: 'op-1', name: 'Daniel Okafor', email: 'daniel@loopnest.co', phone: '+1 (555) 014-2201', active: true, joined: 'Mar 2025', zone: 'North', completed: 184, assigned: 6, rating: 4.9 },
  { id: 'op-2', name: 'Sofia Marino', email: 'sofia@loopnest.co', phone: '+1 (555) 014-2202', active: true, joined: 'Jun 2025', zone: 'Central', completed: 142, assigned: 4, rating: 4.8 },
  { id: 'op-3', name: 'Kwame Mensah', email: 'kwame@loopnest.co', phone: '+1 (555) 014-2203', active: true, joined: 'Sep 2025', zone: 'Harbor', completed: 97, assigned: 5, rating: 4.7 },
  { id: 'op-4', name: 'Priya Nair', email: 'priya@loopnest.co', phone: '+1 (555) 014-2204', active: true, joined: 'Nov 2025', zone: 'West', completed: 63, assigned: 3, rating: 4.9 },
  { id: 'op-5', name: 'Lucas Ferreira', email: 'lucas@loopnest.co', phone: '+1 (555) 014-2205', active: false, joined: 'Jan 2026', zone: 'East', completed: 12, assigned: 0, rating: 4.5 },
]

export const operatorById = (id?: string) => operators.find((o) => o.id === id)

export const areas: Area[] = [
  { id: 'ar-1', name: 'Greenfield', city: 'Maple City', description: 'Leafy residential streets and community gardens.', active: true, pickups: 412 },
  { id: 'ar-2', name: 'Riverside', city: 'Maple City', description: 'Riverside apartments and the weekend farmers market.', active: true, pickups: 356 },
  { id: 'ar-3', name: 'Old Town', city: 'Maple City', description: 'Dense historic centre with narrow lanes.', active: true, pickups: 289 },
  { id: 'ar-4', name: 'Harbor District', city: 'Port Vale', description: 'Warehouses, studios and waterfront lofts.', active: true, pickups: 198 },
  { id: 'ar-5', name: 'Maple Heights', city: 'Maple City', description: 'Hillside family homes and schools.', active: true, pickups: 241 },
  { id: 'ar-6', name: 'Northgate', city: 'Port Vale', description: 'New developments, currently onboarding.', active: false, pickups: 0 },
]

export const timeSlots = ['Morning · 8:00 – 11:00', 'Afternoon · 12:00 – 15:00', 'Evening · 16:00 – 19:00']

export const recyclingCenters = [
  'GreenLoop Materials Recovery Facility',
  'Harbor Glass Works',
  'Compost Collective North',
  'CircuitSafe E-Waste Partners',
]

const item = (categoryId: string, estimatedKg: number, actualKg?: number, description?: string): RequestItem => ({
  categoryId,
  estimatedKg,
  actualKg,
  description,
})

export const requests: PickupRequest[] = [
  {
    id: 'LN-2026-0186',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    operatorId: 'op-1',
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-22',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('plastic', 6, undefined, 'Bottles and milk jugs, rinsed.'), item('paper', 9, undefined, 'Flattened moving boxes.')],
    status: 'SCHEDULED',
    paymentStatus: 'UNPAID',
    estimatedFee: 9.2,
    createdAt: '2026-12-18',
    instructions: 'Bins are behind the side gate. Please ring the bell.',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 18, 9:14 AM' },
      { status: 'APPROVED', at: 'Dec 18, 11:02 AM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Dec 19, 8:30 AM', note: 'Pickup confirmed for Dec 22, morning slot' },
    ],
  },
  {
    id: 'LN-2026-0185',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    operatorId: 'op-2',
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-15',
    timeSlot: 'Afternoon · 12:00 – 15:00',
    items: [item('glass', 8, 8.4, 'Wine bottles and jam jars.'), item('metal', 4, 3.6, 'Cans and a small pot.')],
    status: 'AWAITING_PAYMENT',
    paymentStatus: 'UNPAID',
    estimatedFee: 6.1,
    finalFee: 6.16,
    createdAt: '2026-12-12',
    instructions: 'Leave the crate by the garage.',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 12, 4:20 PM' },
      { status: 'APPROVED', at: 'Dec 12, 5:05 PM', note: 'Assigned to Sofia Marino' },
      { status: 'SCHEDULED', at: 'Dec 13, 9:00 AM', note: 'Pickup confirmed for Dec 15, afternoon slot' },
      { status: 'COLLECTED', at: 'Dec 15, 1:42 PM', note: 'Actual weight recorded: 12.0 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 15, 1:45 PM', note: 'Final fee ready for payment' },
    ],
    recycling: [
      { categoryId: 'glass', collectedKg: 8.4, recyclableKg: 8.1, nonRecyclableKg: 0.3, center: 'Harbor Glass Works', notes: 'Three jars had metal lids removed.', status: 'PROCESSED' },
      { categoryId: 'metal', collectedKg: 3.6, recyclableKg: 3.6, nonRecyclableKg: 0, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0184',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    operatorId: 'op-3',
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-08',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('organic', 12, 13.2, 'Garden trimmings and kitchen scraps.'), item('paper', 5, 4.8, 'Newspapers.')],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 6.3,
    finalFee: 6.42,
    createdAt: '2026-12-05',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 5, 8:10 AM' },
      { status: 'APPROVED', at: 'Dec 5, 10:30 AM', note: 'Assigned to Kwame Mensah' },
      { status: 'SCHEDULED', at: 'Dec 6, 9:15 AM', note: 'Pickup confirmed for Dec 8, morning slot' },
      { status: 'COLLECTED', at: 'Dec 8, 10:05 AM', note: 'Actual weight recorded: 18.0 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 8, 10:08 AM' },
      { status: 'PAID', at: 'Dec 8, 10:22 AM', note: 'Paid with Visa •••• 4242' },
      { status: 'COMPLETED', at: 'Dec 11, 3:40 PM', note: '18.0 kg sorted · 15.6 kg recycled' },
    ],
    recycling: [
      { categoryId: 'organic', collectedKg: 13.2, recyclableKg: 12.4, nonRecyclableKg: 0.8, center: 'Compost Collective North', status: 'PROCESSED' },
      { categoryId: 'paper', collectedKg: 4.8, recyclableKg: 4.6, nonRecyclableKg: 0.2, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0183',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    operatorId: 'op-1',
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-02',
    timeSlot: 'Evening · 16:00 – 19:00',
    items: [item('ewaste', 3, 2.6, 'Old phone, chargers and a keyboard.')],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 6.1,
    finalFee: 5.62,
    createdAt: '2026-11-29',
    timeline: [
      { status: 'REQUESTED', at: 'Nov 29, 6:40 PM' },
      { status: 'APPROVED', at: 'Nov 30, 9:12 AM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Nov 30, 2:00 PM', note: 'Pickup confirmed for Dec 2, evening slot' },
      { status: 'COLLECTED', at: 'Dec 2, 5:18 PM', note: 'Actual weight recorded: 2.6 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 2, 5:20 PM' },
      { status: 'PAID', at: 'Dec 2, 5:31 PM', note: 'Paid with Mobile Money' },
      { status: 'COMPLETED', at: 'Dec 5, 11:20 AM', note: '2.6 kg sorted · 2.2 kg recycled' },
    ],
    recycling: [
      { categoryId: 'ewaste', collectedKg: 2.6, recyclableKg: 2.2, nonRecyclableKg: 0.4, center: 'CircuitSafe E-Waste Partners', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0182',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-11-24',
    timeSlot: 'Afternoon · 12:00 – 15:00',
    items: [item('plastic', 10, undefined, 'Party bottles and cups.')],
    status: 'REJECTED',
    paymentStatus: 'UNPAID',
    estimatedFee: 7.0,
    createdAt: '2026-11-21',
    rejectionReason: 'The selected date falls outside our current service window for Greenfield. Please rebook for a date after Dec 1.',
    timeline: [
      { status: 'REQUESTED', at: 'Nov 21, 10:05 AM' },
      { status: 'REJECTED', at: 'Nov 21, 1:30 PM', note: 'Date outside service window' },
    ],
  },
  {
    id: 'LN-2026-0181',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-11-18',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('paper', 7, undefined, 'Office paper.')],
    status: 'CANCELLED',
    paymentStatus: 'UNPAID',
    estimatedFee: 4.6,
    createdAt: '2026-11-15',
    timeline: [
      { status: 'REQUESTED', at: 'Nov 15, 7:50 AM' },
      { status: 'APPROVED', at: 'Nov 15, 9:20 AM', note: 'Assigned to Sofia Marino' },
      { status: 'CANCELLED', at: 'Nov 16, 8:05 AM', note: 'Cancelled by customer' },
    ],
  },
  {
    id: 'LN-2026-0180',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    operatorId: 'op-2',
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-11-10',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('plastic', 8, 8.5), item('glass', 6, 6.2), item('metal', 3, 2.9)],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 8.1,
    finalFee: 8.3,
    createdAt: '2026-11-07',
    timeline: [
      { status: 'REQUESTED', at: 'Nov 7, 9:00 AM' },
      { status: 'APPROVED', at: 'Nov 7, 11:15 AM', note: 'Assigned to Sofia Marino' },
      { status: 'SCHEDULED', at: 'Nov 8, 8:45 AM', note: 'Pickup confirmed for Nov 10, morning slot' },
      { status: 'COLLECTED', at: 'Nov 10, 9:50 AM', note: 'Actual weight recorded: 17.6 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Nov 10, 9:52 AM' },
      { status: 'PAID', at: 'Nov 10, 10:10 AM', note: 'Paid with Visa •••• 4242' },
      { status: 'COMPLETED', at: 'Nov 13, 2:30 PM', note: '17.6 kg sorted · 15.9 kg recycled' },
    ],
    recycling: [
      { categoryId: 'plastic', collectedKg: 8.5, recyclableKg: 7.8, nonRecyclableKg: 0.7, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
      { categoryId: 'glass', collectedKg: 6.2, recyclableKg: 6.0, nonRecyclableKg: 0.2, center: 'Harbor Glass Works', status: 'PROCESSED' },
      { categoryId: 'metal', collectedKg: 2.9, recyclableKg: 2.9, nonRecyclableKg: 0, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0179',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-11-04',
    timeSlot: 'Evening · 16:00 – 19:00',
    items: [item('organic', 9, undefined)],
    status: 'PAID',
    paymentStatus: 'PAID',
    estimatedFee: 3.85,
    finalFee: 3.85,
    createdAt: '2026-11-01',
    operatorId: 'op-4',
    timeline: [
      { status: 'REQUESTED', at: 'Nov 1, 12:00 PM' },
      { status: 'APPROVED', at: 'Nov 1, 2:10 PM', note: 'Assigned to Priya Nair' },
      { status: 'SCHEDULED', at: 'Nov 2, 9:00 AM', note: 'Pickup confirmed for Nov 4, evening slot' },
      { status: 'COLLECTED', at: 'Nov 4, 4:40 PM', note: 'Actual weight recorded: 9.0 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Nov 4, 4:42 PM' },
      { status: 'PAID', at: 'Nov 4, 5:00 PM', note: 'Paid with Bank Transfer' },
    ],
  },
  {
    id: 'LN-2026-0178',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-10-28',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('metal', 5, undefined)],
    status: 'REQUESTED',
    paymentStatus: 'UNPAID',
    estimatedFee: 5.5,
    createdAt: '2026-12-19',
    timeline: [{ status: 'REQUESTED', at: 'Dec 19, 7:30 AM' }],
  },
  {
    id: 'LN-2026-0177',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-27',
    timeSlot: 'Afternoon · 12:00 – 15:00',
    items: [item('paper', 14, undefined, 'Holiday packaging.'), item('plastic', 5, undefined)],
    status: 'APPROVED',
    paymentStatus: 'UNPAID',
    estimatedFee: 8.95,
    createdAt: '2026-12-18',
    operatorId: 'op-3',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 18, 3:10 PM' },
      { status: 'APPROVED', at: 'Dec 19, 8:05 AM', note: 'Assigned to Kwame Mensah' },
    ],
  },
  {
    id: 'LN-2026-0176',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-20',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('glass', 11, undefined)],
    status: 'COLLECTED',
    paymentStatus: 'PENDING',
    estimatedFee: 5.25,
    finalFee: 5.25,
    createdAt: '2026-12-16',
    operatorId: 'op-1',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 16, 10:00 AM' },
      { status: 'APPROVED', at: 'Dec 16, 11:30 AM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Dec 17, 9:00 AM', note: 'Pickup confirmed for Dec 20, morning slot' },
      { status: 'COLLECTED', at: 'Dec 20, 9:25 AM', note: 'Actual weight recorded: 11.0 kg' },
    ],
  },
  {
    id: 'LN-2026-0175',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-11',
    timeSlot: 'Afternoon · 12:00 – 15:00',
    items: [item('plastic', 7, 7.2), item('organic', 6, 6.4)],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 6.5,
    finalFee: 6.6,
    createdAt: '2026-12-08',
    operatorId: 'op-2',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 8, 8:30 AM' },
      { status: 'APPROVED', at: 'Dec 8, 10:00 AM', note: 'Assigned to Sofia Marino' },
      { status: 'SCHEDULED', at: 'Dec 9, 9:00 AM', note: 'Pickup confirmed for Dec 11, afternoon slot' },
      { status: 'COLLECTED', at: 'Dec 11, 1:10 PM', note: 'Actual weight recorded: 13.6 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 11, 1:12 PM' },
      { status: 'PAID', at: 'Dec 11, 1:30 PM', note: 'Paid with Visa •••• 4242' },
      { status: 'COMPLETED', at: 'Dec 14, 10:00 AM', note: '13.6 kg sorted · 11.9 kg recycled' },
    ],
    recycling: [
      { categoryId: 'plastic', collectedKg: 7.2, recyclableKg: 6.5, nonRecyclableKg: 0.7, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
      { categoryId: 'organic', collectedKg: 6.4, recyclableKg: 6.0, nonRecyclableKg: 0.4, center: 'Compost Collective North', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0174',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-30',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('ewaste', 4, undefined, 'Two old tablets and cables.')],
    status: 'REQUESTED',
    paymentStatus: 'UNPAID',
    estimatedFee: 7.3,
    createdAt: '2026-12-19',
    timeline: [{ status: 'REQUESTED', at: 'Dec 19, 6:45 AM' }],
  },
  {
    id: 'LN-2026-0173',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-13',
    timeSlot: 'Evening · 16:00 – 19:00',
    items: [item('paper', 10, 9.5)],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 5.5,
    finalFee: 5.35,
    createdAt: '2026-12-10',
    operatorId: 'op-4',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 10, 9:00 AM' },
      { status: 'APPROVED', at: 'Dec 10, 11:00 AM', note: 'Assigned to Priya Nair' },
      { status: 'SCHEDULED', at: 'Dec 11, 9:00 AM', note: 'Pickup confirmed for Dec 13, evening slot' },
      { status: 'COLLECTED', at: 'Dec 13, 4:30 PM', note: 'Actual weight recorded: 9.5 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 13, 4:32 PM' },
      { status: 'PAID', at: 'Dec 13, 4:50 PM', note: 'Paid with Mobile Money' },
      { status: 'COMPLETED', at: 'Dec 16, 12:00 PM', note: '9.5 kg sorted · 8.9 kg recycled' },
    ],
    recycling: [
      { categoryId: 'paper', collectedKg: 9.5, recyclableKg: 8.9, nonRecyclableKg: 0.6, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0172',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-23',
    timeSlot: 'Afternoon · 12:00 – 15:00',
    items: [item('organic', 8, undefined)],
    status: 'SCHEDULED',
    paymentStatus: 'UNPAID',
    estimatedFee: 3.7,
    createdAt: '2026-12-17',
    operatorId: 'op-2',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 17, 1:00 PM' },
      { status: 'APPROVED', at: 'Dec 17, 3:00 PM', note: 'Assigned to Sofia Marino' },
      { status: 'SCHEDULED', at: 'Dec 18, 9:00 AM', note: 'Pickup confirmed for Dec 23, afternoon slot' },
    ],
  },
  {
    id: 'LN-2026-0171',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-06',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('plastic', 9, 9.4, 'Bottles and tubs.'), item('paper', 6, 5.8, 'Cardboard boxes.')],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 7.35,
    finalFee: 7.47,
    createdAt: '2026-12-03',
    operatorId: 'op-1',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 3, 9:10 AM' },
      { status: 'APPROVED', at: 'Dec 3, 11:00 AM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Dec 4, 8:40 AM', note: 'Pickup confirmed for Dec 6, morning slot' },
      { status: 'COLLECTED', at: 'Dec 6, 9:35 AM', note: 'Actual weight recorded: 15.2 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 6, 9:38 AM' },
      { status: 'PAID', at: 'Dec 6, 10:02 AM', note: 'Paid with Visa •••• 4242' },
      { status: 'COMPLETED', at: 'Dec 9, 1:15 PM', note: '15.2 kg sorted · 13.6 kg recycled' },
    ],
    recycling: [
      { categoryId: 'plastic', collectedKg: 9.4, recyclableKg: 8.6, nonRecyclableKg: 0.8, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
      { categoryId: 'paper', collectedKg: 5.8, recyclableKg: 5.5, nonRecyclableKg: 0.3, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0170',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-24',
    timeSlot: 'Afternoon · 12:00 – 15:00',
    items: [item('glass', 10, undefined, 'Wine bottles and jars.')],
    status: 'SCHEDULED',
    paymentStatus: 'UNPAID',
    estimatedFee: 5.0,
    createdAt: '2026-12-17',
    operatorId: 'op-1',
    instructions: 'Bins are on the porch.',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 17, 10:20 AM' },
      { status: 'APPROVED', at: 'Dec 17, 12:05 PM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Dec 18, 9:00 AM', note: 'Pickup confirmed for Dec 24, afternoon slot' },
    ],
  },
  {
    id: 'LN-2026-0169',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-18',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('organic', 11, 11.5, 'Garden trimmings.')],
    status: 'COLLECTED',
    paymentStatus: 'PENDING',
    estimatedFee: 4.15,
    finalFee: 4.23,
    createdAt: '2026-12-15',
    operatorId: 'op-1',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 15, 8:00 AM' },
      { status: 'APPROVED', at: 'Dec 15, 9:30 AM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Dec 16, 9:00 AM', note: 'Pickup confirmed for Dec 18, morning slot' },
      { status: 'COLLECTED', at: 'Dec 18, 9:50 AM', note: 'Actual weight recorded: 11.5 kg' },
    ],
  },
  {
    id: 'LN-2026-0168',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-01',
    timeSlot: 'Evening · 16:00 – 19:00',
    items: [item('metal', 7, 6.8, 'Cans and tins.'), item('glass', 5, 5.2, 'Jars.')],
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    estimatedFee: 7.95,
    finalFee: 7.88,
    createdAt: '2026-11-27',
    operatorId: 'op-1',
    timeline: [
      { status: 'REQUESTED', at: 'Nov 27, 5:30 PM' },
      { status: 'APPROVED', at: 'Nov 28, 9:00 AM', note: 'Assigned to Daniel Okafor' },
      { status: 'SCHEDULED', at: 'Nov 28, 2:00 PM', note: 'Pickup confirmed for Dec 1, evening slot' },
      { status: 'COLLECTED', at: 'Dec 1, 5:05 PM', note: 'Actual weight recorded: 12.0 kg' },
      { status: 'AWAITING_PAYMENT', at: 'Dec 1, 5:08 PM' },
      { status: 'PAID', at: 'Dec 1, 5:20 PM', note: 'Paid with Mobile Money' },
      { status: 'COMPLETED', at: 'Dec 4, 11:00 AM', note: '12.0 kg sorted · 10.9 kg recycled' },
    ],
    recycling: [
      { categoryId: 'metal', collectedKg: 6.8, recyclableKg: 6.8, nonRecyclableKg: 0, center: 'GreenLoop Materials Recovery Facility', status: 'PROCESSED' },
      { categoryId: 'glass', collectedKg: 5.2, recyclableKg: 4.9, nonRecyclableKg: 0.3, center: 'Harbor Glass Works', status: 'PROCESSED' },
    ],
  },
  {
    id: 'LN-2026-0167',
    customer: { name: 'Amara Johnson', email: 'amara.johnson@example.com', phone: '+1 (555) 210-8842' },
    area: 'Greenfield',
    address: '24 Larkspur Lane, Greenfield',
    preferredDate: '2026-12-29',
    timeSlot: 'Morning · 8:00 – 11:00',
    items: [item('ewaste', 3, undefined, 'Old router and cables.')],
    status: 'APPROVED',
    paymentStatus: 'UNPAID',
    estimatedFee: 6.1,
    createdAt: '2026-12-19',
    operatorId: 'op-1',
    timeline: [
      { status: 'REQUESTED', at: 'Dec 19, 8:15 AM' },
      { status: 'APPROVED', at: 'Dec 19, 9:40 AM', note: 'Assigned to Daniel Okafor' },
    ],
  },
]

export const requestById = (id: string) => requests.find((r) => r.id === id)

export const payments: Payment[] = [
  { id: 'pay-1', requestId: 'LN-2026-0184', transactionId: 'TXN-9F2K41', amount: 6.42, method: 'Visa •••• 4242', date: 'Dec 8, 2026', status: 'PAID' },
  { id: 'pay-2', requestId: 'LN-2026-0183', transactionId: 'TXN-8D1J77', amount: 5.62, method: 'Mobile Money', date: 'Dec 2, 2026', status: 'PAID' },
  { id: 'pay-3', requestId: 'LN-2026-0180', transactionId: 'TXN-7A0H12', amount: 8.3, method: 'Visa •••• 4242', date: 'Nov 10, 2026', status: 'PAID' },
  { id: 'pay-4', requestId: 'LN-2026-0179', transactionId: 'TXN-6C9G03', amount: 3.85, method: 'Bank Transfer', date: 'Nov 4, 2026', status: 'PAID' },
  { id: 'pay-5', requestId: 'LN-2026-0175', transactionId: 'TXN-5B8F64', amount: 6.6, method: 'Visa •••• 4242', date: 'Dec 11, 2026', status: 'PAID' },
  { id: 'pay-6', requestId: 'LN-2026-0173', transactionId: 'TXN-4E7D55', amount: 5.35, method: 'Mobile Money', date: 'Dec 13, 2026', status: 'PAID' },
  { id: 'pay-7', requestId: 'LN-2026-0185', transactionId: 'TXN-3F6C90', amount: 6.16, method: 'Visa •••• 4242', date: 'Dec 15, 2026', status: 'PENDING' },
  { id: 'pay-8', requestId: 'LN-2026-0176', transactionId: 'TXN-2G5B18', amount: 5.25, method: 'Mastercard •••• 8810', date: 'Dec 20, 2026', status: 'FAILED' },
]

export const notifications: NotificationItem[] = [
  { id: 'n-1', title: 'Pickup scheduled for Dec 22', body: 'Daniel Okafor will collect your plastic and paper between 8:00 and 11:00.', at: '2 hours ago', read: false, tone: 'success' },
  { id: 'n-2', title: 'Payment due for LN-2026-0185', body: 'Your final fee of $6.16 is ready. Pay now to complete the loop.', at: 'Yesterday', read: false, tone: 'warning' },
  { id: 'n-3', title: 'Recycling receipt ready', body: '18.0 kg from LN-2026-0184 was sorted — 15.6 kg was recycled.', at: 'Dec 11', read: false, tone: 'info' },
  { id: 'n-4', title: 'Request LN-2026-0182 was rejected', body: 'The selected date falls outside the service window for Greenfield.', at: 'Nov 21', read: true, tone: 'error' },
  { id: 'n-5', title: 'New category: E-Waste', body: 'You can now add small electronics to any pickup request.', at: 'Nov 18', read: true, tone: 'info' },
  { id: 'n-6', title: 'Payment received', body: 'We received $6.42 for LN-2026-0184. Thank you for relooping!', at: 'Dec 8', read: true, tone: 'success' },
]

export const operatorNotifications: NotificationItem[] = [
  { id: 'on-1', title: 'New request assigned', body: 'LN-2026-0186 · Greenfield · pickup on Dec 22, morning slot.', at: '1 hour ago', read: false, tone: 'info' },
  { id: 'on-2', title: 'Schedule confirmed by customer', body: 'LN-2026-0176 is confirmed for Dec 20, 8:00 – 11:00.', at: 'Yesterday', read: false, tone: 'success' },
  { id: 'on-3', title: 'Recycling batch processed', body: 'The glass batch from LN-2026-0185 was marked as processed.', at: 'Dec 16', read: true, tone: 'info' },
  { id: 'on-4', title: 'Collection weight mismatch', body: 'LN-2026-0175 had a 0.4 kg difference between recyclable and non-recyclable totals.', at: 'Dec 14', read: true, tone: 'warning' },
]

export const adminNotifications: NotificationItem[] = [
  { id: 'an-1', title: '3 requests awaiting approval', body: 'LN-2026-0178, LN-2026-0174 and LN-2026-0171 need an operator assignment.', at: '20 minutes ago', read: false, tone: 'warning' },
  { id: 'an-2', title: 'Operator deactivated', body: 'Lucas Ferreira was deactivated and has no open assignments.', at: 'Yesterday', read: false, tone: 'info' },
  { id: 'an-3', title: 'Monthly revenue up 12%', body: 'November closed at $18,420 in collected fees.', at: 'Dec 1', read: true, tone: 'success' },
  { id: 'an-4', title: 'New area request', body: 'Northgate is ready to be activated for pickups.', at: 'Nov 28', read: true, tone: 'info' },
]

export const testimonials = [
  {
    quote:
      'I used to let bottles pile up for weeks. Now I book a pickup on Sunday and everything is gone by Tuesday morning — and I get a receipt showing exactly what was recycled.',
    name: 'Maya Thompson',
    role: 'Homeowner · Greenfield',
    avatar: '/images/avatar-1.webp',
  },
  {
    quote:
      'Our café produces a lot of glass and organic waste. LoopNest gave us one simple schedule and a transparent per-kg bill. Our landfill bin is practically empty.',
    name: 'Ethan Brooks',
    role: 'Owner · Fern & Filter Café',
    avatar: '/images/avatar-2.webp',
  },
  {
    quote:
      'The status timeline is what sold me. I always know if a request is approved, scheduled or collected — no more phone calls or guessing.',
    name: 'Rosa Delgado',
    role: 'Building manager · Riverside',
    avatar: '/images/avatar-3.webp',
  },
]

export const team = [
  { name: 'Amara Johnson', role: 'Founder & CEO', image: '/images/team-amara.webp', bio: 'Started LoopNest after a decade in municipal waste logistics.' },
  { name: 'Daniel Okafor', role: 'Head of Operations', image: '/images/team-daniel.webp', bio: 'Keeps every route, operator and pickup running on time.' },
  { name: 'Sofia Marino', role: 'Sustainability Lead', image: '/images/team-sofia.webp', bio: 'Designs our sorting standards and recycling partnerships.' },
  { name: 'Kwame Mensah', role: 'Community Manager', image: '/images/team-kwame.webp', bio: 'Runs workshops and neighbourhood sorting drives.' },
]

export const services = [
  {
    id: 'household',
    name: 'Household Pickup',
    tagline: 'For homes and apartments',
    description:
      'Book a doorstep pickup for everyday recyclables. We bring the crates, weigh everything on site and send you a recycling receipt.',
    image: '/images/service-household.webp',
    price: 'From $0.15 / kg',
    features: ['Same-week slots', 'Up to 6 categories per request', 'Live status timeline'],
  },
  {
    id: 'business',
    name: 'Business & Office',
    tagline: 'For cafés, offices and shops',
    description:
      'A recurring pickup plan with consolidated invoicing, dedicated recycling stations and monthly diversion reports for your team.',
    image: '/images/service-business.webp',
    price: 'Custom plans',
    features: ['Weekly or bi-weekly routes', 'Monthly impact report', 'Dedicated account operator'],
  },
  {
    id: 'bulk',
    name: 'Bulk & Renovation',
    tagline: 'For moves, clear-outs and fit-outs',
    description:
      'Large-volume cardboard, pallets, metals and bagged debris collected by a two-person crew with a flatbed truck.',
    image: '/images/service-bulk.webp',
    price: 'From $29 / load',
    features: ['Two-person crew', 'Flatbed truck', 'On-site weight estimate'],
  },
]

export const impactStats = [
  { label: 'kg collected', value: 1284500, suffix: '', display: '1.28M' },
  { label: 'kg recycled', value: 1092000, suffix: '', display: '1.09M' },
  { label: 'customers', value: 12400, suffix: '+', display: '12,400' },
  { label: 'areas served', value: 38, suffix: '', display: '38' },
]

export const awarenessFacts = [
  { stat: '95%', title: 'less energy', body: 'Recycling aluminium uses about 95% less energy than making it from raw ore.' },
  { stat: '1 tonne', title: 'of paper', body: 'Recycling one tonne of paper saves roughly 17 trees and 26,000 litres of water.' },
  { stat: '700 yrs', title: 'for glass', body: 'Glass can be recycled endlessly — but a bottle in landfill can take 700 years to break down.' },
  { stat: '30%', title: 'of landfill', body: 'Nearly a third of what ends up in landfill is organic waste that could become compost.' },
]

export const awarenessTips = [
  { title: 'Rinse, don’t scrub', body: 'A quick rinse is enough. Food residue is the main reason recyclables get rejected.' },
  { title: 'Keep paper dry', body: 'Wet or greasy paper contaminates a whole bale. Keep it separate from kitchen scraps.' },
  { title: 'Flatten the boxes', body: 'Flattened cardboard takes up a third of the space and makes collection faster.' },
  { title: 'Lids off glass', body: 'Remove metal lids from glass jars — they go in the metal crate instead.' },
  { title: 'Bag e-waste separately', body: 'Keep cables and small devices in one box so they don’t get mixed with other materials.' },
]

export const monthlyRequests = [
  { month: 'Jul', requests: 182, revenue: 11200 },
  { month: 'Aug', requests: 204, revenue: 12650 },
  { month: 'Sep', requests: 231, revenue: 14100 },
  { month: 'Oct', requests: 268, revenue: 15980 },
  { month: 'Nov', requests: 296, revenue: 18420 },
  { month: 'Dec', requests: 322, revenue: 20150 },
]

export const categoryDistribution = [
  { name: 'Plastic', value: 34, fill: 'var(--color-plastic)' },
  { name: 'Paper', value: 26, fill: 'var(--color-paper)' },
  { name: 'Glass', value: 15, fill: 'var(--color-glass)' },
  { name: 'Metal', value: 11, fill: 'var(--color-metal)' },
  { name: 'Organic', value: 9, fill: 'var(--color-organic)' },
  { name: 'E-Waste', value: 5, fill: 'var(--color-ewaste)' },
]

export const weeklyCollections = [
  { week: 'W1', collected: 420, recycled: 356 },
  { week: 'W2', collected: 510, recycled: 438 },
  { week: 'W3', collected: 468, recycled: 402 },
  { week: 'W4', collected: 590, recycled: 512 },
  { week: 'W5', collected: 640, recycled: 561 },
  { week: 'W6', collected: 612, recycled: 540 },
]

export const statusDistribution = [
  { status: 'Completed', value: 148, fill: 'var(--color-completed)' },
  { status: 'Scheduled', value: 42, fill: 'var(--color-scheduled)' },
  { status: 'Pending', value: 28, fill: 'var(--color-pending)' },
  { status: 'Collected', value: 19, fill: 'var(--color-collected)' },
  { status: 'Cancelled', value: 9, fill: 'var(--color-cancelled)' },
]

export const formatCurrency = (value: number) =>
  `৳${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export const formatKg = (value: number) => `${value.toFixed(1)} kg`

export const estimateFee = (items: { categoryId: string; estimatedKg: number }[]) => {
  const subtotal = items.reduce((sum, it) => {
    const cat = categoryById(it.categoryId)
    return sum + (cat ? cat.pricePerKg * it.estimatedKg : 0)
  }, 0)
  return Math.round((subtotal + SERVICE_FEE) * 100) / 100
}
