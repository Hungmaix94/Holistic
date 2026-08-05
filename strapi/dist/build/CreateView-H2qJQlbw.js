import { b6 as o, j as t, P as e } from './strapi-COPuDzhg.js';
import { EditView as s } from './EditViewPage-B9AS4f_F.js';
import './apiTokens-DT_2E7mx.js';
import './constants-DA0USKIP.js';
import './FormApiTokenContainer-Bm05B8Xe.js';
import './TokenBox-D6dTo5Kz.js';
import './index-CJDjpoZ7.js';
import './index-BRVyLNfZ.js';
import './transferTokens-CxS65gsa.js';
import './Permissions-BKkyYNHe.js';
import './groupBy-BB65v8gt.js';
import './_baseEach-DgDl0W4o.js';
const l = () => {
  const r = o(i => i.admin_app.permissions.settings?.['admin-tokens']?.create);
  return t.jsx(e.Protect, { permissions: r, children: t.jsx(s, {}) });
};
export { l as ProtectedCreateView };
