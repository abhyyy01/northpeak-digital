import {
  Code2,
  PenTool,
  Sparkles,
  Search,
  TrendingUp,
  LifeBuoy,
  Gauge,
  ShieldCheck,
  Users,
  MessageSquareHeart,
  type LucideIcon,
} from 'lucide-react'

export type NavLink = { label: string; href: string }

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export type Stat = {
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { value: 150, suffix: '+', label: 'Projects Shipped' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 30, suffix: '+', label: 'Countries Served' },
  { value: 5, suffix: '', label: 'Years in Business' },
]

export type Service = {
  icon: LucideIcon
  title: string
  description: string
}

export const services: Service[] = [
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Production-grade websites and web apps built on modern frameworks — fast, accessible and effortless to maintain.',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description:
      'Interfaces and design systems shaped around real user behaviour, engineered to guide visitors toward action.',
  },
  {
    icon: Sparkles,
    title: 'Brand Identity',
    description:
      'Logos, visual systems and messaging that give your business a confident, unmistakable presence.',
  },
  {
    icon: Search,
    title: 'SEO & Content',
    description:
      'Technical foundations and content strategy that compound into durable, high-intent organic traffic.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Marketing',
    description:
      'Full-funnel campaigns across paid and organic channels, measured against the metrics that move revenue.',
  },
  {
    icon: LifeBuoy,
    title: 'Care & Support',
    description:
      'Ongoing monitoring, updates and hands-on support that keep your product secure, quick and always available.',
  },
]

export type Feature = {
  icon: LucideIcon
  title: string
  description: string
}

export const features: Feature[] = [
  {
    icon: Gauge,
    title: 'Performance First',
    description:
      'Every build is tuned for speed and Core Web Vitals, because milliseconds shape conversions.',
  },
  {
    icon: Users,
    title: 'Senior Team, No Handoffs',
    description:
      'You work directly with the strategists, designers and engineers doing the work — start to finish.',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Last',
    description:
      'Clean, documented and scalable code that your team can confidently build on for years.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Transparent Process',
    description:
      'Clear scope, honest timelines and steady communication — no surprises, no jargon, no black boxes.',
  },
]

export type Testimonial = {
  name: string
  company: string
  avatar: string
  rating: number
  feedback: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Elena Marsh',
    company: 'Lumina Labs',
    avatar: '/avatars/avatar-1.png',
    rating: 5,
    feedback:
      'NorthPeak rebuilt our platform from the ground up and conversions climbed 40% in the first month. They operate like a true product partner, not a vendor.',
  },
  {
    name: 'Marcus Reed',
    company: 'Nova Commerce',
    avatar: '/avatars/avatar-2.png',
    rating: 5,
    feedback:
      'Their obsession with performance is real. Our storefront went from sluggish to instant, and the redesign finally looks the part.',
  },
  {
    name: 'Priya Anand',
    company: 'PixelEdge',
    avatar: '/avatars/avatar-3.png',
    rating: 5,
    feedback:
      'From brand to launch, the team felt like an extension of ours. Thoughtful, responsive and genuinely invested in the outcome.',
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  description: string
  features: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$1,900',
    cadence: 'per project',
    description: 'A polished launch pad for new businesses making a strong first impression.',
    features: [
      'Up to 5 page website',
      'Responsive, accessible build',
      'Foundational SEO setup',
      '2 rounds of revisions',
      'Email support',
    ],
    cta: 'Start with Starter',
  },
  {
    name: 'Professional',
    price: '$4,500',
    cadence: 'per project',
    description: 'A complete digital presence for growing teams ready to scale.',
    features: [
      'Up to 15 pages',
      'Custom UI/UX & design system',
      'Advanced SEO & analytics',
      'Brand identity kit included',
      'Priority support',
      'Headless CMS integration',
    ],
    cta: 'Choose Professional',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'tailored scope',
    description: 'An end-to-end partnership for ambitious, large-scale products.',
    features: [
      'Unlimited pages & scope',
      'Dedicated product team',
      'Growth & marketing strategy',
      'Performance SLAs',
      '24/7 premium support',
      'Ongoing maintenance & care',
    ],
    cta: 'Talk to Sales',
  },
]

export const socials = [
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
]
