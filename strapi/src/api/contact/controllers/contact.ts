/**
 * contact controller
 */

import { factories } from '@strapi/strapi';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default factories.createCoreController(
  'api::contact.contact',
  ({ strapi }) => ({
    async create(ctx) {
      const body = (ctx.request.body?.data ?? ctx.request.body ?? {}) as Record<
        string,
        unknown
      >;

      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const phoneNumber =
        typeof body.phoneNumber === 'string' ? body.phoneNumber.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const message =
        typeof body.message === 'string' ? body.message.trim() : '';

      if (!name || !phoneNumber || !email || !message) {
        return ctx.badRequest(
          'name, phoneNumber, email and message are required'
        );
      }
      if (!EMAIL_REGEX.test(email)) {
        return ctx.badRequest('email is invalid');
      }

      const contact = await strapi.documents('api::contact.contact').create({
        data: { name, phoneNumber, email, message },
      });

      const emailSent = await strapi
        .service('api::contact.contact')
        .sendContactEmails({ name, phoneNumber, email, message });

      if (emailSent) {
        await strapi.documents('api::contact.contact').update({
          documentId: contact.documentId,
          data: { emailSent: true },
        });
      }

      ctx.body = {
        data: {
          documentId: contact.documentId,
          emailSent,
        },
      };
    },
  })
);
