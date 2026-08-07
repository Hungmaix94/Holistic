import { b6 as o, j as t, P as e } from './strapi-Fu9-kGmk.js';
import { EditView as s } from './EditViewPage-zJ3LMpyb.js';
import './apiTokens-CAXOkq5T.js';
import './constants-BQkztCwE.js';
import './FormApiTokenContainer-BTxOy4ot.js';
import './TokenBox-R98KcJrS.js';
import './index-BYu_ezDm.js';
import './index-BRVyLNfZ.js';
import './transferTokens-D1IqKBVD.js';
import './tail-Rs3kSVxz.js';
import './_baseMap-CJpXF9QO.js';
import './_baseEach-B2NSK3LC.js';
const l = () => {
  const r = o(i => i.admin_app.permissions.settings?.['api-tokens'].create);
  return t.jsx(e.Protect, { permissions: r, children: t.jsx(s, {}) });
};
export { l as ProtectedCreateView };
