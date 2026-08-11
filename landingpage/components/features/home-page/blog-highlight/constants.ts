export type BlogPost = {
  id: string
  title: string
  excerpt: string
  date: string
  image: string
  href: string | null
}

export const blogPosts: readonly BlogPost[] = [
  {
    id: 'navigating-ndis-mental-wellbeing',
    title: 'Navigating NDIS & Mental Wellbeing',
    excerpt:
      'At HolisticVN, we believe that care is not just about meeting basic needs, it’s about bringing joy, purpose, and meaningful moments to every stage of life.',
    date: '21 NOVEMBER 2025',
    image: '/holistic/blog/ndis-mental-wellbeing.jpg',
    href: '/blog/navigating-ndis-mental-wellbeing',
  },
  {
    id: 'in-home-support',
    title: '5 Signs Your Elderly Loved One May Need More In-Home Support',
    excerpt: '',
    date: '21 NOVEMBER 2025',
    image: '/holistic/blog/in-home-support.jpg',
    href: null,
  },
  {
    id: 'autism-family-day-care',
    title: 'Autism-Friendly Family Day Care, What Parents Should Know',
    excerpt: '',
    date: '21 NOVEMBER 2025',
    image: '/holistic/blog/autism-family-day-care.jpg',
    href: null,
  },
  {
    id: 'vietnamese-values-care',
    title: 'Vietnamese Values in Everyday Care, Why Culture Matters',
    excerpt: '',
    date: '21 NOVEMBER 2025',
    image: '/holistic/blog/vietnamese-values-care.jpg',
    href: null,
  },
  {
    id: 'ndis-support-coordination',
    title: 'A Step-by-Step Guide to Starting NDIS Support Coordination',
    excerpt: '',
    date: '21 NOVEMBER 2025',
    image: '/holistic/blog/ndis-support-coordination.jpg',
    href: null,
  },
]
