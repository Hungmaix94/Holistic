import { fetchClient } from './client';

export const SeoApi = {
  /**
   * Lấy cấu hình Global SEO chung từ Strapi
   */
  getGlobalSeo: async () => {
    // Lưu ý: Dùng endpoint chứa parameter populate gốc dạng chuỗi ở đây để tránh lỗi 400
    return fetchClient('/api/global?populate=favicon,defaultSeo.shareImage', {
      // Khai báo cấu hình cache riêng cho Next.js 
      next: { revalidate: 3600 }
    });
  },

  /**
   * Ví dụ: Lấy SEO riêng cho trang Blog List (Single Type tên là blog-page)
   */
  getBlogPageSeo: async () => {
    return fetchClient('/api/blog-page?populate=seo.shareImage', {
      next: { revalidate: 3600 }
    });
  }
};
