import { fetchClient, toApiUrl } from './client'

const ITEMS_PER_PAGE = 9

export interface MediaFileData {
  id?: number
  url?: string
  mime?: string
  alternativeText?: string
  caption?: string
  width?: number
  height?: number
  name?: string
}

export type ContentBlock =
  | { __component: 'shared.rich-text'; body?: string }
  | { __component: 'shared.media'; file?: MediaFileData }
  | { __component: string; [key: string]: unknown }

export interface BlogData {
  id: number
  thumbnail: string
  title: string
  contentPreview: string
  publishDate: string
  slug: string
}

export interface BlogDetailData extends BlogData {
  publishDateIso: string
  content: ContentBlock[]
  authorName: string
  categoryName: string
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string
    canonicalURL?: string
  }
}

export interface FetchBlogsParams {
  page?: number
  pageSize?: number
  sort?: string
  populate?: string
  category?: string
}

interface StrapiArticle {
  id: number
  title?: string
  description?: string
  publishedAt?: string
  slug?: string
  cover?: {
    url?: string
  }
  author?: {
    name?: string
  }
  category?: {
    name?: string
  }
  blocks?: Array<{
    __component: string
    body?: string
    file?: {
      data?: {
        attributes?: MediaFileData
      }
    } & MediaFileData
  }>
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string
    canonicalURL?: string
  }
}

interface StrapiResponse {
  data?: StrapiArticle[]
  meta?: {
    pagination?: {
      pageCount?: number
      total?: number
    }
  }
}

export const BlogApi = {
  /**
   * Lấy danh sách Blog (Articles) từ Strapi
   */
  getBlogs: async (params: FetchBlogsParams = {}) => {
    const {
      page = 1,
      pageSize = ITEMS_PER_PAGE,
      sort = 'publishedAt:desc',
      populate = 'cover',
      category,
    } = params

    const queryParams: Record<string, string> = {
      populate: populate,
      'pagination[page]': page.toString(),
      'pagination[pageSize]': pageSize.toString(),
      sort: sort,
    }

    if (category) {
      queryParams['filters[category][name][$eq]'] = category
    }

    // fetchClient sẽ tự động gắn BASE_URL và Headers (bao gồm API Key)
    const data = await fetchClient<StrapiResponse>('/api/articles', {
      params: queryParams,
    })

    const mappedBlogs: BlogData[] =
      data.data?.map(article => {
        const coverUrl = article.cover?.url
        const fullImageUrl = coverUrl
          ? toApiUrl(coverUrl)
          : '/images/blog_thumb_placeholder.jpg' // Placeholder nếu không có ảnh

        return {
          id: article.id,
          title: article.title || '',
          thumbnail: fullImageUrl,
          contentPreview: article.description || '',
          publishDate: article.publishedAt
            ? new Date(article.publishedAt)
                .toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })
                .toUpperCase()
            : '',
          slug: article.slug || '',
        }
      }) || []

    let totalPages = 1
    if (data.meta?.pagination?.pageCount) {
      totalPages = data.meta.pagination.pageCount
    } else if (data.meta?.pagination?.total) {
      totalPages = Math.ceil(data.meta.pagination.total / pageSize)
    }

    return { blogs: mappedBlogs, totalPages }
  },

  /**
   * Lấy danh sách 5 bài viết nổi bật (Featured News)
   */
  getFeaturedNews: async (): Promise<BlogDetailData[]> => {
    const data = await fetchClient<StrapiResponse>('/api/featured-news')

    if (!data.data || !Array.isArray(data.data)) {
      return []
    }

    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || 'https://api.holisticvn.com.au'
    const baseUrl = apiUrl.endsWith('/') ? apiUrl.slice(0, -1) : apiUrl

    return data.data.map((article: StrapiArticle) => {
      const coverUrl = article.cover?.url
      const fullImageUrl = coverUrl
        ? coverUrl.startsWith('http')
          ? coverUrl
          : `${baseUrl}${coverUrl}`
        : '/images/blog_thumb_placeholder.jpg'

      return {
        id: article.id,
        title: article.title || '',
        thumbnail: fullImageUrl,
        contentPreview: article.description || '',
        publishDate: article.publishedAt
          ? new Date(article.publishedAt)
              .toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })
              .toUpperCase()
          : '',
        publishDateIso: article.publishedAt
          ? new Date(article.publishedAt).toISOString().split('T')[0]
          : '',
        slug: article.slug || '',
        content: [],
        authorName: article.author?.name || 'Admin',
        categoryName: article.category?.name || 'Uncategorized',
      }
    })
  },

  /**
   * Lấy chi tiết 1 bài Blog dựa trên Slug
   */
  getBlogBySlug: async (slug: string): Promise<BlogDetailData | null> => {
    const data = await fetchClient<StrapiResponse>('/api/articles', {
      params: {
        'filters[slug][$eq]': slug,
        populate: {
          cover: true,
          author: true,
          category: true,
          seo: true,
          blocks: {
            populate: '*',
          },
        },
      },
    })

    if (!data.data || data.data.length === 0) {
      return null
    }

    const article = data.data[0]
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || 'https://api.holisticvn.com.au'
    const baseUrl = apiUrl.endsWith('/') ? apiUrl.slice(0, -1) : apiUrl

    const coverUrl = article.cover?.url
    const fullImageUrl = coverUrl
      ? coverUrl.startsWith('http')
        ? coverUrl
        : `${baseUrl}${coverUrl}`
      : '/images/blog_thumb_placeholder.jpg'

    // Map blocks thay vì join
    const contentBlocks: ContentBlock[] = (article.blocks || []).map(block => {
      if (block.__component === 'shared.rich-text') {
        return { __component: 'shared.rich-text', body: block.body }
      }
      if (block.__component === 'shared.media') {
        const fileData = block.file?.data?.attributes || block.file
        return {
          __component: 'shared.media',
          file: fileData
            ? {
                ...fileData,
                url: fileData.url?.startsWith('http')
                  ? fileData.url
                  : `${baseUrl}${fileData.url}`,
              }
            : undefined,
        }
      }
      return block
    })

    return {
      id: article.id,
      title: article.title || '',
      thumbnail: fullImageUrl,
      contentPreview: article.description || '',
      publishDate: article.publishedAt
        ? new Date(article.publishedAt)
            .toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            })
            .toUpperCase()
        : '',
      publishDateIso: article.publishedAt
        ? new Date(article.publishedAt).toISOString().split('T')[0]
        : '',
      slug: article.slug || '',
      content: contentBlocks,
      authorName: article.author?.name || 'Admin',
      categoryName: article.category?.name || 'Uncategorized',
      seo: article.seo,
    }
  },
}
