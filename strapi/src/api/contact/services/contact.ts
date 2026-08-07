/**
 * contact service.
 */

import { factories } from '@strapi/strapi';

interface ContactPayload {
  name: string;
  phoneNumber: string;
  email: string;
  message: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export default factories.createCoreService(
  'api::contact.contact',
  ({ strapi }) => ({
    async sendContactEmails(contact: ContactPayload): Promise<boolean> {
      const emailService = strapi.plugin('email').service('email');
      const from = process.env.ZOHO_MAIL_FROM;
      const replyTo = process.env.ZOHO_MAIL_INFO_EMAIL || from;
      const adminRecipients = (process.env.ADMIN_NOTIFICATION_EMAIL || '')
        .split(',')
        .map(address => address.trim())
        .filter(Boolean);

      const name = escapeHtml(contact.name);
      const phoneNumber = escapeHtml(contact.phoneNumber);
      const email = escapeHtml(contact.email);
      const message = escapeHtml(contact.message).replace(/\n/g, '<br/>');

      const detailsTable = `
      <table cellpadding="6" cellspacing="0" border="0">
        <tr><td><strong>Name</strong></td><td>${name}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${phoneNumber}</td></tr>
        <tr><td><strong>Email</strong></td><td>${email}</td></tr>
        <tr><td><strong>Message</strong></td><td>${message}</td></tr>
      </table>`;

      let allSent = true;

      // Confirmation email to the visitor
      try {
        await emailService.send({
          to: contact.email,
          from,
          replyTo,
          subject: 'We received your message',
          text: `Hi ${contact.name},\n\nThank you for contacting us. We received your message and will get back to you shortly.\n\nYour message:\n${contact.message}`,
          html: `
          <p>Hi ${name},</p>
          <p>Thank you for contacting us. We received your message and will get back to you shortly.</p>
          <p><strong>Your submission:</strong></p>
          ${detailsTable}
          <p>Best regards,<br/>The Team</p>`,
        });
      } catch (error) {
        allSent = false;
        strapi.log.error('Failed to send contact confirmation email', error);
      }

      // Notification email to admins
      if (adminRecipients.length > 0) {
        try {
          await emailService.send({
            to: adminRecipients,
            from,
            replyTo: contact.email,
            subject: `New contact form submission from ${contact.name}`,
            text: `New contact form submission\n\nName: ${contact.name}\nPhone: ${contact.phoneNumber}\nEmail: ${contact.email}\nMessage:\n${contact.message}`,
            html: `
            <p>New contact form submission:</p>
            ${detailsTable}`,
          });
        } catch (error) {
          allSent = false;
          strapi.log.error('Failed to send admin notification email', error);
        }
      } else {
        strapi.log.warn(
          'ADMIN_NOTIFICATION_EMAIL is not configured; skipping admin notification'
        );
      }

      return allSent;
    },
  })
);
