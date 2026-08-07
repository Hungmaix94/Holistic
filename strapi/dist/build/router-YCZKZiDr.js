const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'index-DL7aInqY.js',
      'strapi-Fu9-kGmk.js',
      'strapi-D1Uy4qBw.css',
      'Layout-33XpXdMx.js',
      'useDragLayer-Dm7avH2C.js',
      'id-BYsQjg7p.js',
    ])
) => i.map(i => d[i]);
import { j as e, X as r, Z as s, r as o, _ as a } from './strapi-Fu9-kGmk.js';
const d = o.lazy(() =>
    a(
      () => import('./index-DL7aInqY.js'),
      __vite__mapDeps([0, 1, 2, 3, 4])
    ).then(t => ({ default: t.ProtectedListPage }))
  ),
  i = o.lazy(() =>
    a(() => import('./id-BYsQjg7p.js'), __vite__mapDeps([5, 1, 2, 3, 4])).then(
      t => ({ default: t.ProtectedEditPage })
    )
  ),
  _ = [
    { path: '/', Component: d },
    { path: ':id', Component: i },
  ],
  p = () => e.jsx(r, { children: _.map(t => e.jsx(s, { ...t }, t.path)) });
export { p as Router };
