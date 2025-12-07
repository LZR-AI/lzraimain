import { Zap, Clock, Wrench } from 'lucide-react';
import type { ActivityItem, Feature, ProcessStep } from './types';

export const ACTIVITY_FEED_ITEMS: ActivityItem[] = [
  { icon: '✅', text: 'New lead captured — Roofing — Birmingham', time: 'just now' },
  { icon: '📅', text: 'Job booked — Mobile Valeting — Today 15:10', time: '1 min ago' },
  { icon: '💬', text: '3 questions answered automatically — Boiler Repair', time: '2 min ago' },
  { icon: '📍', text: 'Postcode verified — B90 — Accepted', time: '3 min ago' },
  { icon: '✅', text: 'Quote sent — Gutter Cleaning', time: '4 min ago' },
  { icon: '📅', text: 'Booking confirmed — Window Cleaning — Tomorrow 10:30', time: '5 min ago' },
  { icon: '✅', text: 'New enquiry captured — Driveway Cleaning — Solihull', time: 'just now' },
  { icon: '💬', text: '6 questions handled automatically — Electrician', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — CV35 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Patio Pressure Washing', time: '3 min ago' },
  { icon: '📅', text: 'Job booked — Plumbing — Today 16:45', time: '4 min ago' },
  { icon: '✅', text: 'New lead captured — Roofing — Leamington Spa', time: 'just now' },
  { icon: '💬', text: '4 questions answered automatically — Pest Control', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — WR11 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Fence Installation', time: '3 min ago' },
  { icon: '📅', text: 'Booking confirmed — Garden Maintenance — Tomorrow 08:30', time: '4 min ago' },
  { icon: '✅', text: 'New enquiry captured — Mobile Valeting — Warwick', time: 'just now' },
  { icon: '💬', text: '5 questions handled automatically — Handyman', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — OX15 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Shed Installation', time: '3 min ago' },
  { icon: '📅', text: 'Job booked — Electrical — Today 17:20', time: '4 min ago' },
  { icon: '✅', text: 'New lead captured — Air Conditioning — Stratford-upon-Avon', time: 'just now' },
  { icon: '💬', text: '7 questions answered automatically — Heat Pump Installation', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — GL56 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Commercial Cleaning', time: '3 min ago' },
  { icon: '📅', text: 'Booking confirmed — Office Cleaning — Tomorrow 12:00', time: '4 min ago' },
  { icon: '✅', text: 'New enquiry captured — Roofing — Redditch', time: 'just now' },
  { icon: '💬', text: '6 questions handled automatically — CCTV Installation', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — B50 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Driveway Sealing', time: '3 min ago' },
  { icon: '📅', text: 'Job booked — Locksmith — Today 18:05', time: '4 min ago' },
  { icon: '✅', text: 'New lead captured — Solar Installation — Banbury', time: 'just now' },
  { icon: '💬', text: '5 questions answered automatically — Tiling', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — OX17 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Bathroom Fit', time: '3 min ago' },
  { icon: '📅', text: 'Booking confirmed — Kitchen Fit — Tomorrow 09:15', time: '4 min ago' },
  { icon: '✅', text: 'New enquiry captured — Scaffolding — Evesham', time: 'just now' },
  { icon: '💬', text: '4 questions handled automatically — Roofing Repairs', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — WR11 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Fascia & Soffits', time: '3 min ago' },
  { icon: '📅', text: 'Job booked — Exterior Painting — Today 16:10', time: '4 min ago' },
  { icon: '✅', text: 'New lead captured — Drain Clearance — Alcester', time: 'just now' },
  { icon: '💬', text: '6 questions answered automatically — Tree Surgery', time: '1 min ago' },
  { icon: '📍', text: 'Postcode verified — B49 — Accepted', time: '2 min ago' },
  { icon: '✅', text: 'Quote sent — Hedge Trimming', time: '3 min ago' },
  { icon: '📅', text: 'Booking confirmed — Garden Clearance — Tomorrow 11:45', time: '4 min ago' },
];

export const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: 'AI Booking Assistants',
    description: 'Handle enquiries, ask the right questions, collect details, and secure bookings.',
    delay: 'animate-delay-100',
  },
  {
    icon: Clock,
    title: 'Automation Workflows',
    description: 'Follow-ups, reminders, confirmations, and admin — done automatically.',
    delay: 'animate-delay-200',
  },
  {
    icon: Wrench,
    title: 'Conversion Pages',
    description: 'Simple, sharp landing pages designed to turn clicks into enquiries.',
    delay: 'animate-delay-300',
  },
];

export const BENEFITS: string[] = [
  'You stop missing enquiries.',
  'Jobs come in with the details you actually need.',
  "Weekends and after-hours aren't dead time anymore.",
  'Admin drops. Lead volume rises.',
  "The system keeps running even when you're on a job.",
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Tell Us What You Do',
    description: 'We get your booking flow and job process clear.',
  },
  {
    number: '2',
    title: 'We Build Your System',
    description: 'Your assistant, your workflows, your landing page — built around your business.',
  },
  {
    number: '3',
    title: 'You Start Getting More Enquiries',
    description: 'Everything runs in the background. You keep operating how you normally do.',
  },
];

export const PRICING_FEATURES: string[] = [
  'Custom AI assistant built around how you take enquiries',
  'Automatic lead capture with the right questions asked for you',
  'Automatic booking, callbacks, or job handoff',
  'Instant confirmations, reminders, and follow-ups',
  'Ongoing improvements and small tweaks as your business grows',
  'Reliable hosting so your system is always live',
  'Extra automations added as needed (follow-ups, alerts, admin tasks)',
  'Engineered for uptime and consistent performance',
];

export const ANIMATION_DELAYS = {
  100: 'animate-delay-100',
  200: 'animate-delay-200',
  300: 'animate-delay-300',
  400: 'animate-delay-400',
  500: 'animate-delay-500',
} as const;
