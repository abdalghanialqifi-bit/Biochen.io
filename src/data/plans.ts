import type { Plan } from './types';

// Prices are display values. Billing interval is intentionally not invented:
// set `pricingPeriod` once it is decided (e.g. "per year", "one-time").
export const pricingPeriod = '';

export const plans: Plan[] = [
  {
    id: 'professional',
    name: 'Professional Membership',
    price: '$122',
    tagline: 'The complete learning experience, including certificates.',
    highlight: true,
    badge: 'Includes certificates',
    features: [
      { text: 'Access to the complete course collection', included: true },
      { text: 'Structured learning paths', included: true },
      { text: 'Practical exercises', included: true },
      { text: 'Learning progress tracking', included: true },
      { text: 'Course completion certificates', included: true },
      { text: 'Access to new educational materials included in the membership', included: true },
    ],
    cta: 'Choose Professional',
    footnote: 'Completion certificates confirm you finished a Biochen course. They are not accredited or official qualifications.',
  },
  {
    id: 'learning',
    name: 'Learning Membership',
    price: '$60',
    tagline: 'The same learning, without certificates.',
    highlight: false,
    features: [
      { text: 'Access to the complete course collection', included: true },
      { text: 'Structured learning paths', included: true },
      { text: 'Practical exercises', included: true },
      { text: 'Learning progress tracking', included: true },
      { text: 'No certificates', included: false },
    ],
    cta: 'Choose Learning',
  },
];

// Space reserved for future member benefits. Add only benefits that really exist.
export const memberBenefits: { title: string; text: string }[] = [];
