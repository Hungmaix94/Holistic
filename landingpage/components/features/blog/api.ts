import { ITEMS_PER_PAGE } from './constants';

export interface BlogData {
  id: number;
  thumbnail: string;
  title: string;
  contentPreview: string;
  publishDate: string;
  slug: string;
}

export interface FetchBlogsParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  populate?: string;
}

export const fetchBlogs = async (params: FetchBlogsParams = {}) => {
  const {
    page = 1,
    pageSize = ITEMS_PER_PAGE,
    sort = 'publishedAt:desc',
    populate = 'cover'
  } = params;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.holisticvn.com.au';
  const baseUrl = apiUrl.endsWith('/') ? apiUrl.slice(0, -1) : apiUrl;
  
  // Xây dựng chuỗi query thay vì dùng URL object nếu user thấy URL object gây nhầm lẫn
  // Thực chất đây là URL gọi API tới Strapi, không phải URL trên trình duyệt
  const queryParams = new URLSearchParams({
    'populate': populate,
    'pagination[page]': page.toString(),
    'pagination[pageSize]': pageSize.toString(),
    'sort': sort
  });

  const requestUrl = `${baseUrl}/api/articles?${queryParams.toString()}`;

  const headers: HeadersInit = {};
  if (process.env.NEXT_PUBLIC_API_KEY) {
    headers['Authorization'] = `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`;
  }

  const res = await fetch(requestUrl, { headers });
  if (!res.ok) {
    throw new Error('Failed to fetch blogs');
  }
  const data = await res.json();

  const mappedBlogs: BlogData[] = data.data?.map((article: any) => {
    // Strapi v5 trả về data phẳng (không có attributes wrapper)
    // Nếu ảnh là null, coverUrl sẽ undefined
    const coverUrl = article.cover?.url;
    const fullImageUrl = coverUrl 
      ? (coverUrl.startsWith('http') ? coverUrl : `${baseUrl}${coverUrl}`)
      : '/images/test.webp'; // Sử dụng test.webp làm fallback ban đầu

    return {
      id: article.id,
      title: article.title || '',
      thumbnail: fullImageUrl,
      contentPreview: article.description || '',
      publishDate: article.publishedAt 
        ? new Date(article.publishedAt).toLocaleDateString('en-GB', { 
            day: '2-digit', 
            month: 'long', 
            year: 'numeric' 
          }).toUpperCase() 
        : '',
      slug: article.slug || '',
    };
  }) || [];

  let totalPages = 1;
  if (data.meta?.pagination?.pageCount) {
    totalPages = data.meta.pagination.pageCount;
  } else if (data.meta?.pagination?.total) {
    totalPages = Math.ceil(data.meta.pagination.total / pageSize);
  }

  return { blogs: mappedBlogs, totalPages };
};
