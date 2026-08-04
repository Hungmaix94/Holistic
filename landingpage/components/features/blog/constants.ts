export const BLOGS = Array.from({ length: 72 }).map((_, index) => ({
  id: index + 1,
  thumbnail: '/images/test.webp',
  title: `Blog Title ${index + 1}`,
  contentPreview: `This is a preview of the blog content for blog ${index + 1}.`,
  publishDate: new Date().toISOString().split('T')[0],
}));

export const ITEMS_PER_PAGE = 9;

export const PAGINATION_META = {
  totalPages: Math.ceil(BLOGS.length / ITEMS_PER_PAGE),
};
