module.exports = [
  56098,
  a => {
    a.v({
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
  39749,
  a => {
    'use strict'
    var b = a.i(93711),
      c = a.i(13227),
      d = a.i(56098)
    let e = [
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
    a.s(
      [
        'OurTeam',
        0,
        function () {
          let a = (0, c.useRef)(null),
            f = (0, c.useRef)([]),
            g = (0, c.useRef)(!1),
            [h, i] = (0, c.useState)(0),
            { isDragging: j, ...k } = (function ({
              onInteractionEnd: a,
              onInteractionStart: b,
            } = {}) {
              let d = (0, c.useRef)(null),
                e = (0, c.useRef)(void 0),
                f = (0, c.useRef)(null),
                [g, h] = (0, c.useState)(!1),
                i = (a, b) => {
                  ;(b
                    ? (a.dataset.dragging = 'true')
                    : a.removeAttribute('data-dragging'),
                    h(b))
                },
                j = (b = !1) => {
                  ;(e.current &&
                    (window.cancelAnimationFrame(e.current),
                    (e.current = void 0)),
                    f.current?.removeAttribute('data-inertia'),
                    (f.current = null),
                    b && a?.())
                },
                k = (b, c, g = !1) => {
                  if (d.current?.pointerId !== c) return
                  let h = d.current
                  if (((d.current = null), g && 'horizontal' === h.axis)) {
                    let a = Math.max(-4, Math.min(4, h.velocity))
                    ;(((a, b, c = a.scrollLeft) => {
                      ;((f.current = a),
                        (a.dataset.inertia = 'true'),
                        (a.scrollLeft = c))
                      let d = b - c
                      if (1 > Math.abs(d)) {
                        ;((a.scrollLeft = b), j(!0))
                        return
                      }
                      let g = Math.max(140, Math.min(500, 0.35 * Math.abs(d))),
                        h = performance.now(),
                        i = f => {
                          let k = Math.min(1, (f - h) / g)
                          if (
                            ((a.scrollLeft = c + d * (1 - (1 - k) ** 3)),
                            1 === k)
                          ) {
                            ;((a.scrollLeft = b), j(!0))
                            return
                          }
                          e.current = window.requestAnimationFrame(i)
                        }
                      e.current = window.requestAnimationFrame(i)
                    })(
                      b,
                      ((a, b) => {
                        let c,
                          d,
                          [e, ...f] =
                            ((c = a.scrollWidth - a.clientWidth),
                            (d =
                              Number.parseFloat(
                                getComputedStyle(a).scrollPaddingLeft
                              ) || 0),
                            [...a.querySelectorAll('[data-drag-snap]')]
                              .map(b =>
                                getComputedStyle(b).scrollSnapAlign.includes(
                                  'center'
                                )
                                  ? b.offsetLeft -
                                    (a.clientWidth - b.offsetWidth) / 2
                                  : b.offsetLeft - d
                              )
                              .filter(a => a >= 0 && a <= c))
                        return void 0 === e
                          ? a.scrollLeft
                          : f.reduce(
                              (a, c) =>
                                Math.abs(c - b) < Math.abs(a - b) ? c : a,
                              e
                            )
                      })(
                        b,
                        h.lastScrollLeft + (Math.abs(a) >= 0.25 ? 260 * a : 0)
                      ),
                      h.lastScrollLeft
                    ),
                      i(b, !1),
                      b.hasPointerCapture(c) && b.releasePointerCapture(c))
                    return
                  }
                  ;(i(b, !1),
                    b.hasPointerCapture(c) && b.releasePointerCapture(c),
                    a?.())
                }
              return (
                (0, c.useEffect)(
                  () => () => {
                    ;(e.current && window.cancelAnimationFrame(e.current),
                      f.current?.removeAttribute('data-inertia'),
                      f.current?.removeAttribute('data-settle-debug'))
                  },
                  []
                ),
                {
                  isDragging: g,
                  onPointerCancel: a => k(a.currentTarget, a.pointerId, !0),
                  onPointerDown: a => {
                    let c = a.currentTarget
                    a.isPrimary &&
                      ('mouse' !== a.pointerType || 0 === a.button) &&
                      !(c.scrollWidth <= c.clientWidth) &&
                      (j(),
                      (d.current = {
                        axis: null,
                        pointerId: a.pointerId,
                        startScrollLeft: c.scrollLeft,
                        startX: a.clientX,
                        startY: a.clientY,
                        lastTimestamp: a.timeStamp,
                        lastX: a.clientX,
                        lastScrollLeft: c.scrollLeft,
                        velocity: 0,
                      }),
                      c.setPointerCapture(a.pointerId),
                      b?.())
                  },
                  onPointerMove: a => {
                    let b = d.current
                    if (!b || b.pointerId !== a.pointerId) return
                    let c = a.clientX - b.startX,
                      e = a.clientY - b.startY
                    if (!b.axis) {
                      if (5 > Math.abs(c) && 5 > Math.abs(e)) return
                      ;((b.axis =
                        Math.abs(c) > Math.abs(e) ? 'horizontal' : 'vertical'),
                        'horizontal' === b.axis && i(a.currentTarget, !0))
                    }
                    if ('horizontal' !== b.axis) return
                    let f = Math.max(1, a.timeStamp - b.lastTimestamp)
                    ;((b.velocity = (b.lastX - a.clientX) / f),
                      (b.lastTimestamp = a.timeStamp),
                      (b.lastX = a.clientX),
                      a.preventDefault(),
                      (a.currentTarget.scrollLeft = b.startScrollLeft - c),
                      (b.lastScrollLeft = a.currentTarget.scrollLeft))
                  },
                  onPointerUp: a => k(a.currentTarget, a.pointerId, !0),
                }
              )
            })()
          return (
            (0, c.useLayoutEffect)(() => {
              if (!window.matchMedia('(max-width: 1023px)').matches) return
              let b = a.current,
                c = b?.querySelectorAll('[data-team-card]')[0]
              if (!b || !c) return
              let d = c.offsetLeft - (b.clientWidth - c.offsetWidth) / 2
              ;((g.current = !0),
                i(0),
                (b.scrollLeft = Math.max(
                  0,
                  Math.min(d, b.scrollWidth - b.clientWidth)
                )))
              let e = window.requestAnimationFrame(() => {
                let a = window.requestAnimationFrame(() => {
                  ;((g.current = !1), (f.current = []))
                })
                f.current = [a]
              })
              return (
                (f.current = [e]),
                () => {
                  ;((g.current = !1),
                    f.current.forEach(a => window.cancelAnimationFrame(a)),
                    (f.current = []))
                }
              )
            }, []),
            (0, b.jsxs)('section', {
              className: d.default.section,
              'data-visual-section': 'our-team',
              id: 'our-team',
              'aria-labelledby': 'our-team-title',
              children: [
                (0, b.jsxs)('header', {
                  className: d.default.header,
                  children: [
                    (0, b.jsxs)('h2', {
                      id: 'our-team-title',
                      children: [
                        (0, b.jsx)('span', { children: 'Meet the ' }),
                        (0, b.jsx)('span', {
                          className: d.default.accent,
                          children: 'Heart',
                        }),
                        (0, b.jsx)('span', {
                          className: d.default.mobileAccent,
                          children: ' of HolisticVN',
                        }),
                      ],
                    }),
                    (0, b.jsx)('p', {
                      children:
                        'Our team brings together expertise, warmth, and a genuine passion for making a difference in people’s lives',
                    }),
                  ],
                }),
                (0, b.jsxs)('div', {
                  className: d.default.cardsShell,
                  children: [
                    (0, b.jsx)('div', {
                      className: d.default.cardsViewport,
                      'data-visual-role': 'viewport',
                      ref: a,
                      role: 'region',
                      'aria-label': 'Our team',
                      'data-dragging': j ? 'true' : void 0,
                      ...k,
                      onScroll: a => {
                        var b
                        let c, d
                        g.current ||
                          ((c =
                            (b = a.currentTarget).scrollLeft +
                            b.clientWidth / 2),
                          i(
                            (d = [
                              ...b.querySelectorAll('[data-team-card]'),
                            ]).reduce(
                              (a, b, e) =>
                                Math.abs(b.offsetLeft + b.offsetWidth / 2 - c) <
                                Math.abs(
                                  d[a].offsetLeft + d[a].offsetWidth / 2 - c
                                )
                                  ? e
                                  : a,
                              0
                            )
                          ))
                      },
                      children: (0, b.jsx)('div', {
                        className: d.default.cards,
                        'data-visual-role': 'track',
                        children: e.map((a, c) =>
                          (0, b.jsxs)(
                            'article',
                            {
                              className: d.default.card,
                              'data-active': c === h ? 'true' : void 0,
                              'data-drag-snap': !0,
                              'data-team-card': !0,
                              'data-visual-role': 'card',
                              children: [
                                (0, b.jsx)('img', {
                                  'data-visual-role': 'image',
                                  src: a.image,
                                  alt: '',
                                  draggable: !1,
                                }),
                                (0, b.jsx)('h3', { children: a.title }),
                                (0, b.jsxs)('p', {
                                  children: [
                                    a.role,
                                    '.',
                                    (0, b.jsx)('br', {}),
                                    'Bằng cấp: ',
                                    a.qualifications,
                                    '.',
                                  ],
                                }),
                              ],
                            },
                            a.image
                          )
                        ),
                      }),
                    }),
                    (0, b.jsx)('div', {
                      className: d.default.pagination,
                      'aria-label': 'Team card position',
                      children: e.map((c, d) =>
                        (0, b.jsx)(
                          'button',
                          {
                            'aria-current': d === h ? 'true' : void 0,
                            'aria-label': `Show team card ${d + 1}`,
                            'data-visual-role': 'pagination-dot',
                            onClick: () => {
                              ;(i(d),
                                window.requestAnimationFrame(() => {
                                  let b = a.current,
                                    c =
                                      b?.querySelectorAll('[data-team-card]')[d]
                                  b &&
                                    c &&
                                    b.scrollTo({
                                      left:
                                        c.offsetLeft -
                                        (b.clientWidth - c.offsetWidth) / 2,
                                      behavior: 'smooth',
                                    })
                                }))
                            },
                            type: 'button',
                            children: (0, b.jsx)('img', {
                              src:
                                d === h
                                  ? '/holistic/our-team/dot-selected.svg'
                                  : '/holistic/our-team/dot-default.svg',
                              alt: '',
                            }),
                          },
                          c.image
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
      39749
    )
  },
  18535,
  a => {
    'use strict'
    var b = a.i(93711),
      c = a.i(13227)
    let d = [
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
      e = [0, 1, 2, 3, 4],
      f = (a, b) => ((a % b) + b) % b
    a.s([
      'WhyUs',
      0,
      function () {
        let a = (0, c.useRef)(null),
          g = (0, c.useRef)(null),
          h = (0, c.useRef)({ cycle: 0, points: [], alignment: 0, origin: 0 }),
          i = (0, c.useRef)(0),
          j = (0, c.useRef)(0),
          k = (0, c.useRef)(void 0),
          l = (0, c.useRef)(void 0),
          m = (0, c.useRef)(void 0),
          n = (0, c.useRef)(() => {}),
          o = (0, c.useRef)(() => {}),
          p = (0, c.useRef)(!1),
          q = (0, c.useRef)(null),
          [r, s] = (0, c.useState)(0),
          [t, u] = (0, c.useState)(1),
          v = (0, c.useCallback)(b => {
            let c = a.current,
              d = g.current,
              { alignment: e, cycle: j, origin: k } = h.current
            c &&
              d &&
              j &&
              ((i.current = b),
              (d.style.transform = `translate3d(${e - k - 2 * j - f(b, j)}px, 0, 0)`),
              (c.dataset.logicalPosition = String(b)))
          }, []),
          w = (0, c.useCallback)(a => {
            let { cycle: b, points: c } = h.current
            if (!b || !c.length) return i.current
            let d = f(a + 1, c.length)
            return Math.floor((a + 1) / c.length) * b + c[d]
          }, []),
          x = (0, c.useCallback)(a => {
            let { cycle: b, points: c } = h.current
            if (!b || !c.length) return j.current
            let d = Math.floor(a / b),
              e = j.current,
              f = 1 / 0
            for (let g = d - 1; g <= d + 1; g += 1)
              c.forEach((d, h) => {
                let i = g * c.length + h - 1,
                  j = Math.abs(g * b + d - a)
                j < f && ((e = i), (f = j))
              })
            return e
          }, []),
          y = (0, c.useCallback)(() => {
            ;(k.current && window.cancelAnimationFrame(k.current),
              (k.current = void 0),
              a.current?.removeAttribute('data-inertia'))
          }, []),
          z = (0, c.useCallback)(() => {
            ;((p.current = !0),
              l.current && window.clearTimeout(l.current),
              m.current && window.clearTimeout(m.current))
          }, []),
          A = (0, c.useCallback)(() => {
            ;(m.current && window.clearTimeout(m.current),
              (m.current = window.setTimeout(() => {
                ;((p.current = !1), o.current())
              }, 3200)))
          }, []),
          B = (0, c.useCallback)(b => {
            ;((j.current = b),
              s(f(b, 4)),
              u(f(b + 1, d.length)),
              a.current?.setAttribute('data-logical-index', String(b)))
          }, []),
          C = (0, c.useCallback)(
            (b, c = i.current) => {
              let d = a.current,
                e = w(b)
              if (!d) return
              y()
              let f = e - c
              if (
                1 > Math.abs(f) ||
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ) {
                ;(v(e), B(b))
                return
              }
              d.dataset.inertia = 'true'
              let g = Math.max(140, Math.min(500, 0.35 * Math.abs(f))),
                h = performance.now(),
                j = a => {
                  let d = Math.min(1, (a - h) / g)
                  ;(v(c + f * (1 - (1 - d) ** 3)),
                    1 === d
                      ? (v(e), B(b), y(), A())
                      : (k.current = requestAnimationFrame(j)))
                }
              k.current = requestAnimationFrame(j)
            },
            [v, B, w, A, y]
          ),
          D = (0, c.useCallback)(() => {
            p.current ||
              window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
              (l.current && window.clearTimeout(l.current),
              (l.current = window.setTimeout(() => {
                ;((l.current = void 0),
                  p.current || n.current(j.current + 1),
                  o.current())
              }, 3200)))
          }, [])
        ;((0, c.useLayoutEffect)(() => {
          ;((n.current = C), (o.current = D))
        }, [C, D]),
          (0, c.useLayoutEffect)(() => {
            let b = a.current,
              c = g.current
            if (!b || !c) return
            let d = () => {
                c.style.transform = 'none'
                let a = [
                  ...c.querySelectorAll('[data-carousel-copy="2"]'),
                ].filter(a => a.offsetWidth > 0)
                if (!a.length) return
                let d = getComputedStyle(a[0]),
                  e = Number.parseFloat(d.marginLeft) || 0,
                  f =
                    a[0].offsetWidth +
                    e +
                    (Number.parseFloat(d.marginRight) || 0) +
                    (Number.parseFloat(getComputedStyle(c).gap) || 0),
                  g = a.map((a, b) => b * f)
                ;((h.current = {
                  cycle: f * a.length,
                  points: g,
                  origin: e,
                  alignment: window.matchMedia('(max-width: 767px)').matches
                    ? (b.clientWidth - a[0].offsetWidth) / 2
                    : 0,
                }),
                  v(w(j.current)))
              },
              e = new ResizeObserver(d)
            return (
              e.observe(b),
              d(),
              D(),
              () => {
                ;(e.disconnect(),
                  y(),
                  l.current && window.clearTimeout(l.current),
                  m.current && window.clearTimeout(m.current))
              }
            )
          }, [v, w, D, y]))
        let E = (a, b) => {
          let c = q.current
          if (!c || c.pointerId !== a.pointerId) return
          q.current = null
          let d = a.currentTarget
          if (
            (d.removeAttribute('data-dragging'),
            d.hasPointerCapture(a.pointerId) &&
              d.releasePointerCapture(a.pointerId),
            b && 'horizontal' === c.axis)
          ) {
            let a = Math.max(-4, Math.min(4, c.velocity))
            C(x(i.current + (Math.abs(a) >= 0.25 ? 260 * a : 0)), i.current)
          } else A()
        }
        return (0, b.jsxs)('section', {
          className: 'why-us',
          'data-visual-section': 'why-us',
          id: 'why-us',
          'aria-labelledby': 'why-us-title',
          children: [
            (0, b.jsxs)('header', {
              className: 'why-us-header',
              children: [
                (0, b.jsxs)('h1', {
                  id: 'why-us-title',
                  children: [
                    (0, b.jsx)('span', { children: 'What Makes ' }),
                    (0, b.jsx)('span', {
                      className: 'why-us-accent',
                      children: 'HolisticVN',
                    }),
                    (0, b.jsx)('span', { children: ' Different' }),
                  ],
                }),
                (0, b.jsx)('p', {
                  children:
                    "We're not just another care provider. We're a community of people who believe that everyone deserves to enjoy life, every single day",
                }),
              ],
            }),
            (0, b.jsxs)('div', {
              className: 'why-us-cards-shell',
              children: [
                (0, b.jsx)('div', {
                  className: 'why-us-cards-viewport',
                  ref: a,
                  role: 'region',
                  'aria-label': 'Why us cards',
                  tabIndex: 0,
                  ...{
                    onPointerDown: a => {
                      a.isPrimary &&
                        ('mouse' !== a.pointerType || 0 === a.button) &&
                        (y(),
                        z(),
                        (q.current = {
                          axis: null,
                          pointerId: a.pointerId,
                          position: i.current,
                          startX: a.clientX,
                          startY: a.clientY,
                          lastX: a.clientX,
                          lastTime: a.timeStamp,
                          velocity: 0,
                        }),
                        a.currentTarget.setPointerCapture(a.pointerId))
                    },
                    onPointerMove: a => {
                      let b = q.current
                      if (!b || b.pointerId !== a.pointerId) return
                      let c = a.clientX - b.startX,
                        d = a.clientY - b.startY
                      if (!b.axis) {
                        if (5 > Math.abs(c) && 5 > Math.abs(d)) return
                        ;((b.axis =
                          Math.abs(c) > Math.abs(d)
                            ? 'horizontal'
                            : 'vertical'),
                          'horizontal' === b.axis &&
                            (a.currentTarget.dataset.dragging = 'true'))
                      }
                      if ('horizontal' !== b.axis) return
                      let e = Math.max(1, a.timeStamp - b.lastTime)
                      ;((b.velocity = (b.lastX - a.clientX) / e),
                        (b.lastX = a.clientX),
                        (b.lastTime = a.timeStamp),
                        a.preventDefault(),
                        v(b.position - c))
                    },
                    onPointerUp: a => E(a, !0),
                    onPointerCancel: a => E(a, !0),
                    onLostPointerCapture: a => E(a, !1),
                  },
                  children: (0, b.jsx)('div', {
                    className: 'why-us-cards',
                    ref: g,
                    children: e.flatMap(a =>
                      d.map((c, d) =>
                        (0, b.jsxs)(
                          'article',
                          {
                            className: `why-us-card why-us-card--${c.id} ${c.mobileHidden ? 'mobile-hidden' : ''}`,
                            'data-carousel-copy': a,
                            'data-card-id': c.id,
                            'data-card-index': d,
                            'data-active': 2 === a && d === t ? 'true' : void 0,
                            'aria-hidden': 2 !== a || void 0,
                            children: [
                              (0, b.jsx)('div', {
                                className: 'why-us-card-image',
                                children: (0, b.jsxs)('picture', {
                                  children: [
                                    c.mobileImage
                                      ? (0, b.jsx)('source', {
                                          media: '(max-width: 767px)',
                                          srcSet: c.mobileImage,
                                        })
                                      : null,
                                    (0, b.jsx)('img', {
                                      className: c.imageClass,
                                      src: c.image,
                                      alt: '',
                                      draggable: !1,
                                    }),
                                  ],
                                }),
                              }),
                              (0, b.jsx)('div', {
                                className: 'why-us-card-overlay',
                              }),
                              (0, b.jsxs)('div', {
                                className: 'why-us-card-content',
                                children: [
                                  (0, b.jsx)('h2', { children: c.title }),
                                  (0, b.jsxs)('div', {
                                    className: 'why-us-card-copy',
                                    children: [
                                      (0, b.jsx)('img', {
                                        src: '/holistic/why-us/line.svg',
                                        alt: '',
                                      }),
                                      (0, b.jsx)('p', {
                                        children: c.description,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          },
                          `${a}-${c.id}`
                        )
                      )
                    ),
                  }),
                }),
                (0, b.jsx)('div', {
                  className: 'why-us-pagination',
                  'aria-label': `Cards position ${r + 1} of 4`,
                  children: Array.from({ length: 4 }, (a, c) =>
                    (0, b.jsx)(
                      'button',
                      {
                        type: 'button',
                        'aria-label': `Go to card group ${c + 1}`,
                        'aria-current': c === r ? 'true' : void 0,
                        onClick: () => {
                          ;(z(), C(j.current + c - f(j.current, 4)))
                        },
                        children: (0, b.jsx)('img', {
                          src:
                            c === r
                              ? '/holistic/why-us/dot-selected.svg'
                              : '/holistic/why-us/dot-default.svg',
                          alt: '',
                        }),
                      },
                      c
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
]

//# sourceMappingURL=landingpage_components_home_1abibwl._.js.map
