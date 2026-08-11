import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogApi } from '@/api/blog.api'
import { BlogDetail } from '@/components/features/blog/BlogDetail'

interface BlogPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params
  const blog = await BlogApi.getBlogBySlug(slug)

  if (!blog) {
    return {
      title: 'Blog Not Found',
    }
  }

  const seo = blog.seo
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://holisticvn.com.au'

  return {
    title: seo?.metaTitle || blog.title,
    description: seo?.metaDescription || blog.contentPreview,
    keywords: seo?.keywords,
    openGraph: {
      title: seo?.metaTitle || blog.title,
      description: seo?.metaDescription || blog.contentPreview,
      images: [{ url: blog.thumbnail }],
      url: `${siteUrl}/blogs/${blog.slug}`,
      type: 'article',
    },
    alternates: {
      canonical: seo?.canonicalURL || `${siteUrl}/blogs/${blog.slug}`,
    },
  }
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params
  const blog = await BlogApi.getBlogBySlug(slug)

  if (!blog) {
    notFound()
  }

  // Lấy danh sách blog cho phần "đề xuất" (lấy ngẫu nhiên vài bài đầu tiên)
  const relatedResponse = await BlogApi.getBlogs({ pageSize: 3 })
  const relatedBlogs = relatedResponse.blogs.filter(b => b.slug !== slug)

  return (
    <main className="min-h-screen bg-white">
      <BlogDetail blog={blog} recommendedBlogs={relatedBlogs} />
    </main>
  )
}
