export const BLOGS = Array.from({ length: 10 }).map((_, index) => ({
  id: index + 1,
  thumbnail: '/vercel.svg',
  title: `Blog Title ${index + 1}`,
  contentPreview: `This is a preview of the blog content for blog ${index + 1}.`,
  publishDate: new Date().toISOString().split('T')[0],
}));

export const PAGINATION_META = {
  currentPage: 1,
  totalPages: 10,
};
