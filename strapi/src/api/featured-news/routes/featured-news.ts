/**
 * featured-news router.
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/featured-news',
      handler: 'featured-news.find',
      config: {
        policies: [],
      },
    },
  ],
};
