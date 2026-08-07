import { b6 as r, j as e, P as o } from './strapi-Fu9-kGmk.js';
import { E as i } from './EditPage-BNG4r6cX.js';
import './selectors-C84aNoII.js';
import './useWebhooks-Com7tAEi.js';
const c = () => {
  const s = r(t => t.admin_app.permissions.settings?.webhooks.create);
  return e.jsx(o.Protect, { permissions: s, children: e.jsx(i, {}) });
};
export { c as ProtectedCreatePage };
