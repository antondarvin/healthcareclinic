import {
  Baby,
  Crown,
  ShieldCheck,
  Smile,
  Sparkles,
  Syringe,
  type LucideIcon,
} from 'lucide-react'

// ============================================================================
// PLACEHOLDER CONTENT — everything in this file is illustrative and must be
// replaced with verified clinic information before any real launch. Doctor
// names, credentials, reviews, contact details and hours are NOT real.
// ============================================================================

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export const clinic = {
  name: 'Northwind Dental',
  area: 'Portland, Oregon',
  phone: '(555) 010-2040',
  phoneHref: 'tel:+15550102040',
  email: 'hello@northwind.example',
  addressLines: ['412 Alder Street, Suite 200', 'Portland, OR 97205'],
  hours: [
    { day: 'Monday – Thursday', time: '8:00 – 18:00' },
    { day: 'Friday', time: '8:00 – 14:00' },
    { day: 'Saturday', time: 'By appointment' },
    { day: 'Sunday', time: 'Closed' },
  ],
  openNote: 'Open today until 18:00',
}

export const trustStats = [
  { value: '18', label: 'years caring for the neighbourhood' },
  { value: '12k+', label: 'patients seen and looked after' },
  { value: '4.9', label: 'average patient rating' },
  { value: '6', label: 'dentists and specialists' },
]

export interface Service {
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    title: 'Preventive & hygiene',
    description:
      'Gentle check-ups, cleanings and sealants that keep small things from becoming expensive ones.',
    icon: ShieldCheck,
  },
  {
    title: 'Cosmetic dentistry',
    description:
      'Whitening, bonding and veneers planned around your face — not a one-size template.',
    icon: Sparkles,
  },
  {
    title: 'Orthodontics',
    description:
      'Clear aligners and fixed braces for adults and teens, with realistic timelines up front.',
    icon: Smile,
  },
  {
    title: 'Implants & crowns',
    description:
      'Tooth replacement and restoration using digitally scanned, well-fitted porcelain.',
    icon: Crown,
  },
  {
    title: 'Root canal therapy',
    description:
      'Modern, largely discomfort-free treatment to save a tooth rather than remove it.',
    icon: Syringe,
  },
  {
    title: "Children's dentistry",
    description:
      'Patient, low-pressure visits that help younger patients build a calm relationship with care.',
    icon: Baby,
  },
]

export interface Doctor {
  name: string
  initials: string
  role: string
  note: string
}

export const doctors: Doctor[] = [
  {
    name: 'Dr. Mara Alvarez',
    initials: 'MA',
    role: 'General & restorative dentistry',
    note: 'Placeholder profile — add verified qualifications and registration details.',
  },
  {
    name: 'Dr. Theo Lindqvist',
    initials: 'TL',
    role: 'Implants & prosthodontics',
    note: 'Placeholder profile — add verified qualifications and registration details.',
  },
  {
    name: 'Dr. Priya Raman',
    initials: 'PR',
    role: 'Orthodontics & cosmetic care',
    note: 'Placeholder profile — add verified qualifications and registration details.',
  },
]

export interface Advantage {
  title: string
  description: string
  icon: LucideIcon
}

export const advantages: Advantage[] = [
  {
    title: 'We explain before we treat',
    description:
      'Every recommendation comes with a plain-language reason, an alternative, and a clear price before you decide.',
    icon: ShieldCheck,
  },
  {
    title: 'Same-day emergency slots',
    description:
      'Broken, painful or swelling? Call in the morning and we will aim to see you the same day.',
    icon: Sparkles,
  },
  {
    title: 'Comfort-first appointments',
    description:
      'Numbing that works, breaks whenever you need them, and sedation options for nervous patients.',
    icon: Baby,
  },
  {
    title: 'Digital, lower-dose scanning',
    description:
      'Intraoral scanners and digital X-rays mean fewer impressions and less radiation than film.',
    icon: Syringe,
  },
]

export interface Testimonial {
  quote: string
  name: string
  context: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'First dentist in years where I did not dread the chair. They talked me through every step and kept checking I was comfortable.',
    name: 'Placeholder patient',
    context: 'Hygiene & filling visit',
  },
  {
    quote:
      'They found a cheaper, less invasive option the last clinic had not mentioned. Honest advice goes a long way.',
    name: 'Placeholder patient',
    context: 'Crown consultation',
  },
  {
    quote:
      'My daughter actually asked when we could go back. That has never happened at a dentist before.',
    name: 'Placeholder patient',
    context: "Children's check-up",
  },
]

export interface Faq {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'Do you take my insurance?',
    answer:
      'Placeholder answer. List the insurers and plans you accept, and explain what happens for patients paying directly. Replace with verified billing information.',
  },
  {
    question: 'How much will my treatment cost?',
    answer:
      'Placeholder answer. Describe your pricing approach, whether you offer written estimates, and any payment plans. Replace with verified details.',
  },
  {
    question: 'I am nervous about the dentist. Can you help?',
    answer:
      'Placeholder answer. Explain your comfort measures, sedation options, and how a first visit for an anxious patient is structured.',
  },
  {
    question: 'Do you see children?',
    answer:
      'Placeholder answer. State the ages you treat and how you help younger patients feel at ease.',
  },
  {
    question: 'What should I do in a dental emergency?',
    answer:
      'Placeholder answer. Give clear first steps and your emergency contact route. Replace with verified guidance from the clinic.',
  },
  {
    question: 'Where can I park?',
    answer:
      'Placeholder answer. Describe parking, public transport, and accessibility near the clinic.',
  },
]

export const timeSlots = [
  'Morning (8:00 – 11:00)',
  'Midday (11:00 – 14:00)',
  'Afternoon (14:00 – 18:00)',
]
