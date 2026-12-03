var e = (e, t) => () => (
  t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)),
  t.exports
);
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var t = 0.95047,
  n = 1,
  r = 1.08883;
function i(e) {
  return ((e /= 255), e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4);
}
var a = (e) => (e > 0.008856 ? Math.cbrt(e) : 7.787 * e + 16 / 116);
function o(e, o, s) {
  let c = i(e),
    l = i(o),
    u = i(s),
    d = (0.4124 * c + 0.3576 * l + 0.1805 * u) / t,
    f = (0.2126 * c + 0.7152 * l + 0.0722 * u) / n,
    p = (0.0193 * c + 0.1192 * l + 0.9505 * u) / r,
    m = a(d),
    h = a(f),
    g = a(p);
  return [116 * h - 16, 500 * (m - h), 200 * (h - g)];
}
function s(e, t, n = 640) {
  let r = Math.min(1, n / Math.max(e, t));
  return {
    width: Math.max(1, Math.round(e * r)),
    height: Math.max(1, Math.round(t * r)),
  };
}
function c({ data: e, width: t, height: n }) {
  let r = t * n,
    i = new Uint8ClampedArray(r * 4),
    a = new Float32Array(r * 3);
  for (let t = 0; t < r; t++) {
    let n = e[t * 4 + 3] / 255,
      r = Math.round(e[t * 4] * n + 255 * (1 - n)),
      s = Math.round(e[t * 4 + 1] * n + 255 * (1 - n)),
      c = Math.round(e[t * 4 + 2] * n + 255 * (1 - n));
    ((i[t * 4] = r),
      (i[t * 4 + 1] = s),
      (i[t * 4 + 2] = c),
      (i[t * 4 + 3] = 255));
    let [l, u, d] = o(r, s, c);
    ((a[t * 3] = l), (a[t * 3 + 1] = u), (a[t * 3 + 2] = d));
  }
  return { width: t, height: n, rgb: i, lab: a };
}
var l = 2e4,
  u = 12,
  d = 2;
