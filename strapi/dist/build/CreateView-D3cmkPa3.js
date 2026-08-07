import { b6 as o, j as t, P as e } from './strapi-Fu9-kGmk.js';
import { EditView as s } from './EditViewPage-DArrnp2V.js';
import './apiTokens-CAXOkq5T.js';
import './constants-BQkztCwE.js';
import './FormApiTokenContainer-BTxOy4ot.js';
import './TokenBox-R98KcJrS.js';
import './index-BYu_ezDm.js';
import './index-BRVyLNfZ.js';
import './transferTokens-D1IqKBVD.js';
import './Permissions-DpOXoCoy.js';
import './groupBy-BNT1YPuk.js';
import './_baseEach-B2NSK3LC.js';
const l = () => {
  const r = o(i => i.admin_app.permissions.settings?.['admin-tokens']?.create);
  return t.jsx(e.Protect, { permissions: r, children: t.jsx(s, {}) });
};
export { l as ProtectedCreateView };
