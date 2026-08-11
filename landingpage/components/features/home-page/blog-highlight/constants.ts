export type BlogPost = {
  id: number
  title: string
  contentPreview: string
  publishDate: string
  publishDateIso: string
  thumbnail: string
  slug: string
}

export const blogHighlightSection = {
  title: 'Blog',
  highlight: 'Highlight',
  description:
    "We're a community of people who believe that everyone deserves to enjoy life, every single day.",
}

export const blogPosts: readonly BlogPost[] = [
  {
    id: 1,
    slug: 'navigating-ndis-mental-wellbeing',
    title: 'Navigating NDIS & Mental Wellbeing',
    contentPreview:
      'At HolisticVN, we believe that care is not just about meeting basic needs, it’s about bringing joy, purpose, and meaningful moments to every stage of life.',
    publishDate: '21 NOVEMBER 2025',
    publishDateIso: '2025-11-21',
    thumbnail: '/holistic/blog/ndis-mental-wellbeing.jpg',
  },
  {
    id: 2,
    slug: 'in-home-support',
    title: '5 Signs Your Elderly Loved One May Need More In-Home Support',
    contentPreview: '',
    publishDate: '21 NOVEMBER 2025',
    publishDateIso: '2025-11-21',
    thumbnail: '/holistic/blog/in-home-support.jpg',
  },
  {
    id: 3,
    slug: 'autism-family-day-care',
    title: 'Autism-Friendly Family Day Care, What Parents Should Know',
    contentPreview: '',
    publishDate: '21 NOVEMBER 2025',
    publishDateIso: '2025-11-21',
    thumbnail: '/holistic/blog/autism-family-day-care.jpg',
  },
  {
    id: 4,
    slug: 'vietnamese-values-care',
    title: 'Vietnamese Values in Everyday Care, Why Culture Matters',
    contentPreview: '',
    publishDate: '21 NOVEMBER 2025',
    publishDateIso: '2025-11-21',
    thumbnail: '/holistic/blog/vietnamese-values-care.jpg',
  },
  {
    id: 5,
    slug: 'ndis-support-coordination',
    title: 'A Step-by-Step Guide to Starting NDIS Support Coordination',
    contentPreview: '',
    publishDate: '21 NOVEMBER 2025',
    publishDateIso: '2025-11-21',
    thumbnail: '/holistic/blog/ndis-support-coordination.jpg',
  },
]
