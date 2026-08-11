/**
 * featured-news service.
 */

import { factories } from '@strapi/strapi';

const POSITION_COUNT = 5;
const POSITION_FIELDS = [
  'position1',
  'position2',
  'position3',
  'position4',
  'position5',
] as const;

const ARTICLE_POPULATE = {
  cover: true,
  author: true,
  category: true,
};

export default factories.createCoreService(
  'api::featured-news.featured-news',
  ({ strapi }) => ({
    /**
     * Returns up to 5 articles. Slots configured by the admin keep their
     * position; empty slots are filled with the newest published articles
     * that are not already featured.
     */
    async getFeaturedArticles() {
      const config = await strapi
        .documents('api::featured-news.featured-news')
        .findFirst({
          populate: Object.fromEntries(
            POSITION_FIELDS.map(field => [
              field,
              { populate: ARTICLE_POPULATE },
            ])
          ),
        });

      const slots: any[] = new Array(POSITION_COUNT).fill(null);
      const usedIds = new Set<string>();

      if (config) {
        POSITION_FIELDS.forEach((field, index) => {
          const article = (config as any)[field];
          if (
            article &&
            article.publishedAt &&
            !usedIds.has(article.documentId)
          ) {
            slots[index] = article;
            usedIds.add(article.documentId);
          }
        });
      }

      const emptyCount = slots.filter(slot => !slot).length;
      if (emptyCount > 0) {
        const newest = await strapi.documents('api::article.article').findMany({
          status: 'published',
          sort: { publishedAt: 'desc' },
          // over-fetch so already-featured articles can be skipped
          limit: emptyCount + usedIds.size,
          populate: ARTICLE_POPULATE,
        });

        const fillQueue = newest.filter(
          article => !usedIds.has(article.documentId)
        );
        for (let index = 0; index < slots.length; index += 1) {
          if (!slots[index] && fillQueue.length > 0) {
            slots[index] = fillQueue.shift();
          }
        }
      }

      return slots.filter(Boolean);
    },
  })
);
