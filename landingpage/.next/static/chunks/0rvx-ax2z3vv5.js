;(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  'object' == typeof document ? document.currentScript : void 0,
  72578,
  e => {
    e.v({
      accent: 'our-team-module__FUiZVq__accent',
      card: 'our-team-module__FUiZVq__card',
      cards: 'our-team-module__FUiZVq__cards',
      cardsShell: 'our-team-module__FUiZVq__cardsShell',
      cardsViewport: 'our-team-module__FUiZVq__cardsViewport',
      header: 'our-team-module__FUiZVq__header',
      mobileAccent: 'our-team-module__FUiZVq__mobileAccent',
      pagination: 'our-team-module__FUiZVq__pagination',
      section: 'our-team-module__FUiZVq__section',
    })
  },
  65486,
  e => {
    'use strict'
    var t = e.i(70143),
      r = e.i(6660),
      a = e.i(72578)
    let i = [
      {
        image: '/holistic/our-team/team-1.png',
        title: 'Linh Tran (Suzy)',
        role: 'Director / Senior NDIS Support Coordinator',
        qualifications:
          'Dip. Counselling, Dip. Community Services, Cert III Early Childhood Intervention',
      },
      {
        image: '/holistic/our-team/team-2.png',
        title: 'Uyen Bui',
        role: 'Office Manager, Allied Health Assistant kiêm Early Childhood Educator',
        qualifications:
          'Dip. Community Services, Cert III Early Childhood Intervention',
      },
      {
        image: '/holistic/our-team/team-3.png',
        title: 'Nhi Bui (Chillae)',
        role: 'Social Services Manager',
        qualifications: 'Master of Social Work, Bachelor of Social Science',
      },
    ]
    e.s(
      [
        'OurTeam',
        0,
        function () {
          let e = (0, r.useRef)(null),
            n = (0, r.useRef)([]),
            l = (0, r.useRef)(!1),
            [s, o] = (0, r.useState)(0),
            { isDragging: c, ...u } = (function ({
              onInteractionEnd: e,
              onInteractionStart: t,
            } = {}) {
              let a = (0, r.useRef)(null),
                i = (0, r.useRef)(void 0),
                n = (0, r.useRef)(null),
                [l, s] = (0, r.useState)(!1),
                o = (e, t) => {
                  ;(t
                    ? (e.dataset.dragging = 'true')
                    : e.removeAttribute('data-dragging'),
                    s(t))
                },
                c = (t = !1) => {
                  ;(i.current &&
                    (window.cancelAnimationFrame(i.current),
                    (i.current = void 0)),
                    n.current?.removeAttribute('data-inertia'),
                    (n.current = null),
                    t && e?.())
                },
                u = (t, r, l = !1) => {
                  if (a.current?.pointerId !== r) return
                  let s = a.current
                  if (((a.current = null), l && 'horizontal' === s.axis)) {
                    let e = Math.max(-4, Math.min(4, s.velocity))
                    ;(((e, t, r = e.scrollLeft) => {
                      ;((n.current = e),
                        (e.dataset.inertia = 'true'),
                        (e.scrollLeft = r))
                      let a = t - r
                      if (1 > Math.abs(a)) {
                        ;((e.scrollLeft = t), c(!0))
                        return
                      }
                      let l = Math.max(140, Math.min(500, 0.35 * Math.abs(a))),
                        s = performance.now(),
                        o = n => {
                          let u = Math.min(1, (n - s) / l)
                          if (
                            ((e.scrollLeft = r + a * (1 - (1 - u) ** 3)),
                            1 === u)
                          ) {
                            ;((e.scrollLeft = t), c(!0))
                            return
                          }
                          i.current = window.requestAnimationFrame(o)
                        }
                      i.current = window.requestAnimationFrame(o)
                    })(
                      t,
                      ((e, t) => {
                        let r,
                          a,
                          [i, ...n] =
                            ((r = e.scrollWidth - e.clientWidth),
                            (a =
                              Number.parseFloat(
                                getComputedStyle(e).scrollPaddingLeft
                              ) || 0),
                            [...e.querySelectorAll('[data-drag-snap]')]
                              .map(t =>
                                getComputedStyle(t).scrollSnapAlign.includes(
                                  'center'
                                )
                                  ? t.offsetLeft -
                                    (e.clientWidth - t.offsetWidth) / 2
                                  : t.offsetLeft - a
                              )
                              .filter(e => e >= 0 && e <= r))
                        return void 0 === i
                          ? e.scrollLeft
                          : n.reduce(
                              (e, r) =>
                                Math.abs(r - t) < Math.abs(e - t) ? r : e,
                              i
                            )
                      })(
                        t,
                        s.lastScrollLeft + (Math.abs(e) >= 0.25 ? 260 * e : 0)
                      ),
                      s.lastScrollLeft
                    ),
                      o(t, !1),
                      t.hasPointerCapture(r) && t.releasePointerCapture(r))
                    return
                  }
                  ;(o(t, !1),
                    t.hasPointerCapture(r) && t.releasePointerCapture(r),
                    e?.())
                }
              return (
                (0, r.useEffect)(
                  () => () => {
                    ;(i.current && window.cancelAnimationFrame(i.current),
                      n.current?.removeAttribute('data-inertia'),
                      n.current?.removeAttribute('data-settle-debug'))
                  },
                  []
                ),
                {
                  isDragging: l,
                  onPointerCancel: e => u(e.currentTarget, e.pointerId, !0),
                  onPointerDown: e => {
                    let r = e.currentTarget
                    e.isPrimary &&
                      ('mouse' !== e.pointerType || 0 === e.button) &&
                      !(r.scrollWidth <= r.clientWidth) &&
                      (c(),
                      (a.current = {
                        axis: null,
                        pointerId: e.pointerId,
                        startScrollLeft: r.scrollLeft,
                        startX: e.clientX,
                        startY: e.clientY,
                        lastTimestamp: e.timeStamp,
                        lastX: e.clientX,
                        lastScrollLeft: r.scrollLeft,
                        velocity: 0,
                      }),
                      r.setPointerCapture(e.pointerId),
                      t?.())
                  },
                  onPointerMove: e => {
                    let t = a.current
                    if (!t || t.pointerId !== e.pointerId) return
                    let r = e.clientX - t.startX,
                      i = e.clientY - t.startY
                    if (!t.axis) {
                      if (5 > Math.abs(r) && 5 > Math.abs(i)) return
                      ;((t.axis =
                        Math.abs(r) > Math.abs(i) ? 'horizontal' : 'vertical'),
                        'horizontal' === t.axis && o(e.currentTarget, !0))
                    }
                    if ('horizontal' !== t.axis) return
                    let n = Math.max(1, e.timeStamp - t.lastTimestamp)
                    ;((t.velocity = (t.lastX - e.clientX) / n),
                      (t.lastTimestamp = e.timeStamp),
                      (t.lastX = e.clientX),
                      e.preventDefault(),
                      (e.currentTarget.scrollLeft = t.startScrollLeft - r),
                      (t.lastScrollLeft = e.currentTarget.scrollLeft))
                  },
                  onPointerUp: e => u(e.currentTarget, e.pointerId, !0),
                }
              )
            })()
          return (
            (0, r.useLayoutEffect)(() => {
              if (!window.matchMedia('(max-width: 1023px)').matches) return
              let t = e.current,
                r = t?.querySelectorAll('[data-team-card]')[0]
              if (!t || !r) return
              let a = r.offsetLeft - (t.clientWidth - r.offsetWidth) / 2
              ;((l.current = !0),
                o(0),
                (t.scrollLeft = Math.max(
                  0,
                  Math.min(a, t.scrollWidth - t.clientWidth)
                )))
              let i = window.requestAnimationFrame(() => {
                let e = window.requestAnimationFrame(() => {
                  ;((l.current = !1), (n.current = []))
                })
                n.current = [e]
              })
              return (
                (n.current = [i]),
                () => {
                  ;((l.current = !1),
                    n.current.forEach(e => window.cancelAnimationFrame(e)),
                    (n.current = []))
                }
              )
            }, []),
            (0, t.jsxs)('section', {
              className: a.default.section,
              'data-visual-section': 'our-team',
              id: 'our-team',
              'aria-labelledby': 'our-team-title',
              children: [
                (0, t.jsxs)('header', {
                  className: a.default.header,
                  children: [
                    (0, t.jsxs)('h2', {
                      id: 'our-team-title',
                      children: [
                        (0, t.jsx)('span', { children: 'Meet the ' }),
                        (0, t.jsx)('span', {
                          className: a.default.accent,
                          children: 'Heart',
                        }),
                        (0, t.jsx)('span', {
                          className: a.default.mobileAccent,
                          children: ' of HolisticVN',
                        }),
                      ],
                    }),
                    (0, t.jsx)('p', {
                      children:
                        'Our team brings together expertise, warmth, and a genuine passion for making a difference in people’s lives',
                    }),
                  ],
                }),
                (0, t.jsxs)('div', {
                  className: a.default.cardsShell,
                  children: [
                    (0, t.jsx)('div', {
                      className: a.default.cardsViewport,
                      'data-visual-role': 'viewport',
                      ref: e,
                      role: 'region',
                      'aria-label': 'Our team',
                      'data-dragging': c ? 'true' : void 0,
                      ...u,
                      onScroll: e => {
                        var t
                        let r, a
                        l.current ||
                          ((r =
                            (t = e.currentTarget).scrollLeft +
                            t.clientWidth / 2),
                          o(
                            (a = [
                              ...t.querySelectorAll('[data-team-card]'),
                            ]).reduce(
                              (e, t, i) =>
                                Math.abs(t.offsetLeft + t.offsetWidth / 2 - r) <
                                Math.abs(
                                  a[e].offsetLeft + a[e].offsetWidth / 2 - r
                                )
                                  ? i
                                  : e,
                              0
                            )
                          ))
                      },
                      children: (0, t.jsx)('div', {
                        className: a.default.cards,
                        'data-visual-role': 'track',
                        children: i.map((e, r) =>
                          (0, t.jsxs)(
                            'article',
                            {
                              className: a.default.card,
                              'data-active': r === s ? 'true' : void 0,
                              'data-drag-snap': !0,
                              'data-team-card': !0,
                              'data-visual-role': 'card',
                              children: [
                                (0, t.jsx)('img', {
                                  'data-visual-role': 'image',
                                  src: e.image,
                                  alt: '',
                                  draggable: !1,
                                }),
                                (0, t.jsx)('h3', { children: e.title }),
                                (0, t.jsxs)('p', {
                                  children: [
                                    e.role,
                                    '.',
                                    (0, t.jsx)('br', {}),
                                    'Bằng cấp: ',
                                    e.qualifications,
                                    '.',
                                  ],
                                }),
                              ],
                            },
                            e.image
                          )
                        ),
                      }),
                    }),
                    (0, t.jsx)('div', {
                      className: a.default.pagination,
                      'aria-label': 'Team card position',
                      children: i.map((r, a) =>
                        (0, t.jsx)(
                          'button',
                          {
                            'aria-current': a === s ? 'true' : void 0,
                            'aria-label': `Show team card ${a + 1}`,
                            'data-visual-role': 'pagination-dot',
                            onClick: () => {
                              ;(o(a),
                                window.requestAnimationFrame(() => {
                                  let t = e.current,
                                    r =
                                      t?.querySelectorAll('[data-team-card]')[a]
                                  t &&
                                    r &&
                                    t.scrollTo({
                                      left:
                                        r.offsetLeft -
                                        (t.clientWidth - r.offsetWidth) / 2,
                                      behavior: 'smooth',
                                    })
                                }))
                            },
                            type: 'button',
                            children: (0, t.jsx)('img', {
                              src:
                                a === s
                                  ? '/holistic/our-team/dot-selected.svg'
                                  : '/holistic/our-team/dot-default.svg',
                              alt: '',
                            }),
                          },
                          r.image
                        )
                      ),
                    }),
                  ],
                }),
              ],
            })
          )
        },
      ],
      65486
    )
  },
  28802,
  e => {
    'use strict'
    var t = e.i(70143),
      r = e.i(6660)
    let a = [
        {
          id: 'lifestyle',
          title: 'Lifestyle-First',
          description:
            'We focus on living, not just care. Every service is designed around enjoying life',
          image: '/holistic/why-us/lifestyle-figma.jpg',
          mobileImage: void 0,
          imageClass: 'image-lifestyle',
          mobileHidden: !1,
        },
        {
          id: 'daily',
          title: 'Daily Joy & Fun',
          description:
            "Happiness isn't optional, it's central to everything we do",
          image: '/holistic/why-us/daily-joy-figma.jpg',
          imageClass: 'image-daily',
          mobileImage: '/holistic/why-us/person-centred-figma.jpg',
          mobileHidden: !1,
        },
        {
          id: 'vietnamese',
          title: 'Vietnamese Values',
          description:
            'Deep respect, warmth, and family-oriented care rooted in culture',
          image: '/holistic/why-us/vietnamese-values.jpg',
          imageClass: 'image-vietnamese',
          mobileImage: '/holistic/why-us/autism-friendly-figma.jpg',
          mobileHidden: !1,
        },
        {
          id: 'person',
          title: 'Person-Centred',
          description:
            'Individualised support that adapts to your unique needs and goals',
          image: '/holistic/why-us/person-centred-figma.jpg',
          mobileImage: void 0,
          imageClass: 'image-person',
          mobileHidden: !0,
        },
        {
          id: 'autism',
          title: 'Autism-Friendly',
          description:
            'Inclusive, neurodiversity-affirming environments for all',
          image: '/holistic/why-us/autism-friendly-figma.jpg',
          imageClass: 'image-autism',
          mobileImage: '/holistic/why-us/lifestyle-figma.jpg',
          mobileHidden: !1,
        },
        {
          id: 'community',
          title: 'Community-Driven',
          description:
            'Local, trusted, and deeply connected to the communities we serve',
          image: '/holistic/why-us/person-centred-figma.jpg',
          mobileImage: void 0,
          imageClass: 'image-person',
          mobileHidden: !1,
        },
      ],
      i = [0, 1, 2, 3, 4],
      n = (e, t) => ((e % t) + t) % t
    e.s([
      'WhyUs',
      0,
      function () {
        let e = (0, r.useRef)(null),
          l = (0, r.useRef)(null),
          s = (0, r.useRef)({ cycle: 0, points: [], alignment: 0, origin: 0 }),
          o = (0, r.useRef)(0),
          c = (0, r.useRef)(0),
          u = (0, r.useRef)(void 0),
          d = (0, r.useRef)(void 0),
          m = (0, r.useRef)(void 0),
          h = (0, r.useRef)(() => {}),
          f = (0, r.useRef)(() => {}),
          p = (0, r.useRef)(!1),
          g = (0, r.useRef)(null),
          [y, v] = (0, r.useState)(0),
          [w, b] = (0, r.useState)(1),
          x = (0, r.useCallback)(t => {
            let r = e.current,
              a = l.current,
              { alignment: i, cycle: c, origin: u } = s.current
            r &&
              a &&
              c &&
              ((o.current = t),
              (a.style.transform = `translate3d(${i - u - 2 * c - n(t, c)}px, 0, 0)`),
              (r.dataset.logicalPosition = String(t)))
          }, []),
          j = (0, r.useCallback)(e => {
            let { cycle: t, points: r } = s.current
            if (!t || !r.length) return o.current
            let a = n(e + 1, r.length)
            return Math.floor((e + 1) / r.length) * t + r[a]
          }, []),
          C = (0, r.useCallback)(e => {
            let { cycle: t, points: r } = s.current
            if (!t || !r.length) return c.current
            let a = Math.floor(e / t),
              i = c.current,
              n = 1 / 0
            for (let l = a - 1; l <= a + 1; l += 1)
              r.forEach((a, s) => {
                let o = l * r.length + s - 1,
                  c = Math.abs(l * t + a - e)
                c < n && ((i = o), (n = c))
              })
            return i
          }, []),
          M = (0, r.useCallback)(() => {
            ;(u.current && window.cancelAnimationFrame(u.current),
              (u.current = void 0),
              e.current?.removeAttribute('data-inertia'))
          }, []),
          S = (0, r.useCallback)(() => {
            ;((p.current = !0),
              d.current && window.clearTimeout(d.current),
              m.current && window.clearTimeout(m.current))
          }, []),
          I = (0, r.useCallback)(() => {
            ;(m.current && window.clearTimeout(m.current),
              (m.current = window.setTimeout(() => {
                ;((p.current = !1), f.current())
              }, 3200)))
          }, []),
          _ = (0, r.useCallback)(t => {
            ;((c.current = t),
              v(n(t, 4)),
              b(n(t + 1, a.length)),
              e.current?.setAttribute('data-logical-index', String(t)))
          }, []),
          T = (0, r.useCallback)(
            (t, r = o.current) => {
              let a = e.current,
                i = j(t)
              if (!a) return
              M()
              let n = i - r
              if (
                1 > Math.abs(n) ||
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ) {
                ;(x(i), _(t))
                return
              }
              a.dataset.inertia = 'true'
              let l = Math.max(140, Math.min(500, 0.35 * Math.abs(n))),
                s = performance.now(),
                c = e => {
                  let a = Math.min(1, (e - s) / l)
                  ;(x(r + n * (1 - (1 - a) ** 3)),
                    1 === a
                      ? (x(i), _(t), M(), I())
                      : (u.current = requestAnimationFrame(c)))
                }
              u.current = requestAnimationFrame(c)
            },
            [x, _, j, I, M]
          ),
          A = (0, r.useCallback)(() => {
            p.current ||
              window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
              (d.current && window.clearTimeout(d.current),
              (d.current = window.setTimeout(() => {
                ;((d.current = void 0),
                  p.current || h.current(c.current + 1),
                  f.current())
              }, 3200)))
          }, [])
        ;((0, r.useLayoutEffect)(() => {
          ;((h.current = T), (f.current = A))
        }, [T, A]),
          (0, r.useLayoutEffect)(() => {
            let t = e.current,
              r = l.current
            if (!t || !r) return
            let a = () => {
                r.style.transform = 'none'
                let e = [
                  ...r.querySelectorAll('[data-carousel-copy="2"]'),
                ].filter(e => e.offsetWidth > 0)
                if (!e.length) return
                let a = getComputedStyle(e[0]),
                  i = Number.parseFloat(a.marginLeft) || 0,
                  n =
                    e[0].offsetWidth +
                    i +
                    (Number.parseFloat(a.marginRight) || 0) +
                    (Number.parseFloat(getComputedStyle(r).gap) || 0),
                  l = e.map((e, t) => t * n)
                ;((s.current = {
                  cycle: n * e.length,
                  points: l,
                  origin: i,
                  alignment: window.matchMedia('(max-width: 767px)').matches
                    ? (t.clientWidth - e[0].offsetWidth) / 2
                    : 0,
                }),
                  x(j(c.current)))
              },
              i = new ResizeObserver(a)
            return (
              i.observe(t),
              a(),
              A(),
              () => {
                ;(i.disconnect(),
                  M(),
                  d.current && window.clearTimeout(d.current),
                  m.current && window.clearTimeout(m.current))
              }
            )
          }, [x, j, A, M]))
        let L = (e, t) => {
          let r = g.current
          if (!r || r.pointerId !== e.pointerId) return
          g.current = null
          let a = e.currentTarget
          if (
            (a.removeAttribute('data-dragging'),
            a.hasPointerCapture(e.pointerId) &&
              a.releasePointerCapture(e.pointerId),
            t && 'horizontal' === r.axis)
          ) {
            let e = Math.max(-4, Math.min(4, r.velocity))
            T(C(o.current + (Math.abs(e) >= 0.25 ? 260 * e : 0)), o.current)
          } else I()
        }
        return (0, t.jsxs)('section', {
          className: 'why-us',
          'data-visual-section': 'why-us',
          id: 'why-us',
          'aria-labelledby': 'why-us-title',
          children: [
            (0, t.jsxs)('header', {
              className: 'why-us-header',
              children: [
                (0, t.jsxs)('h1', {
                  id: 'why-us-title',
                  children: [
                    (0, t.jsx)('span', { children: 'What Makes ' }),
                    (0, t.jsx)('span', {
                      className: 'why-us-accent',
                      children: 'HolisticVN',
                    }),
                    (0, t.jsx)('span', { children: ' Different' }),
                  ],
                }),
                (0, t.jsx)('p', {
                  children:
                    "We're not just another care provider. We're a community of people who believe that everyone deserves to enjoy life, every single day",
                }),
              ],
            }),
            (0, t.jsxs)('div', {
              className: 'why-us-cards-shell',
              children: [
                (0, t.jsx)('div', {
                  className: 'why-us-cards-viewport',
                  ref: e,
                  role: 'region',
                  'aria-label': 'Why us cards',
                  tabIndex: 0,
                  ...{
                    onPointerDown: e => {
                      e.isPrimary &&
                        ('mouse' !== e.pointerType || 0 === e.button) &&
                        (M(),
                        S(),
                        (g.current = {
                          axis: null,
                          pointerId: e.pointerId,
                          position: o.current,
                          startX: e.clientX,
                          startY: e.clientY,
                          lastX: e.clientX,
                          lastTime: e.timeStamp,
                          velocity: 0,
                        }),
                        e.currentTarget.setPointerCapture(e.pointerId))
                    },
                    onPointerMove: e => {
                      let t = g.current
                      if (!t || t.pointerId !== e.pointerId) return
                      let r = e.clientX - t.startX,
                        a = e.clientY - t.startY
                      if (!t.axis) {
                        if (5 > Math.abs(r) && 5 > Math.abs(a)) return
                        ;((t.axis =
                          Math.abs(r) > Math.abs(a)
                            ? 'horizontal'
                            : 'vertical'),
                          'horizontal' === t.axis &&
                            (e.currentTarget.dataset.dragging = 'true'))
                      }
                      if ('horizontal' !== t.axis) return
                      let i = Math.max(1, e.timeStamp - t.lastTime)
                      ;((t.velocity = (t.lastX - e.clientX) / i),
                        (t.lastX = e.clientX),
                        (t.lastTime = e.timeStamp),
                        e.preventDefault(),
                        x(t.position - r))
                    },
                    onPointerUp: e => L(e, !0),
                    onPointerCancel: e => L(e, !0),
                    onLostPointerCapture: e => L(e, !1),
                  },
                  children: (0, t.jsx)('div', {
                    className: 'why-us-cards',
                    ref: l,
                    children: i.flatMap(e =>
                      a.map((r, a) =>
                        (0, t.jsxs)(
                          'article',
                          {
                            className: `why-us-card why-us-card--${r.id} ${r.mobileHidden ? 'mobile-hidden' : ''}`,
                            'data-carousel-copy': e,
                            'data-card-id': r.id,
                            'data-card-index': a,
                            'data-active': 2 === e && a === w ? 'true' : void 0,
                            'aria-hidden': 2 !== e || void 0,
                            children: [
                              (0, t.jsx)('div', {
                                className: 'why-us-card-image',
                                children: (0, t.jsxs)('picture', {
                                  children: [
                                    r.mobileImage
                                      ? (0, t.jsx)('source', {
                                          media: '(max-width: 767px)',
                                          srcSet: r.mobileImage,
                                        })
                                      : null,
                                    (0, t.jsx)('img', {
                                      className: r.imageClass,
                                      src: r.image,
                                      alt: '',
                                      draggable: !1,
                                    }),
                                  ],
                                }),
                              }),
                              (0, t.jsx)('div', {
                                className: 'why-us-card-overlay',
                              }),
                              (0, t.jsxs)('div', {
                                className: 'why-us-card-content',
                                children: [
                                  (0, t.jsx)('h2', { children: r.title }),
                                  (0, t.jsxs)('div', {
                                    className: 'why-us-card-copy',
                                    children: [
                                      (0, t.jsx)('img', {
                                        src: '/holistic/why-us/line.svg',
                                        alt: '',
                                      }),
                                      (0, t.jsx)('p', {
                                        children: r.description,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          },
                          `${e}-${r.id}`
                        )
                      )
                    ),
                  }),
                }),
                (0, t.jsx)('div', {
                  className: 'why-us-pagination',
                  'aria-label': `Cards position ${y + 1} of 4`,
                  children: Array.from({ length: 4 }, (e, r) =>
                    (0, t.jsx)(
                      'button',
                      {
                        type: 'button',
                        'aria-label': `Go to card group ${r + 1}`,
                        'aria-current': r === y ? 'true' : void 0,
                        onClick: () => {
                          ;(S(), T(c.current + r - n(c.current, 4)))
                        },
                        children: (0, t.jsx)('img', {
                          src:
                            r === y
                              ? '/holistic/why-us/dot-selected.svg'
                              : '/holistic/why-us/dot-default.svg',
                          alt: '',
                        }),
                      },
                      r
                    )
                  ),
                }),
              ],
            }),
          ],
        })
      },
    ])
  },
])