function f(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
var p = (e, t, n) => {
  let r = e[t] - n[0],
    i = e[t + 1] - n[1],
    a = e[t + 2] - n[2];
  return r * r + i * i + a * a;
};
function m(e, t, n = 1) {
  let { lab: r, rgb: i, width: a, height: o } = e,
    s = a * o,
    c = f(n),
    m = Math.max(1, Math.floor(s / l)),
    h = [];
  for (let e = 0; e < s; e += m) h.push(e);
  let g = h.length,
    _ = Math.min(t, g),
    v = [],
    y = h[Math.floor(c() * g)];
  v.push([r[y * 3], r[y * 3 + 1], r[y * 3 + 2]]);
  let b = new Float64Array(g).fill(1 / 0);
  for (; v.length < _;) {
    let e = v[v.length - 1],
      t = 0;
    for (let n = 0; n < g; n++) {
      let i = p(r, h[n] * 3, e);
      (i < b[n] && (b[n] = i), (t += b[n]));
    }
    if (t === 0) break;
    let n = c() * t,
      i = g - 1;
    for (let e = 0; e < g; e++)
      if (((n -= b[e]), n <= 0)) {
        i = e;
        break;
      }
    let a = h[i];
    v.push([r[a * 3], r[a * 3 + 1], r[a * 3 + 2]]);
  }
  let x = new Int32Array(g);
  for (let e = 0; e < u; e++) {
    for (let e = 0; e < g; e++) {
      let t = h[e] * 3,
        n = 0,
        i = 1 / 0;
      for (let e = 0; e < v.length; e++) {
        let a = p(r, t, v[e]);
        a < i && ((i = a), (n = e));
      }
      x[e] = n;
    }
    let e = v.map(() => [0, 0, 0, 0]);
    for (let t = 0; t < g; t++) {
      let n = h[t] * 3,
        i = x[t];
      ((e[i][0] += r[n]),
        (e[i][1] += r[n + 1]),
        (e[i][2] += r[n + 2]),
        e[i][3]++);
    }
    v = v.map((t, n) =>
      e[n][3] ? [e[n][0] / e[n][3], e[n][1] / e[n][3], e[n][2] / e[n][3]] : t,
    );
  }
  let S = [];
  for (let e of v)
    S.find((t) => Math.hypot(t[0] - e[0], t[1] - e[1], t[2] - e[2]) < d) ||
      S.push(e);
  S.sort((e, t) => e[0] - t[0]);
  let C = S.length,
    w = new Float64Array(C * 3);
  S.forEach((e, t) => {
    ((w[t * 3] = e[0]), (w[t * 3 + 1] = e[1]), (w[t * 3 + 2] = e[2]));
  });
  let T = new Uint16Array(s),
    E = new Float64Array(C),
    D = new Float64Array(C),
    O = new Float64Array(C),
    k = new Float64Array(C);
  for (let e = 0; e < s; e++) {
    let t = e * 3,
      n = r[t],
      a = r[t + 1],
      o = r[t + 2],
      s = 0,
      c = 1 / 0;
    for (let e = 0; e < C; e++) {
      let t = n - w[e * 3],
        r = a - w[e * 3 + 1],
        i = o - w[e * 3 + 2],
        l = t * t + r * r + i * i;
      l < c && ((c = l), (s = e));
    }
    ((T[e] = s),
      (E[s] += i[e * 4]),
      (D[s] += i[e * 4 + 1]),
      (O[s] += i[e * 4 + 2]),
      k[s]++);
  }
  let A = new Uint16Array(C),
    ee = [];
  for (let e = 0; e < C; e++)
    k[e] !== 0 &&
      (ee.push({
        id: ee.length + 1,
        rgb: [
          Math.round(E[e] / k[e]),
          Math.round(D[e] / k[e]),
          Math.round(O[e] / k[e]),
        ],
        lab: [S[e][0], S[e][1], S[e][2]],
      }),
      (A[e] = ee.length));
  let j = new Uint16Array(s);
  for (let e = 0; e < s; e++) j[e] = A[T[e]];
  return { palette: ee, labels: j };
}
function h(e, t, n = 1) {
  return m(e, t, n).palette;
}
function g(e, t) {
  let n = e.width * e.height,
    r = new Uint16Array(n),
    i = e.lab,
    a = t.map((e) => e.lab);
  for (let e = 0; e < n; e++) {
    let n = i[e * 3],
      o = i[e * 3 + 1],
      s = i[e * 3 + 2],
      c = 0,
      l = 1 / 0;
    for (let e = 0; e < a.length; e++) {
      let t = n - a[e][0],
        r = o - a[e][1],
        i = s - a[e][2],
        u = t * t + r * r + i * i;
      u < l && ((l = u), (c = e));
    }
    r[e] = t[c].id;
  }
  return r;
}
function _(e, t, n) {
  let r = new Uint16Array(e.length),
    i = new Map();
  for (let a = 0; a < n; a++)
    for (let o = 0; o < t; o++) {
      i.clear();
      for (let r = -1; r <= 1; r++)
        for (let s = -1; s <= 1; s++) {
          let c = o + s,
            l = a + r;
          if (c < 0 || l < 0 || c >= t || l >= n) continue;
          let u = e[l * t + c];
          i.set(u, (i.get(u) || 0) + 1);
        }
      let s = e[a * t + o],
        c = s,
        l = i.get(s) || 0;
      for (let [e, t] of i) t > l && ((l = t), (c = e));
      r[a * t + o] = c;
    }
  return r;
}
function v(e, t, n) {
  let r = new Int32Array(t * n).fill(-1),
    i = [],
    a = [],
    o = new Int32Array(t * n),
    s = 0;
  for (let c = 0; c < t * n; c++) {
    if (r[c] !== -1) continue;
    let l = e[c],
      u = 0,
      d = 0;
    for (o[u++] = c, r[c] = s; u > 0;) {
      let i = o[--u];
      d++;
      let a = i % t,
        c = (i - a) / t;
      (a > 0 &&
        r[i - 1] === -1 &&
        e[i - 1] === l &&
        ((r[i - 1] = s), (o[u++] = i - 1)),
        a < t - 1 &&
          r[i + 1] === -1 &&
          e[i + 1] === l &&
          ((r[i + 1] = s), (o[u++] = i + 1)),
        c > 0 &&
          r[i - t] === -1 &&
          e[i - t] === l &&
          ((r[i - t] = s), (o[u++] = i - t)),
        c < n - 1 &&
          r[i + t] === -1 &&
          e[i + t] === l &&
          ((r[i + t] = s), (o[u++] = i + t)));
    }
    (i.push(l), a.push(d), s++);
  }
  return { comp: r, compLabel: i, compArea: a, count: s };
}
function y(e, t, n, r, i, a, o) {
  let s = new Map(a.map((e) => [e.id, e.lab])),
    c = (e, t) => {
      let n = s.get(e),
        r = s.get(t),
        i = n[0] - r[0],
        a = n[1] - r[1],
        o = n[2] - r[2];
      return i * i + a * a + o * o;
    },
    l = n.map((e, t) => t),
    u = (e) => {
      for (; l[e] !== e;) ((l[e] = l[l[e]]), (e = l[e]));
      return e;
    },
    d = n.slice(),
    f = t.slice();
  for (let t = 0; t < 20; t++) {
    let t = [];
    for (let e = 0; e < l.length; e++) l[e] === e && d[e] < o && t.push(e);
    if (t.length === 0) break;
    let n = new Map(),
      a = (e, t) => {
        e !== t && (n.has(e) || n.set(e, new Set()), n.get(e).add(t));
      };
    for (let t = 0; t < i; t++)
      for (let n = 0; n < r; n++) {
        let o = u(e[t * r + n]);
        if (n + 1 < r) {
          let i = u(e[t * r + n + 1]);
          o !== i && (a(o, i), a(i, o));
        }
        if (t + 1 < i) {
          let i = u(e[(t + 1) * r + n]);
          o !== i && (a(o, i), a(i, o));
        }
      }
    t.sort((e, t) => d[e] - d[t]);
    let s = !1;
    for (let e of t) {
      let t = u(e);
      if (t !== e || d[t] >= o) continue;
      let r = n.get(t);
      if (!r || r.size === 0) continue;
      let i = -1,
        a = 1 / 0;
      for (let e of r) {
        let n = u(e);
        if (n === t) continue;
        let r = c(f[t], f[n]);
        r < a && ((a = r), (i = n));
      }
      i !== -1 && ((l[t] = i), (d[i] += d[t]), (s = !0));
    }
    if (!s) break;
  }
  return { find: u, label: f, area: d };
}
function b(e, t, n) {
  let { width: r, height: i } = e,
    { comp: a, compLabel: o, compArea: s } = v(_(g(e, t), r, i), r, i),
    { find: c, label: l, area: u } = y(a, o, s, r, i, t, n),
    d = new Map(),
    f = [],
    p = new Int32Array(r * i);
  for (let e = 0; e < r * i; e++) {
    let t = c(a[e]),
      n = d.get(t);
    (n === void 0 &&
      ((n = f.length),
      d.set(t, n),
      f.push({ id: n, paletteId: l[t], area: 0 })),
      (p[e] = n),
      f[n].area++);
  }
  return { width: r, height: i, regionOf: p, regions: f };
}
function x(e, t) {
  return e == null || t == null
    ? NaN
    : e < t
      ? -1
      : e > t
        ? 1
        : e >= t
          ? 0
          : NaN;
}
function S(e, t) {
  return e == null || t == null
    ? NaN
    : t < e
      ? -1
      : t > e
        ? 1
        : t >= e
          ? 0
          : NaN;
}
function C(e) {
  let t, n, r;
  e.length === 2
    ? ((t = e === x || e === S ? e : w), (n = e), (r = e))
    : ((t = x), (n = (t, n) => x(e(t), n)), (r = (t, n) => e(t) - n));
  function i(e, r, i = 0, a = e.length) {
    if (i < a) {
      if (t(r, r) !== 0) return a;
      do {
        let t = (i + a) >>> 1;
        n(e[t], r) < 0 ? (i = t + 1) : (a = t);
      } while (i < a);
    }
    return i;
  }
  function a(e, r, i = 0, a = e.length) {
    if (i < a) {
      if (t(r, r) !== 0) return a;
      do {
        let t = (i + a) >>> 1;
        n(e[t], r) <= 0 ? (i = t + 1) : (a = t);
      } while (i < a);
    }
    return i;
  }
  function o(e, t, n = 0, a = e.length) {
    let o = i(e, t, n, a - 1);
    return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
  }
  return { left: i, center: o, right: a };
}
function w() {
  return 0;
}
function T(e) {
  return e === null ? NaN : +e;
}
var E = C(x);
(E.right, E.left, C(T).center);
function D(e, t) {
  let n = 0;
  if (t === void 0) for (let t of e) t != null && (t = +t) >= t && ++n;
  else {
    let r = -1;
    for (let i of e) (i = t(i, ++r, e)) != null && (i = +i) >= i && ++n;
  }
  return n;
}
function O(e, t) {
  let n, r;
  if (t === void 0)
    for (let t of e)
      t != null &&
        (n === void 0
          ? t >= t && (n = r = t)
          : (n > t && (n = t), r < t && (r = t)));
  else {
    let i = -1;
    for (let a of e)
      (a = t(a, ++i, e)) != null &&
        (n === void 0
          ? a >= a && (n = r = a)
          : (n > a && (n = a), r < a && (r = a)));
  }
  return [n, r];
}
Array.prototype.slice;
var k = Math.sqrt(50),
  A = Math.sqrt(10),
  ee = Math.sqrt(2);
function j(e, t, n) {
  let r = (t - e) / Math.max(0, n),
    i = Math.floor(Math.log10(r)),
    a = r / 10 ** i,
    o = a >= k ? 10 : a >= A ? 5 : a >= ee ? 2 : 1,
    s,
    c,
    l;
  return (
    i < 0
      ? ((l = 10 ** -i / o),
        (s = Math.round(e * l)),
        (c = Math.round(t * l)),
        s / l < e && ++s,
        c / l > t && --c,
        (l = -l))
      : ((l = 10 ** i * o),
        (s = Math.round(e / l)),
        (c = Math.round(t / l)),
        s * l < e && ++s,
        c * l > t && --c),
    c < s && 0.5 <= n && n < 2 ? j(e, t, n * 2) : [s, c, l]
  );
}
function te(e, t, n) {
  if (((t = +t), (e = +e), (n = +n), !(n > 0))) return [];
  if (e === t) return [e];
  let r = t < e,
    [i, a, o] = r ? j(t, e, n) : j(e, t, n);
  if (!(a >= i)) return [];
  let s = a - i + 1,
    c = Array(s);
  if (r) {
    if (o < 0) for (let e = 0; e < s; ++e) c[e] = (a - e) / -o;
    else for (let e = 0; e < s; ++e) c[e] = (a - e) * o;
  } else if (o < 0) for (let e = 0; e < s; ++e) c[e] = (i + e) / -o;
  else for (let e = 0; e < s; ++e) c[e] = (i + e) * o;
  return c;
}
function ne(e, t, n) {
  return ((t = +t), (e = +e), (n = +n), j(e, t, n)[2]);
}
function re(e, t, n) {
  let r;
  for (;;) {
    let i = ne(e, t, n);
    if (i === r || i === 0 || !isFinite(i)) return [e, t];
    if (i > 0) {
      let n = Math.ceil(e / i),
        r = Math.floor(t / i);
      ((e = (n - (n * i > e)) * i), (t = (r + (r * i < t)) * i));
    } else if (i < 0) {
      let n = -i,
        r = Math.ceil(e * n),
        a = Math.floor(t * n);
      ((e = (r - (r / n > e)) / n), (t = (a + (a / n < t)) / n));
    }
    r = i;
  }
}
function ie(e) {
  return Math.max(1, Math.ceil(Math.log(D(e)) / Math.LN2) + 1);
}
var ae = Array.prototype.slice;
function oe(e, t) {
  return e - t;
}
function se(e) {
  for (
    var t = 0, n = e.length, r = e[n - 1][1] * e[0][0] - e[n - 1][0] * e[0][1];
    ++t < n;
  )
    r += e[t - 1][1] * e[t][0] - e[t - 1][0] * e[t][1];
  return r;
}
var ce = (e) => () => e;
function le(e, t) {
  for (var n = -1, r = t.length, i; ++n < r;) if ((i = ue(e, t[n]))) return i;
  return 0;
}
function ue(e, t) {
  for (
    var n = t[0], r = t[1], i = -1, a = 0, o = e.length, s = o - 1;
    a < o;
    s = a++
  ) {
    var c = e[a],
      l = c[0],
      u = c[1],
      d = e[s],
      f = d[0],
      p = d[1];
    if (de(c, d, t)) return 0;
    u > r != p > r && n < ((f - l) * (r - u)) / (p - u) + l && (i = -i);
  }
  return i;
}
function de(e, t, n) {
  var r;
  return fe(e, t, n) && pe(e[(r = +(e[0] === t[0]))], n[r], t[r]);
}
function fe(e, t, n) {
  return (t[0] - e[0]) * (n[1] - e[1]) === (n[0] - e[0]) * (t[1] - e[1]);
}
function pe(e, t, n) {
  return (e <= t && t <= n) || (n <= t && t <= e);
}
function me() {}
var M = [
  [],
  [
    [
      [1, 1.5],
      [0.5, 1],
    ],
  ],
  [
    [
      [1.5, 1],
      [1, 1.5],
    ],
  ],
  [
    [
      [1.5, 1],
      [0.5, 1],
    ],
  ],
  [
    [
      [1, 0.5],
      [1.5, 1],
    ],
  ],
  [
    [
      [1, 1.5],
      [0.5, 1],
    ],
    [
      [1, 0.5],
      [1.5, 1],
    ],
  ],
  [
    [
      [1, 0.5],
      [1, 1.5],
    ],
  ],
  [
    [
      [1, 0.5],
      [0.5, 1],
    ],
  ],
  [
    [
      [0.5, 1],
      [1, 0.5],
    ],
  ],
  [
    [
      [1, 1.5],
      [1, 0.5],
    ],
  ],
  [
    [
      [0.5, 1],
      [1, 0.5],
    ],
    [
      [1.5, 1],
      [1, 1.5],
    ],
  ],
  [
    [
      [1.5, 1],
      [1, 0.5],
    ],
  ],
  [
    [
      [0.5, 1],
      [1.5, 1],
    ],
  ],
  [
    [
      [1, 1.5],
      [1.5, 1],
    ],
  ],
  [
    [
      [0.5, 1],
      [1, 1.5],
    ],
  ],
  [],
];
function he() {
  var e = 1,
    t = 1,
    n = ie,
    r = c;
  function i(e) {
    var t = n(e);
    if (Array.isArray(t)) t = t.slice().sort(oe);
    else {
      let n = O(e, ge);
      for (t = te(...re(n[0], n[1], t), t); t[t.length - 1] >= n[1];) t.pop();
      for (; t[1] < n[0];) t.shift();
    }
    return t.map((t) => a(e, t));
  }
  function a(e, t) {
    let n = t == null ? NaN : +t;
    if (isNaN(n)) throw Error(`invalid value: ${t}`);
    var i = [],
      a = [];
    return (
      o(e, n, function (t) {
        (r(t, e, n), se(t) > 0 ? i.push([t]) : a.push(t));
      }),
      a.forEach(function (e) {
        for (var t = 0, n = i.length, r; t < n; ++t)
          if (le((r = i[t])[0], e) !== -1) {
            r.push(e);
            return;
          }
      }),
      { type: `MultiPolygon`, value: t, coordinates: i }
    );
  }
  function o(n, r, i) {
    var a = [],
      o = [],
      c = (l = -1),
      l,
      u,
      d = _e(n[0], r),
      f,
      p;
    for (M[d << 1].forEach(m); ++c < e - 1;)
      ((u = d), (d = _e(n[c + 1], r)), M[u | (d << 1)].forEach(m));
    for (M[d | 0].forEach(m); ++l < t - 1;) {
      for (
        c = -1,
          d = _e(n[l * e + e], r),
          f = _e(n[l * e], r),
          M[(d << 1) | (f << 2)].forEach(m);
        ++c < e - 1;
      )
        ((u = d),
          (d = _e(n[l * e + e + c + 1], r)),
          (p = f),
          (f = _e(n[l * e + c + 1], r)),
          M[u | (d << 1) | (f << 2) | (p << 3)].forEach(m));
      M[d | (f << 3)].forEach(m);
    }
    for (c = -1, f = n[l * e] >= r, M[f << 2].forEach(m); ++c < e - 1;)
      ((p = f),
        (f = _e(n[l * e + c + 1], r)),
        M[(f << 2) | (p << 3)].forEach(m));
    M[f << 3].forEach(m);
    function m(e) {
      var t = [e[0][0] + c, e[0][1] + l],
        n = [e[1][0] + c, e[1][1] + l],
        r = s(t),
        u = s(n),
        d,
        f;
      (d = o[r])
        ? (f = a[u])
          ? (delete o[d.end],
            delete a[f.start],
            d === f
              ? (d.ring.push(n), i(d.ring))
              : (a[d.start] = o[f.end] =
                  { start: d.start, end: f.end, ring: d.ring.concat(f.ring) }))
          : (delete o[d.end], d.ring.push(n), (o[(d.end = u)] = d))
        : (d = a[u])
          ? (f = o[r])
            ? (delete a[d.start],
              delete o[f.end],
              d === f
                ? (d.ring.push(n), i(d.ring))
                : (a[f.start] = o[d.end] =
                    {
                      start: f.start,
                      end: d.end,
                      ring: f.ring.concat(d.ring),
                    }))
            : (delete a[d.start], d.ring.unshift(t), (a[(d.start = r)] = d))
          : (a[r] = o[u] = { start: r, end: u, ring: [t, n] });
    }
  }
  function s(t) {
    return t[0] * 2 + t[1] * (e + 1) * 4;
  }
  function c(n, r, i) {
    n.forEach(function (n) {
      var a = n[0],
        o = n[1],
        s = a | 0,
        c = o | 0,
        l = ve(r[c * e + s]);
      (a > 0 && a < e && s === a && (n[0] = ye(a, ve(r[c * e + s - 1]), l, i)),
        o > 0 &&
          o < t &&
          c === o &&
          (n[1] = ye(o, ve(r[(c - 1) * e + s]), l, i)));
    });
  }
  return (
    (i.contour = a),
    (i.size = function (n) {
      if (!arguments.length) return [e, t];
      var r = Math.floor(n[0]),
        a = Math.floor(n[1]);
      if (!(r >= 0 && a >= 0)) throw Error(`invalid size`);
      return ((e = r), (t = a), i);
    }),
    (i.thresholds = function (e) {
      return arguments.length
        ? ((n =
            typeof e == `function` ? e : ce(Array.isArray(e) ? ae.call(e) : e)),
          i)
        : n;
    }),
    (i.smooth = function (e) {
      return arguments.length ? ((r = e ? c : me), i) : r === c;
    }),
    i
  );
}
function ge(e) {
  return isFinite(e) ? e : NaN;
}
function _e(e, t) {
  return e != null && +e >= t;
}
function ve(e) {
  return e == null || isNaN((e = +e)) ? -1 / 0 : e;
}
function ye(e, t, n, r) {
  let i = r - t,
    a = n - t,
    o = isFinite(i) || isFinite(a) ? i / a : Math.sign(i) / Math.sign(a);
  return isNaN(o) ? e : e + o - 0.5;
}
var be = class {
  constructor(e = [], t = (e, t) => (e < t ? -1 : +(e > t))) {
    if (
      ((this.data = e),
      (this.length = this.data.length),
      (this.compare = t),
      this.length > 0)
    )
      for (let e = (this.length >> 1) - 1; e >= 0; e--) this._down(e);
  }
  push(e) {
    (this.data.push(e), this._up(this.length++));
  }
  pop() {
    if (this.length === 0) return;
    let e = this.data[0],
      t = this.data.pop();
    return (--this.length > 0 && ((this.data[0] = t), this._down(0)), e);
  }
  peek() {
    return this.data[0];
  }
  _up(e) {
    let { data: t, compare: n } = this,
      r = t[e];
    for (; e > 0;) {
      let i = (e - 1) >> 1,
        a = t[i];
      if (n(r, a) >= 0) break;
      ((t[e] = a), (e = i));
    }
    t[e] = r;
  }
  _down(e) {
    let { data: t, compare: n } = this,
      r = this.length >> 1,
      i = t[e];
    for (; e < r;) {
      let r = (e << 1) + 1,
        a = r + 1;
      if ((a < this.length && n(t[a], t[r]) < 0 && (r = a), n(t[r], i) >= 0))
        break;
      ((t[e] = t[r]), (e = r));
    }
    t[e] = i;
  }
};
function xe(e, t = 1, n = !1) {
  let r = 1 / 0,
    i = 1 / 0,
    a = -1 / 0,
    o = -1 / 0;
  for (let [t, n] of e[0])
    (t < r && (r = t), n < i && (i = n), t > a && (a = t), n > o && (o = n));
  let s = a - r,
    c = o - i,
    l = Math.max(t, Math.min(s, c));
  if (l === t) {
    let e = [r, i];
    return ((e.distance = 0), e);
  }
  let u = 0;
  for (let t of e) u += t.length;
  let d = new Float64Array(u * 2),
    f = [],
    p = 0;
  for (let t of e) {
    for (let e = 0; e < t.length; e++) ((d[p++] = t[e][0]), (d[p++] = t[e][1]));
    f.push(p);
  }
  let m = we(d, f),
    h = new be([], (e, t) => t.max - e.max),
    g = Te(d, f, m),
    _ = new Se(r + s / 2, i + c / 2, 0, d, f, m, -1 / 0, null);
  _.d > g.d && (g = _);
  let v = 2;
  function y(e, r, i, a) {
    let o = g.d - Math.max(0, i * Math.SQRT2 - t),
      s = new Se(e, r, i, d, f, m, o, a);
    (v++,
      s.max > g.d + t && h.push(s),
      s.d > g.d &&
        ((g = s),
        n &&
          console.log(
            `found best ${Math.round(1e4 * s.d) / 1e4} after ${v} probes`,
          )));
  }
  let b = l / 2;
  for (let e = r; e < a; e += l)
    for (let t = i; t < o; t += l) y(e + b, t + b, b, null);
  for (; h.length;) {
    let e = h.pop();
    if (e.max - g.d <= t) break;
    ((b = e.h / 2),
      y(e.x - b, e.y - b, b, e),
      y(e.x + b, e.y - b, b, e),
      y(e.x - b, e.y + b, b, e),
      y(e.x + b, e.y + b, b, e));
  }
  n && console.log(`num probes: ${v}\nbest distance: ${g.d}`);
  let x = [g.x, g.y];
  return ((x.distance = g.d), x);
}
function Se(e, t, n, r, i, a, o, s) {
  ((this.x = e),
    (this.y = t),
    (this.h = n),
    (this.nsx1 = 0),
    (this.nsy1 = 0),
    (this.nsx2 = 0),
    (this.nsy2 = 0),
    (this.d = Ce(this, r, i, a, o, s)),
    (this.max = this.d + n * Math.SQRT2));
}
function Ce(e, t, n, r, i, a) {
  let o = e.x,
    s = e.y,
    c = !1,
    l = 1 / 0,
    u = i > 0 ? i * i : -1;
  if (
    a !== null &&
    ((e.nsx1 = a.nsx1),
    (e.nsy1 = a.nsy1),
    (e.nsx2 = a.nsx2),
    (e.nsy2 = a.nsy2),
    (l = Ee(o, s, a.nsx1, a.nsy1, a.nsx2, a.nsy2)),
    l <= u)
  )
    return i;
  let d = n.length,
    f = 0,
    p = 0;
  for (let a = 0; a < d; a++) {
    let d = n[a],
      m = t[d - 2],
      h = t[d - 1];
    for (let n = p; n < d; n += 64, f += 4) {
      let a = n + 64;
      a > d && (a = d);
      let p = r[f],
        g = r[f + 1],
        _ = r[f + 2],
        v = r[f + 3],
        y = o < p ? p - o : o > _ ? o - _ : 0,
        b = s < g ? g - s : s > v ? s - v : 0,
        x = y * y + b * b >= l,
        S = s < g || s >= v || o > _;
      if (x && S) ((m = t[a - 2]), (h = t[a - 1]));
      else
        for (let r = n; r < a; r += 2) {
          let n = t[r],
            a = t[r + 1];
          if (
            (!S &&
              a > s != h > s &&
              o < ((m - n) * (s - a)) / (h - a) + n &&
              (c = !c),
            !x)
          ) {
            let t = Ee(o, s, n, a, m, h);
            if (
              t < l &&
              ((l = t),
              (e.nsx1 = n),
              (e.nsy1 = a),
              (e.nsx2 = m),
              (e.nsy2 = h),
              l <= u)
            )
              return i;
          }
          ((m = n), (h = a));
        }
    }
    p = d;
  }
  return l === 0 ? 0 : (c ? 1 : -1) * Math.sqrt(l);
}
function we(e, t) {
  let n = 0,
    r = 0;
  for (let e = 0; e < t.length; e++)
    ((n += Math.ceil((t[e] - r) / 64)), (r = t[e]));
  let i = new Float64Array(n * 4),
    a = 0;
  r = 0;
  for (let n = 0; n < t.length; n++) {
    let o = t[n];
    for (let t = r; t < o; t += 64, a += 4) {
      let n = t + 64 < o ? t + 64 : o,
        s = t === r ? o - 2 : t - 2,
        c = e[s],
        l = e[s + 1],
        u = c,
        d = l;
      for (let r = t; r < n; r += 2) {
        let t = e[r],
          n = e[r + 1];
        (t < c ? (c = t) : t > u && (u = t),
          n < l ? (l = n) : n > d && (d = n));
      }
      ((i[a] = c), (i[a + 1] = l), (i[a + 2] = u), (i[a + 3] = d));
    }
    r = o;
  }
  return i;
}
function Te(e, t, n) {
  let r = 0,
    i = 0,
    a = 0,
    o = t[0];
  for (let t = 0, n = o - 2; t < o; n = t, t += 2) {
    let o = e[t],
      s = e[t + 1],
      c = e[n],
      l = e[n + 1],
      u = o * l - c * s;
    ((i += (o + c) * u), (a += (s + l) * u), (r += u * 3));
  }
  let s = new Se(i / r, a / r, 0, e, t, n, -1 / 0, null);
  return r === 0 || s.d < 0 ? new Se(e[0], e[1], 0, e, t, n, -1 / 0, null) : s;
}
function Ee(e, t, n, r, i, a) {
  let o = i - n,
    s = a - r;
  if (o !== 0 || s !== 0) {
    let c = ((e - n) * o + (t - r) * s) / (o * o + s * s);
    c > 1 ? ((n = i), (r = a)) : c > 0 && ((n += o * c), (r += s * c));
  }
  return ((o = e - n), (s = t - r), o * o + s * s);
}
var De = (e) => {
  let t = 0;
  for (let n = 0, r = e.length - 1; n < e.length; r = n++)
    t += (e[r][0] + e[n][0]) * (e[r][1] - e[n][1]);
  return Math.abs(t / 2);
};
function Oe(e, t = 4) {
  let { width: n, height: r, regionOf: i, regions: a } = e,
    o = a.map(() => ({ x0: 1 / 0, y0: 1 / 0, x1: -1, y1: -1 }));
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) {
      let r = o[i[e * n + t]];
      (t < r.x0 && (r.x0 = t),
        t > r.x1 && (r.x1 = t),
        e < r.y0 && (r.y0 = e),
        e > r.y1 && (r.y1 = e));
    }
  return a.map((e, r) => {
    let a = o[r],
      s = a.x1 - a.x0 + 3,
      c = a.y1 - a.y0 + 3,
      l = new Float64Array(s * c);
    for (let e = a.y0; e <= a.y1; e++)
      for (let t = a.x0; t <= a.x1; t++)
        i[e * n + t] === r && (l[(e - a.y0 + 1) * s + (t - a.x0 + 1)] = 1);
    let u = he().size([s, c]).smooth(!0).thresholds([0.5])(l),
      d = (u[0] ? u[0].coordinates : []).map((e) =>
        e.map((e) => e.map(([e, t]) => [e + a.x0 - 1, t + a.y0 - 1])),
      ),
      f = null;
    if (d.length) {
      let e = d[0],
        n = -1;
      for (let t of d) {
        let r = De(t[0]);
        r > n && ((n = r), (e = t));
      }
      let r = xe(e, 0.5);
      r.distance >= t && (f = { x: r[0], y: r[1], r: r.distance });
    }
    return { regionId: r, paletteId: e.paletteId, polygons: d, label: f };
  });
}
function ke(e, t, n) {
  let r = h(e, t),
    i = b(e, r, n);
  return { palette: r, map: i, shapes: Oe(i, 4) };
}
var Ae = e((e, t, n) => {
    var r;
    (function (n, i) {
      typeof e == `object` && t !== void 0
        ? i(e)
        : typeof r == `function` && r.amd
          ? r([`exports`], i)
          : ((n ||= self), i((n.spectral = {})));
    })(n, function (e) {
      let t = 2.4;
      class n {
        constructor(...e) {
          e.length === 1 &&
            (typeof e[0] == `string` &&
              ((this.sRGB = T(e[0]).slice(0, 3)),
              (this.lRGB = p(this.sRGB)),
              (this.R = C(this.lRGB)),
              (this.XYZ = S(this.R))),
            Array.isArray(e[0]) &&
              (e[0].length === 38
                ? ((this.R = e[0]),
                  (this.XYZ = S(this.R)),
                  (this.lRGB = h(this.XYZ)),
                  (this.sRGB = m(this.lRGB)))
                : ((this.sRGB = e[0]),
                  (this.lRGB = p(this.sRGB)),
                  (this.R = C(this.lRGB)),
                  (this.XYZ = S(this.R)))));
        }
        get OKLab() {
          return (this._OKLab ??= v(this.XYZ));
        }
        get OKLCh() {
          return (this._OKLCh ??= b(this.OKLab));
        }
        get KS() {
          return (this._KS ??= this.R.map((e) => o(e)));
        }
        get luminance() {
          return (this._luminance ??= Math.max(2 ** -52, this.XYZ[1]));
        }
        get tintingStrength() {
          return (this._tintingStrength ??= 1);
        }
        set tintingStrength(e) {
          this._tintingStrength = e;
        }
        inGamut = ({ epsilon: e = 0 } = {}) => r(this.lRGB, e);
        toGamut = ({ method: e = `map` } = {}) => {
          switch (e.toLowerCase()) {
            case `clip`:
              return new n(this.sRGB.map((e) => w.clamp(e, 0, 255)));
            case `map`:
              return a(this);
            default:
              throw TypeError(`Unknown method: '${e}'`);
          }
        };
        toString = ({ format: e = `hex`, method: t = `map` } = {}) => {
          let n;
          if (this.inGamut()) n = this.sRGB;
          else
            switch (t.toLowerCase()) {
              case `clip`:
                n = this.sRGB.map((e) => w.clamp(e, 0, 255));
                break;
              case `map`:
                n = a(this).sRGB;
                break;
              default:
                throw TypeError(`Unknown method: '${t}'`);
            }
          switch (e.toLowerCase()) {
            case `hex`:
              return `#${n
                .map((e) => e.toString(16).padStart(2, `0`))
                .join(``)
                .toUpperCase()}`;
            case `rgb`:
              return `rgb(${n.join(`, `)})`;
            default:
              throw TypeError(`Unknown format: '${e}'`);
          }
        };
      }
      let r = (e, { epsilon: t = 0 } = {}) =>
          e.every((e) => e >= -t && e <= 1 + t),
        i = (e, t) => {
          let [n, r, i] = e,
            [a, o, s] = t;
          return ((n - a) ** 2 + (r - o) ** 2 + (i - s) ** 2) ** 0.5;
        },
        a = (e, { jnd: t = 0.03, e: a = 1e-4 } = {}) => {
          let o = e.OKLCh[0];
          if (o >= 1) return new n([255, 255, 255]);
          if (o <= 0) return new n([0, 0, 0]);
          if (r(e.lRGB)) return e;
          let s = e.OKLCh[2],
            c = 0,
            l = e.OKLCh[1],
            u = !0,
            d = e.lRGB,
            f = _(d.map((e) => w.clamp(e))),
            p = i(f, _(d));
          if (p < t) return new n(m(h(y(f))));
          for (; l - c > a;) {
            let e = (c + l) / 2,
              n = x([o, e, s]),
              m = y(n);
            if (((d = h(m)), u && r(d))) c = e;
            else if (
              ((f = _(d.map((e) => w.clamp(e)))), (p = i(f, n)), p < t)
            ) {
              if (t - p < a) break;
              ((u = !1), (c = e));
            } else l = e;
          }
          return new n(m(h(y(f))));
        },
        o = (e) => (1 - e) ** 2 / (2 * e),
        s = (e) => 1 + e - (e ** 2 + 2 * e) ** 0.5,
        c = (...e) => {
          let t = Array(38);
          for (let n = 0; n < 38; n++) {
            let r = 0,
              i = 0;
            for (let [t, a] of e) {
              let e = a ** 2 * t.tintingStrength ** 2 * t.luminance;
              ((i += e), (r += t.KS[n] * e));
            }
            t[n] = s(r / i);
          }
          return new n(t);
        },
        l = (e, t, n) => {
          let r = Array(n);
          for (let i = 0; i < n; i++) r[i] = c([e, n - 1 - i], [t, i]);
          return r;
        },
        u = (e, ...t) => {
          let n = null,
            r = null;
          for (let [i, a] of t)
            (a <= e && (!n || a > n[1]) && (n = [i, a]),
              a >= e && (!r || a < r[1]) && (r = [i, a]));
          if (!n) return r[0];
          if (!r || n[1] === r[1]) return n[0];
          let i = (e - n[1]) / (r[1] - n[1]);
          return c([n[0], 1 - i], [r[0], i]);
        },
        d = (e) => (e > 0.04045 ? ((e + 0.055) / 1.055) ** t : e / 12.92),
        f = (e) => (e > 0.0031308 ? 1.055 * e ** (1 / t) - 0.055 : e * 12.92),
        p = (e) => e.map((e) => d(e / 255)),
        m = (e) => e.map((e) => Math.round(f(e) * 255)),
        h = (e) => w.mulMatVec(O.XYZ_RGB, e),
        g = (e) => w.mulMatVec(O.RGB_XYZ, e),
        _ = (e) => v(g(e)),
        v = (e) => {
          let t = w.mulMatVec(O.XYZ_LMS, e).map((e) => Math.cbrt(e));
          return w.mulMatVec(O.LMS_LAB, t);
        },
        y = (e) => {
          let t = w.mulMatVec(O.LAB_LMS, e).map((e) => e ** 3);
          return w.mulMatVec(O.LMS_XYZ, t);
        },
        b = (e) => {
          let [t, n, r] = e,
            i = (n * n + r * r) ** 0.5,
            a = (Math.atan2(r, n) * 180) / Math.PI;
          return [t, i, a >= 0 ? a : a + 360];
        },
        x = (e) => {
          let [t, n, r] = e;
          return [
            t,
            n * Math.cos((r * Math.PI) / 180),
            n * Math.sin((r * Math.PI) / 180),
          ];
        },
        S = (e) => w.mulMatVec(D.CMF, e),
        C = (e) => {
          let t = Math.min(...e);
          e = [e[0] - t, e[1] - t, e[2] - t];
          let n = Math.min(e[1], e[2]),
            r = Math.min(e[0], e[2]),
            i = Math.min(e[0], e[1]),
            a = Math.max(0, Math.min(e[0] - e[2], e[0] - e[1])),
            o = Math.max(0, Math.min(e[1] - e[2], e[1] - e[0])),
            s = Math.max(0, Math.min(e[2] - e[1], e[2] - e[0])),
            c = Array(38);
          for (let e = 0; e < 38; e++)
            c[e] = Math.max(
              2 ** -52,
              t * E.W[e] +
                n * E.C[e] +
                r * E.M[e] +
                i * E.Y[e] +
                a * E.R[e] +
                o * E.G[e] +
                s * E.B[e],
            );
          return c;
        },
        w = {
          lerp: (e, t, n) => e + (t - e) * n,
          clamp: (e, t = 0, n = 1) => Math.min(Math.max(e, t), n),
          dot: (e, t) => e.reduce((e, n, r) => e + n * t[r], 0),
          mulMatVec: (e, t) => e.map((e) => w.dot(e, t)),
        },
        T = (e) =>
          e[0] === `#`
            ? ((e =
                e.length === 4
                  ? e.replace(/./g, (e) => e + e).slice(1)
                  : e.slice(1)),
              [
                parseInt(e.substring(0, 2), 16),
                parseInt(e.substring(2, 4), 16),
                parseInt(e.substring(4, 6), 16),
                e.length === 8 ? parseInt(e.substring(6, 8), 16) / 255 : 1,
              ])
            : e.startsWith(`rgb`)
              ? e
                  .slice(e.indexOf(`(`) + 1, -1)
                  .split(`,`)
                  .map((e, t) =>
                    t < 3 && e.includes(`%`)
                      ? Math.round(parseFloat(e) * 2.55)
                      : parseFloat(e),
                  )
              : NaN,
        E = Object.freeze({
          W: [
            1.00116072718764, 1.00116065159728, 1.00116031922747,
            1.00115867270789, 1.00115259844552, 1.00113252528998,
            1.00108500663327, 1.00099687889453, 1.00086525152274,
            1.0006962900094, 1.00050496114888, 1.00030808187992,
            1.00011966602013, 0.999952765968407, 0.999821836899297,
            0.999738609557593, 0.999709551639612, 0.999731930210627,
            0.999799436346195, 0.999900330316671, 1.00002040652611,
            1.00014478793658, 1.00025997903412, 1.00035579697089,
            1.00042753780269, 1.00047623344888, 1.00050720967508,
            1.00052519156373, 1.00053509606896, 1.00054022097482,
            1.00054272816784, 1.00054389569087, 1.00054448212151,
            1.00054476959992, 1.00054489887762, 1.00054496254689,
            1.00054498927058, 1.000544996993,
          ],
          C: [
            0.970585001322962, 0.970592498143425, 0.970625348729891,
            0.970786806119017, 0.971368673228248, 0.973163230621252,
            0.976740223158765, 0.981587605491377, 0.986280265652949,
            0.989949147689134, 0.99249270153842, 0.994145680405256,
            0.995183975033212, 0.995756750110818, 0.99591281828671,
            0.995606157834528, 0.994597600961854, 0.99221571549237,
            0.986236452783249, 0.967943337264541, 0.891285004244943,
            0.536202477862053, 0.154108119001878, 0.0574575093228929,
            0.0315349873107007, 0.0222633920086335, 0.0182022841492439,
            0.016299055973264, 0.0153656239334613, 0.0149111568733976,
            0.0146954339898235, 0.0145964146717719, 0.0145470156699655,
            0.0145228771899495, 0.0145120341118965, 0.0145066940939832,
            0.0145044507314479, 0.0145038009464639,
          ],
          M: [
            0.990673557319988, 0.990671524961979, 0.990662582353421,
            0.990618107644795, 0.99045148087871, 0.989871081400204,
            0.98828660875964, 0.984290692797504, 0.973934905625306,
            0.941817838460145, 0.817390326195156, 0.432472805065729,
            0.13845397825887, 0.0537347216940033, 0.0292174996673231,
            0.021313651750859, 0.0201349530181136, 0.0241323096280662,
            0.0372236145223627, 0.0760506552706601, 0.205375471942399,
            0.541268903460439, 0.815841685086486, 0.912817704123976,
            0.946339830166962, 0.959927696331991, 0.966260595230312,
            0.969325970058424, 0.970854536721399, 0.971605066528128,
            0.971962769757392, 0.972127272274509, 0.972209417745812,
            0.972249577678424, 0.972267621998742, 0.97227650946215,
            0.972280243306874, 0.97228132482656,
          ],
          Y: [
            0.0210523371789306, 0.0210564627517414, 0.0210746178695038,
            0.0211649058448753, 0.0215027957272504, 0.0226738799041561,
            0.0258235649693629, 0.0334879385639851, 0.0519069663740307,
            0.100749014833473, 0.239129899706847, 0.534804312272748,
            0.79780757864303, 0.911449894067384, 0.953797963004507,
            0.971241615465429, 0.979303123807588, 0.983380119507575,
            0.985461246567755, 0.986435046976605, 0.986738250670141,
            0.986617882445032, 0.986277776758643, 0.985860592444056,
            0.98547492767621, 0.985176934765558, 0.984971574014181,
            0.984846303415712, 0.984775351811199, 0.984738066625265,
            0.984719648311765, 0.984711023391939, 0.984706683300676,
            0.984704554393091, 0.98470359630937, 0.984703124077552,
            0.98470292561509, 0.984702868122795,
          ],
          R: [
            0.0315605737777207, 0.0315520718330149, 0.0315148215513658,
            0.0313318044982702, 0.0306729857725527, 0.0286480476989607,
            0.0246450407045709, 0.0192960753663651, 0.0142066612220556,
            0.0102942608878609, 0.0076191460521811, 0.005898041083542,
            0.0048233247781713, 0.0042298748350633, 0.0040599171299341,
            0.0043533695594676, 0.0053434425970201, 0.0076917201010463,
            0.0135969795736536, 0.0316975442661115, 0.107861196355249,
            0.463812603168704, 0.847055405272011, 0.943185409393918,
            0.968862150696558, 0.978030667473603, 0.982043643854306,
            0.983923623718707, 0.984845484154382, 0.985294275814596,
            0.985507295219825, 0.985605071539837, 0.985653849933578,
            0.985677685033883, 0.985688391806122, 0.985693664690031,
            0.985695879848205, 0.985696521463762,
          ],
          G: [
            0.0095560747554212, 0.0095581580120851, 0.0095673245444588,
            0.0096129126297349, 0.0097837090401843, 0.010378622705871,
            0.0120026452378567, 0.0160977721473922, 0.026706190223168,
            0.0595555440185881, 0.186039826532826, 0.570579820116159,
            0.861467768400292, 0.945879089767658, 0.970465486474305,
            0.97841363028445, 0.979589031411224, 0.975533536908632,
            0.962288755397813, 0.92312157451312, 0.793434018943111,
            0.459270135902429, 0.185574103666303, 0.0881774959955372,
            0.05436302287667, 0.0406288447060719, 0.034221520431697,
            0.0311185790956966, 0.0295708898336134, 0.0288108739348928,
            0.0284486271324597, 0.0282820301724731, 0.0281988376490237,
            0.0281581655342037, 0.0281398910216386, 0.0281308901665811,
            0.0281271086805816, 0.0281260133612096,
          ],
          B: [
            0.979404752502014, 0.97940070684313, 0.979382903470261,
            0.979294364945594, 0.97896301460857, 0.977814466694043,
            0.974724321133836, 0.967198482343973, 0.949079657530575,
            0.900850128940977, 0.76315044546224, 0.465922171649319,
            0.201263280451005, 0.0877524413419623, 0.0457176793291679,
            0.0284706050521843, 0.020527176756985, 0.0165302792310211,
            0.0145135107212858, 0.0136003508637687, 0.0133604258769571,
            0.013548894314568, 0.0139594356366992, 0.014443425575357,
            0.0148854440621406, 0.0152254296999746, 0.0154592848180209,
            0.0156018026485961, 0.0156824871281936, 0.0157248764360615,
            0.0157458108784121, 0.0157556123350225, 0.0157605443964911,
            0.0157629637515278, 0.0157640525629106, 0.015764589232951,
            0.0157648147772649, 0.0157648801149616,
          ],
        }),
        D = Object.freeze({
          CMF: [
            [
              646919989576e-16, 0.0002194098998132, 0.0011205743509343,
              0.0037666134117111, 0.011880553603799, 0.0232864424191771,
              0.0345594181969747, 0.0372237901162006, 0.0324183761091486,
              0.021233205609381, 0.0104909907685421, 0.0032958375797931,
              0.0005070351633801, 0.0009486742057141, 0.0062737180998318,
              0.0168646241897775, 0.028689649025981, 0.0426748124691731,
              0.0562547481311377, 0.0694703972677158, 0.0830531516998291,
              0.0861260963002257, 0.0904661376847769, 0.0850038650591277,
              0.0709066691074488, 0.0506288916373645, 0.035473961885264,
              0.0214682102597065, 0.0125164567619117, 0.0068045816390165,
              0.0034645657946526, 0.0014976097506959, 0.000769700480928,
              0.0004073680581315, 0.0001690104031614, 952245150365e-16,
              490309872958e-16, 199961492222e-16,
            ],
            [
              1844289444e-15, 62053235865e-16, 310096046799e-16,
              0.0001047483849269, 0.0003536405299538, 0.0009514714056444,
              0.0022822631748318, 0.004207329043473, 0.0066887983719014,
              0.0098883960193565, 0.0152494514496311, 0.0214183109449723,
              0.0334229301575068, 0.0513100134918512, 0.070402083939949,
              0.0878387072603517, 0.0942490536184085, 0.0979566702718931,
              0.0941521856862608, 0.0867810237486753, 0.0788565338632013,
              0.0635267026203555, 0.05374141675682, 0.042646064357412,
              0.0316173492792708, 0.020885205921391, 0.0138601101360152,
              0.0081026402038399, 0.004630102258803, 0.0024913800051319,
              0.0012593033677378, 0.000541646522168, 0.0002779528920067,
              0.0001471080673854, 610327472927e-16, 343873229523e-16,
              177059860053e-16, 7220974913e-15,
            ],
            [
              0.000305017147638, 0.0010368066663574, 0.0053131363323992,
              0.0179543925899536, 0.0570775815345485, 0.113651618936287,
              0.17335872618355, 0.196206575558657, 0.186082370706296,
              0.139950475383207, 0.0891745294268649, 0.0478962113517075,
              0.0281456253957952, 0.0161376622950514, 0.0077591019215214,
              0.0042961483736618, 0.0020055092122156, 0.0008614711098802,
              0.0003690387177652, 0.0001914287288574, 0.0001495555858975,
              923109285104e-16, 681349182337e-16, 288263655696e-16,
              157671820553e-16, 39406041027e-16, 1584012587e-15, 0, 0, 0, 0, 0,
              0, 0, 0, 0, 0, 0,
            ],
          ],
        }),
        O = Object.freeze({
          RGB_XYZ: [
            [0.41239079926595934, 0.357584339383878, 0.1804807884018343],
            [0.21263900587151027, 0.715168678767756, 0.07219231536073371],
            [0.01933081871559182, 0.11919477979462598, 0.9505321522496607],
          ],
          XYZ_RGB: [
            [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
            [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
            [0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
          ],
          XYZ_LMS: [
            [0.819022437996703, 0.3619062600528904, -0.1288737815209879],
            [0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
            [0.0481771893596242, 0.2642395317527308, 0.6335478284694309],
          ],
          LMS_XYZ: [
            [1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
            [-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
            [-0.0763729366746601, -0.4214933324022432, 1.5869240198367816],
          ],
          LMS_LAB: [
            [0.210454268309314, 0.7936177747023054, -0.0040720430116193],
            [1.9779985324311684, -2.42859224204858, 0.450593709617411],
            [0.0259040424655478, 0.7827717124575296, -0.8086757549230774],
          ],
          LAB_LMS: [
            [1, 0.3963377773761749, 0.2158037573099136],
            [1, -0.1055613458156586, -0.0638541728258133],
            [1, -0.0894841775298119, -1.2914855480194092],
          ],
        });
      ((e.Color = n), (e.mix = c), (e.palette = l), (e.gradient = u));
    });
  })(),
  je = (e, t) => {
    if (typeof e == `number`) {
      if (t === 3)
        return {
          mode: `rgb`,
          r: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
          g: (((e >> 4) & 15) | (e & 240)) / 255,
          b: ((e & 15) | ((e << 4) & 240)) / 255,
        };
      if (t === 4)
        return {
          mode: `rgb`,
          r: (((e >> 12) & 15) | ((e >> 8) & 240)) / 255,
          g: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
          b: (((e >> 4) & 15) | (e & 240)) / 255,
          alpha: ((e & 15) | ((e << 4) & 240)) / 255,
        };
      if (t === 6)
        return {
          mode: `rgb`,
          r: ((e >> 16) & 255) / 255,
          g: ((e >> 8) & 255) / 255,
          b: (e & 255) / 255,
        };
      if (t === 8)
        return {
          mode: `rgb`,
          r: ((e >> 24) & 255) / 255,
          g: ((e >> 16) & 255) / 255,
          b: ((e >> 8) & 255) / 255,
          alpha: (e & 255) / 255,
        };
    }
  },
  Me = {
    aliceblue: 0xf0f8ff,
    antiquewhite: 0xfaebd7,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 0xf0ffff,
    beige: 0xf5f5dc,
    bisque: 0xffe4c4,
    black: 0,
    blanchedalmond: 0xffebcd,
    blue: 255,
    blueviolet: 9055202,
    brown: 0xa52a2a,
    burlywood: 0xdeb887,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 0xd2691e,
    coral: 0xff7f50,
    cornflowerblue: 6591981,
    cornsilk: 0xfff8dc,
    crimson: 0xdc143c,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 0xb8860b,
    darkgray: 0xa9a9a9,
    darkgreen: 25600,
    darkgrey: 0xa9a9a9,
    darkkhaki: 0xbdb76b,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 0xff8c00,
    darkorchid: 0x9932cc,
    darkred: 9109504,
    darksalmon: 0xe9967a,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 0xff1493,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 0xb22222,
    floralwhite: 0xfffaf0,
    forestgreen: 2263842,
    fuchsia: 0xff00ff,
    gainsboro: 0xdcdcdc,
    ghostwhite: 0xf8f8ff,
    gold: 0xffd700,
    goldenrod: 0xdaa520,
    gray: 8421504,
    green: 32768,
    greenyellow: 0xadff2f,
    grey: 8421504,
    honeydew: 0xf0fff0,
    hotpink: 0xff69b4,
    indianred: 0xcd5c5c,
    indigo: 4915330,
    ivory: 0xfffff0,
    khaki: 0xf0e68c,
    lavender: 0xe6e6fa,
    lavenderblush: 0xfff0f5,
    lawngreen: 8190976,
    lemonchiffon: 0xfffacd,
    lightblue: 0xadd8e6,
    lightcoral: 0xf08080,
    lightcyan: 0xe0ffff,
    lightgoldenrodyellow: 0xfafad2,
    lightgray: 0xd3d3d3,
    lightgreen: 9498256,
    lightgrey: 0xd3d3d3,
    lightpink: 0xffb6c1,
    lightsalmon: 0xffa07a,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 0xb0c4de,
    lightyellow: 0xffffe0,
    lime: 65280,
    limegreen: 3329330,
    linen: 0xfaf0e6,
    magenta: 0xff00ff,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 0xba55d3,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 0xc71585,
    midnightblue: 1644912,
    mintcream: 0xf5fffa,
    mistyrose: 0xffe4e1,
    moccasin: 0xffe4b5,
    navajowhite: 0xffdead,
    navy: 128,
    oldlace: 0xfdf5e6,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 0xffa500,
    orangered: 0xff4500,
    orchid: 0xda70d6,
    palegoldenrod: 0xeee8aa,
    palegreen: 0x98fb98,
    paleturquoise: 0xafeeee,
    palevioletred: 0xdb7093,
    papayawhip: 0xffefd5,
    peachpuff: 0xffdab9,
    peru: 0xcd853f,
    pink: 0xffc0cb,
    plum: 0xdda0dd,
    powderblue: 0xb0e0e6,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 0xff0000,
    rosybrown: 0xbc8f8f,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 0xfa8072,
    sandybrown: 0xf4a460,
    seagreen: 3050327,
    seashell: 0xfff5ee,
    sienna: 0xa0522d,
    silver: 0xc0c0c0,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 0xfffafa,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 0xd2b48c,
    teal: 32896,
    thistle: 0xd8bfd8,
    tomato: 0xff6347,
    turquoise: 4251856,
    violet: 0xee82ee,
    wheat: 0xf5deb3,
    white: 0xffffff,
    whitesmoke: 0xf5f5f5,
    yellow: 0xffff00,
    yellowgreen: 0x9acd32,
  },
  Ne = (e) => je(Me[e.toLowerCase()], 6),
  Pe = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,
  Fe = (e) => {
    let t;
    return (t = e.match(Pe)) ? je(parseInt(t[1], 16), t[1].length) : void 0;
  },
  N = `([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)`,
  Ie = `${N}%`,
  Le = `(?:${N}%|${N})`,
  Re = `(?:${N}%|${N}|none)`,
  ze = `(?:${N}(deg|grad|rad|turn)|${N})`,
  Be = `\\s*,\\s*`;
RegExp(`^` + Re + `$`);
var Ve = RegExp(
    `^rgba?\\(\\s*${N}${Be}${N}${Be}${N}\\s*(?:,\\s*${Le}\\s*)?\\)$`,
  ),
  He = RegExp(
    `^rgba?\\(\\s*${Ie}${Be}${Ie}${Be}${Ie}\\s*(?:,\\s*${Le}\\s*)?\\)$`,
  ),
  Ue = (e) => {
    let t = { mode: `rgb` },
      n;
    if ((n = e.match(Ve)))
      (n[1] !== void 0 && (t.r = n[1] / 255),
        n[2] !== void 0 && (t.g = n[2] / 255),
        n[3] !== void 0 && (t.b = n[3] / 255));
    else if ((n = e.match(He)))
      (n[1] !== void 0 && (t.r = n[1] / 100),
        n[2] !== void 0 && (t.g = n[2] / 100),
        n[3] !== void 0 && (t.b = n[3] / 100));
    else return;
    return (
      n[4] === void 0
        ? n[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +n[5])))
        : (t.alpha = Math.max(0, Math.min(1, n[4] / 100))),
      t
    );
  },
  We = (e, t) =>
    e === void 0
      ? void 0
      : typeof e == `object`
        ? e.mode === void 0
          ? t
            ? { ...e, mode: t }
            : void 0
          : e
        : dt(e),
  Ge =
    (e = `rgb`) =>
    (t) =>
      (t = We(t, e)) === void 0
        ? void 0
        : t.mode === e
          ? t
          : P[t.mode][e]
            ? P[t.mode][e](t)
            : e === `rgb`
              ? P[t.mode].rgb(t)
              : P.rgb[e](P[t.mode].rgb(t)),
  P = {},
  Ke = {},
  qe = [],
  Je = {},
  Ye = (e) => e,
  F = (e) => (
    (P[e.mode] = { ...P[e.mode], ...e.toMode }),
    Object.keys(e.fromMode || {}).forEach((t) => {
      (P[t] || (P[t] = {}), (P[t][e.mode] = e.fromMode[t]));
    }),
    (e.ranges ||= {}),
    (e.difference ||= {}),
    e.channels.forEach((t) => {
      if ((e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]))
        throw Error(`Missing interpolator for: ${t}`);
      (typeof e.interpolate[t] == `function` &&
        (e.interpolate[t] = { use: e.interpolate[t] }),
        e.interpolate[t].fixup || (e.interpolate[t].fixup = Ye));
    }),
    (Ke[e.mode] = e),
    (e.parse || []).forEach((t) => {
      Ze(t, e.mode);
    }),
    Ge(e.mode)
  ),
  Xe = (e) => Ke[e],
  Ze = (e, t) => {
    if (typeof e == `string`) {
      if (!t) throw Error(`'mode' required when 'parser' is a string`);
      Je[e] = t;
    } else typeof e == `function` && qe.indexOf(e) < 0 && qe.push(e);
  },
  Qe = /[^\x00-\x7F]|[a-zA-Z_]/,
  $e = /[^\x00-\x7F]|[-\w]/,
  I = {
    Function: `function`,
    Ident: `ident`,
    Number: `number`,
    Percentage: `percentage`,
    ParenClose: `)`,
    None: `none`,
    Hue: `hue`,
    Alpha: `alpha`,
  },
  L = 0;
function et(e) {
  let t = e[L],
    n = e[L + 1];
  return t === `-` || t === `+`
    ? /\d/.test(n) || (n === `.` && /\d/.test(e[L + 2]))
    : t === `.`
      ? /\d/.test(n)
      : /\d/.test(t);
}
function tt(e) {
  if (L >= e.length) return !1;
  let t = e[L];
  if (Qe.test(t)) return !0;
  if (t === `-`) {
    if (e.length - L < 2) return !1;
    let t = e[L + 1];
    return !!(t === `-` || Qe.test(t));
  }
  return !1;
}
var nt = { deg: 1, rad: 180 / Math.PI, grad: 0.9, turn: 360 };
function rt(e) {
  let t = ``;
  if (
    ((e[L] === `-` || e[L] === `+`) && (t += e[L++]),
    (t += it(e)),
    e[L] === `.` && /\d/.test(e[L + 1]) && (t += e[L++] + it(e)),
    (e[L] === `e` || e[L] === `E`) &&
      ((e[L + 1] === `-` || e[L + 1] === `+`) && /\d/.test(e[L + 2])
        ? (t += e[L++] + e[L++] + it(e))
        : /\d/.test(e[L + 1]) && (t += e[L++] + it(e))),
    tt(e))
  ) {
    let n = at(e);
    return n === `deg` || n === `rad` || n === `turn` || n === `grad`
      ? { type: I.Hue, value: t * nt[n] }
      : void 0;
  }
  return e[L] === `%`
    ? (L++, { type: I.Percentage, value: +t })
    : { type: I.Number, value: +t };
}
function it(e) {
  let t = ``;
  for (; /\d/.test(e[L]);) t += e[L++];
  return t;
}
function at(e) {
  let t = ``;
  for (; L < e.length && $e.test(e[L]);) t += e[L++];
  return t;
}
function ot(e) {
  let t = at(e);
  return e[L] === `(`
    ? (L++, { type: I.Function, value: t })
    : t === `none`
      ? { type: I.None, value: void 0 }
      : { type: I.Ident, value: t };
}
function st(e = ``) {
  let t = e.trim(),
    n = [],
    r;
  for (L = 0; L < t.length;)
    if (
      ((r = t[L++]),
      r ===
        `
` ||
        r === `	` ||
        r === ` `)
    )
      for (
        ;
        L < t.length &&
        (t[L] ===
          `
` ||
          t[L] === `	` ||
          t[L] === ` `);
      )
        L++;
    else {
      if (r === `,`) return;
      if (r === `)`) n.push({ type: I.ParenClose });
      else {
        if (r === `+`) {
          if ((L--, et(t))) {
            n.push(rt(t));
            continue;
          }
          return;
        }
        if (r === `-`) {
          if ((L--, et(t))) {
            n.push(rt(t));
            continue;
          }
          if (tt(t)) {
            n.push({ type: I.Ident, value: at(t) });
            continue;
          }
          return;
        }
        if (r === `.`) {
          if ((L--, et(t))) {
            n.push(rt(t));
            continue;
          }
          return;
        }
        if (r === `/`) {
          for (
            ;
            L < t.length &&
            (t[L] ===
              `
` ||
              t[L] === `	` ||
              t[L] === ` `);
          )
            L++;
          let e;
          if (et(t) && ((e = rt(t)), e.type !== I.Hue)) {
            n.push({ type: I.Alpha, value: e });
            continue;
          }
          if (tt(t) && at(t) === `none`) {
            n.push({ type: I.Alpha, value: { type: I.None, value: void 0 } });
            continue;
          }
          return;
        }
        if (/\d/.test(r)) (L--, n.push(rt(t)));
        else if (Qe.test(r)) (L--, n.push(ot(t)));
        else return;
      }
    }
  return n;
}
function ct(e) {
  e._i = 0;
  let t = e[e._i++];
  if (
    !t ||
    t.type !== I.Function ||
    t.value !== `color` ||
    ((t = e[e._i++]), t.type !== I.Ident)
  )
    return;
  let n = Je[t.value];
  if (!n) return;
  let r = { mode: n },
    i = lt(e, !1);
  if (!i) return;
  let a = Xe(n).channels;
  for (let e = 0, t, n; e < a.length; e++)
    ((t = i[e]),
      (n = a[e]),
      t.type !== I.None &&
        ((r[n] = t.type === I.Number ? t.value : t.value / 100),
        n === `alpha` && (r[n] = Math.max(0, Math.min(1, r[n])))));
  return r;
}
function lt(e, t) {
  let n = [],
    r;
  for (; e._i < e.length;)
    if (
      ((r = e[e._i++]),
      r.type === I.None ||
        r.type === I.Number ||
        r.type === I.Alpha ||
        r.type === I.Percentage ||
        (t && r.type === I.Hue))
    )
      n.push(r);
    else if (r.type === I.ParenClose) {
      if (e._i < e.length) return;
    } else return;
  if (!(n.length < 3 || n.length > 4)) {
    if (n.length === 4) {
      if (n[3].type !== I.Alpha) return;
      n[3] = n[3].value;
    }
    return (
      n.length === 3 && n.push({ type: I.None, value: void 0 }),
      n.every((e) => e.type !== I.Alpha) ? n : void 0
    );
  }
}
function ut(e, t) {
  e._i = 0;
  let n = e[e._i++];
  if (!n || n.type !== I.Function) return;
  let r = lt(e, t);
  if (r) return (r.unshift(n.value), r);
}
var dt = (e) => {
  if (typeof e != `string`) return;
  let t = st(e),
    n = t ? ut(t, !0) : void 0,
    r,
    i = 0,
    a = qe.length;
  for (; i < a;) if ((r = qe[i++](e, n)) !== void 0) return r;
  return t ? ct(t) : void 0;
};
function ft(e, t) {
  if (!t || (t[0] !== `rgb` && t[0] !== `rgba`)) return;
  let n = { mode: `rgb` },
    [, r, i, a, o] = t;
  if (r.type !== I.Hue && i.type !== I.Hue && a.type !== I.Hue)
    return (
      r.type !== I.None &&
        (n.r = r.type === I.Number ? r.value / 255 : r.value / 100),
      i.type !== I.None &&
        (n.g = i.type === I.Number ? i.value / 255 : i.value / 100),
      a.type !== I.None &&
        (n.b = a.type === I.Number ? a.value / 255 : a.value / 100),
      o.type !== I.None &&
        (n.alpha = Math.min(
          1,
          Math.max(0, o.type === I.Number ? o.value : o.value / 100),
        )),
      n
    );
}
var pt = (e) =>
    e === `transparent` ? { mode: `rgb`, r: 0, g: 0, b: 0, alpha: 0 } : void 0,
  mt = (e, t, n) => e + n * (t - e),
  ht = (e) => {
    let t = [];
    for (let n = 0; n < e.length - 1; n++) {
      let r = e[n],
        i = e[n + 1];
      r === void 0 && i === void 0
        ? t.push(void 0)
        : r !== void 0 && i !== void 0
          ? t.push([r, i])
          : t.push(r === void 0 ? [i, i] : [r, r]);
    }
    return t;
  },
  R = ((e) => (t) => {
    let n = ht(t);
    return (t) => {
      let r = t * n.length,
        i = t >= 1 ? n.length - 1 : Math.max(Math.floor(r), 0),
        a = n[i];
      return a === void 0 ? void 0 : e(a[0], a[1], r - i);
    };
  })(mt),
  z = (e) => {
    let t = !1,
      n = e.map((e) => (e === void 0 ? 1 : ((t = !0), e)));
    return t ? n : e;
  },
  gt = {
    mode: `rgb`,
    channels: [`r`, `g`, `b`, `alpha`],
    parse: [ft, Fe, Ue, Ne, pt, `srgb`],
    serialize: `srgb`,
    interpolate: { r: R, g: R, b: R, alpha: { use: R, fixup: z } },
    gamut: !0,
    white: { r: 1, g: 1, b: 1 },
    black: { r: 0, g: 0, b: 0 },
  },
  _t = (e = 0) => Math.abs(e) ** (563 / 256) * Math.sign(e),
  vt = (e) => {
    let t = _t(e.r),
      n = _t(e.g),
      r = _t(e.b),
      i = {
        mode: `xyz65`,
        x:
          0.5766690429101305 * t +
          0.1855582379065463 * n +
          0.1882286462349947 * r,
        y:
          0.297344975250536 * t +
          0.6273635662554661 * n +
          0.0752914584939979 * r,
        z:
          0.0270313613864123 * t +
          0.0706888525358272 * n +
          0.9913375368376386 * r,
      };
    return (e.alpha !== void 0 && (i.alpha = e.alpha), i);
  },
  yt = (e) => Math.abs(e) ** (256 / 563) * Math.sign(e),
  bt = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = {
      mode: `a98`,
      r: yt(
        e * 2.0415879038107465 -
          t * 0.5650069742788597 -
          0.3447313507783297 * n,
      ),
      g: yt(
        e * -0.9692436362808798 +
          t * 1.8759675015077206 +
          0.0415550574071756 * n,
      ),
      b: yt(
        e * 0.0134442806320312 -
          t * 0.1183623922310184 +
          1.0151749943912058 * n,
      ),
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  xt = (e = 0) => {
    let t = Math.abs(e);
    return t <= 0.04045
      ? e / 12.92
      : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
  },
  St = ({ r: e, g: t, b: n, alpha: r }) => {
    let i = { mode: `lrgb`, r: xt(e), g: xt(t), b: xt(n) };
    return (r !== void 0 && (i.alpha = r), i);
  },
  B = (e) => {
    let { r: t, g: n, b: r, alpha: i } = St(e),
      a = {
        mode: `xyz65`,
        x:
          0.4123907992659593 * t +
          0.357584339383878 * n +
          0.1804807884018343 * r,
        y:
          0.2126390058715102 * t +
          0.715168678767756 * n +
          0.0721923153607337 * r,
        z:
          0.0193308187155918 * t +
          0.119194779794626 * n +
          0.9505321522496607 * r,
      };
    return (i !== void 0 && (a.alpha = i), a);
  },
  Ct = (e = 0) => {
    let t = Math.abs(e);
    return t > 0.0031308
      ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055)
      : e * 12.92;
  },
  wt = ({ r: e, g: t, b: n, alpha: r }, i = `rgb`) => {
    let a = { mode: i, r: Ct(e), g: Ct(t), b: Ct(n) };
    return (r !== void 0 && (a.alpha = r), a);
  },
  Tt = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = wt({
      r:
        e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
      g:
        e * -0.9692436362808796 +
        t * 1.8759675015077204 +
        0.0415550574071756 * n,
      b:
        e * 0.0556300796969936 -
        t * 0.2039769588889765 +
        1.0569715142428784 * n,
    });
    return (r !== void 0 && (i.alpha = r), i);
  },
  Et = {
    ...gt,
    mode: `a98`,
    parse: [`a98-rgb`],
    serialize: `a98-rgb`,
    fromMode: { rgb: (e) => bt(B(e)), xyz65: bt },
    toMode: { rgb: (e) => Tt(vt(e)), xyz65: vt },
  },
  V = (e) => ((e %= 360) < 0 ? e + 360 : e),
  Dt = (e, t) =>
    e
      .map((n, r, i) => {
        if (n === void 0) return n;
        let a = V(n);
        return r === 0 || e[r - 1] === void 0 ? a : t(a - V(i[r - 1]));
      })
      .reduce(
        (e, t) =>
          !e.length || t === void 0 || e[e.length - 1] === void 0
            ? (e.push(t), e)
            : (e.push(t + e[e.length - 1]), e),
        [],
      ),
  H = (e) => Dt(e, (e) => (Math.abs(e) <= 180 ? e : e - 360 * Math.sign(e))),
  U = [-0.14861, 1.78277, -0.29227, -0.90649, 1.97294, 0],
  Ot = Math.PI / 180,
  kt = 180 / Math.PI,
  At = U[3] * U[4],
  jt = U[1] * U[4],
  Mt = U[1] * U[2] - U[0] * U[3],
  Nt = ({ r: e, g: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (Mt * n + e * At - t * jt) / (Mt + At - jt),
      a = n - i,
      o = (U[4] * (t - i) - U[2] * a) / U[3],
      s = {
        mode: `cubehelix`,
        l: i,
        s:
          i === 0 || i === 1
            ? void 0
            : Math.sqrt(a * a + o * o) / (U[4] * i * (1 - i)),
      };
    return (
      s.s && (s.h = Math.atan2(o, a) * kt - 120),
      r !== void 0 && (s.alpha = r),
      s
    );
  },
  Pt = ({ h: e, s: t, l: n, alpha: r }) => {
    let i = { mode: `rgb` };
    ((e = (e === void 0 ? 0 : e + 120) * Ot), n === void 0 && (n = 0));
    let a = t === void 0 ? 0 : t * n * (1 - n),
      o = Math.cos(e),
      s = Math.sin(e);
    return (
      (i.r = n + a * (U[0] * o + U[1] * s)),
      (i.g = n + a * (U[2] * o + U[3] * s)),
      (i.b = n + a * (U[4] * o + U[5] * s)),
      r !== void 0 && (i.alpha = r),
      i
    );
  },
  Ft = (e, t) => {
    if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
    let n = V(e.h),
      r = V(t.h),
      i = Math.sin((((r - n + 360) / 2) * Math.PI) / 180);
    return 2 * Math.sqrt(e.s * t.s) * i;
  },
  It = (e, t) => {
    if (e.h === void 0 || t.h === void 0) return 0;
    let n = V(e.h),
      r = V(t.h);
    return Math.abs(r - n) > 180 ? n - (r - 360 * Math.sign(r - n)) : r - n;
  },
  Lt = (e, t) => {
    if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
    let n = V(e.h),
      r = V(t.h),
      i = Math.sin((((r - n + 360) / 2) * Math.PI) / 180);
    return 2 * Math.sqrt(e.c * t.c) * i;
  },
  Rt = (e = 1, t = 1, n = 1) => {
    let r = Ge(`lab65`);
    return (i, a) => {
      let o = r(i),
        s = r(a),
        c = o.l,
        l = o.a,
        u = o.b,
        d = Math.sqrt(l * l + u * u),
        f = s.l,
        p = s.a,
        m = s.b,
        h = (d + Math.sqrt(p * p + m * m)) / 2,
        g = 0.5 * (1 - Math.sqrt(h ** 7 / (h ** 7 + 25 ** 7))),
        _ = l * (1 + g),
        v = p * (1 + g),
        y = Math.sqrt(_ * _ + u * u),
        b = Math.sqrt(v * v + m * m),
        x = Math.abs(_) + Math.abs(u) === 0 ? 0 : Math.atan2(u, _);
      x += (x < 0) * 2 * Math.PI;
      let S = Math.abs(v) + Math.abs(m) === 0 ? 0 : Math.atan2(m, v);
      S += (S < 0) * 2 * Math.PI;
      let C = f - c,
        w = b - y,
        T = y * b === 0 ? 0 : S - x;
      ((T -= (T > Math.PI) * 2 * Math.PI), (T += (T < -Math.PI) * 2 * Math.PI));
      let E = 2 * Math.sqrt(y * b) * Math.sin(T / 2),
        D = (c + f) / 2,
        O = (y + b) / 2,
        k;
      y * b === 0
        ? (k = x + S)
        : ((k = (x + S) / 2),
          (k -= (Math.abs(x - S) > Math.PI) * Math.PI),
          (k += (k < 0) * 2 * Math.PI));
      let A = (D - 50) ** 2,
        ee =
          1 -
          0.17 * Math.cos(k - Math.PI / 6) +
          0.24 * Math.cos(2 * k) +
          0.32 * Math.cos(3 * k + Math.PI / 30) -
          0.2 * Math.cos(4 * k - (63 * Math.PI) / 180),
        j = 1 + (0.015 * A) / Math.sqrt(20 + A),
        te = 1 + 0.045 * O,
        ne = 1 + 0.015 * O * ee,
        re =
          ((30 * Math.PI) / 180) *
          Math.exp(-1 * (((180 / Math.PI) * k - 275) / 25) ** 2),
        ie = 2 * Math.sqrt(O ** 7 / (O ** 7 + 25 ** 7)),
        ae = -1 * Math.sin(2 * re) * ie;
      return Math.sqrt(
        (C / (e * j)) ** 2 +
          (w / (t * te)) ** 2 +
          (E / (n * ne)) ** 2 +
          (((ae * w) / (t * te)) * E) / (n * ne),
      );
    };
  },
  W = (e) => {
    let t = e.reduce(
        (e, t) => {
          if (t !== void 0) {
            let n = (t * Math.PI) / 180;
            ((e.sin += Math.sin(n)), (e.cos += Math.cos(n)));
          }
          return e;
        },
        { sin: 0, cos: 0 },
      ),
      n = (Math.atan2(t.sin, t.cos) * 180) / Math.PI;
    return n < 0 ? 360 + n : n;
  },
  zt = {
    mode: `cubehelix`,
    channels: [`h`, `s`, `l`, `alpha`],
    parse: [`--cubehelix`],
    serialize: `--cubehelix`,
    ranges: { h: [0, 360], s: [0, 4.614], l: [0, 1] },
    fromMode: { rgb: Nt },
    toMode: { rgb: Pt },
    interpolate: {
      h: { use: R, fixup: H },
      s: R,
      l: R,
      alpha: { use: R, fixup: z },
    },
    difference: { h: Ft },
    average: { h: W },
  },
  G = ({ l: e, a: t, b: n, alpha: r }, i = `lch`) => {
    (t === void 0 && (t = 0), n === void 0 && (n = 0));
    let a = Math.sqrt(t * t + n * n),
      o = { mode: i, l: e, c: a };
    return (
      a && (o.h = V((Math.atan2(n, t) * 180) / Math.PI)),
      r !== void 0 && (o.alpha = r),
      o
    );
  },
  K = ({ l: e, c: t, h: n, alpha: r }, i = `lab`) => {
    n === void 0 && (n = 0);
    let a = {
      mode: i,
      l: e,
      a: t ? t * Math.cos((n / 180) * Math.PI) : 0,
      b: t ? t * Math.sin((n / 180) * Math.PI) : 0,
    };
    return (r !== void 0 && (a.alpha = r), a);
  },
  Bt = 29 ** 3 / 27,
  Vt = 216 / 29 ** 3,
  q = { X: 0.3457 / 0.3585, Y: 1, Z: 0.2958 / 0.3585 },
  Ht = { X: 0.3127 / 0.329, Y: 1, Z: 0.3583 / 0.329 },
  Ut = (e) => (e ** 3 > Vt ? e ** 3 : (116 * e - 16) / Bt),
  Wt = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + 16) / 116,
      a = t / 500 + i,
      o = i - n / 200,
      s = { mode: `xyz65`, x: Ut(a) * Ht.X, y: Ut(i) * Ht.Y, z: Ut(o) * Ht.Z };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Gt = (e) => Tt(Wt(e)),
  Kt = (e) => (e > Vt ? Math.cbrt(e) : (Bt * e + 16) / 116),
  qt = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Kt(e / Ht.X),
      a = Kt(t / Ht.Y),
      o = Kt(n / Ht.Z),
      s = {
        mode: `lab65`,
        l: 116 * a - 16,
        a: 500 * (i - a),
        b: 200 * (a - o),
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Jt = (e) => {
    let t = qt(B(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  },
  Yt = (26 / 180) * Math.PI,
  Xt = Math.cos(Yt),
  Zt = Math.sin(Yt),
  Qt = 100 / Math.log(1.39),
  $t = ({ l: e, c: t, h: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = { mode: `lab65`, l: (Math.exp(+e / Qt) - 1) / 0.0039 },
      a = (Math.exp(0.0435 * t) - 1) / 0.075,
      o = a * Math.cos((n / 180) * Math.PI - Yt),
      s = a * Math.sin((n / 180) * Math.PI - Yt);
    return (
      (i.a = o * Xt - (s / 0.83) * Zt),
      (i.b = o * Zt + (s / 0.83) * Xt),
      r !== void 0 && (i.alpha = r),
      i
    );
  },
  en = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = t * Xt + n * Zt,
      a = 0.83 * (n * Xt - t * Zt),
      o = Math.sqrt(i * i + a * a),
      s = {
        mode: `dlch`,
        l: +Qt * Math.log(1 + 0.0039 * e),
        c: Math.log(1 + 0.075 * o) / 0.0435,
      };
    return (
      s.c && (s.h = V(((Math.atan2(a, i) + Yt) / Math.PI) * 180)),
      r !== void 0 && (s.alpha = r),
      s
    );
  },
  tn = (e) => $t(G(e, `dlch`)),
  nn = (e) => K(en(e), `dlab`),
  rn = {
    mode: `dlab`,
    parse: [`--din99o-lab`],
    serialize: `--din99o-lab`,
    toMode: { lab65: tn, rgb: (e) => Gt(tn(e)) },
    fromMode: { lab65: nn, rgb: (e) => nn(Jt(e)) },
    channels: [`l`, `a`, `b`, `alpha`],
    ranges: { l: [0, 100], a: [-40.09, 45.501], b: [-40.469, 44.344] },
    interpolate: { l: R, a: R, b: R, alpha: { use: R, fixup: z } },
  },
  an = {
    mode: `dlch`,
    parse: [`--din99o-lch`],
    serialize: `--din99o-lch`,
    toMode: { lab65: $t, dlab: (e) => K(e, `dlab`), rgb: (e) => Gt($t(e)) },
    fromMode: { lab65: en, dlab: (e) => G(e, `dlch`), rgb: (e) => en(Jt(e)) },
    channels: [`l`, `c`, `h`, `alpha`],
    ranges: { l: [0, 100], c: [0, 51.484], h: [0, 360] },
    interpolate: {
      l: R,
      c: R,
      h: { use: R, fixup: H },
      alpha: { use: R, fixup: z },
    },
    difference: { h: Lt },
    average: { h: W },
  };
function on({ h: e, s: t, i: n, alpha: r }) {
  ((e = V(e === void 0 ? 0 : e)),
    t === void 0 && (t = 0),
    n === void 0 && (n = 0));
  let i = Math.abs(((e / 60) % 2) - 1),
    a;
  switch (Math.floor(e / 60)) {
    case 0:
      a = {
        r: n * (1 + t * (3 / (2 - i) - 1)),
        g: n * (1 + t * ((3 * (1 - i)) / (2 - i) - 1)),
        b: n * (1 - t),
      };
      break;
    case 1:
      a = {
        r: n * (1 + t * ((3 * (1 - i)) / (2 - i) - 1)),
        g: n * (1 + t * (3 / (2 - i) - 1)),
        b: n * (1 - t),
      };
      break;
    case 2:
      a = {
        r: n * (1 - t),
        g: n * (1 + t * (3 / (2 - i) - 1)),
        b: n * (1 + t * ((3 * (1 - i)) / (2 - i) - 1)),
      };
      break;
    case 3:
      a = {
        r: n * (1 - t),
        g: n * (1 + t * ((3 * (1 - i)) / (2 - i) - 1)),
        b: n * (1 + t * (3 / (2 - i) - 1)),
      };
      break;
    case 4:
      a = {
        r: n * (1 + t * ((3 * (1 - i)) / (2 - i) - 1)),
        g: n * (1 - t),
        b: n * (1 + t * (3 / (2 - i) - 1)),
      };
      break;
    case 5:
      a = {
        r: n * (1 + t * (3 / (2 - i) - 1)),
        g: n * (1 - t),
        b: n * (1 + t * ((3 * (1 - i)) / (2 - i) - 1)),
      };
      break;
    default:
      a = { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t) };
  }
  return ((a.mode = `rgb`), r !== void 0 && (a.alpha = r), a);
}
function sn({ r: e, g: t, b: n, alpha: r }) {
  (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = {
      mode: `hsi`,
      s: e + t + n === 0 ? 0 : 1 - (3 * a) / (e + t + n),
      i: (e + t + n) / 3,
    };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n) * 6
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    r !== void 0 && (o.alpha = r),
    o
  );
}
var cn = {
  mode: `hsi`,
  toMode: { rgb: on },
  parse: [`--hsi`],
  serialize: `--hsi`,
  fromMode: { rgb: sn },
  channels: [`h`, `s`, `i`, `alpha`],
  ranges: { h: [0, 360] },
  gamut: `rgb`,
  interpolate: {
    h: { use: R, fixup: H },
    s: R,
    i: R,
    alpha: { use: R, fixup: z },
  },
  difference: { h: Ft },
  average: { h: W },
};
function ln({ h: e, s: t, l: n, alpha: r }) {
  ((e = V(e === void 0 ? 0 : e)),
    t === void 0 && (t = 0),
    n === void 0 && (n = 0));
  let i = n + t * (n < 0.5 ? n : 1 - n),
    a = i - (i - n) * 2 * Math.abs(((e / 60) % 2) - 1),
    o;
  switch (Math.floor(e / 60)) {
    case 0:
      o = { r: i, g: a, b: 2 * n - i };
      break;
    case 1:
      o = { r: a, g: i, b: 2 * n - i };
      break;
    case 2:
      o = { r: 2 * n - i, g: i, b: a };
      break;
    case 3:
      o = { r: 2 * n - i, g: a, b: i };
      break;
    case 4:
      o = { r: a, g: 2 * n - i, b: i };
      break;
    case 5:
      o = { r: i, g: 2 * n - i, b: a };
      break;
    default:
      o = { r: 2 * n - i, g: 2 * n - i, b: 2 * n - i };
  }
  return ((o.mode = `rgb`), r !== void 0 && (o.alpha = r), o);
}
function un({ r: e, g: t, b: n, alpha: r }) {
  (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = {
      mode: `hsl`,
      s: i === a ? 0 : (i - a) / (1 - Math.abs(i + a - 1)),
      l: 0.5 * (i + a),
    };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n) * 6
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    r !== void 0 && (o.alpha = r),
    o
  );
}
var dn = (e, t) => {
    switch (t) {
      case `deg`:
        return +e;
      case `rad`:
        return (e / Math.PI) * 180;
      case `grad`:
        return (e / 10) * 9;
      case `turn`:
        return e * 360;
    }
  },
  fn = RegExp(
    `^hsla?\\(\\s*${ze}${Be}${Ie}${Be}${Ie}\\s*(?:,\\s*${Le}\\s*)?\\)$`,
  ),
  pn = (e) => {
    let t = e.match(fn);
    if (!t) return;
    let n = { mode: `hsl` };
    return (
      t[3] === void 0
        ? t[1] !== void 0 && t[2] !== void 0 && (n.h = dn(t[1], t[2]))
        : (n.h = +t[3]),
      t[4] !== void 0 && (n.s = Math.min(Math.max(0, t[4] / 100), 1)),
      t[5] !== void 0 && (n.l = Math.min(Math.max(0, t[5] / 100), 1)),
      t[6] === void 0
        ? t[7] !== void 0 && (n.alpha = Math.max(0, Math.min(1, +t[7])))
        : (n.alpha = Math.max(0, Math.min(1, t[6] / 100))),
      n
    );
  };
function mn(e, t) {
  if (!t || (t[0] !== `hsl` && t[0] !== `hsla`)) return;
  let n = { mode: `hsl` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Percentage) return;
    n.h = r.value;
  }
  if (i.type !== I.None) {
    if (i.type === I.Hue) return;
    n.s = i.value / 100;
  }
  if (a.type !== I.None) {
    if (a.type === I.Hue) return;
    n.l = a.value / 100;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(
        1,
        Math.max(0, o.type === I.Number ? o.value : o.value / 100),
      )),
    n
  );
}
var hn = {
  mode: `hsl`,
  toMode: { rgb: ln },
  fromMode: { rgb: un },
  channels: [`h`, `s`, `l`, `alpha`],
  ranges: { h: [0, 360] },
  gamut: `rgb`,
  parse: [mn, pn],
  serialize: (e) =>
    `hsl(${e.h === void 0 ? `none` : e.h} ${e.s === void 0 ? `none` : e.s * 100 + `%`} ${e.l === void 0 ? `none` : e.l * 100 + `%`}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
  interpolate: {
    h: { use: R, fixup: H },
    s: R,
    l: R,
    alpha: { use: R, fixup: z },
  },
  difference: { h: Ft },
  average: { h: W },
};
function gn({ h: e, s: t, v: n, alpha: r }) {
  ((e = V(e === void 0 ? 0 : e)),
    t === void 0 && (t = 0),
    n === void 0 && (n = 0));
  let i = Math.abs(((e / 60) % 2) - 1),
    a;
  switch (Math.floor(e / 60)) {
    case 0:
      a = { r: n, g: n * (1 - t * i), b: n * (1 - t) };
      break;
    case 1:
      a = { r: n * (1 - t * i), g: n, b: n * (1 - t) };
      break;
    case 2:
      a = { r: n * (1 - t), g: n, b: n * (1 - t * i) };
      break;
    case 3:
      a = { r: n * (1 - t), g: n * (1 - t * i), b: n };
      break;
    case 4:
      a = { r: n * (1 - t * i), g: n * (1 - t), b: n };
      break;
    case 5:
      a = { r: n, g: n * (1 - t), b: n * (1 - t * i) };
      break;
    default:
      a = { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t) };
  }
  return ((a.mode = `rgb`), r !== void 0 && (a.alpha = r), a);
}
function _n({ r: e, g: t, b: n, alpha: r }) {
  (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { mode: `hsv`, s: i === 0 ? 0 : 1 - a / i, v: i };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n) * 6
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    r !== void 0 && (o.alpha = r),
    o
  );
}
var vn = {
  mode: `hsv`,
  toMode: { rgb: gn },
  parse: [`--hsv`],
  serialize: `--hsv`,
  fromMode: { rgb: _n },
  channels: [`h`, `s`, `v`, `alpha`],
  ranges: { h: [0, 360] },
  gamut: `rgb`,
  interpolate: {
    h: { use: R, fixup: H },
    s: R,
    v: R,
    alpha: { use: R, fixup: z },
  },
  difference: { h: Ft },
  average: { h: W },
};
function yn({ h: e, w: t, b: n, alpha: r }) {
  if ((t === void 0 && (t = 0), n === void 0 && (n = 0), t + n > 1)) {
    let e = t + n;
    ((t /= e), (n /= e));
  }
  return gn({ h: e, s: n === 1 ? 1 : 1 - t / (1 - n), v: 1 - n, alpha: r });
}
function bn(e) {
  let t = _n(e);
  if (t === void 0) return;
  let n = t.s === void 0 ? 0 : t.s,
    r = t.v === void 0 ? 0 : t.v,
    i = { mode: `hwb`, w: (1 - n) * r, b: 1 - r };
  return (
    t.h !== void 0 && (i.h = t.h),
    t.alpha !== void 0 && (i.alpha = t.alpha),
    i
  );
}
function xn(e, t) {
  if (!t || t[0] !== `hwb`) return;
  let n = { mode: `hwb` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Percentage) return;
    n.h = r.value;
  }
  if (i.type !== I.None) {
    if (i.type === I.Hue) return;
    n.w = i.value / 100;
  }
  if (a.type !== I.None) {
    if (a.type === I.Hue) return;
    n.b = a.value / 100;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(
        1,
        Math.max(0, o.type === I.Number ? o.value : o.value / 100),
      )),
    n
  );
}
var Sn = {
    mode: `hwb`,
    toMode: { rgb: yn },
    fromMode: { rgb: bn },
    channels: [`h`, `w`, `b`, `alpha`],
    ranges: { h: [0, 360] },
    gamut: `rgb`,
    parse: [xn],
    serialize: (e) =>
      `hwb(${e.h === void 0 ? `none` : e.h} ${e.w === void 0 ? `none` : e.w * 100 + `%`} ${e.b === void 0 ? `none` : e.b * 100 + `%`}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: {
      h: { use: R, fixup: H },
      w: R,
      b: R,
      alpha: { use: R, fixup: z },
    },
    difference: { h: It },
    average: { h: W },
  },
  Cn = 0.1593017578125,
  wn = 78.84375,
  Tn = 0.8359375,
  En = 18.8515625,
  Dn = 18.6875;
function On(e) {
  if (e < 0) return 0;
  let t = e ** (1 / wn);
  return 1e4 * (Math.max(0, t - Tn) / (En - Dn * t)) ** (1 / Cn);
}
function kn(e) {
  if (e < 0) return 0;
  let t = (e / 1e4) ** Cn;
  return ((Tn + En * t) / (1 + Dn * t)) ** +wn;
}
var An = (e) => Math.max(e / 203, 0),
  jn = ({ i: e, t, p: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = On(e + 0.008609037037932761 * t + 0.11102962500302593 * n),
      a = On(e - 0.00860903703793275 * t - 0.11102962500302599 * n),
      o = On(e + 0.5600313357106791 * t - 0.32062717498731885 * n),
      s = {
        mode: `xyz65`,
        x: An(
          2.070152218389422 * i -
            1.3263473389671556 * a +
            0.2066510476294051 * o,
        ),
        y: An(
          0.3647385209748074 * i +
            0.680566024947227 * a -
            0.0453045459220346 * o,
        ),
        z: An(
          -0.049747207535812 * i -
            0.0492609666966138 * a +
            1.1880659249923042 * o,
        ),
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Mn = (e = 0) => Math.max(e * 203, 0),
  Nn = ({ x: e, y: t, z: n, alpha: r }) => {
    let i = Mn(e),
      a = Mn(t),
      o = Mn(n),
      s = kn(
        0.3592832590121217 * i +
          0.6976051147779502 * a -
          0.0358915932320289 * o,
      ),
      c = kn(
        -0.1920808463704995 * i +
          1.1004767970374323 * a +
          0.0753748658519118 * o,
      ),
      l = kn(
        0.0070797844607477 * i +
          0.0748396662186366 * a +
          0.8433265453898765 * o,
      ),
      u = {
        mode: `itp`,
        i: 0.5 * s + 0.5 * c,
        t: 1.61376953125 * s - 3.323486328125 * c + 1.709716796875 * l,
        p: 4.378173828125 * s - 4.24560546875 * c - 0.132568359375 * l,
      };
    return (r !== void 0 && (u.alpha = r), u);
  },
  Pn = {
    mode: `itp`,
    channels: [`i`, `t`, `p`, `alpha`],
    parse: [`--ictcp`],
    serialize: `--ictcp`,
    toMode: { xyz65: jn, rgb: (e) => Tt(jn(e)) },
    fromMode: { xyz65: Nn, rgb: (e) => Nn(B(e)) },
    ranges: { i: [0, 0.581], t: [-0.369, 0.272], p: [-0.164, 0.331] },
    interpolate: { i: R, t: R, p: R, alpha: { use: R, fixup: z } },
  },
  Fn = 134.03437499999998,
  In = 16295499532821565e-27,
  Ln = (e) => {
    if (e < 0) return 0;
    let t = (e / 1e4) ** Cn;
    return ((Tn + En * t) / (1 + Dn * t)) ** +Fn;
  },
  Rn = (e = 0) => Math.max(e * 203, 0),
  zn = ({ x: e, y: t, z: n, alpha: r }) => {
    ((e = Rn(e)), (t = Rn(t)), (n = Rn(n)));
    let i = 1.15 * e - 0.15 * n,
      a = 0.66 * t + 0.34 * e,
      o = Ln(0.41478972 * i + 0.579999 * a + 0.014648 * n),
      s = Ln(-0.20151 * i + 1.120649 * a + 0.0531008 * n),
      c = Ln(-0.0166008 * i + 0.2648 * a + 0.6684799 * n),
      l = (o + s) / 2,
      u = {
        mode: `jab`,
        j: (0.44 * l) / (1 - 0.56 * l) - In,
        a: 3.524 * o - 4.066708 * s + 0.542708 * c,
        b: 0.199076 * o + 1.096799 * s - 1.295875 * c,
      };
    return (r !== void 0 && (u.alpha = r), u);
  },
  Bn = 134.03437499999998,
  Vn = 16295499532821565e-27,
  Hn = (e) => {
    if (e < 0) return 0;
    let t = e ** (1 / Bn);
    return 1e4 * ((Tn - t) / (Dn * t - En)) ** (1 / Cn);
  },
  Un = (e) => e / 203,
  Wn = ({ j: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + Vn) / (0.44 + 0.56 * (e + Vn)),
      a = Hn(i + 0.13860504 * t + 0.058047316 * n),
      o = Hn(i - 0.13860504 * t - 0.058047316 * n),
      s = Hn(i - 0.096019242 * t - 0.8118919 * n),
      c = {
        mode: `xyz65`,
        x: Un(
          1.661373024652174 * a -
            0.914523081304348 * o +
            0.23136208173913045 * s,
        ),
        y: Un(
          -0.3250758611844533 * a +
            1.571847026732543 * o -
            0.21825383453227928 * s,
        ),
        z: Un(-0.090982811 * a - 0.31272829 * o + 1.5227666 * s),
      };
    return (r !== void 0 && (c.alpha = r), c);
  },
  Gn = (e) => {
    let t = zn(B(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  },
  Kn = (e) => Tt(Wn(e)),
  qn = {
    mode: `jab`,
    channels: [`j`, `a`, `b`, `alpha`],
    parse: [`--jzazbz`],
    serialize: `--jzazbz`,
    fromMode: { rgb: Gn, xyz65: zn },
    toMode: { rgb: Kn, xyz65: Wn },
    ranges: { j: [0, 0.222], a: [-0.109, 0.129], b: [-0.185, 0.134] },
    interpolate: { j: R, a: R, b: R, alpha: { use: R, fixup: z } },
  },
  Jn = ({ j: e, a: t, b: n, alpha: r }) => {
    (t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Math.sqrt(t * t + n * n),
      a = { mode: `jch`, j: e, c: i };
    return (
      i && (a.h = V((Math.atan2(n, t) * 180) / Math.PI)),
      r !== void 0 && (a.alpha = r),
      a
    );
  },
  Yn = ({ j: e, c: t, h: n, alpha: r }) => {
    n === void 0 && (n = 0);
    let i = {
      mode: `jab`,
      j: e,
      a: t ? t * Math.cos((n / 180) * Math.PI) : 0,
      b: t ? t * Math.sin((n / 180) * Math.PI) : 0,
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  Xn = {
    mode: `jch`,
    parse: [`--jzczhz`],
    serialize: `--jzczhz`,
    toMode: { jab: Yn, rgb: (e) => Kn(Yn(e)) },
    fromMode: { rgb: (e) => Jn(Gn(e)), jab: Jn },
    channels: [`j`, `c`, `h`, `alpha`],
    ranges: { j: [0, 0.221], c: [0, 0.19], h: [0, 360] },
    interpolate: {
      h: { use: R, fixup: H },
      c: R,
      j: R,
      alpha: { use: R, fixup: z },
    },
    difference: { h: Lt },
    average: { h: W },
  },
  Zn = 29 ** 3 / 27,
  Qn = 216 / 29 ** 3,
  $n = (e) => (e ** 3 > Qn ? e ** 3 : (116 * e - 16) / Zn),
  er = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + 16) / 116,
      a = t / 500 + i,
      o = i - n / 200,
      s = { mode: `xyz50`, x: $n(a) * q.X, y: $n(i) * q.Y, z: $n(o) * q.Z };
    return (r !== void 0 && (s.alpha = r), s);
  },
  tr = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = wt({
      r:
        e * 3.1341359569958707 -
        t * 1.6173863321612538 -
        0.4906619460083532 * n,
      g:
        e * -0.978795502912089 +
        t * 1.916254567259524 +
        0.03344273116131949 * n,
      b:
        e * 0.07195537988411677 -
        t * 0.2289768264158322 +
        1.405386058324125 * n,
    });
    return (r !== void 0 && (i.alpha = r), i);
  },
  nr = (e) => tr(er(e)),
  rr = (e) => {
    let { r: t, g: n, b: r, alpha: i } = St(e),
      a = {
        mode: `xyz50`,
        x:
          0.436065742824811 * t +
          0.3851514688337912 * n +
          0.14307845442264197 * r,
        y:
          0.22249319175623702 * t +
          0.7168870538238823 * n +
          0.06061979053616537 * r,
        z:
          0.013923904500943465 * t +
          0.09708128566574634 * n +
          0.7140993584005155 * r,
      };
    return (i !== void 0 && (a.alpha = i), a);
  },
  ir = (e) => (e > Qn ? Math.cbrt(e) : (Zn * e + 16) / 116),
  ar = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = ir(e / q.X),
      a = ir(t / q.Y),
      o = ir(n / q.Z),
      s = { mode: `lab`, l: 116 * a - 16, a: 500 * (i - a), b: 200 * (a - o) };
    return (r !== void 0 && (s.alpha = r), s);
  },
  or = (e) => {
    let t = ar(rr(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  };
function sr(e, t) {
  if (!t || t[0] !== `lab`) return;
  let n = { mode: `lab` },
    [, r, i, a, o] = t;
  if (r.type !== I.Hue && i.type !== I.Hue && a.type !== I.Hue)
    return (
      r.type !== I.None && (n.l = Math.min(Math.max(0, r.value), 100)),
      i.type !== I.None &&
        (n.a = i.type === I.Number ? i.value : (i.value * 125) / 100),
      a.type !== I.None &&
        (n.b = a.type === I.Number ? a.value : (a.value * 125) / 100),
      o.type !== I.None &&
        (n.alpha = Math.min(
          1,
          Math.max(0, o.type === I.Number ? o.value : o.value / 100),
        )),
      n
    );
}
var cr = {
    mode: `lab`,
    toMode: { xyz50: er, rgb: nr },
    fromMode: { xyz50: ar, rgb: or },
    channels: [`l`, `a`, `b`, `alpha`],
    ranges: { l: [0, 100], a: [-125, 125], b: [-125, 125] },
    parse: [sr],
    serialize: (e) =>
      `lab(${e.l === void 0 ? `none` : e.l} ${e.a === void 0 ? `none` : e.a} ${e.b === void 0 ? `none` : e.b}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: { l: R, a: R, b: R, alpha: { use: R, fixup: z } },
  },
  lr = {
    ...cr,
    mode: `lab65`,
    parse: [`--lab-d65`],
    serialize: `--lab-d65`,
    toMode: { xyz65: Wt, rgb: Gt },
    fromMode: { xyz65: qt, rgb: Jt },
    ranges: { l: [0, 100], a: [-125, 125], b: [-125, 125] },
  };
function ur(e, t) {
  if (!t || t[0] !== `lch`) return;
  let n = { mode: `lch` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Hue) return;
    n.l = Math.min(Math.max(0, r.value), 100);
  }
  if (
    (i.type !== I.None &&
      (n.c = Math.max(
        0,
        i.type === I.Number ? i.value : (i.value * 150) / 100,
      )),
    a.type !== I.None)
  ) {
    if (a.type === I.Percentage) return;
    n.h = a.value;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(
        1,
        Math.max(0, o.type === I.Number ? o.value : o.value / 100),
      )),
    n
  );
}
var dr = {
    mode: `lch`,
    toMode: { lab: K, rgb: (e) => nr(K(e)) },
    fromMode: { rgb: (e) => G(or(e)), lab: G },
    channels: [`l`, `c`, `h`, `alpha`],
    ranges: { l: [0, 100], c: [0, 150], h: [0, 360] },
    parse: [ur],
    serialize: (e) =>
      `lch(${e.l === void 0 ? `none` : e.l} ${e.c === void 0 ? `none` : e.c} ${e.h === void 0 ? `none` : e.h}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: {
      h: { use: R, fixup: H },
      c: R,
      l: R,
      alpha: { use: R, fixup: z },
    },
    difference: { h: Lt },
    average: { h: W },
  },
  fr = {
    ...dr,
    mode: `lch65`,
    parse: [`--lch-d65`],
    serialize: `--lch-d65`,
    toMode: { lab65: (e) => K(e, `lab65`), rgb: (e) => Gt(K(e, `lab65`)) },
    fromMode: { rgb: (e) => G(Jt(e), `lch65`), lab65: (e) => G(e, `lch65`) },
    ranges: { l: [0, 100], c: [0, 150], h: [0, 360] },
  },
  pr = ({ l: e, u: t, v: n, alpha: r }) => {
    (t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Math.sqrt(t * t + n * n),
      a = { mode: `lchuv`, l: e, c: i };
    return (
      i && (a.h = V((Math.atan2(n, t) * 180) / Math.PI)),
      r !== void 0 && (a.alpha = r),
      a
    );
  },
  mr = ({ l: e, c: t, h: n, alpha: r }) => {
    n === void 0 && (n = 0);
    let i = {
      mode: `luv`,
      l: e,
      u: t ? t * Math.cos((n / 180) * Math.PI) : 0,
      v: t ? t * Math.sin((n / 180) * Math.PI) : 0,
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  hr = (e, t, n) => (4 * e) / (e + 15 * t + 3 * n),
  gr = (e, t, n) => (9 * t) / (e + 15 * t + 3 * n),
  _r = hr(q.X, q.Y, q.Z),
  vr = gr(q.X, q.Y, q.Z),
  yr = (e) => (e <= Qn ? Zn * e : 116 * Math.cbrt(e) - 16),
  br = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = yr(t / q.Y),
      a = hr(e, t, n),
      o = gr(e, t, n);
    !isFinite(a) || !isFinite(o)
      ? (i = a = o = 0)
      : ((a = 13 * i * (a - _r)), (o = 13 * i * (o - vr)));
    let s = { mode: `luv`, l: i, u: a, v: o };
    return (r !== void 0 && (s.alpha = r), s);
  },
  xr = (e, t, n) => (4 * e) / (e + 15 * t + 3 * n),
  Sr = (e, t, n) => (9 * t) / (e + 15 * t + 3 * n),
  Cr = xr(q.X, q.Y, q.Z),
  wr = Sr(q.X, q.Y, q.Z),
  Tr = ({ l: e, u: t, v: n, alpha: r }) => {
    if ((e === void 0 && (e = 0), e === 0))
      return { mode: `xyz50`, x: 0, y: 0, z: 0 };
    (t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = t / (13 * e) + Cr,
      a = n / (13 * e) + wr,
      o = q.Y * (e <= 8 ? e / Zn : ((e + 16) / 116) ** 3),
      s = {
        mode: `xyz50`,
        x: (9 * i * o) / (4 * a),
        y: o,
        z: (o * (12 - 3 * i - 20 * a)) / (4 * a),
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Er = {
    mode: `lchuv`,
    toMode: { luv: mr, rgb: (e) => tr(Tr(mr(e))) },
    fromMode: { rgb: (e) => pr(br(rr(e))), luv: pr },
    channels: [`l`, `c`, `h`, `alpha`],
    parse: [`--lchuv`],
    serialize: `--lchuv`,
    ranges: { l: [0, 100], c: [0, 176.956], h: [0, 360] },
    interpolate: {
      h: { use: R, fixup: H },
      c: R,
      l: R,
      alpha: { use: R, fixup: z },
    },
    difference: { h: Lt },
    average: { h: W },
  },
  Dr = {
    ...gt,
    mode: `lrgb`,
    toMode: { rgb: wt },
    fromMode: { rgb: St },
    parse: [`srgb-linear`],
    serialize: `srgb-linear`,
  },
  Or = {
    mode: `luv`,
    toMode: { xyz50: Tr, rgb: (e) => tr(Tr(e)) },
    fromMode: { xyz50: br, rgb: (e) => br(rr(e)) },
    channels: [`l`, `u`, `v`, `alpha`],
    parse: [`--luv`],
    serialize: `--luv`,
    ranges: { l: [0, 100], u: [-84.936, 175.042], v: [-125.882, 87.243] },
    interpolate: { l: R, u: R, v: R, alpha: { use: R, fixup: z } },
  },
  kr = ({ r: e, g: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Math.cbrt(
        0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * n,
      ),
      a = Math.cbrt(
        0.2119034958178252 * e +
          0.6806995506452344 * t +
          0.1073969535369406 * n,
      ),
      o = Math.cbrt(
        0.0883024591900564 * e +
          0.2817188391361215 * t +
          0.6299787016738222 * n,
      ),
      s = {
        mode: `oklab`,
        l:
          0.210454268309314 * i +
          0.7936177747023054 * a -
          0.0040720430116193 * o,
        a:
          1.9779985324311684 * i - 2.42859224204858 * a + 0.450593709617411 * o,
        b:
          0.0259040424655478 * i +
          0.7827717124575296 * a -
          0.8086757549230774 * o,
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Ar = (e) => {
    let t = kr(St(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  },
  jr = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + 0.3963377773761749 * t + 0.2158037573099136 * n) ** 3,
      a = (e - 0.1055613458156586 * t - 0.0638541728258133 * n) ** 3,
      o = (e - 0.0894841775298119 * t - 1.2914855480194092 * n) ** 3,
      s = {
        mode: `lrgb`,
        r:
          4.076741636075957 * i -
          3.3077115392580616 * a +
          0.2309699031821044 * o,
        g:
          -1.2684379732850317 * i +
          2.6097573492876887 * a -
          0.3413193760026573 * o,
        b:
          -0.0041960761386756 * i -
          0.7034186179359362 * a +
          1.7076146940746117 * o,
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Mr = (e) => wt(jr(e));
function Nr(e) {
  let t = 0.206,
    n = 1.206 / 1.03;
  return (
    0.5 * (n * e - t + Math.sqrt((n * e - t) * (n * e - t) + 0.12 * n * e))
  );
}
function Pr(e) {
  return (e * e + 0.206 * e) / ((1.206 / 1.03) * (e + 0.03));
}
function Fr(e, t) {
  let n, r, i, a, o, s, c, l;
  -1.88170328 * e - 0.80936493 * t > 1
    ? ((n = 1.19086277),
      (r = 1.76576728),
      (i = 0.59662641),
      (a = 0.75515197),
      (o = 0.56771245),
      (s = 4.0767416621),
      (c = -3.3077115913),
      (l = 0.2309699292))
    : 1.81444104 * e - 1.19445276 * t > 1
      ? ((n = 0.73956515),
        (r = -0.45954404),
        (i = 0.08285427),
        (a = 0.1254107),
        (o = 0.14503204),
        (s = -1.2684380046),
        (c = 2.6097574011),
        (l = -0.3413193965))
      : ((n = 1.35733652),
        (r = -0.00915799),
        (i = -1.1513021),
        (a = -0.50559606),
        (o = 0.00692167),
        (s = -0.0041960863),
        (c = -0.7034186147),
        (l = 1.707614701));
  let u = n + r * e + i * t + a * e * e + o * e * t,
    d = 0.3963377774 * e + 0.2158037573 * t,
    f = -0.1055613458 * e - 0.0638541728 * t,
    p = -0.0894841775 * e - 1.291485548 * t;
  {
    let e = 1 + u * d,
      t = 1 + u * f,
      n = 1 + u * p,
      r = e * e * e,
      i = t * t * t,
      a = n * n * n,
      o = 3 * d * e * e,
      m = 3 * f * t * t,
      h = 3 * p * n * n,
      g = 6 * d * d * e,
      _ = 6 * f * f * t,
      v = 6 * p * p * n,
      y = s * r + c * i + l * a,
      b = s * o + c * m + l * h,
      x = s * g + c * _ + l * v;
    u -= (y * b) / (b * b - 0.5 * y * x);
  }
  return u;
}
function Ir(e, t) {
  let n = Fr(e, t),
    r = jr({ l: 1, a: n * e, b: n * t }),
    i = Math.cbrt(1 / Math.max(r.r, r.g, r.b));
  return [i, i * n];
}
function Lr(e, t, n, r, i, a = null) {
  a ||= Ir(e, t);
  let o;
  if ((n - i) * a[1] - (a[0] - i) * r <= 0)
    o = (a[1] * i) / (r * a[0] + a[1] * (i - n));
  else {
    o = (a[1] * (i - 1)) / (r * (a[0] - 1) + a[1] * (i - n));
    {
      let a = n - i,
        s = r,
        c = 0.3963377774 * e + 0.2158037573 * t,
        l = -0.1055613458 * e - 0.0638541728 * t,
        u = -0.0894841775 * e - 1.291485548 * t,
        d = a + s * c,
        f = a + s * l,
        p = a + s * u;
      {
        let e = i * (1 - o) + o * n,
          t = o * r,
          a = e + t * c,
          s = e + t * l,
          m = e + t * u,
          h = a * a * a,
          g = s * s * s,
          _ = m * m * m,
          v = 3 * d * a * a,
          y = 3 * f * s * s,
          b = 3 * p * m * m,
          x = 6 * d * d * a,
          S = 6 * f * f * s,
          C = 6 * p * p * m,
          w = 4.0767416621 * h - 3.3077115913 * g + 0.2309699292 * _ - 1,
          T = 4.0767416621 * v - 3.3077115913 * y + 0.2309699292 * b,
          E = 4.0767416621 * x - 3.3077115913 * S + 0.2309699292 * C,
          D = T / (T * T - 0.5 * w * E),
          O = -w * D,
          k = -1.2684380046 * h + 2.6097574011 * g - 0.3413193965 * _ - 1,
          A = -1.2684380046 * v + 2.6097574011 * y - 0.3413193965 * b,
          ee = -1.2684380046 * x + 2.6097574011 * S - 0.3413193965 * C,
          j = A / (A * A - 0.5 * k * ee),
          te = -k * j,
          ne = -0.0041960863 * h - 0.7034186147 * g + 1.707614701 * _ - 1,
          re = -0.0041960863 * v - 0.7034186147 * y + 1.707614701 * b,
          ie = -0.0041960863 * x - 0.7034186147 * S + 1.707614701 * C,
          ae = re / (re * re - 0.5 * ne * ie),
          oe = -ne * ae;
        ((O = D >= 0 ? O : 1e6),
          (te = j >= 0 ? te : 1e6),
          (oe = ae >= 0 ? oe : 1e6),
          (o += Math.min(O, Math.min(te, oe))));
      }
    }
  }
  return o;
}
function Rr(e, t, n = null) {
  n ||= Ir(e, t);
  let r = n[0],
    i = n[1];
  return [i / r, i / (1 - r)];
}
function zr(e, t, n) {
  let r = Ir(t, n),
    i = Lr(t, n, e, 1, e, r),
    a = Rr(t, n, r),
    o =
      0.11516993 +
      1 /
        (7.4477897 +
          4.1590124 * n +
          t *
            (-2.19557347 +
              1.75198401 * n +
              t *
                (-2.13704948 -
                  10.02301043 * n +
                  t * (-4.24894561 + 5.38770819 * n + 4.69891013 * t)))),
    s =
      0.11239642 +
      1 /
        (1.6132032 -
          0.68124379 * n +
          t *
            (0.40370612 +
              0.90148123 * n +
              t *
                (-0.27087943 +
                  0.6122399 * n +
                  t * (0.00299215 - 0.45399568 * n - 0.14661872 * t)))),
    c = i / Math.min(e * a[0], (1 - e) * a[1]),
    l = e * o,
    u = (1 - e) * s,
    d =
      0.9 *
      c *
      Math.sqrt(Math.sqrt(1 / (1 / (l * l * l * l) + 1 / (u * u * u * u))));
  return (
    (l = e * 0.4),
    (u = (1 - e) * 0.8),
    [Math.sqrt(1 / (1 / (l * l) + 1 / (u * u))), d, i]
  );
}
function Br(e) {
  let t = e.l === void 0 ? 0 : e.l,
    n = e.a === void 0 ? 0 : e.a,
    r = e.b === void 0 ? 0 : e.b,
    i = { mode: `okhsl`, l: Nr(t) };
  e.alpha !== void 0 && (i.alpha = e.alpha);
  let a = Math.sqrt(n * n + r * r);
  if (!a) return ((i.s = 0), i);
  let [o, s, c] = zr(t, n / a, r / a),
    l;
  if (a < s) {
    let e = 0.8 * o,
      t = 1 - e / s;
    l = (+a / (e + t * +a)) * 0.8;
  } else {
    let e = s,
      t = (0.2 * s * s * 1.25 * 1.25) / o,
      n = 1 - t / (c - s);
    l = 0.8 + 0.2 * ((a - e) / (t + n * (a - e)));
  }
  return (l && ((i.s = l), (i.h = V((Math.atan2(r, n) * 180) / Math.PI))), i);
}
function Vr(e) {
  let t = e.h === void 0 ? 0 : e.h,
    n = e.s === void 0 ? 0 : e.s,
    r = e.l === void 0 ? 0 : e.l,
    i = { mode: `oklab`, l: Pr(r) };
  if ((e.alpha !== void 0 && (i.alpha = e.alpha), !n || r === 1))
    return ((i.a = i.b = 0), i);
  let a = Math.cos((t / 180) * Math.PI),
    o = Math.sin((t / 180) * Math.PI),
    [s, c, l] = zr(i.l, a, o),
    u,
    d,
    f,
    p;
  n < 0.8
    ? ((u = 1.25 * n), (d = 0), (f = 0.8 * s), (p = 1 - f / c))
    : ((u = 5 * (n - 0.8)),
      (d = c),
      (f = (0.2 * c * c * 1.25 * 1.25) / s),
      (p = 1 - f / (l - c)));
  let m = d + (u * f) / (1 - p * u);
  return ((i.a = m * a), (i.b = m * o), i);
}
var Hr = {
  ...hn,
  mode: `okhsl`,
  channels: [`h`, `s`, `l`, `alpha`],
  parse: [`--okhsl`],
  serialize: `--okhsl`,
  fromMode: { oklab: Br, rgb: (e) => Br(Ar(e)) },
  toMode: { oklab: Vr, rgb: (e) => Mr(Vr(e)) },
};
function Ur(e) {
  let t = e.l === void 0 ? 0 : e.l,
    n = e.a === void 0 ? 0 : e.a,
    r = e.b === void 0 ? 0 : e.b,
    i = Math.sqrt(n * n + r * r),
    a = i ? n / i : 1,
    o = i ? r / i : 1,
    [s, c] = Rr(a, o),
    l = 0.5,
    u = 1 - l / s,
    d = c / (i + t * c),
    f = d * t,
    p = d * i,
    m = Pr(f),
    h = (p * m) / f,
    g = jr({ l: m, a: a * h, b: o * h }),
    _ = Math.cbrt(1 / Math.max(g.r, g.g, g.b, 0));
  ((t /= _), (i = ((i / _) * Nr(t)) / t), (t = Nr(t)));
  let v = {
    mode: `okhsv`,
    s: i ? ((l + c) * p) / (c * l + c * u * p) : 0,
    v: t ? t / f : 0,
  };
  return (
    v.s && (v.h = V((Math.atan2(r, n) * 180) / Math.PI)),
    e.alpha !== void 0 && (v.alpha = e.alpha),
    v
  );
}
function Wr(e) {
  let t = { mode: `oklab` };
  e.alpha !== void 0 && (t.alpha = e.alpha);
  let n = e.h === void 0 ? 0 : e.h,
    r = e.s === void 0 ? 0 : e.s,
    i = e.v === void 0 ? 0 : e.v,
    a = Math.cos((n / 180) * Math.PI),
    o = Math.sin((n / 180) * Math.PI),
    [s, c] = Rr(a, o),
    l = 0.5,
    u = 1 - l / s,
    d = 1 - (r * l) / (l + c - c * u * r),
    f = (r * c * l) / (l + c - c * u * r),
    p = Pr(d),
    m = (f * p) / d,
    h = jr({ l: p, a: a * m, b: o * m }),
    g = Math.cbrt(1 / Math.max(h.r, h.g, h.b, 0)),
    _ = Pr(i * d),
    v = (f * _) / d;
  return ((t.l = _ * g), (t.a = v * a * g), (t.b = v * o * g), t);
}
var Gr = {
  ...vn,
  mode: `okhsv`,
  channels: [`h`, `s`, `v`, `alpha`],
  parse: [`--okhsv`],
  serialize: `--okhsv`,
  fromMode: { oklab: Ur, rgb: (e) => Ur(Ar(e)) },
  toMode: { oklab: Wr, rgb: (e) => Mr(Wr(e)) },
};
function Kr(e, t) {
  if (!t || t[0] !== `oklab`) return;
  let n = { mode: `oklab` },
    [, r, i, a, o] = t;
  if (r.type !== I.Hue && i.type !== I.Hue && a.type !== I.Hue)
    return (
      r.type !== I.None &&
        (n.l = Math.min(
          Math.max(0, r.type === I.Number ? r.value : r.value / 100),
          1,
        )),
      i.type !== I.None &&
        (n.a = i.type === I.Number ? i.value : (i.value * 0.4) / 100),
      a.type !== I.None &&
        (n.b = a.type === I.Number ? a.value : (a.value * 0.4) / 100),
      o.type !== I.None &&
        (n.alpha = Math.min(
          1,
          Math.max(0, o.type === I.Number ? o.value : o.value / 100),
        )),
      n
    );
}
var qr = {
  ...cr,
  mode: `oklab`,
  toMode: { lrgb: jr, rgb: Mr },
  fromMode: { lrgb: kr, rgb: Ar },
  ranges: { l: [0, 1], a: [-0.4, 0.4], b: [-0.4, 0.4] },
  parse: [Kr],
  serialize: (e) =>
    `oklab(${e.l === void 0 ? `none` : e.l} ${e.a === void 0 ? `none` : e.a} ${e.b === void 0 ? `none` : e.b}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
};
function Jr(e, t) {
  if (!t || t[0] !== `oklch`) return;
  let n = { mode: `oklch` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Hue) return;
    n.l = Math.min(
      Math.max(0, r.type === I.Number ? r.value : r.value / 100),
      1,
    );
  }
  if (
    (i.type !== I.None &&
      (n.c = Math.max(
        0,
        i.type === I.Number ? i.value : (i.value * 0.4) / 100,
      )),
    a.type !== I.None)
  ) {
    if (a.type === I.Percentage) return;
    n.h = a.value;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(
        1,
        Math.max(0, o.type === I.Number ? o.value : o.value / 100),
      )),
    n
  );
}
var Yr = {
    ...dr,
    mode: `oklch`,
    toMode: { oklab: (e) => K(e, `oklab`), rgb: (e) => Mr(K(e, `oklab`)) },
    fromMode: { rgb: (e) => G(Ar(e), `oklch`), oklab: (e) => G(e, `oklch`) },
    parse: [Jr],
    serialize: (e) =>
      `oklch(${e.l === void 0 ? `none` : e.l} ${e.c === void 0 ? `none` : e.c} ${e.h === void 0 ? `none` : e.h}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    ranges: { l: [0, 1], c: [0, 0.4], h: [0, 360] },
  },
  Xr = (e) => {
    let { r: t, g: n, b: r, alpha: i } = St(e),
      a = {
        mode: `xyz65`,
        x:
          0.486570948648216 * t +
          0.265667693169093 * n +
          0.1982172852343625 * r,
        y:
          0.2289745640697487 * t +
          0.6917385218365062 * n +
          0.079286914093745 * r,
        z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
      };
    return (i !== void 0 && (a.alpha = i), a);
  },
  Zr = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = wt(
      {
        r:
          e * 2.4934969119414263 -
          t * 0.9313836179191242 -
          0.402710784450717 * n,
        g:
          e * -0.8294889695615749 +
          t * 1.7626640603183465 +
          0.0236246858419436 * n,
        b:
          e * 0.0358458302437845 -
          t * 0.0761723892680418 +
          0.9568845240076871 * n,
      },
      `p3`,
    );
    return (r !== void 0 && (i.alpha = r), i);
  },
  Qr = {
    ...gt,
    mode: `p3`,
    parse: [`display-p3`],
    serialize: `display-p3`,
    fromMode: { rgb: (e) => Zr(B(e)), xyz65: Zr },
    toMode: { rgb: (e) => Tt(Xr(e)), xyz65: Xr },
  },
  $r = (e) => {
    let t = Math.abs(e);
    return t >= 1 / 512 ? Math.sign(e) * t ** (1 / 1.8) : 16 * e;
  },
  ei = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = {
      mode: `prophoto`,
      r: $r(
        e * 1.3457868816471585 -
          t * 0.2555720873797946 -
          0.0511018649755453 * n,
      ),
      g: $r(
        e * -0.5446307051249019 +
          t * 1.5082477428451466 +
          0.0205274474364214 * n,
      ),
      b: $r(e * 0 + t * 0 + 1.2119675456389452 * n),
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  ti = (e = 0) => {
    let t = Math.abs(e);
    return t >= 0.03125 ? Math.sign(e) * t ** 1.8 : e / 16;
  },
  ni = (e) => {
    let t = ti(e.r),
      n = ti(e.g),
      r = ti(e.b),
      i = {
        mode: `xyz50`,
        x:
          0.7977666449006423 * t +
          0.1351812974005331 * n +
          0.0313477341283922 * r,
        y:
          0.2880748288194013 * t +
          0.7118352342418731 * n +
          899369387256e-16 * r,
        z: 0 * t + 0 * n + 0.8251046025104602 * r,
      };
    return (e.alpha !== void 0 && (i.alpha = e.alpha), i);
  },
  ri = {
    ...gt,
    mode: `prophoto`,
    parse: [`prophoto-rgb`],
    serialize: `prophoto-rgb`,
    fromMode: { xyz50: ei, rgb: (e) => ei(rr(e)) },
    toMode: { xyz50: ni, rgb: (e) => tr(ni(e)) },
  },
  ii = 1.09929682680944,
  ai = 0.018053968510807,
  oi = (e) => {
    let t = Math.abs(e);
    return t > ai
      ? (Math.sign(e) || 1) * (ii * t ** 0.45 - 0.09929682680944008)
      : 4.5 * e;
  },
  si = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = {
      mode: `rec2020`,
      r: oi(
        e * 1.7166511879712683 -
          t * 0.3556707837763925 -
          0.2533662813736599 * n,
      ),
      g: oi(
        e * -0.6666843518324893 +
          t * 1.6164812366349395 +
          0.0157685458139111 * n,
      ),
      b: oi(
        e * 0.0176398574453108 -
          t * 0.0427706132578085 +
          0.9421031212354739 * n,
      ),
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  ci = 1.09929682680944,
  li = 0.018053968510807,
  ui = (e = 0) => {
    let t = Math.abs(e);
    return t < li * 4.5
      ? e / 4.5
      : (Math.sign(e) || 1) * ((t + ci - 1) / ci) ** (1 / 0.45);
  },
  di = (e) => {
    let t = ui(e.r),
      n = ui(e.g),
      r = ui(e.b),
      i = {
        mode: `xyz65`,
        x:
          0.6369580483012911 * t +
          0.1446169035862083 * n +
          0.1688809751641721 * r,
        y:
          0.262700212011267 * t +
          0.6779980715188708 * n +
          0.059301716469862 * r,
        z: 0 * t + 0.0280726930490874 * n + 1.0609850577107909 * r,
      };
    return (e.alpha !== void 0 && (i.alpha = e.alpha), i);
  },
  fi = {
    ...gt,
    mode: `rec2020`,
    fromMode: { xyz65: si, rgb: (e) => si(B(e)) },
    toMode: { xyz65: di, rgb: (e) => Tt(di(e)) },
    parse: [`rec2020`],
    serialize: `rec2020`,
  },
  pi = 0.0037930732552754493,
  mi = Math.cbrt(pi),
  hi = (e) => Math.cbrt(e) - mi,
  gi = (e) => {
    let { r: t, g: n, b: r, alpha: i } = St(e),
      a = hi(0.3 * t + 0.622 * n + 0.078 * r + pi),
      o = hi(0.23 * t + 0.692 * n + 0.078 * r + pi),
      s = hi(
        0.2434226892454782 * t +
          0.2047674442449682 * n +
          0.5518098665095535 * r +
          pi,
      ),
      c = { mode: `xyb`, x: (a - o) / 2, y: (a + o) / 2, b: s - (a + o) / 2 };
    return (i !== void 0 && (c.alpha = i), c);
  },
  _i = (e) => (e + mi) ** 3,
  vi = {
    mode: `xyb`,
    channels: [`x`, `y`, `b`, `alpha`],
    parse: [`--xyb`],
    serialize: `--xyb`,
    toMode: {
      rgb: ({ x: e, y: t, b: n, alpha: r }) => {
        (e === void 0 && (e = 0),
          t === void 0 && (t = 0),
          n === void 0 && (n = 0));
        let i = _i(e + t) - pi,
          a = _i(t - e) - pi,
          o = _i(n + t) - pi,
          s = wt({
            r:
              11.031566904639861 * i -
              9.866943908131562 * a -
              0.16462299650829934 * o,
            g:
              -3.2541473810744237 * i +
              4.418770377582723 * a -
              0.16462299650829934 * o,
            b:
              -3.6588512867136815 * i +
              2.7129230459360922 * a +
              1.9459282407775895 * o,
          });
        return (r !== void 0 && (s.alpha = r), s);
      },
    },
    fromMode: { rgb: gi },
    ranges: { x: [-0.0154, 0.0281], y: [0, 0.8453], b: [-0.2778, 0.388] },
    interpolate: { x: R, y: R, b: R, alpha: { use: R, fixup: z } },
  },
  yi = {
    mode: `xyz50`,
    parse: [`xyz-d50`],
    serialize: `xyz-d50`,
    toMode: { rgb: tr, lab: ar },
    fromMode: { rgb: rr, lab: er },
    channels: [`x`, `y`, `z`, `alpha`],
    ranges: { x: [0, 0.964], y: [0, 0.999], z: [0, 0.825] },
    interpolate: { x: R, y: R, z: R, alpha: { use: R, fixup: z } },
  },
  bi = {
    mode: `xyz65`,
    toMode: {
      rgb: Tt,
      xyz50: (e) => {
        let { x: t, y: n, z: r, alpha: i } = e;
        (t === void 0 && (t = 0),
          n === void 0 && (n = 0),
          r === void 0 && (r = 0));
        let a = {
          mode: `xyz50`,
          x:
            1.0479298208405488 * t +
            0.0229467933410191 * n -
            0.0501922295431356 * r,
          y:
            0.0296278156881593 * t +
            0.990434484573249 * n -
            0.0170738250293851 * r,
          z:
            -0.0092430581525912 * t +
            0.0150551448965779 * n +
            0.7518742899580008 * r,
        };
        return (i !== void 0 && (a.alpha = i), a);
      },
    },
    fromMode: {
      rgb: B,
      xyz50: (e) => {
        let { x: t, y: n, z: r, alpha: i } = e;
        (t === void 0 && (t = 0),
          n === void 0 && (n = 0),
          r === void 0 && (r = 0));
        let a = {
          mode: `xyz65`,
          x:
            0.9554734527042182 * t -
            0.0230985368742614 * n +
            0.0632593086610217 * r,
          y:
            -0.0283697069632081 * t +
            1.0099954580058226 * n +
            0.021041398966943 * r,
          z:
            0.0123140016883199 * t -
            0.0205076964334779 * n +
            1.3303659366080753 * r,
        };
        return (i !== void 0 && (a.alpha = i), a);
      },
    },
    ranges: { x: [0, 0.95], y: [0, 1], z: [0, 1.088] },
    channels: [`x`, `y`, `z`, `alpha`],
    parse: [`xyz`, `xyz-d65`],
    serialize: `xyz-d65`,
    interpolate: { x: R, y: R, z: R, alpha: { use: R, fixup: z } },
  },
  xi = {
    mode: `yiq`,
    toMode: {
      rgb: ({ y: e, i: t, q: n, alpha: r }) => {
        (e === void 0 && (e = 0),
          t === void 0 && (t = 0),
          n === void 0 && (n = 0));
        let i = {
          mode: `rgb`,
          r: e + 0.95608445 * t + 0.6208885 * n,
          g: e - 0.27137664 * t - 0.6486059 * n,
          b: e - 1.10561724 * t + 1.70250126 * n,
        };
        return (r !== void 0 && (i.alpha = r), i);
      },
    },
    fromMode: {
      rgb: ({ r: e, g: t, b: n, alpha: r }) => {
        (e === void 0 && (e = 0),
          t === void 0 && (t = 0),
          n === void 0 && (n = 0));
        let i = {
          mode: `yiq`,
          y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * n,
          i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * n,
          q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * n,
        };
        return (r !== void 0 && (i.alpha = r), i);
      },
    },
    channels: [`y`, `i`, `q`, `alpha`],
    parse: [`--yiq`],
    serialize: `--yiq`,
    ranges: { i: [-0.595, 0.595], q: [-0.522, 0.522] },
    interpolate: { y: R, i: R, q: R, alpha: { use: R, fixup: z } },
  };
(F(Et),
  F(zt),
  F(rn),
  F(an),
  F(cn),
  F(hn),
  F(vn),
  F(Sn),
  F(Pn),
  F(qn),
  F(Xn),
  F(cr),
  F(lr),
  F(dr),
  F(fr),
  F(Er),
  F(Dr),
  F(Or),
  F(Hr),
  F(Gr),
  F(qr),
  F(Yr),
  F(Qr),
  F(ri),
  F(fi),
  F(gt),
  F(vi),
  F(yi),
  F(bi),
  F(xi));
// --- 5. Pincelada Pigments & Kubelka–Munk Recipe Search ---
var Si = [
    { id: `titanium-white`, name: `Titanium White`, hex: `#F5F5F0` },
    { id: `ivory-black`, name: `Ivory Black`, hex: `#1C1B19` },
    { id: `cadmium-yellow`, name: `Cadmium Yellow`, hex: `#FDDC00` },
    { id: `yellow-ochre`, name: `Yellow Ochre`, hex: `#C9922B` },
    { id: `cadmium-red`, name: `Cadmium Red`, hex: `#D8261C` },
    { id: `alizarin-crimson`, name: `Alizarin Crimson`, hex: `#8E1B2E` },
    { id: `ultramarine-blue`, name: `Ultramarine Blue`, hex: `#2A2E8C` },
    { id: `phthalo-blue`, name: `Phthalo Blue`, hex: `#123F8C` },
    { id: `phthalo-green`, name: `Phthalo Green`, hex: `#0B6B4E` },
    { id: `burnt-sienna`, name: `Burnt Sienna`, hex: `#7B3A1E` },
  ],
  Ci = 3,
  wi = 6,
  Ti = 8,
  Ei = (e, t) => (t ? Ei(t, e % t) : e),
  Di = (e) => {
    let [t, n, r] = o(e[0], e[1], e[2]);
    return { mode: `lab`, l: t, a: n, b: r };
  },
  Oi = Rt();
function ki(e) {
  let t = [],
    n = e.length,
    r = (i, a) => {
      if (a.length) {
        let n = (r, i) => {
          if (r === a.length)
            i.reduce((e, t) => Ei(e, t), 0) === 1 &&
              i.reduce((e, t) => e + t, 0) <= Ti &&
              t.push(a.map((t, n) => ({ paintId: e[t].id, parts: i[n] })));
          else for (let e = 1; e <= wi; e++) n(r + 1, [...i, e]);
        };
        n(0, []);
      }
      if (a.length !== Ci) for (let e = i; e < n; e++) r(e + 1, [...a, e]);
    };
  return (r(0, []), t);
}
function Ai(e, t) {
  let n = e.map((e) => [t.get(e.paintId), e.parts]),
    r = (0, Ae.mix)(...n).sRGB.map((e) => Math.round(e));
  return { parts: e, rgb: r, lab: o(r[0], r[1], r[2]) };
}
var ji = new Map();
function Mi(e = Si) {
  let t = e.map((e) => e.id).join(`|`);
  if (ji.has(t)) return ji.get(t);
  let n = new Map(e.map((e) => [e.id, new Ae.Color(e.hex)])),
    r = ki(e).map((e) => Ai(e, n));
  return (ji.set(t, r), r);
}
function Ni(e, t) {
  let [n, r, i] = o(e[0], e[1], e[2]),
    a = t[0],
    s = 1 / 0;
  for (let e of t) {
    let t = n - e.lab[0],
      o = r - e.lab[1],
      c = i - e.lab[2],
      l = t * t + o * o + c * c;
    l < s && ((s = l), (a = e));
  }
  let c = Oi(Di(e), Di(a.rgb));
  return { parts: a.parts, rgb: a.rgb, deltaE: c };
}
var Pi = 1280,
  Fi = 28,
  Ii = `sans-serif`,
  Li = `#1d1a16`,
  Ri = (e) =>
    String(e)
      .replace(/&/g, `&amp;`)
      .replace(/</g, `&lt;`)
      .replace(/>/g, `&gt;`)
      .replace(/"/g, `&quot;`),
  J = (e) => (Math.round(e * 100) / 100).toString();
function zi(e) {
  let t = ``;
  for (let n = e + 1; n > 0; n = Math.floor((n - 1) / 26))
    t = String.fromCharCode(65 + ((n - 1) % 26)) + t;
  return t;
}
var Bi = new Map(Si.map((e) => [e.id, e]));
function Vi({ width: e, height: t, canvasWidthCm: n, cellCm: r }) {
  if (!(n > 0) || !(r > 0))
    throw RangeError(`canvasWidthCm and cellCm must be positive`);
  let i = e / n,
    a = t / i,
    o = r * i,
    s = Math.ceil(n / r),
    c = Math.ceil(a / r),
    l = Math.max(6, Math.min(12, o * 0.22)),
    u = [];
  u.push(`<g id="guides" font-family="` + Ii + `" font-size="` + J(l) + `">`);
  for (let e = 1; e * r < n; e++) {
    let n = e * o;
    (u.push(
      `<line data-guide="v" x1="${J(n)}" y1="0" x2="${J(n)}" y2="${t}" stroke="#c2185b" stroke-opacity="0.35" stroke-width="0.5"/>`,
    ),
      u.push(
        `<text x="${J(n + 2)}" y="${J(l + 1)}" fill="#c2185b" fill-opacity="0.8">${e * r} cm</text>`,
      ));
  }
  for (let t = 1; t * r < a; t++) {
    let n = t * o;
    (u.push(
      `<line data-guide="h" x1="0" y1="${J(n)}" x2="${e}" y2="${J(n)}" stroke="#c2185b" stroke-opacity="0.35" stroke-width="0.5"/>`,
    ),
      u.push(
        `<text x="2" y="${J(n - 2)}" fill="#c2185b" fill-opacity="0.8">${t * r} cm</text>`,
      ));
  }
  for (let e = 0; e < s; e++)
    u.push(
      `<text x="${J(e * o + o / 2)}" y="${J(l * 2 + 2)}" text-anchor="middle" fill="#c2185b" fill-opacity="0.9">${zi(e)}</text>`,
    );
  for (let e = 0; e < c; e++)
    u.push(
      `<text x="${J(o / 2 + l * 0.6)}" y="${J(e * o + o / 2 + l * 0.35)}" text-anchor="middle" fill="#c2185b" fill-opacity="0.9">${e + 1}</text>`,
    );
  return (u.push(`</g>`), u.join(``));
}
function Hi(e) {
  let t = ``;
  for (let n of e)
    for (let e of n)
      e.length &&
        (t += `M` + e.map(([e, t]) => `${J(e)} ${J(t)}`).join(`L`) + `Z`);
  return t;
}
function Ui(e, t, n) {
  let r = [],
    i = t;
  e.parts.forEach((e, t) => {
    let a = Bi.get(e.paintId);
    (t > 0 &&
      (r.push(
        `<text x="${J(i)}" y="${n + 17}" font-family="${Ii}" font-size="11" fill="${Li}">+</text>`,
      ),
      (i += 14)),
      r.push(
        `<rect x="${J(i)}" y="${n + 6}" width="12" height="12" fill="${a.hex}" stroke="${Li}" stroke-opacity="0.25" stroke-width="0.5"/>`,
      ));
    let o = `${e.parts} × ${a.name}`;
    (r.push(
      `<text x="${J(i + 17)}" y="${n + 17}" font-family="${Ii}" font-size="11" fill="${Li}">${Ri(o)}</text>`,
    ),
      (i += 17 + o.length * 6.1 + 12));
  });
  let a = e.deltaE > 6 ? ` · approximate` : ``;
  return (
    r.push(
      `<text x="${J(i + 6)}" y="${n + 17}" font-family="${Ii}" font-size="11" fill="${e.deltaE > 6 ? `#8a3b12` : `#6b645a`}">ΔE ${e.deltaE.toFixed(1)}${a}</text>`,
    ),
    r.join(``)
  );
}
// --- Study SVG Assembly (outlines, color fills, numbers, grid guides, legend) ---
function Wi({
  width: e,
  height: t,
  shapes: n,
  palette: r,
  recipes: i = null,
  guidesSvg: a = null,
}) {
  let o = Math.max(e, Pi),
    s = (o - e) / 2,
    c = o / 2,
    l = t + 24,
    u = l + Math.ceil(r.length / 2) * Fi + 16,
    d = n.map((e) => Hi(e.polygons)).join(``),
    cFills = n
      .map((e) => {
        let col = r.find((c) => c.id === e.paletteId);
        return col
          ? `<path data-palette-id="${e.paletteId}" d="${Hi(e.polygons)}" fill="rgb(${col.rgb.join(`,`)})" fill-rule="evenodd"/>`
          : ``;
      })
      .join(``),
    f = n
      .filter((e) => e.label)
      .map((e) => {
        let t = Math.min(14, Math.max(5, e.label.r * 0.9));
        return `<text x="${J(e.label.x)}" y="${J(e.label.y)}" text-anchor="middle" dominant-baseline="central" font-family="${Ii}" font-size="${J(t)}" fill="${Li}">${e.paletteId}</text>`;
      })
      .join(``),
    p = r
      .map((e, t) => {
        let n = t % 2,
          r = Math.floor(t / 2),
          a = n * c + 8,
          o = l + r * Fi,
          [s, u, d] = e.rgb,
          f = `<rect x="${J(a)}" y="${o + 2}" width="24" height="24" fill="rgb(${s},${u},${d})" stroke="${Li}" stroke-width="0.6"/>`;
        f += `<text x="${J(a + 34)}" y="${o + 19}" font-family="${Ii}" font-size="14" font-weight="600" fill="${Li}">${e.id}</text>`;
        let p = i ? i.get(e.id) : null;
        return (p && (f += Ui(p, a + 62, o)), f);
      })
      .join(``);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${u}" viewBox="0 0 ${o} ${u}">`,
    `<rect width="${o}" height="${u}" fill="#ffffff"/>`,
    `<g transform="translate(${J(s)},0)">`,
    `<rect width="${e}" height="${t}" fill="#ffffff"/>`,
    `<g id="color-fills" opacity="0">${cFills}</g>`,
    a || ``,
    `<path d="${d}" fill="none" stroke="#222" stroke-width="0.6" fill-rule="evenodd"/>`,
    f,
    `</g>`,
    `<g id="legend">${p}</g>`,
    `</svg>`,
  ].join(``);
}
function Gi(e, t = 2) {
  return new Promise((n, r) => {
    let i = URL.createObjectURL(new Blob([e], { type: `image/svg+xml` })),
      a = new Image();
    ((a.onload = () => {
      let e = a.naturalWidth || a.width,
        o = a.naturalHeight || a.height,
        s = document.createElement(`canvas`);
      ((s.width = Math.round(e * t)), (s.height = Math.round(o * t)));
      let c = s.getContext(`2d`);
      ((c.fillStyle = `#ffffff`),
        c.fillRect(0, 0, s.width, s.height),
        c.drawImage(a, 0, 0, s.width, s.height),
        URL.revokeObjectURL(i),
        s.toBlob(
          (e) => (e ? n(e) : r(Error(`PNG encode failed`))),
          `image/png`,
        ));
    }),
      (a.onerror = () => {
        (URL.revokeObjectURL(i), r(Error(`SVG rasterize failed`)));
      }),
      (a.src = i));
  });
}
var Y = (e) => document.getElementById(e),
  Ki = 2,
  X = {
    img: null,
    k: 12,
    paintIds: new Set(Si.map((e) => e.id)),
    palette: [],
    recipes: new Map(),
    areaPct: new Map(),
    showColor: !1,
    svg: ``,
    previewRaf: 0,
    sheetTimer: 0,
    pinnedId: null,
    dawned: !1,
    view: { s: 1, x: 0, y: 0 },
  };
function qi(e, t = !1) {
  let n = Y(`status`);
  ((n.textContent = e), n.classList.toggle(`error`, t));
}
async function Ji(e) {
  if (e) {
    qi(`Reading the photograph…`);
    try {
      let t = await createImageBitmap(e, { imageOrientation: `from-image` }),
        { width: n, height: r } = s(t.width, t.height),
        i = document.createElement(`canvas`);
      ((i.width = n), (i.height = r));
      let a = i.getContext(`2d`, { willReadFrequently: !0 });
      (a.drawImage(t, 0, 0, n, r),
        t.close?.(),
        (X.img = c(a.getImageData(0, 0, n, r))),
        qi(``),
        (Y(`empty`).hidden = !0),
        (Y(`sheet-stage`).hidden = !1),
        (Y(`toggle-color`).disabled = !1),
        (Y(`save-svg`).disabled = !1),
        (Y(`save-png`).disabled = !1),
        na(),
        Zi(),
        $i(0));
    } catch {
      qi(`This file is not a supported image.`, !0);
    }
  }
}
var Yi = Y(`drop`),
  Xi = Y(`file`);
(Xi.addEventListener(`change`, () => Ji(Xi.files[0])),
  [`dragenter`, `dragover`].forEach((e) =>
    Yi.addEventListener(e, (e) => {
      (e.preventDefault(), Yi.classList.add(`over`));
    }),
  ),
  [`dragleave`, `drop`].forEach((e) =>
    Yi.addEventListener(e, (e) => {
      (e.preventDefault(), Yi.classList.remove(`over`));
    }),
  ),
  Yi.addEventListener(`drop`, (e) => Ji(e.dataTransfer.files[0])));
function Zi() {
  X.previewRaf ||= requestAnimationFrame(() => {
    ((X.previewRaf = 0), Qi());
  });
}
function Qi() {
  let e = X.img;
  if (!e) return;
  let { palette: t, labels: n } = m(e, X.k),
    r = new Map(t.map((e) => [e.id, e.rgb])),
    i = Y(`preview`);
  ((i.width = e.width), (i.height = e.height));
  let a = i.getContext(`2d`),
    o = a.createImageData(e.width, e.height);
  for (let e = 0; e < n.length; e++) {
    let t = r.get(n[e]);
    ((o.data[e * 4] = t[0]),
      (o.data[e * 4 + 1] = t[1]),
      (o.data[e * 4 + 2] = t[2]),
      (o.data[e * 4 + 3] = 255));
  }
  (a.putImageData(o, 0, 0),
    (Y(`count`).textContent =
      `${t.length} ${t.length === 1 ? `color` : `colors`}`));
  let s = Y(`tone-note`);
  ((s.hidden = t.length >= X.k),
    (s.textContent = `This photograph has only ${t.length} distinct ${t.length === 1 ? `tone` : `tones`}.`));
}
function $i(e = 200) {
  (clearTimeout(X.sheetTimer), (X.sheetTimer = setTimeout(ra, e)));
}
var ea = () => Si.filter((e) => X.paintIds.has(e.id));
function ta() {
  let e = X.img,
    t = Y(`guides-on`).checked,
    n = parseFloat(Y(`canvas-cm`).value),
    r = parseFloat(Y(`cell-cm`).value),
    i = n > 0 && r > 0,
    a = Y(`guide-error`);
  return (
    (a.hidden = !(t && !i)),
    (a.textContent = `Canvas width and cell size must be above zero.`),
    na(),
    !t || !i || !e
      ? null
      : Vi({ width: e.width, height: e.height, canvasWidthCm: n, cellCm: r })
  );
}
function na() {
  let e = X.img,
    t = parseFloat(Y(`canvas-cm`).value),
    n = Y(`guide-height`);
  n.textContent =
    !e || !(t > 0)
      ? `Canvas height: —`
      : `Canvas height: ${Math.round(t * (e.height / e.width) * 10) / 10} cm`;
}
// --- Main Study Render Pipeline ---
function ra() {
  let e = X.img;
  if (!e) return;
  let dFactor = Number(Y(`detail`)?.value || 4) * 1e-4,
    t = Math.max(20, Math.round(e.width * e.height * dFactor)),
    { palette: n, map: m, shapes: r } = ke(e, X.k, t),
    totalArea = e.width * e.height,
    areaSums = new Map();
  for (let reg of m.regions) {
    areaSums.set(reg.paletteId, (areaSums.get(reg.paletteId) || 0) + reg.area);
  }
  X.areaPct = new Map(
    n.map((c) => [c.id, Math.max(1, Math.round(((areaSums.get(c.id) || 0) / totalArea) * 100))]),
  );
  let i = Mi(ea()),
    a = new Map(n.map((e) => [e.id, Ni(e.rgb, i)])),
    o = Wi({
      width: e.width,
      height: e.height,
      shapes: r,
      palette: n,
      recipes: a,
      guidesSvg: ta(),
    });
  ((X.palette = n), (X.recipes = a), (X.svg = o));
  let s = Y(`sheet-stage`);
  ((s.innerHTML = o),
    applyColorVisibility(),
    X.dawned || ((X.dawned = !0), s.classList.add(`dawn`)),
    la(n, a));
}
function applyColorVisibility(highlightId = null) {
  let g = document.querySelector(`#sheet-stage #color-fills`);
  if (!g) return;
  if (highlightId !== null) {
    g.setAttribute(`opacity`, `1`);
    g.querySelectorAll(`path`).forEach((p) => {
      p.setAttribute(`opacity`, Number(p.dataset.paletteId) === highlightId ? `1` : `0.12`);
    });
  } else {
    g.setAttribute(`opacity`, X.showColor ? `0.88` : `0`);
    g.querySelectorAll(`path`).forEach((p) => p.setAttribute(`opacity`, `1`));
  }
}
var ia = Y(`tip`);
// --- Interactive Recipe Tooltip & Palette Bar ---
function aa(e, t) {
  let n = t.parts
      .map((e) => {
        let t = Si.find((t) => t.id === e.paintId),
          n = e.parts === 1 ? `part` : `parts`;
        return `<li><span class="sw" style="background:${t.hex}"></span><span>${e.parts} ${n} ${t.name}</span></li>`;
      })
      .join(``),
    r = t.deltaE > 6 ? `<span class="badge">approximate · limited by selected paints</span>` : ``,
    pct = X.areaPct.get(e.id) || 1,
    i = (e) => `rgb(${e.join(`,`)})`;
  return `
    <h3>Mix for color ${e.id} · ${pct}% of canvas</h3>
    <div class="pair">
      <figure><div class="sw" style="background:${i(e.rgb)}"></div><figcaption>Target</figcaption></figure>
      <figure><div class="sw" style="background:${i(t.rgb)}"></div><figcaption>Achievable mix</figcaption></figure>
    </div>
    <ul class="recipe">${n}</ul>
    <p class="de">ΔE ${t.deltaE.toFixed(1)} ${r}</p>
    <p class="tip-note">Tip: add dark pigments gradually into lighter ones.</p>`;
}
function oa(e) {
  let t = Y(`bar-wrap`).getBoundingClientRect(),
    n = e.getBoundingClientRect();
  ia.hidden = !1;
  let r = ia.offsetWidth,
    i = n.left - t.left + n.width / 2 - r / 2;
  ((i = Math.max(0, Math.min(i, t.width - r))),
    (ia.style.left = `${i}px`),
    (ia.style.top = `${n.bottom - t.top + 14}px`));
}
function sa(e, t) {
  ((ia.innerHTML = aa(t, X.recipes.get(t.id))), oa(e), applyColorVisibility(t.id));
}
function ca() {
  ((ia.hidden = !0),
    (X.pinnedId = null),
    applyColorVisibility(null),
    document
      .querySelectorAll(`.tessera.pinned`)
      .forEach((e) => e.classList.remove(`pinned`)));
}
function la(e, t) {
  let n = Y(`bar`);
  n.innerHTML = ``;
  for (let t of e) {
    let e = document.createElement(`button`);
    ((e.type = `button`),
      (e.className = `tessera`),
      (e.dataset.id = t.id),
      e.setAttribute(`aria-label`, `Color ${t.id}. Show how to mix it.`),
      (e.innerHTML = `<span class="chip" style="background:rgb(${t.rgb.join(`,`)})"></span><span class="num">${t.id}</span><span class="pct">${X.areaPct.get(t.id) || 1}%</span>`),
      e.addEventListener(`mouseenter`, () => {
        X.pinnedId === null && sa(e, t);
      }),
      e.addEventListener(`mouseleave`, () => {
        X.pinnedId === null && ca();
      }),
      e.addEventListener(`focus`, () => {
        X.pinnedId === null && sa(e, t);
      }),
      e.addEventListener(`blur`, () => {
        X.pinnedId === null && ca();
      }),
      e.addEventListener(`click`, () => {
        X.pinnedId === t.id
          ? ca()
          : (document
              .querySelectorAll(`.tessera.pinned`)
              .forEach((e) => e.classList.remove(`pinned`)),
            (X.pinnedId = t.id),
            e.classList.add(`pinned`),
            sa(e, t));
      }),
      n.appendChild(e));
  }
}
(document.addEventListener(`click`, (e) => {
  Y(`bar-wrap`).contains(e.target) || ca();
}),
  document.addEventListener(`keydown`, (e) => {
    e.key === `Escape` && ca();
  }));
function ua() {
  let e = Y(`paints`);
  for (let t of Si) {
    let n = document.createElement(`li`),
      r = document.createElement(`label`),
      i = document.createElement(`input`);
    ((i.type = `checkbox`),
      (i.checked = !0),
      (i.value = t.id),
      i.addEventListener(`change`, () => {
        if (i.checked) X.paintIds.add(t.id);
        else {
          if (X.paintIds.size <= Ki) {
            ((i.checked = !0),
              (Y(`paint-note`).textContent =
                `Keep at least two pigments selected.`),
              Y(`paint-note`).classList.add(`warn`));
            return;
          }
          X.paintIds.delete(t.id);
        }
        ((Y(`paint-note`).textContent =
          `Mixes are built from the checked pigments. Keep at least two.`),
          Y(`paint-note`).classList.remove(`warn`),
          $i(50));
      }));
    let a = document.createElement(`span`);
    ((a.className = `chip-sm`),
      (a.style.background = t.hex),
      r.append(i, a, document.createTextNode(t.name)),
      n.appendChild(r),
      e.appendChild(n));
  }
}
(ua(),
  Y(`colors`).addEventListener(`input`, (e) => {
    ((X.k = Number(e.target.value)), Zi(), $i(200));
  }),
  Y(`detail`).addEventListener(`input`, (e) => {
    let v = Number(e.target.value);
    Y(`detail-val`).textContent = v <= 3 ? `Fine` : v <= 6 ? `Medium` : `Simple`;
    $i(200);
  }),
  Y(`preset-basic`).addEventListener(`click`, () => {
    let basic = new Set([
      `titanium-white`,
      `cadmium-yellow`,
      `cadmium-red`,
      `ultramarine-blue`,
      `ivory-black`,
    ]);
    X.paintIds = new Set(basic);
    Y(`paints`)
      .querySelectorAll(`input[type=checkbox]`)
      .forEach((cb) => {
        cb.checked = basic.has(cb.value);
      });
    Y(`paint-note`).textContent =
      `Basic 5-paint kit selected. Mixes are built from these pigments.`;
    Y(`paint-note`).classList.remove(`warn`);
    $i(50);
  }),
  Y(`toggle-color`).addEventListener(`click`, (e) => {
    X.showColor = !X.showColor;
    e.currentTarget.classList.toggle(`active`, X.showColor);
    e.currentTarget.textContent = X.showColor ? `Hide color` : `Show color`;
    applyColorVisibility(X.pinnedId);
  }),
  [`guides-on`, `canvas-cm`, `cell-cm`].forEach((e) =>
    Y(e).addEventListener(`input`, () => $i(150)),
  ),
  Y(`guides-on`).addEventListener(`change`, () => $i(0)),
  Y(`canvas-cm`).addEventListener(`input`, na));
var Z = Y(`viewport`),
  da = Y(`sheet-stage`),
  Q = X.view,
  fa = (e, t, n) => Math.min(n, Math.max(t, e));
function pa() {
  ((da.style.transform = `translate(${Q.x}px, ${Q.y}px) scale(${Q.s})`),
    Z.classList.toggle(`zoomed`, Q.s > 1));
}
function ma() {
  let e = Z.clientWidth,
    t = Z.clientHeight,
    n = da.offsetWidth,
    r = da.offsetHeight;
  Q.s <= 1
    ? ((Q.x = 0), (Q.y = 0))
    : ((Q.x = fa(Q.x, e - n * Q.s - 18, 18)),
      (Q.y = fa(Q.y, t - r * Q.s - 18, 18)));
}
function ha(e, t, n) {
  let r = Z.getBoundingClientRect(),
    i = e - r.left,
    a = t - r.top,
    o = fa(Q.s * n, 1, 8),
    s = o / Q.s;
  ((Q.x = i - (i - Q.x) * s), (Q.y = a - (a - Q.y) * s), (Q.s = o), ma(), pa());
}
Z.addEventListener(
  `wheel`,
  (e) => {
    X.img &&
      (e.preventDefault(),
      ha(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 1 / 1.15));
  },
  { passive: !1 },
);
var $ = new Map(),
  ga = 0,
  _a = (e, t) => Math.hypot(e.x - t.x, e.y - t.y);
(Z.addEventListener(`pointerdown`, (e) => {
  X.img &&
    (Z.setPointerCapture(e.pointerId),
    $.set(e.pointerId, { x: e.clientX, y: e.clientY }),
    $.size === 2 && (ga = _a(...$.values())),
    Q.s > 1 && Z.classList.add(`dragging`));
}),
  Z.addEventListener(`pointermove`, (e) => {
    if (!$.has(e.pointerId)) return;
    let t = $.get(e.pointerId),
      n = { x: e.clientX, y: e.clientY };
    if (($.set(e.pointerId, n), $.size === 1 && Q.s > 1))
      ((Q.x += n.x - t.x), (Q.y += n.y - t.y), ma(), pa());
    else if ($.size === 2) {
      let [e, t] = [...$.values()],
        n = _a(e, t);
      (ga > 0 && ha((e.x + t.x) / 2, (e.y + t.y) / 2, n / ga), (ga = n));
    }
  }));
var va = (e) => {
  ($.delete(e.pointerId),
    $.size < 2 && (ga = 0),
    $.size === 0 && Z.classList.remove(`dragging`));
};
(Z.addEventListener(`pointerup`, va),
  Z.addEventListener(`pointercancel`, va),
  Y(`reset`).addEventListener(`click`, () => {
    ((Q.s = 1), (Q.x = 0), (Q.y = 0), pa());
  }));
function ya(e, t) {
  let n = URL.createObjectURL(e),
    r = document.createElement(`a`);
  ((r.href = n),
    (r.download = t),
    document.body.appendChild(r),
    r.click(),
    r.remove(),
    setTimeout(() => URL.revokeObjectURL(n), 1e3));
}
(Y(`save-svg`).addEventListener(`click`, () => {
  X.svg && ya(new Blob([X.svg], { type: `image/svg+xml` }), `pincelada.svg`);
}),
  Y(`save-png`).addEventListener(`click`, async () => {
    if (X.svg) {
      qi(`Rendering PNG…`);
      try {
        (ya(await Gi(X.svg, 2), `pincelada.png`), qi(``));
      } catch {
        qi(`The PNG could not be rendered.`, !0);
      }
    }
  }));
