import { b6 as s, j as t, P as i } from './strapi-COPuDzhg.js';
import { EditView as o } from './EditView-DxMgm_mv.js';
import './transferTokens-CxS65gsa.js';
import './constants-DA0USKIP.js';
import './TokenBox-D6dTo5Kz.js';
import './index-CJDjpoZ7.js';
import './index-BRVyLNfZ.js';
const j = () => {
  const e = s(
    r => r.admin_app.permissions.settings?.['transfer-tokens'].create
  );
  return t.jsx(i.Protect, { permissions: e, children: t.jsx(o, {}) });
};
export { j as ProtectedCreateView };
