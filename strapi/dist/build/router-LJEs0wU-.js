const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'index-BmFns9gm.js',
      'strapi-COPuDzhg.js',
      'strapi-D6821bIJ.css',
      'Layout-BJ1HvY3O.js',
      'useDragLayer-Bbg6xoFC.js',
      'id-7BxenKXv.js',
    ])
) => i.map(i => d[i]);
import { j as e, X as r, Z as s, r as o, _ as a } from './strapi-COPuDzhg.js';
const d = o.lazy(() =>
    a(
      () => import('./index-BmFns9gm.js'),
      __vite__mapDeps([0, 1, 2, 3, 4])
    ).then(t => ({ default: t.ProtectedListPage }))
  ),
  i = o.lazy(() =>
    a(() => import('./id-7BxenKXv.js'), __vite__mapDeps([5, 1, 2, 3, 4])).then(
      t => ({ default: t.ProtectedEditPage })
    )
  ),
  _ = [
    { path: '/', Component: d },
    { path: ':id', Component: i },
  ],
  p = () => e.jsx(r, { children: _.map(t => e.jsx(s, { ...t }, t.path)) });
export { p as Router };
