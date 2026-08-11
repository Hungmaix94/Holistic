/**
 *  featured-news controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController(
  'api::featured-news.featured-news',
  ({ strapi }) => ({
    async find(ctx) {
      const articles = await strapi
        .service('api::featured-news.featured-news')
        .getFeaturedArticles();

      const sanitized = await strapi.contentAPI.sanitize.output(
        articles,
        strapi.contentType('api::article.article'),
        { auth: ctx.state.auth }
      );

      return this.transformResponse!(sanitized);
    },
  })
);
