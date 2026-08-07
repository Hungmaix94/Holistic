'use strict';
/**
 * contact controller
 */
Object.defineProperty(exports, '__esModule', { value: true });
const strapi_1 = require('@strapi/strapi');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
exports.default = strapi_1.factories.createCoreController(
  'api::contact.contact',
  ({ strapi }) => ({
    async create(ctx) {
      var _a, _b, _c;
      const body =
        (_c =
          (_b =
            (_a = ctx.request.body) === null || _a === void 0
              ? void 0
              : _a.data) !== null && _b !== void 0
            ? _b
            : ctx.request.body) !== null && _c !== void 0
          ? _c
          : {};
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
