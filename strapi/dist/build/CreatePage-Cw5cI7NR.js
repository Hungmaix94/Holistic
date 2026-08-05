import { b6 as r, j as e, P as o } from './strapi-COPuDzhg.js';
import { E as i } from './EditPage-bf-_YgLX.js';
import './selectors-uLYSmyLL.js';
import './useWebhooks-3YEGWg4s.js';
const c = () => {
  const s = r(t => t.admin_app.permissions.settings?.webhooks.create);
  return e.jsx(o.Protect, { permissions: s, children: e.jsx(i, {}) });
};
export { c as ProtectedCreatePage };
