import { b6 as s, j as t, P as i } from './strapi-Fu9-kGmk.js';
import { EditView as o } from './EditView-89u4TbJr.js';
import './transferTokens-D1IqKBVD.js';
import './constants-BQkztCwE.js';
import './TokenBox-R98KcJrS.js';
import './index-BYu_ezDm.js';
import './index-BRVyLNfZ.js';
const j = () => {
  const e = s(
    r => r.admin_app.permissions.settings?.['transfer-tokens'].create
  );
  return t.jsx(i.Protect, { permissions: e, children: t.jsx(o, {}) });
};
export { j as ProtectedCreateView };
