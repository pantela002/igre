(function() {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`))
        return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`))
        n(e);
    new MutationObserver(e => {
        for (let t of e)
            if (t.type === `childList`)
                for (let e of t.addedNodes)
                    e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(e) {
        let t = {};
        return e.integrity && (t.integrity = e.integrity),
        e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
        t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`,
        t
    }
    function n(e) {
        if (e.ep)
            return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n)
    }
}
)();
var e = 1600
  , t = Math.PI * 2
  , n = (e, t, n) => e < t ? t : e > n ? n : e
  , r = (e, t, n) => e + (t - e) * n
  , i = (e, t) => e + Math.random() * (t - e)
  , a = e => Math.floor(Math.random() * e)
  , o = e => e[a(e.length)]
  , s = (e, t) => Math.hypot(e.x - t.x, e.y - t.y)
  , c = (e, n) => {
    let r = (n - e) % t;
    return r > Math.PI && (r -= t),
    r < -Math.PI && (r += t),
    r
}
  , l = (e, t, r) => e + n(c(e, t), -r, r);
function u(e) {
    let t = [...e];
    for (let e = t.length - 1; e > 0; e--) {
        let n = a(e + 1);
        [t[e],t[n]] = [t[n], t[e]]
    }
    return t
}
var d = e => e.toLowerCase().replace(/đ/g, `dj`).normalize(`NFD`).replace(/[̀-ͯ]/g, ``).replace(/[^a-z0-9]/g, ``)
  , f = e => e.replace(/[&<>"']/g, e => `&#` + e.charCodeAt(0) + `;`);
function p(e, t, r) {
    let i = n(e.x, r.x, r.x + r.w)
      , a = n(e.y, r.y, r.y + r.h)
      , o = e.x - i
      , s = e.y - a
      , c = o * o + s * s;
    if (c >= t * t)
        return null;
    if (c > 1e-6) {
        let n = Math.sqrt(c)
          , r = o / n
          , l = s / n;
        return e.x = i + r * t,
        e.y = a + l * t,
        {
            nx: r,
            ny: l
        }
    }
    let l = e.x - r.x
      , u = r.x + r.w - e.x
      , d = e.y - r.y
      , f = r.y + r.h - e.y
      , p = Math.min(l, u, d, f);
    return p === l ? (e.x = r.x - t,
    {
        nx: -1,
        ny: 0
    }) : p === u ? (e.x = r.x + r.w + t,
    {
        nx: 1,
        ny: 0
    }) : p === d ? (e.y = r.y - t,
    {
        nx: 0,
        ny: -1
    }) : (e.y = r.y + r.h + t,
    {
        nx: 0,
        ny: 1
    })
}
var m = (e, t, n, r=0) => e > n.x - r && e < n.x + n.w + r && t > n.y - r && t < n.y + n.h + r
  , h = `#241a45`
  , g = `"Baloo 2", "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
function _(e, t) {
    let n = parseInt(e.slice(1), 16)
      , r = t < 0 ? 0 : 255
      , i = Math.abs(t)
      , a = e => Math.round(e + (r - e) * i);
    return `rgb(${a(n >> 16)},${a(n >> 8 & 255)},${a(n & 255)})`
}
function v(e, n, r, i, a, o=0, s=h) {
    e.beginPath(),
    e.arc(n, r, Math.max(0, i), 0, t),
    a && (e.fillStyle = a,
    e.fill()),
    o && (e.lineWidth = o,
    e.strokeStyle = s,
    e.stroke())
}
function y(e, t, n, r, i, a, o, s=0, c=h) {
    e.beginPath(),
    e.roundRect(t, n, r, i, Math.max(0, Math.min(a, r / 2, i / 2))),
    o && (e.fillStyle = o,
    e.fill()),
    s && (e.lineWidth = s,
    e.strokeStyle = c,
    e.stroke())
}
function b(e, t, n, r, i, a=`#fff`, o={}) {
    e.font = `800 ${i}px ${g}`,
    e.textAlign = o.align || `center`,
    e.textBaseline = `middle`,
    e.lineJoin = `round`;
    let s = o.w ?? Math.max(4, i * .2);
    s && (e.lineWidth = s,
    e.strokeStyle = o.stroke || `#241a45`,
    e.strokeText(t, n, r, o.max)),
    e.fillStyle = a,
    e.fillText(t, n, r, o.max)
}
function x(e, t, n, r, i) {
    e.font = `${i}px ${g}`,
    e.textAlign = `center`,
    e.textBaseline = `middle`,
    e.fillStyle = `#000`,
    e.fillText(t, n, r)
}
function S(e, t, n, r, i, a, o=`#fff`, s=!0) {
    e.font = `800 ${i}px ${g}`;
    let c = []
      , l = ``;
    for (let n of t.split(` `)) {
        let t = l ? l + ` ` + n : n;
        e.measureText(t).width > a && l ? (c.push(l),
        l = n) : l = t
    }
    c.push(l),
    c.forEach( (t, a) => b(e, t, n, r + (a - (c.length - 1) / 2) * i * 1.15, i, o, {
        w: s ? void 0 : 0
    }))
}
function C(e, n, r, i, a=i * .4) {
    e.fillStyle = `rgba(20,10,50,.25)`,
    e.beginPath(),
    e.ellipse(n, r, i, a, 0, 0, t),
    e.fill()
}
function w(e, t, n, r, i, a=0, o=0) {
    e.beginPath();
    for (let i = 0; i < 10; i++) {
        let a = o - Math.PI / 2 + i * Math.PI / 5
          , s = i % 2 ? r * .48 : r;
        e.lineTo(t + Math.cos(a) * s, n + Math.sin(a) * s)
    }
    e.closePath(),
    e.fillStyle = i,
    e.fill(),
    a && (e.lineWidth = a,
    e.strokeStyle = h,
    e.lineJoin = `round`,
    e.stroke())
}
function T(e, n, r, i, a, o, s={}) {
    let c = o < 0 ? -1 : o & 15
      , l = o < 0 ? 0 : o >> 4
      , u = s.lw ?? Math.max(2, i * .13)
      , d = s.face ?? Math.PI / 2
      , f = s.walk ?? 0
      , p = Math.abs(Math.sin(f)) * i * .14;
    s.noShadow || C(e, n, r + i * .95, i * .85, i * .3),
    e.save(),
    e.translate(n, r - p),
    e.lineJoin = `round`,
    e.lineCap = `round`;
    let m = Math.sin(f) * i * .22;
    for (let n of [-1, 1])
        e.beginPath(),
        e.ellipse(n * i * .4, i * .88 + p + n * m * .5, i * .28, i * .2, 0, 0, t),
        e.fillStyle = _(a.startsWith(`#`) ? a : `#888888`, -.35),
        e.fill(),
        e.lineWidth = u,
        e.strokeStyle = h,
        e.stroke();
    D(e, i, c, a, u),
    e.beginPath(),
    e.ellipse(0, 0, i * .88, i, 0, 0, t),
    e.fillStyle = a,
    e.fill(),
    e.save(),
    e.clip(),
    e.fillStyle = `rgba(255,255,255,.22)`,
    e.beginPath(),
    e.ellipse(-i * .35, -i * .45, i * .45, i * .35, -.5, 0, t),
    e.fill(),
    e.fillStyle = `rgba(30,10,60,.16)`,
    e.beginPath(),
    e.ellipse(0, i * .95, i, i * .45, 0, 0, t),
    e.fill(),
    s.accent && (e.fillStyle = s.accent,
    e.fillRect(-i, i * .35, i * 2, i * .28),
    e.fillStyle = h,
    e.fillRect(-i, i * .35, i * 2, u * .5),
    e.fillRect(-i, i * .63, i * 2, u * .5)),
    e.restore(),
    e.beginPath(),
    e.ellipse(0, 0, i * .88, i, 0, 0, t),
    e.lineWidth = u,
    e.strokeStyle = h,
    e.stroke();
    let g = Math.cos(d) * i * .26
      , y = Math.sin(d) * i * .16;
    for (let n of [-1, 1]) {
        let r = n * i * .3 + g
          , a = -i * .16 + y;
        if (s.mood === `dead`) {
            e.lineWidth = u,
            e.strokeStyle = h;
            let t = i * .15;
            e.beginPath(),
            e.moveTo(r - t, a - t),
            e.lineTo(r + t, a + t),
            e.moveTo(r + t, a - t),
            e.lineTo(r - t, a + t),
            e.stroke()
        } else
            e.beginPath(),
            e.ellipse(r, a, i * .22, i * .28, 0, 0, t),
            e.fillStyle = `#fff`,
            e.fill(),
            e.lineWidth = u * .7,
            e.strokeStyle = h,
            e.stroke(),
            v(e, r + Math.cos(d) * i * .08, a + Math.sin(d) * i * .1, i * .12, h),
            s.mood === `mad` && (e.lineWidth = u,
            e.beginPath(),
            e.moveTo(r - i * .2, a - i * (n < 0 ? .38 : .22)),
            e.lineTo(r + i * .2, a - i * (n < 0 ? .22 : .38)),
            e.stroke())
    }
    O(e, i, l, g, y, u),
    s.mood === `happy` && (e.beginPath(),
    e.arc(g, i * .18 + y, i * .22, 0, Math.PI),
    e.closePath(),
    e.fillStyle = `#7a1f3d`,
    e.fill(),
    e.lineWidth = u * .6,
    e.strokeStyle = h,
    e.stroke()),
    k(e, i, c, a, u),
    e.restore(),
    s.name && b(e, s.name, n, r - i * 1.75 + (s.nameDy || 0), Math.max(18, Math.min(26, i * .75)), s.nameColor || `#fff`, {
        w: 5, max: 170
    })
}
function E(e, t, n, r) {
    e.beginPath();
    for (let n = 0; n < t.length; n += 2)
        e.lineTo(t[n], t[n + 1]);
    e.closePath(),
    e.fillStyle = n,
    e.fill(),
    e.lineWidth = r,
    e.strokeStyle = h,
    e.stroke()
}
function D(e, n, r, i, a) {
    if (r === 0)
        for (let t of [-1, 1])
            E(e, [t * n * .8, -n * .4, t * n * .75, -n * 1.2, t * n * .2, -n * .85], i, a);
    if (r === 1)
        for (let r of [-1, 1])
            e.beginPath(),
            e.ellipse(r * n * .35, -n * 1.15, n * .2, n * .55, r * .2, 0, t),
            e.fillStyle = i,
            e.fill(),
            e.lineWidth = a,
            e.strokeStyle = h,
            e.stroke(),
            e.beginPath(),
            e.ellipse(r * n * .35, -n * 1.12, n * .08, n * .36, r * .2, 0, t),
            e.fillStyle = `#ffb3c7`,
            e.fill();
    if (r === 2)
        for (let t of [-1, 1])
            E(e, [t * n * .75, -n * .5, t * n * .8, -n * 1.25, t * n * .35, -n * .85], `#fff3d6`, a);
    r === 4 && E(e, [-n * .5, -n * .75, -n * .5, -n * 1.2, -n * .2, -n * .98, -n * .05, -n * 1.4, n * .15, +-n, n * .45, -n * 1.25, n * .5, -n * .75], `#ff3ea5`, a)
}
function O(e, n, r, i, a, o) {
    if (!r)
        return;
    e.lineWidth = o * .8,
    e.strokeStyle = h;
    let s = -n * .16 + a;
    if (r === 1 || r === 2) {
        for (let a of [-1, 1])
            e.beginPath(),
            e.arc(a * n * .3 + i, s, n * .27, 0, t),
            r === 2 && (e.fillStyle = `#1d1730`,
            e.fill()),
            e.stroke();
        if (e.beginPath(),
        e.moveTo(-n * .03 + i, s - n * .04),
        e.lineTo(n * .03 + i, s - n * .04),
        e.stroke(),
        r === 2) {
            e.fillStyle = `rgba(255,255,255,.45)`;
            for (let r of [-1, 1])
                e.beginPath(),
                e.ellipse(r * n * .3 + i - n * .09, s - n * .1, n * .07, n * .04, -.6, 0, t),
                e.fill()
        }
    }
    if (r === 3) {
        let r = n * .2 + a;
        e.fillStyle = `#5a3a1e`;
        for (let a of [-1, 1])
            e.beginPath(),
            e.ellipse(i + a * n * .17, r, n * .2, n * .09, a * -.35, 0, t),
            e.fill(),
            e.stroke()
    }
    if (r === 4) {
        let t = n * .78;
        E(e, [0, t, -n * .32, t - n * .17, -n * .32, t + n * .17], `#ff4757`, o * .8),
        E(e, [0, t, n * .32, t - n * .17, n * .32, t + n * .17], `#ff4757`, o * .8),
        v(e, 0, t, n * .09, `#ffd93d`, o * .6)
    }
}
function k(e, n, r, i, a) {
    if (r === 3 && (e.lineWidth = a,
    e.strokeStyle = h,
    e.beginPath(),
    e.moveTo(0, -n * .95),
    e.lineTo(0, -n * 1.35),
    e.stroke(),
    v(e, 0, -n * 1.4, n * .18, `#7dff6a`, a)),
    r === 5 && (E(e, [-n * .5, -n * .78, 0, -n * 1.65, n * .5, -n * .78], `#4bd5ff`, a),
    v(e, 0, -n * 1.65, n * .16, `#ffd93d`, a * .8)),
    r === 6 && E(e, [-n * .6, -n * .72, -n * .65, -n * 1.35, -n * .3, -n * 1.05, 0, -n * 1.45, n * .3, -n * 1.05, n * .65, -n * 1.35, n * .6, -n * .72], `#ffd93d`, a),
    r === 7 && (y(e, -n * .5, -n * 1.35, n, n * .6, n * .2, `#a0622d`, a),
    e.beginPath(),
    e.ellipse(0, -n * .75, n, n * .2, 0, 0, t),
    e.fillStyle = `#a0622d`,
    e.fill(),
    e.stroke()),
    r === 8 && (e.beginPath(),
    e.ellipse(0, -n * .78, n * .72, n * .42, 0, Math.PI, t),
    e.closePath(),
    e.fillStyle = `#2e86ff`,
    e.fill(),
    e.lineWidth = a,
    e.strokeStyle = h,
    e.stroke(),
    e.beginPath(),
    e.ellipse(n * .55, -n * .8, n * .55, n * .13, .12, 0, t),
    e.fillStyle = `#1f5fc0`,
    e.fill(),
    e.stroke(),
    v(e, 0, -n * 1.2, n * .09, `#ffd93d`, a * .6)),
    r === 9 && (y(e, -n * .42, -n * 1.7, n * .84, n * .95, n * .08, `#2a2438`, a),
    e.fillStyle = `#ff4757`,
    e.fillRect(-n * .42 + a / 2, +-n, n * .84 - a, n * .16),
    e.beginPath(),
    e.ellipse(0, -n * .76, n * .8, n * .17, 0, 0, t),
    e.fillStyle = `#2a2438`,
    e.fill(),
    e.stroke()),
    r === 10 && (e.beginPath(),
    e.ellipse(0, -n * 1.35, n * .55, n * .16, 0, 0, t),
    e.lineWidth = a * 2.2,
    e.strokeStyle = h,
    e.stroke(),
    e.lineWidth = a * 1.2,
    e.strokeStyle = `#ffe66d`,
    e.stroke()),
    r === 11) {
        for (let r = 0; r < 5; r++) {
            let i = r / 5 * t;
            v(e, n * .38 + Math.cos(i) * n * .2, -n * .88 + Math.sin(i) * n * .2, n * .16, `#ff7ad9`, a * .6)
        }
        v(e, n * .38, -n * .88, n * .13, `#ffd93d`, a * .6)
    }
    if (r === 12) {
        for (let t of [-1, 1])
            E(e, [t * n * .55, -n * .78, t * n * 1.05, -n * 1.25, t * n * .95, -n * 1.55, t * n * .7, -n * 1.05], `#fff3d6`, a);
        e.beginPath(),
        e.ellipse(0, -n * .78, n * .7, n * .48, 0, Math.PI, t),
        e.closePath(),
        e.fillStyle = `#9aa3b5`,
        e.fill(),
        e.lineWidth = a,
        e.strokeStyle = h,
        e.stroke()
    }
    r === 13 && (e.beginPath(),
    e.ellipse(0, -n * .8, n * .74, n * .5, 0, Math.PI, t),
    e.closePath(),
    e.fillStyle = `#ff4757`,
    e.fill(),
    e.lineWidth = a,
    e.strokeStyle = h,
    e.stroke(),
    y(e, -n * .78, -n * .9, n * 1.56, n * .26, n * .12, `#fff`, a),
    v(e, 0, -n * 1.36, n * .2, `#fff`, a))
}
var A = new Map;
function ee(e, t, n=`ok`) {
    let r = e + t + n
      , i = A.get(r);
    if (i)
        return i;
    let a = document.createElement(`canvas`);
    return a.width = a.height = 200,
    T(a.getContext(`2d`), 100, 118, 58, e, t, {
        mood: n,
        noShadow: !0,
        lw: 7
    }),
    i = a.toDataURL(),
    A.set(r, i),
    i
}
function te(t) {
    // Match cached layers to the actual TV buffer instead of scaling a 2400x1350 image every frame.
    const screen = document.getElementById('cv');
    const layer = document.createElement('canvas');
    layer.width = screen.width;
    layer.height = screen.height;
    const ctx = layer.getContext('2d');
    ctx.scale(layer.width / e, layer.height / 900);
    t(ctx);
    return layer;
}
function ne(e, t, n=`#8d7bd8`, r=`#5b49a3`, i=14, a=12) {
    y(e, t.x, t.y, t.w, t.h + i, a, r, 5),
    y(e, t.x, t.y, t.w, t.h, a, n, 5),
    e.fillStyle = `rgba(255,255,255,.22)`,
    e.beginPath(),
    e.roundRect(t.x + 6, t.y + 6, t.w - 12, 7, 4),
    e.fill()
}
function j(e, t, n, r, i, a, o) {
    y(e, t, n, r, i, i / 2, `#1c1438`, 4),
    a > .02 && y(e, t + 3, n + 3, Math.max(i - 6, (r - 6) * Math.min(1, a)), i - 6, i / 2, o)
}
var M = new Map;
function N(t, n, r, i=80) {
    let a = `${n}|${r}|${i}`
      , o = M.get(a);
    if (o === void 0) {
        let e = document.createElement(`canvas`);
        e.width = e.height = i * 2;
        let s = e.getContext(`2d`);
        s.fillStyle = n,
        s.fillRect(0, 0, i * 2, i * 2),
        s.fillStyle = r,
        s.fillRect(i, 0, i, i),
        s.fillRect(0, i, i, i),
        o = t.createPattern(e, `repeat`),
        M.set(a, o)
    }
    if (o)
        t.fillStyle = o,
        t.fillRect(0, 0, e, 900);
    else {
        t.fillStyle = n,
        t.fillRect(0, 0, e, 900),
        t.fillStyle = r;
        for (let n = 0; n * i < 900; n++)
            for (let r = 0; r * i < e; r++)
                (r + n) % 2 && t.fillRect(r * i, n * i, i, i)
    }
}
function P(e) {
    "@babel/helpers - typeof";
    return P = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    }
    : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }
    ,
    P(e)
}
function F(e, t) {
    if (P(e) != `object` || !e)
        return e;
    var n;
    if (typeof Symbol < `u` && (n = e[Symbol.toPrimitive]) !== void 0) {
        var r = n.call(e, t || `default`);
        if (P(r) != `object`)
            return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
function I(e) {
    var t = F(e, `string`);
    return P(t) == `symbol` ? t : t + ``
}
function L(e, t, n) {
    return (t = I(t)) in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
var R = 0x1a266564f07
  , z = [`#ff4757`, `#2e86ff`, `#2ed573`, `#ffc312`, `#9b59ff`, `#ff7ad9`, `#ff8a1f`, `#14c8c8`, `#a8e03a`, `#a0622d`, `#f2f0fa`, `#4a4470`]
  , B = [`#ff5b4d`, `#3d8bff`]
  , V = [`CRVENI`, `PLAVI`];
function H(e) {
    return e |= 0,
    Math.min(13, Math.max(0, e & 15)) + Math.min(4, Math.max(0, e >> 4)) * 16
}
var W = location.origin.replace(/^http/, `ws`) + `/signal`;
function J(e=16) {
    return [...crypto.getRandomValues(new Uint8Array(e))].map(e => `abcdefghijklmnopqrstuvwxyz0123456789`[e % 36]).join(``)
}
var Y = {
    get(e, t) {
        try {
            return JSON.parse((e === `local` ? localStorage : sessionStorage).getItem(t) || `null`)
        } catch (error) {
            console.warn('Ne mogu da pročitam lokalne podatke:', error);
            return null
        }
    },
    set(e, t, n) {
        try {
            (e === `local` ? localStorage : sessionStorage).setItem(t, JSON.stringify(n))
        } catch (error) {
            console.warn('Ne mogu da sačuvam lokalne podatke:', error);
        }
    }
}
  , X = class {
    constructor(e) {
        L(this, `url`, void 0),
        L(this, `ws`, null),
        L(this, `dead`, !1),
        L(this, `tries`, 0),
        L(this, `lastRx`, 0),
        L(this, `timer`, void 0),
        L(this, `hb`, void 0),
        L(this, `onmsg`, () => {}
        ),
        L(this, `onstate`, () => {}
        ),
        L(this, `onfatal`, () => {}
        ),
        L(this, `wake`, () => {
            document.hidden || this.dead || (this.lastRx = performance.now(),
            (!this.ws || this.ws.readyState > 1) && (clearTimeout(this.timer),
            this.open()))
        }
        ),
        this.url = e,
        this.hb = setInterval( () => {
            this.ws?.readyState === 1 && (performance.now() - this.lastRx > 2e4 ? this.reset() : this.ws.send(`ping`))
        }
        , 6e3),
        addEventListener(`online`, this.wake),
        document.addEventListener(`visibilitychange`, this.wake)
    }
    detach() {
        let e = this.ws;
        if (this.ws = null,
        e) {
            e.onclose = e.onmessage = e.onopen = e.onerror = null;
            try {
                e.close()
            } catch {}
        }
    }
    reset() {
        this.detach(),
        this.onstate(!1),
        this.retry()
    }
    retry() {
        this.dead || (clearTimeout(this.timer),
        this.timer = setTimeout( () => this.open(), Math.min(4e3, 300 * 1.6 ** this.tries++)))
    }
    open() {
        if (this.dead || this.ws && this.ws.readyState <= 1)
            return;
        let e = new WebSocket(this.url());
        this.ws = e,
        this.lastRx = performance.now();
        let t = setTimeout( () => {
            e.readyState === 0 && this.ws === e && this.reset()
        }
        , 8e3);
        e.onopen = () => {
            clearTimeout(t),
            this.tries = 0,
            this.lastRx = performance.now(),
            this.onstate(!0)
        }
        ,
        e.onmessage = e => {
            if (this.lastRx = performance.now(),
            e.data === `pong`)
                return;
            let t;
            try {
                t = JSON.parse(e.data)
            } catch (error) {
                console.warn('Nečitljiva poruka lokalnog servera:', error);
                return
            }
            this.onmsg(t)
        }
        ,
        e.onclose = n => {
            clearTimeout(t),
            this.ws === e && (this.ws = null,
            this.onstate(!1),
            n.code >= 4e3 && n.code < 4100 ? (this.close(),
            this.onfatal(n.code)) : this.retry())
        }
    }
    send(e) {
        return this.ws?.readyState === 1 && (this.ws.send(JSON.stringify(e)),
        !0)
    }
    close() {
        this.dead = !0,
        clearInterval(this.hb),
        clearTimeout(this.timer),
        removeEventListener(`online`, this.wake),
        document.removeEventListener(`visibilitychange`, this.wake),
        this.detach()
    }
}
  , Z = 1e3
  , Q = [`#000000`, `#ffffff`, `#7d8597`, `#c9ced9`, `#c0182b`, `#ff4757`, `#ff8a1f`, `#ffc312`, `#fff07a`, `#1e7d3a`, `#2ed573`, `#b6e07a`, `#0b5a8f`, `#2e86ff`, `#4bd5ff`, `#1f2a7a`, `#6b2fb3`, `#b47bff`, `#ff7ad9`, `#ffc9b0`, `#a0622d`, `#5e3518`]
  , $ = [5, 11, 22, 42]
  , re = class {
    constructor() {
        L(this, `cv`, document.createElement(`canvas`)),
        L(this, `ops`, []),
        L(this, `c`, void 0),
        this.cv.width = Z,
        this.cv.height = 560,
        this.c = this.cv.getContext(`2d`, {
            willReadFrequently: !0
        }),
        this.c.lineCap = this.c.lineJoin = `round`,
        this.wipe()
    }
    wipe() {
        this.c.fillStyle = `#fff`,
        this.c.fillRect(0, 0, Z, 560)
    }
    clear() {
        this.ops = [],
        this.wipe()
    }
    undo() {
        this.ops.pop(),
        this.wipe();
        for (let e of this.ops)
            `pts` in e ? this.line(e, 0) : this.flood(e.x, e.y, e.c)
    }
    stroke(e, t, n) {
        let r = {
            c: e,
            w: t,
            pts: [...n]
        };
        this.ops.push(r),
        this.line(r, 0)
    }
    extend(e) {
        let t = this.ops[this.ops.length - 1];
        if (!t || !(`pts` in t))
            return;
        let n = Math.max(0, t.pts.length - 2);
        t.pts.push(...e),
        this.line(t, n)
    }
    fill(e, t, n) {
        this.ops.push(this.flood(t, n, e) ? {
            c: e,
            x: t,
            y: n
        } : {
            c: e,
            x: -1,
            y: -1
        })
    }
    line(e, t) {
        let n = this.c
          , r = e.pts;
        n.strokeStyle = Q[e.c],
        n.lineWidth = $[e.w],
        n.beginPath(),
        n.moveTo(r[t], r[t + 1]),
        r.length - t < 4 && n.lineTo(r[t] + .1, r[t + 1]);
        for (let e = t + 2; e + 1 < r.length; e += 2)
            n.lineTo(r[e], r[e + 1]);
        n.stroke()
    }
    flood(e, t, n) {
        if (e = Math.floor(e),
        t = Math.floor(t),
        e < 0 || t < 0 || e >= 1e3 || t >= 560)
            return !1;
        let r = this.c.getImageData(0, 0, Z, 560)
          , i = r.data
          , a = new Uint32Array(i.buffer)
          , o = parseInt(Q[n].slice(1), 16)
          , s = (t * Z + e) * 4
          , c = i[s]
          , l = i[s + 1]
          , u = i[s + 2]
          , d = 0xff000000 | (o & 255) << 16 | o & 65280 | o >> 16;
        if ((a[t * 1e3 + e] | 0) === d)
            return !1;
        let f = new Uint8Array(Z * 560)
          , p = [t * Z + e]
          , m = e => !f[e] && Math.abs(i[e * 4] - c) + Math.abs(i[e * 4 + 1] - l) + Math.abs(i[e * 4 + 2] - u) < 130;
        for (; p.length; ) {
            let e = p.pop();
            if (!m(e))
                continue;
            let t = Math.floor(e / Z) * Z;
            for (; e > t && m(e - 1); )
                e--;
            let n = !1
              , r = !1;
            for (; e < t + 1e3 && m(e); e++) {
                if (f[e] = 1,
                a[e] = d,
                e >= 1e3) {
                    let t = m(e - Z);
                    t && !n && p.push(e - Z),
                    n = t
                }
                if (e < 559e3) {
                    let t = m(e + Z);
                    t && !r && p.push(e + Z),
                    r = t
                }
            }
        }
        return this.c.putImageData(r, 0, 0),
        !0
    }
}
;
export const lengths = [1, 3, 5, 7];
export const capacity = 8;
export {R as build, W as relay, Y as storage, X as Connection, J as newId, z as colors, ee as portrait,
    f as escapeText, re as Paper, Q as inks, $ as sizes, n as clamp, H as avatarId};
export {b as A, m as B, y as C, _ as D, x as E, c as F, a as G, d as H, p as I, u as K, n as L, S as M, t as N, C as O, e as P, s as R, T as S, v as T, o as U, r as V, i as W, L as _, R as a, te as b, W as c, V as d, Y as g, $ as i, ne as j, w as k, X as l, J as m, Z as n, z as o, H as p, l as q, re as r, Q as t, B as u, h as v, N as w, j as x, ee as y, f as z};
