import { Metadata } from 'next'
import { BlogList } from '../../components/features/blog'
import { BlogApi } from '../../api/blog.api'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Blog',
  }
}

interface PageProps {
  searchParams: Promise<{
    page?: string
    category?: string
  }>
}

export default async function TestPage({ searchParams }: PageProps) {
  const params = await searchParams
  const page = Number(params.page ?? 1)
  const category = params.category

  // Server-side fetching
  const data = await BlogApi.getBlogs({ page, category })

  return (
    <BlogList
      currentPage={page}
      blogs={data.blogs}
      totalPages={data.totalPages}
    />
  )
}
