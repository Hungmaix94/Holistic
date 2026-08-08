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

// Landing page design tokens (landingpage/constants/design-system/colors.ts)
const BRAND = {
  name: 'HolisticVN',
  primary: '#31BBAC',
  primaryDark: '#1F7B71',
  foreground: '#36383B',
  muted: '#6D7076',
  background: '#F7F9FB',
  card: '#FFFFFF',
  border: '#E8ECF3',
  fontStack:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
};

const detailRow = (label: string, value: string, isLast = false) => `
  <tr>
    <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: ${BRAND.muted}; white-space: nowrap; vertical-align: top;${isLast ? '' : ` border-bottom: 1px solid ${BRAND.border};`}">${label}</td>
    <td style="padding: 12px 16px; font-size: 14px; color: ${BRAND.foreground}; line-height: 1.5; width: 100%;${isLast ? '' : ` border-bottom: 1px solid ${BRAND.border};`}">${value}</td>
  </tr>`;

const buildDetailsTable = (contact: {
  name: string;
  phoneNumber: string;
  email: string;
  message: string;
}) => `
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid ${BRAND.border}; border-radius: 8px; border-collapse: separate; overflow: hidden; background-color: ${BRAND.background};">
    ${detailRow('Name', contact.name)}
    ${detailRow('Phone', contact.phoneNumber)}
    ${detailRow('Email', contact.email)}
    ${detailRow('Message', contact.message, true)}
  </table>`;

const buildEmailLayout = (title: string, bodyContent: string) => `
<!DOCTYPE html>
<html lang="en">
<body style="margin: 0; padding: 0; background-color: ${BRAND.background};">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${BRAND.background};">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; width: 100%; background-color: ${BRAND.card}; border: 1px solid ${BRAND.border}; border-radius: 12px; border-collapse: separate; overflow: hidden; font-family: ${BRAND.fontStack};">
          <tr>
            <td style="background-color: ${BRAND.primary}; padding: 24px 32px;">
              <span style="font-size: 20px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.5px;">${BRAND.name}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px;">
              <h1 style="margin: 0 0 16px; font-size: 20px; font-weight: 600; color: ${BRAND.primaryDark};">${title}</h1>
              ${bodyContent}
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 32px; border-top: 1px solid ${BRAND.border}; background-color: ${BRAND.background};">
              <p style="margin: 0; font-size: 12px; color: ${BRAND.muted}; line-height: 1.5;">
                &copy; ${new Date().getFullYear()} ${BRAND.name}. Holistic care and services.<br/>
                This email was sent in response to a contact form submission on our website.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

export default factories.createCoreService(
  'api::contact.contact',
  ({ strapi }) => ({
    async sendContactEmails(contact: ContactPayload): Promise<boolean> {
      const emailService = strapi.plugin('email').service('email');
      const from = process.env.ZOHO_MAIL_FROM;
      const clientFrom = from ? `Holistic <${from}>` : from;
      const adminFrom = from ? `Holistic - New contact <${from}>` : from;
      const replyTo = process.env.ZOHO_MAIL_INFO_EMAIL || from;
      const adminRecipients = (process.env.ADMIN_NOTIFICATION_EMAIL || '')
        .split(',')
        .map(address => address.trim())
        .filter(Boolean);

      const escaped = {
        name: escapeHtml(contact.name),
        phoneNumber: escapeHtml(contact.phoneNumber),
        email: escapeHtml(contact.email),
        message: escapeHtml(contact.message).replace(/\n/g, '<br/>'),
      };

      const detailsTable = buildDetailsTable(escaped);

      let allSent = true;

      // Confirmation email to the visitor
      try {
        await emailService.send({
          to: contact.email,
          from: clientFrom,
          replyTo,
          subject: 'We received your message',
          text: `Hi ${contact.name},\n\nThank you for contacting us. We received your message and will get back to you shortly.\n\nYour message:\n${contact.message}`,
          html: buildEmailLayout(
            'We received your message',
            `
            <p style="margin: 0 0 12px; font-size: 14px; color: ${BRAND.foreground}; line-height: 1.6;">Hi ${escaped.name},</p>
            <p style="margin: 0 0 24px; font-size: 14px; color: ${BRAND.foreground}; line-height: 1.6;">Thank you for contacting us. We received your message and will get back to you shortly.</p>
            <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: ${BRAND.muted}; text-transform: uppercase; letter-spacing: 0.5px;">Your submission</p>
            ${detailsTable}
            <p style="margin: 24px 0 0; font-size: 14px; color: ${BRAND.foreground}; line-height: 1.6;">Best regards,<br/>The ${BRAND.name} Team</p>`
          ),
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
            from: adminFrom,
            replyTo: contact.email,
            subject: `New contact form submission from ${contact.name}`,
            text: `New contact form submission\n\nName: ${contact.name}\nPhone: ${contact.phoneNumber}\nEmail: ${contact.email}\nMessage:\n${contact.message}`,
            html: buildEmailLayout(
              'New contact form submission',
              `
              <p style="margin: 0 0 24px; font-size: 14px; color: ${BRAND.foreground}; line-height: 1.6;">A visitor submitted the contact form on the website:</p>
              ${detailsTable}
              <p style="margin: 24px 0 0; font-size: 13px; color: ${BRAND.muted}; line-height: 1.6;">Reply directly to this email to answer ${escaped.name}.</p>`
            ),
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
