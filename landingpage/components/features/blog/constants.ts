export const BLOGS = Array.from({ length: 10 }).map((_, index) => ({
  id: index + 1,
  thumbnail: '/images/test.webp',
  title: `Bl og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og  og <span class="text-brand-color-h4-main">Title ${index + 1}</span>`,
  contentPreview: `This is a preview of the blog content This is a preview of the blog content This is a preview of the blog content This is a preview of the blog content This is a preview of the blog content for blog ${index + 1}.`,
  publishDate: new Date().toISOString().split('T')[0],
}));

export const PAGINATION_META = {
  currentPage: 1,
  totalPages: 10,
};
