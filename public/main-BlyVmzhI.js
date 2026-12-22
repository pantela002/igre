import {A as e, B as t, C as n, D as r, E as i, F as a, G as o, H as s, I as c, K as l, L as u, M as d, N as f, O as p, P as m, R as h, S as g, T as _, U as v, V as ee, W as y, _ as b, b as x, c as S, d as te, g as re, i as ae, j as oe, k as se, l as ce, m as le, n as ue, o as de, p as fe, q as pe, r as me, t as ge, u as C, v as w, w as _e, x as ve, y as ye, z as be, capacity, lengths} from "./paint-4vwk3EW5.js";
var xe = Object.create, Se = Object.defineProperty, Ce = Object.getOwnPropertyDescriptor, we = Object.getOwnPropertyNames, Te = Object.getPrototypeOf, Ee = Object.prototype.hasOwnProperty, T = (e, t) => () => (t || (e((t = {
    exports: {}
}).exports, t, t.exports),
e = null),
t.exports), De = (e, t, n, r) => {
    if (t && typeof t == `object` || typeof t == `function`)
        for (let i of we(t))
            !Ee.call(e, i) && i !== n && (r = Ce(t, i),
            Se(e, i, {
                get: r && r.get && !r.configurable ? r.get : () => t[i],
                enumerable: !r || r.enumerable
            }));
    return e
}
, Oe = (e, t, n) => (n = e == null ? {} : xe(Te(e)),
De(t || !e || !e.__esModule || !Ee.call(e, `default`) ? Se(n, `default`, {
    value: e,
    enumerable: !0
}) : n, e)), ke = T(( (e, t) => {
    t.exports = function() {
        return typeof Promise == `function` && Promise.prototype && Promise.prototype.then
    }
}
)), Ae = T((e => {
    var t, n = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706];
    e.getSymbolSize = function(e) {
        if (!e)
            throw Error(`"version" cannot be null or undefined`);
        if (e < 1 || e > 40)
            throw Error(`"version" should be in range from 1 to 40`);
        return e * 4 + 17
    }
    ,
    e.getSymbolTotalCodewords = function(e) {
        return n[e]
    }
    ,
    e.getBCHDigit = function(e) {
        let t = 0;
        for (; e !== 0; )
            t++,
            e >>>= 1;
        return t
    }
    ,
    e.setToSJISFunction = function(e) {
        if (typeof e != `function`)
            throw Error(`"toSJISFunc" is not a valid function.`);
        t = e
    }
    ,
    e.isKanjiModeEnabled = function() {
        return t !== void 0
    }
    ,
    e.toSJIS = function(e) {
        return t(e)
    }
}
)), je = T((e => {
    e.L = {
        bit: 1
    },
    e.M = {
        bit: 0
    },
    e.Q = {
        bit: 3
    },
    e.H = {
        bit: 2
    };
    function t(t) {
        if (typeof t != `string`)
            throw Error(`Param is not a string`);
        switch (t.toLowerCase()) {
        case `l`:
        case `low`:
            return e.L;
        case `m`:
        case `medium`:
            return e.M;
        case `q`:
        case `quartile`:
            return e.Q;
        case `h`:
        case `high`:
            return e.H;
        default:
            throw Error(`Unknown EC Level: ` + t)
        }
    }
    e.isValid = function(e) {
        return e && e.bit !== void 0 && e.bit >= 0 && e.bit < 4
    }
    ,
    e.from = function(n, r) {
        if (e.isValid(n))
            return n;
        try {
            return t(n)
        } catch {
            return r
        }
    }
}
)), Me = T(( (e, t) => {
    function n() {
        this.buffer = [],
        this.length = 0
    }
    n.prototype = {
        get: function(e) {
            let t = Math.floor(e / 8);
            return (this.buffer[t] >>> 7 - e % 8 & 1) == 1
        },
        put: function(e, t) {
            for (let n = 0; n < t; n++)
                this.putBit((e >>> t - n - 1 & 1) == 1)
        },
        getLengthInBits: function() {
            return this.length
        },
        putBit: function(e) {
            let t = Math.floor(this.length / 8);
            this.buffer.length <= t && this.buffer.push(0),
            e && (this.buffer[t] |= 128 >>> this.length % 8),
            this.length++
        }
    },
    t.exports = n
}
)), Ne = T(( (e, t) => {
    function n(e) {
        if (!e || e < 1)
            throw Error(`BitMatrix size must be defined and greater than 0`);
        this.size = e,
        this.data = new Uint8Array(e * e),
        this.reservedBit = new Uint8Array(e * e)
    }
    n.prototype.set = function(e, t, n, r) {
        let i = e * this.size + t;
        this.data[i] = n,
        r && (this.reservedBit[i] = !0)
    }
    ,
    n.prototype.get = function(e, t) {
        return this.data[e * this.size + t]
    }
    ,
    n.prototype.xor = function(e, t, n) {
        this.data[e * this.size + t] ^= n
    }
    ,
    n.prototype.isReserved = function(e, t) {
        return this.reservedBit[e * this.size + t]
    }
    ,
    t.exports = n
}
)), Pe = T((e => {
    var t = Ae().getSymbolSize;
    e.getRowColCoords = function(e) {
        if (e === 1)
            return [];
        let n = Math.floor(e / 7) + 2
          , r = t(e)
          , i = r === 145 ? 26 : Math.ceil((r - 13) / (2 * n - 2)) * 2
          , a = [r - 7];
        for (let e = 1; e < n - 1; e++)
            a[e] = a[e - 1] - i;
        return a.push(6),
        a.reverse()
    }
    ,
    e.getPositions = function(t) {
        let n = []
          , r = e.getRowColCoords(t)
          , i = r.length;
        for (let e = 0; e < i; e++)
            for (let t = 0; t < i; t++)
                e === 0 && t === 0 || e === 0 && t === i - 1 || e === i - 1 && t === 0 || n.push([r[e], r[t]]);
        return n
    }
}
)), Fe = T((e => {
    var t = Ae().getSymbolSize
      , n = 7;
    e.getPositions = function(e) {
        let r = t(e);
        return [[0, 0], [r - n, 0], [0, r - n]]
    }
}
)), Ie = T((e => {
    e.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
    };
    var t = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
    };
    e.isValid = function(e) {
        return e != null && e !== `` && !isNaN(e) && e >= 0 && e <= 7
    }
    ,
    e.from = function(t) {
        return e.isValid(t) ? parseInt(t, 10) : void 0
    }
    ,
    e.getPenaltyN1 = function(e) {
        let n = e.size
          , r = 0
          , i = 0
          , a = 0
          , o = null
          , s = null;
        for (let c = 0; c < n; c++) {
            i = a = 0,
            o = s = null;
            for (let l = 0; l < n; l++) {
                let n = e.get(c, l);
                n === o ? i++ : (i >= 5 && (r += t.N1 + (i - 5)),
                o = n,
                i = 1),
                n = e.get(l, c),
                n === s ? a++ : (a >= 5 && (r += t.N1 + (a - 5)),
                s = n,
                a = 1)
            }
            i >= 5 && (r += t.N1 + (i - 5)),
            a >= 5 && (r += t.N1 + (a - 5))
        }
        return r
    }
    ,
    e.getPenaltyN2 = function(e) {
        let n = e.size
          , r = 0;
        for (let t = 0; t < n - 1; t++)
            for (let i = 0; i < n - 1; i++) {
                let n = e.get(t, i) + e.get(t, i + 1) + e.get(t + 1, i) + e.get(t + 1, i + 1);
                (n === 4 || n === 0) && r++
            }
        return r * t.N2
    }
    ,
    e.getPenaltyN3 = function(e) {
        let n = e.size
          , r = 0
          , i = 0
          , a = 0;
        for (let t = 0; t < n; t++) {
            i = a = 0;
            for (let o = 0; o < n; o++)
                i = i << 1 & 2047 | e.get(t, o),
                o >= 10 && (i === 1488 || i === 93) && r++,
                a = a << 1 & 2047 | e.get(o, t),
                o >= 10 && (a === 1488 || a === 93) && r++
        }
        return r * t.N3
    }
    ,
    e.getPenaltyN4 = function(e) {
        let n = 0
          , r = e.data.length;
        for (let t = 0; t < r; t++)
            n += e.data[t];
        return Math.abs(Math.ceil(n * 100 / r / 5) - 10) * t.N4
    }
    ;
    function n(t, n, r) {
        switch (t) {
        case e.Patterns.PATTERN000:
            return (n + r) % 2 == 0;
        case e.Patterns.PATTERN001:
            return n % 2 == 0;
        case e.Patterns.PATTERN010:
            return r % 3 == 0;
        case e.Patterns.PATTERN011:
            return (n + r) % 3 == 0;
        case e.Patterns.PATTERN100:
            return (Math.floor(n / 2) + Math.floor(r / 3)) % 2 == 0;
        case e.Patterns.PATTERN101:
            return n * r % 2 + n * r % 3 == 0;
        case e.Patterns.PATTERN110:
            return (n * r % 2 + n * r % 3) % 2 == 0;
        case e.Patterns.PATTERN111:
            return (n * r % 3 + (n + r) % 2) % 2 == 0;
        default:
            throw Error(`bad maskPattern:` + t)
        }
    }
    e.applyMask = function(e, t) {
        let r = t.size;
        for (let i = 0; i < r; i++)
            for (let a = 0; a < r; a++)
                t.isReserved(a, i) || t.xor(a, i, n(e, a, i))
    }
    ,
    e.getBestMask = function(t, n) {
        let r = Object.keys(e.Patterns).length
          , i = 0
          , a = 1 / 0;
        for (let o = 0; o < r; o++) {
            n(o),
            e.applyMask(o, t);
            let r = e.getPenaltyN1(t) + e.getPenaltyN2(t) + e.getPenaltyN3(t) + e.getPenaltyN4(t);
            e.applyMask(o, t),
            r < a && (a = r,
            i = o)
        }
        return i
    }
}
)), Le = T((e => {
    var t = je()
      , n = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81]
      , r = [7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590, 1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430];
    e.getBlocksCount = function(e, r) {
        switch (r) {
        case t.L:
            return n[(e - 1) * 4 + 0];
        case t.M:
            return n[(e - 1) * 4 + 1];
        case t.Q:
            return n[(e - 1) * 4 + 2];
        case t.H:
            return n[(e - 1) * 4 + 3];
        default:
            return
        }
    }
    ,
    e.getTotalCodewordsCount = function(e, n) {
        switch (n) {
        case t.L:
            return r[(e - 1) * 4 + 0];
        case t.M:
            return r[(e - 1) * 4 + 1];
        case t.Q:
            return r[(e - 1) * 4 + 2];
        case t.H:
            return r[(e - 1) * 4 + 3];
        default:
            return
        }
    }
}
)), Re = T((e => {
    var t = new Uint8Array(512)
      , n = new Uint8Array(256);
    (function() {
        let e = 1;
        for (let r = 0; r < 255; r++)
            t[r] = e,
            n[e] = r,
            e <<= 1,
            e & 256 && (e ^= 285);
        for (let e = 255; e < 512; e++)
            t[e] = t[e - 255]
    }
    )(),
    e.log = function(e) {
        if (e < 1)
            throw Error(`log(` + e + `)`);
        return n[e]
    }
    ,
    e.exp = function(e) {
        return t[e]
    }
    ,
    e.mul = function(e, r) {
        return e === 0 || r === 0 ? 0 : t[n[e] + n[r]]
    }
}
)), ze = T((e => {
    var t = Re();
    e.mul = function(e, n) {
        let r = new Uint8Array(e.length + n.length - 1);
        for (let i = 0; i < e.length; i++)
            for (let a = 0; a < n.length; a++)
                r[i + a] ^= t.mul(e[i], n[a]);
        return r
    }
    ,
    e.mod = function(e, n) {
        let r = new Uint8Array(e);
        for (; r.length - n.length >= 0; ) {
            let e = r[0];
            for (let i = 0; i < n.length; i++)
                r[i] ^= t.mul(n[i], e);
            let i = 0;
            for (; i < r.length && r[i] === 0; )
                i++;
            r = r.slice(i)
        }
        return r
    }
    ,
    e.generateECPolynomial = function(n) {
        let r = new Uint8Array([1]);
        for (let i = 0; i < n; i++)
            r = e.mul(r, new Uint8Array([1, t.exp(i)]));
        return r
    }
}
)), Be = T(( (e, t) => {
    var n = ze();
    function r(e) {
        this.genPoly = void 0,
        this.degree = e,
        this.degree && this.initialize(this.degree)
    }
    r.prototype.initialize = function(e) {
        this.degree = e,
        this.genPoly = n.generateECPolynomial(this.degree)
    }
    ,
    r.prototype.encode = function(e) {
        if (!this.genPoly)
            throw Error(`Encoder not initialized`);
        let t = new Uint8Array(e.length + this.degree);
        t.set(e);
        let r = n.mod(t, this.genPoly)
          , i = this.degree - r.length;
        if (i > 0) {
            let e = new Uint8Array(this.degree);
            return e.set(r, i),
            e
        }
        return r
    }
    ,
    t.exports = r
}
)), Ve = T((e => {
    e.isValid = function(e) {
        return !isNaN(e) && e >= 1 && e <= 40
    }
}
)), He = T((e => {
    var t = `[0-9]+`
      , n = `[A-Z $%*+\\-./:]+`
      , r = `(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+`;
    r = r.replace(/u/g, `\\u`);
    var i = `(?:(?![A-Z0-9 $%*+\\-./:]|` + r + `)(?:.|[\r
]))+`;
    e.KANJI = new RegExp(r,`g`),
    e.BYTE_KANJI = RegExp(`[^A-Z0-9 $%*+\\-./:]+`, `g`),
    e.BYTE = new RegExp(i,`g`),
    e.NUMERIC = new RegExp(t,`g`),
    e.ALPHANUMERIC = new RegExp(n,`g`);
    var a = RegExp(`^` + r + `$`)
      , o = RegExp(`^[0-9]+$`)
      , s = RegExp(`^[A-Z0-9 $%*+\\-./:]+$`);
    e.testKanji = function(e) {
        return a.test(e)
    }
    ,
    e.testNumeric = function(e) {
        return o.test(e)
    }
    ,
    e.testAlphanumeric = function(e) {
        return s.test(e)
    }
}
)), Ue = T((e => {
    var t = Ve()
      , n = He();
    e.NUMERIC = {
        id: `Numeric`,
        bit: 1,
        ccBits: [10, 12, 14]
    },
    e.ALPHANUMERIC = {
        id: `Alphanumeric`,
        bit: 2,
        ccBits: [9, 11, 13]
    },
    e.BYTE = {
        id: `Byte`,
        bit: 4,
        ccBits: [8, 16, 16]
    },
    e.KANJI = {
        id: `Kanji`,
        bit: 8,
        ccBits: [8, 10, 12]
    },
    e.MIXED = {
        bit: -1
    },
    e.getCharCountIndicator = function(e, n) {
        if (!e.ccBits)
            throw Error(`Invalid mode: ` + e);
        if (!t.isValid(n))
            throw Error(`Invalid version: ` + n);
        return n >= 1 && n < 10 ? e.ccBits[0] : n < 27 ? e.ccBits[1] : e.ccBits[2]
    }
    ,
    e.getBestModeForData = function(t) {
        return n.testNumeric(t) ? e.NUMERIC : n.testAlphanumeric(t) ? e.ALPHANUMERIC : n.testKanji(t) ? e.KANJI : e.BYTE
    }
    ,
    e.toString = function(e) {
        if (e && e.id)
            return e.id;
        throw Error(`Invalid mode`)
    }
    ,
    e.isValid = function(e) {
        return e && e.bit && e.ccBits
    }
    ;
    function r(t) {
        if (typeof t != `string`)
            throw Error(`Param is not a string`);
        switch (t.toLowerCase()) {
        case `numeric`:
            return e.NUMERIC;
        case `alphanumeric`:
            return e.ALPHANUMERIC;
        case `kanji`:
            return e.KANJI;
        case `byte`:
            return e.BYTE;
        default:
            throw Error(`Unknown mode: ` + t)
        }
    }
    e.from = function(t, n) {
        if (e.isValid(t))
            return t;
        try {
            return r(t)
        } catch {
            return n
        }
    }
}
)), We = T((e => {
    var t = Ae()
      , n = Le()
      , r = je()
      , i = Ue()
      , a = Ve()
      , o = 7973
      , s = t.getBCHDigit(o);
    function c(t, n, r) {
        for (let i = 1; i <= 40; i++)
            if (n <= e.getCapacity(i, r, t))
                return i
    }
    function l(e, t) {
        return i.getCharCountIndicator(e, t) + 4
    }
    function u(e, t) {
        let n = 0;
        return e.forEach(function(e) {
            let r = l(e.mode, t);
            n += r + e.getBitsLength()
        }),
        n
    }
    function d(t, n) {
        for (let r = 1; r <= 40; r++)
            if (u(t, r) <= e.getCapacity(r, n, i.MIXED))
                return r
    }
    e.from = function(e, t) {
        return a.isValid(e) ? parseInt(e, 10) : t
    }
    ,
    e.getCapacity = function(e, r, o) {
        if (!a.isValid(e))
            throw Error(`Invalid QR Code version`);
        o === void 0 && (o = i.BYTE);
        let s = (t.getSymbolTotalCodewords(e) - n.getTotalCodewordsCount(e, r)) * 8;
        if (o === i.MIXED)
            return s;
        let c = s - l(o, e);
        switch (o) {
        case i.NUMERIC:
            return Math.floor(c / 10 * 3);
        case i.ALPHANUMERIC:
            return Math.floor(c / 11 * 2);
        case i.KANJI:
            return Math.floor(c / 13);
        case i.BYTE:
        default:
            return Math.floor(c / 8)
        }
    }
    ,
    e.getBestVersionForData = function(e, t) {
        let n, i = r.from(t, r.M);
        if (Array.isArray(e)) {
            if (e.length > 1)
                return d(e, i);
            if (e.length === 0)
                return 1;
            n = e[0]
        } else
            n = e;
        return c(n.mode, n.getLength(), i)
    }
    ,
    e.getEncodedBits = function(e) {
        if (!a.isValid(e) || e < 7)
            throw Error(`Invalid QR Code version`);
        let n = e << 12;
        for (; t.getBCHDigit(n) - s >= 0; )
            n ^= o << t.getBCHDigit(n) - s;
        return e << 12 | n
    }
}
)), Ge = T((e => {
    var t = Ae()
      , n = 1335
      , r = 21522
      , i = t.getBCHDigit(n);
    e.getEncodedBits = function(e, a) {
        let o = e.bit << 3 | a
          , s = o << 10;
        for (; t.getBCHDigit(s) - i >= 0; )
            s ^= n << t.getBCHDigit(s) - i;
        return (o << 10 | s) ^ r
    }
}
)), Ke = T(( (e, t) => {
    var n = Ue();
    function r(e) {
        this.mode = n.NUMERIC,
        this.data = e.toString()
    }
    r.getBitsLength = function(e) {
        return 10 * Math.floor(e / 3) + (e % 3 ? e % 3 * 3 + 1 : 0)
    }
    ,
    r.prototype.getLength = function() {
        return this.data.length
    }
    ,
    r.prototype.getBitsLength = function() {
        return r.getBitsLength(this.data.length)
    }
    ,
    r.prototype.write = function(e) {
        let t, n, r;
        for (t = 0; t + 3 <= this.data.length; t += 3)
            n = this.data.substr(t, 3),
            r = parseInt(n, 10),
            e.put(r, 10);
        let i = this.data.length - t;
        i > 0 && (n = this.data.substr(t),
        r = parseInt(n, 10),
        e.put(r, i * 3 + 1))
    }
    ,
    t.exports = r
}
)), qe = T(( (e, t) => {
    var n = Ue()
      , r = `0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);
    function i(e) {
        this.mode = n.ALPHANUMERIC,
        this.data = e
    }
    i.getBitsLength = function(e) {
        return 11 * Math.floor(e / 2) + e % 2 * 6
    }
    ,
    i.prototype.getLength = function() {
        return this.data.length
    }
    ,
    i.prototype.getBitsLength = function() {
        return i.getBitsLength(this.data.length)
    }
    ,
    i.prototype.write = function(e) {
        let t = 0;
        for (; t + 2 <= this.data.length; t += 2) {
            let n = r.indexOf(this.data[t]) * 45;
            n += r.indexOf(this.data[t + 1]),
            e.put(n, 11)
        }
        this.data.length % 2 && e.put(r.indexOf(this.data[t]), 6)
    }
    ,
    t.exports = i
}
)), Je = T(( (e, t) => {
    var n = Ue();
    function r(e) {
        this.mode = n.BYTE,
        this.data = typeof e == `string` ? new TextEncoder().encode(e) : new Uint8Array(e)
    }
    r.getBitsLength = function(e) {
        return e * 8
    }
    ,
    r.prototype.getLength = function() {
        return this.data.length
    }
    ,
    r.prototype.getBitsLength = function() {
        return r.getBitsLength(this.data.length)
    }
    ,
    r.prototype.write = function(e) {
        for (let t = 0, n = this.data.length; t < n; t++)
            e.put(this.data[t], 8)
    }
    ,
    t.exports = r
}
)), Ye = T(( (e, t) => {
    var n = Ue()
      , r = Ae();
    function i(e) {
        this.mode = n.KANJI,
        this.data = e
    }
    i.getBitsLength = function(e) {
        return e * 13
    }
    ,
    i.prototype.getLength = function() {
        return this.data.length
    }
    ,
    i.prototype.getBitsLength = function() {
        return i.getBitsLength(this.data.length)
    }
    ,
    i.prototype.write = function(e) {
        let t = 0;
        for (; t < this.data.length; t++) {
            let n = r.toSJIS(this.data[t]);
            if (n >= 33088 && n <= 40956)
                n -= 33088;
            else if (n >= 57408 && n <= 60351)
                n -= 49472;
            else
                throw Error(`Invalid SJIS character: ` + this.data[t] + `
Make sure your charset is UTF-8`);
            n = (n >>> 8 & 255) * 192 + (n & 255),
            e.put(n, 13)
        }
    }
    ,
    t.exports = i
}
)), Xe = T(( (e, t) => {
    var n = {
        single_source_shortest_paths: function(e, t, r) {
            var i = {}
              , a = {};
            a[t] = 0;
            var o = n.PriorityQueue.make();
            o.push(t, 0);
            for (var s, c, l, u, d, f, p, m, h; !o.empty(); )
                for (l in s = o.pop(),
                c = s.value,
                u = s.cost,
                d = e[c] || {},
                d)
                    d.hasOwnProperty(l) && (f = d[l],
                    p = u + f,
                    m = a[l],
                    h = a[l] === void 0,
                    (h || m > p) && (a[l] = p,
                    o.push(l, p),
                    i[l] = c));
            if (r !== void 0 && a[r] === void 0) {
                var g = [`Could not find a path from `, t, ` to `, r, `.`].join(``);
                throw Error(g)
            }
            return i
        },
        extract_shortest_path_from_predecessor_list: function(e, t) {
            for (var n = [], r = t; r; )
                n.push(r),
                e[r],
                r = e[r];
            return n.reverse(),
            n
        },
        find_path: function(e, t, r) {
            var i = n.single_source_shortest_paths(e, t, r);
            return n.extract_shortest_path_from_predecessor_list(i, r)
        },
        PriorityQueue: {
            make: function(e) {
                var t = n.PriorityQueue, r = {}, i;
                for (i in e = e || {},
                t)
                    t.hasOwnProperty(i) && (r[i] = t[i]);
                return r.queue = [],
                r.sorter = e.sorter || t.default_sorter,
                r
            },
            default_sorter: function(e, t) {
                return e.cost - t.cost
            },
            push: function(e, t) {
                var n = {
                    value: e,
                    cost: t
                };
                this.queue.push(n),
                this.queue.sort(this.sorter)
            },
            pop: function() {
                return this.queue.shift()
            },
            empty: function() {
                return this.queue.length === 0
            }
        }
    };
    t !== void 0 && (t.exports = n)
}
)), Ze = T((e => {
    var t = Ue()
      , n = Ke()
      , r = qe()
      , i = Je()
      , a = Ye()
      , o = He()
      , s = Ae()
      , c = Xe();
    function l(e) {
        return unescape(encodeURIComponent(e)).length
    }
    function u(e, t, n) {
        let r = [], i;
        for (; (i = e.exec(n)) !== null; )
            r.push({
                data: i[0],
                index: i.index,
                mode: t,
                length: i[0].length
            });
        return r
    }
    function d(e) {
        let n = u(o.NUMERIC, t.NUMERIC, e), r = u(o.ALPHANUMERIC, t.ALPHANUMERIC, e), i, a;
        return s.isKanjiModeEnabled() ? (i = u(o.BYTE, t.BYTE, e),
        a = u(o.KANJI, t.KANJI, e)) : (i = u(o.BYTE_KANJI, t.BYTE, e),
        a = []),
        n.concat(r, i, a).sort(function(e, t) {
            return e.index - t.index
        }).map(function(e) {
            return {
                data: e.data,
                mode: e.mode,
                length: e.length
            }
        })
    }
    function f(e, o) {
        switch (o) {
        case t.NUMERIC:
            return n.getBitsLength(e);
        case t.ALPHANUMERIC:
            return r.getBitsLength(e);
        case t.KANJI:
            return a.getBitsLength(e);
        case t.BYTE:
            return i.getBitsLength(e)
        }
    }
    function p(e) {
        return e.reduce(function(e, t) {
            let n = e.length - 1 >= 0 ? e[e.length - 1] : null;
            return n && n.mode === t.mode ? (e[e.length - 1].data += t.data,
            e) : (e.push(t),
            e)
        }, [])
    }
    function m(e) {
        let n = [];
        for (let r = 0; r < e.length; r++) {
            let i = e[r];
            switch (i.mode) {
            case t.NUMERIC:
                n.push([i, {
                    data: i.data,
                    mode: t.ALPHANUMERIC,
                    length: i.length
                }, {
                    data: i.data,
                    mode: t.BYTE,
                    length: i.length
                }]);
                break;
            case t.ALPHANUMERIC:
                n.push([i, {
                    data: i.data,
                    mode: t.BYTE,
                    length: i.length
                }]);
                break;
            case t.KANJI:
                n.push([i, {
                    data: i.data,
                    mode: t.BYTE,
                    length: l(i.data)
                }]);
                break;
            case t.BYTE:
                n.push([{
                    data: i.data,
                    mode: t.BYTE,
                    length: l(i.data)
                }])
            }
        }
        return n
    }
    function h(e, n) {
        let r = {}
          , i = {
            start: {}
        }
          , a = [`start`];
        for (let o = 0; o < e.length; o++) {
            let s = e[o]
              , c = [];
            for (let e = 0; e < s.length; e++) {
                let l = s[e]
                  , u = `` + o + e;
                c.push(u),
                r[u] = {
                    node: l,
                    lastCount: 0
                },
                i[u] = {};
                for (let e = 0; e < a.length; e++) {
                    let o = a[e];
                    r[o] && r[o].node.mode === l.mode ? (i[o][u] = f(r[o].lastCount + l.length, l.mode) - f(r[o].lastCount, l.mode),
                    r[o].lastCount += l.length) : (r[o] && (r[o].lastCount = l.length),
                    i[o][u] = f(l.length, l.mode) + 4 + t.getCharCountIndicator(l.mode, n))
                }
            }
            a = c
        }
        for (let e = 0; e < a.length; e++)
            i[a[e]].end = 0;
        return {
            map: i,
            table: r
        }
    }
    function g(e, o) {
        let c, l = t.getBestModeForData(e);
        if (c = t.from(o, l),
        c !== t.BYTE && c.bit < l.bit)
            throw Error(`"` + e + `" cannot be encoded with mode ` + t.toString(c) + `.
 Suggested mode is: ` + t.toString(l));
        switch (c === t.KANJI && !s.isKanjiModeEnabled() && (c = t.BYTE),
        c) {
        case t.NUMERIC:
            return new n(e);
        case t.ALPHANUMERIC:
            return new r(e);
        case t.KANJI:
            return new a(e);
        case t.BYTE:
            return new i(e)
        }
    }
    e.fromArray = function(e) {
        return e.reduce(function(e, t) {
            return typeof t == `string` ? e.push(g(t, null)) : t.data && e.push(g(t.data, t.mode)),
            e
        }, [])
    }
    ,
    e.fromString = function(t, n) {
        let r = h(m(d(t, s.isKanjiModeEnabled())), n)
          , i = c.find_path(r.map, `start`, `end`)
          , a = [];
        for (let e = 1; e < i.length - 1; e++)
            a.push(r.table[i[e]].node);
        return e.fromArray(p(a))
    }
    ,
    e.rawSplit = function(t) {
        return e.fromArray(d(t, s.isKanjiModeEnabled()))
    }
}
)), Qe = T((e => {
    var t = Ae()
      , n = je()
      , r = Me()
      , i = Ne()
      , a = Pe()
      , o = Fe()
      , s = Ie()
      , c = Le()
      , l = Be()
      , u = We()
      , d = Ge()
      , f = Ue()
      , p = Ze();
    function m(e, t) {
        let n = e.size
          , r = o.getPositions(t);
        for (let t = 0; t < r.length; t++) {
            let i = r[t][0]
              , a = r[t][1];
            for (let t = -1; t <= 7; t++)
                if (!(i + t <= -1 || n <= i + t))
                    for (let r = -1; r <= 7; r++)
                        a + r <= -1 || n <= a + r || (t >= 0 && t <= 6 && (r === 0 || r === 6) || r >= 0 && r <= 6 && (t === 0 || t === 6) || t >= 2 && t <= 4 && r >= 2 && r <= 4 ? e.set(i + t, a + r, !0, !0) : e.set(i + t, a + r, !1, !0))
        }
    }
    function h(e) {
        let t = e.size;
        for (let n = 8; n < t - 8; n++) {
            let t = n % 2 == 0;
            e.set(n, 6, t, !0),
            e.set(6, n, t, !0)
        }
    }
    function g(e, t) {
        let n = a.getPositions(t);
        for (let t = 0; t < n.length; t++) {
            let r = n[t][0]
              , i = n[t][1];
            for (let t = -2; t <= 2; t++)
                for (let n = -2; n <= 2; n++)
                    t === -2 || t === 2 || n === -2 || n === 2 || t === 0 && n === 0 ? e.set(r + t, i + n, !0, !0) : e.set(r + t, i + n, !1, !0)
        }
    }
    function _(e, t) {
        let n = e.size, r = u.getEncodedBits(t), i, a, o;
        for (let t = 0; t < 18; t++)
            i = Math.floor(t / 3),
            a = t % 3 + n - 8 - 3,
            o = (r >> t & 1) == 1,
            e.set(i, a, o, !0),
            e.set(a, i, o, !0)
    }
    function v(e, t, n) {
        let r = e.size, i = d.getEncodedBits(t, n), a, o;
        for (a = 0; a < 15; a++)
            o = (i >> a & 1) == 1,
            a < 6 ? e.set(a, 8, o, !0) : a < 8 ? e.set(a + 1, 8, o, !0) : e.set(r - 15 + a, 8, o, !0),
            a < 8 ? e.set(8, r - a - 1, o, !0) : a < 9 ? e.set(8, 15 - a - 1 + 1, o, !0) : e.set(8, 15 - a - 1, o, !0);
        e.set(r - 8, 8, 1, !0)
    }
    function ee(e, t) {
        let n = e.size
          , r = -1
          , i = n - 1
          , a = 7
          , o = 0;
        for (let s = n - 1; s > 0; s -= 2)
            for (s === 6 && s--; ; ) {
                for (let n = 0; n < 2; n++)
                    if (!e.isReserved(i, s - n)) {
                        let r = !1;
                        o < t.length && (r = (t[o] >>> a & 1) == 1),
                        e.set(i, s - n, r),
                        a--,
                        a === -1 && (o++,
                        a = 7)
                    }
                if (i += r,
                i < 0 || n <= i) {
                    i -= r,
                    r = -r;
                    break
                }
            }
    }
    function y(e, n, i) {
        let a = new r;
        i.forEach(function(t) {
            a.put(t.mode.bit, 4),
            a.put(t.getLength(), f.getCharCountIndicator(t.mode, e)),
            t.write(a)
        });
        let o = (t.getSymbolTotalCodewords(e) - c.getTotalCodewordsCount(e, n)) * 8;
        for (a.getLengthInBits() + 4 <= o && a.put(0, 4); a.getLengthInBits() % 8 != 0; )
            a.putBit(0);
        let s = (o - a.getLengthInBits()) / 8;
        for (let e = 0; e < s; e++)
            a.put(e % 2 ? 17 : 236, 8);
        return b(a, e, n)
    }
    function b(e, n, r) {
        let i = t.getSymbolTotalCodewords(n)
          , a = i - c.getTotalCodewordsCount(n, r)
          , o = c.getBlocksCount(n, r)
          , s = o - i % o
          , u = Math.floor(i / o)
          , d = Math.floor(a / o)
          , f = d + 1
          , p = u - d
          , m = new l(p)
          , h = 0
          , g = Array(o)
          , _ = Array(o)
          , v = 0
          , ee = new Uint8Array(e.buffer);
        for (let e = 0; e < o; e++) {
            let t = e < s ? d : f;
            g[e] = ee.slice(h, h + t),
            _[e] = m.encode(g[e]),
            h += t,
            v = Math.max(v, t)
        }
        let y = new Uint8Array(i), b = 0, x, S;
        for (x = 0; x < v; x++)
            for (S = 0; S < o; S++)
                x < g[S].length && (y[b++] = g[S][x]);
        for (x = 0; x < p; x++)
            for (S = 0; S < o; S++)
                y[b++] = _[S][x];
        return y
    }
    function x(e, n, r, a) {
        let o;
        if (Array.isArray(e))
            o = p.fromArray(e);
        else if (typeof e == `string`) {
            let t = n;
            if (!t) {
                let n = p.rawSplit(e);
                t = u.getBestVersionForData(n, r)
            }
            o = p.fromString(e, t || 40)
        } else
            throw Error(`Invalid data`);
        let c = u.getBestVersionForData(o, r);
        if (!c)
            throw Error(`The amount of data is too big to be stored in a QR Code`);
        if (!n)
            n = c;
        else if (n < c)
            throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + c + `.
`);
        let l = y(n, r, o)
          , d = new i(t.getSymbolSize(n));
        return m(d, n),
        h(d),
        g(d, n),
        v(d, r, 0),
        n >= 7 && _(d, n),
        ee(d, l),
        isNaN(a) && (a = s.getBestMask(d, v.bind(null, d, r))),
        s.applyMask(a, d),
        v(d, r, a),
        {
            modules: d,
            version: n,
            errorCorrectionLevel: r,
            maskPattern: a,
            segments: o
        }
    }
    e.create = function(e, r) {
        if (e === void 0 || e === ``)
            throw Error(`No input text`);
        let i = n.M, a, o;
        return r !== void 0 && (i = n.from(r.errorCorrectionLevel, n.M),
        a = u.from(r.version),
        o = s.from(r.maskPattern),
        r.toSJISFunc && t.setToSJISFunction(r.toSJISFunc)),
        x(e, a, i, o)
    }
}
)), $e = T((e => {
    function t(e) {
        if (typeof e == `number` && (e = e.toString()),
        typeof e != `string`)
            throw Error(`Color should be defined as hex string`);
        let t = e.slice().replace(`#`, ``).split(``);
        if (t.length < 3 || t.length === 5 || t.length > 8)
            throw Error(`Invalid hex color: ` + e);
        (t.length === 3 || t.length === 4) && (t = Array.prototype.concat.apply([], t.map(function(e) {
            return [e, e]
        }))),
        t.length === 6 && t.push(`F`, `F`);
        let n = parseInt(t.join(``), 16);
        return {
            r: n >> 24 & 255,
            g: n >> 16 & 255,
            b: n >> 8 & 255,
            a: n & 255,
            hex: `#` + t.slice(0, 6).join(``)
        }
    }
    e.getOptions = function(e) {
        e || (e = {}),
        e.color || (e.color = {});
        let n = e.margin === void 0 || e.margin === null || e.margin < 0 ? 4 : e.margin
          , r = e.width && e.width >= 21 ? e.width : void 0
          , i = e.scale || 4;
        return {
            width: r,
            scale: r ? 4 : i,
            margin: n,
            color: {
                dark: t(e.color.dark || `#000000ff`),
                light: t(e.color.light || `#ffffffff`)
            },
            type: e.type,
            rendererOpts: e.rendererOpts || {}
        }
    }
    ,
    e.getScale = function(e, t) {
        return t.width && t.width >= e + t.margin * 2 ? t.width / (e + t.margin * 2) : t.scale
    }
    ,
    e.getImageWidth = function(t, n) {
        let r = e.getScale(t, n);
        return Math.floor((t + n.margin * 2) * r)
    }
    ,
    e.qrToImageData = function(t, n, r) {
        let i = n.modules.size
          , a = n.modules.data
          , o = e.getScale(i, r)
          , s = Math.floor((i + r.margin * 2) * o)
          , c = r.margin * o
          , l = [r.color.light, r.color.dark];
        for (let e = 0; e < s; e++)
            for (let n = 0; n < s; n++) {
                let u = (e * s + n) * 4
                  , d = r.color.light;
                if (e >= c && n >= c && e < s - c && n < s - c) {
                    let t = Math.floor((e - c) / o)
                      , r = Math.floor((n - c) / o);
                    d = l[+!!a[t * i + r]]
                }
                t[u++] = d.r,
                t[u++] = d.g,
                t[u++] = d.b,
                t[u] = d.a
            }
    }
}
)), et = T((e => {
    var t = $e();
    function n(e, t, n) {
        e.clearRect(0, 0, t.width, t.height),
        t.style || (t.style = {}),
        t.height = n,
        t.width = n,
        t.style.height = n + `px`,
        t.style.width = n + `px`
    }
    function r() {
        try {
            return document.createElement(`canvas`)
        } catch {
            throw Error(`You need to specify a canvas element`)
        }
    }
    e.render = function(e, i, a) {
        let o = a
          , s = i;
        o !== void 0 || i && i.getContext || (o = i,
        i = void 0),
        i || (s = r()),
        o = t.getOptions(o);
        let c = t.getImageWidth(e.modules.size, o)
          , l = s.getContext(`2d`)
          , u = l.createImageData(c, c);
        return t.qrToImageData(u.data, e, o),
        n(l, s, c),
        l.putImageData(u, 0, 0),
        s
    }
    ,
    e.renderToDataURL = function(t, n, r) {
        let i = r;
        i !== void 0 || n && n.getContext || (i = n,
        n = void 0),
        i || (i = {});
        let a = e.render(t, n, i)
          , o = i.type || `image/png`
          , s = i.rendererOpts || {};
        return a.toDataURL(o, s.quality)
    }
}
)), tt = T((e => {
    var t = $e();
    function n(e, t) {
        let n = e.a / 255
          , r = t + `="` + e.hex + `"`;
        return n < 1 ? r + ` ` + t + `-opacity="` + n.toFixed(2).slice(1) + `"` : r
    }
    function r(e, t, n) {
        let r = e + t;
        return n !== void 0 && (r += ` ` + n),
        r
    }
    function i(e, t, n) {
        let i = ``
          , a = 0
          , o = !1
          , s = 0;
        for (let c = 0; c < e.length; c++) {
            let l = Math.floor(c % t)
              , u = Math.floor(c / t);
            !l && !o && (o = !0),
            e[c] ? (s++,
            c > 0 && l > 0 && e[c - 1] || (i += o ? r(`M`, l + n, .5 + u + n) : r(`m`, a, 0),
            a = 0,
            o = !1),
            l + 1 < t && e[c + 1] || (i += r(`h`, s),
            s = 0)) : a++
        }
        return i
    }
    e.render = function(e, r, a) {
        let o = t.getOptions(r)
          , s = e.modules.size
          , c = e.modules.data
          , l = s + o.margin * 2
          , u = o.color.light.a ? `<path ` + n(o.color.light, `fill`) + ` d="M0 0h` + l + `v` + l + `H0z"/>` : ``
          , d = `<path ` + n(o.color.dark, `stroke`) + ` d="` + i(c, s, o.margin) + `"/>`
          , f = `viewBox="0 0 ` + l + ` ` + l + `"`
          , p = `<svg xmlns="http://www.w3.org/2000/svg" ` + (o.width ? `width="` + o.width + `" height="` + o.width + `" ` : ``) + f + ` shape-rendering="crispEdges">` + u + d + `</svg>
`;
        return typeof a == `function` && a(null, p),
        p
    }
}
)), nt = Oe(T((e => {
    var t = ke()
      , n = Qe()
      , r = et()
      , i = tt();
    function a(e, r, i, a, o) {
        let s = [].slice.call(arguments, 1)
          , c = s.length
          , l = typeof s[c - 1] == `function`;
        if (!l && !t())
            throw Error(`Callback required as last argument`);
        if (l) {
            if (c < 2)
                throw Error(`Too few arguments provided`);
            c === 2 ? (o = i,
            i = r,
            r = a = void 0) : c === 3 && (r.getContext && o === void 0 ? (o = a,
            a = void 0) : (o = a,
            a = i,
            i = r,
            r = void 0))
        } else {
            if (c < 1)
                throw Error(`Too few arguments provided`);
            return c === 1 ? (i = r,
            r = a = void 0) : c === 2 && !r.getContext && (a = i,
            i = r,
            r = void 0),
            new Promise(function(t, o) {
                try {
                    t(e(n.create(i, a), r, a))
                } catch (e) {
                    o(e)
                }
            }
            )
        }
        try {
            let t = n.create(i, a);
            o(null, e(t, r, a))
        } catch (e) {
            o(e)
        }
    }
    e.create = n.create,
    e.toCanvas = a.bind(null, r.render),
    e.toDataURL = a.bind(null, r.renderToDataURL),
    e.toString = a.bind(null, function(e, t, n) {
        return i.render(e, n)
    })
}
))(), 1), E = null, rt, it, at, ot, st = !0, ct = `off`, lt = 0, ut = 0, dt = 0, ft = {}, D = {
    unlock() {
        if (!E) {
            let e = window.AudioContext || window.webkitAudioContext;
            if (!e)
                return;
            E = new e,
            rt = E.createGain();
            let t = E.createDynamicsCompressor();
            rt.connect(t),
            t.connect(E.destination),
            it = E.createGain(),
            it.gain.value = .32,
            it.connect(rt),
            at = E.createGain(),
            at.gain.value = .6,
            at.connect(rt),
            ot = E.createBuffer(1, E.sampleRate * .5, E.sampleRate);
            let n = ot.getChannelData(0);
            for (let e = 0; e < n.length; e++)
                n[e] = Math.random() * 2 - 1;
            rt.gain.value = +!!st,
            setInterval(gt, 40)
        }
        E.state === `suspended` && E.resume().catch( () => {}
        )
    },
    set(e) {
        st = e,
        E && (rt.gain.value = +!!e)
    },
    music(e) {
        e !== ct && (ct = e,
        lt = 0,
        dt = Math.floor(Math.random() * 4),
        E && (ut = E.currentTime + .08))
    },
    play(e) {
        if (!E || !st || E.state !== `running`)
            return;
        let t = performance.now();
        if (t - (ft[e] || 0) < 45)
            return;
        ft[e] = t;
        let n = E.currentTime;
        switch (e) {
        case `tap`:
            O(n, 520, .06, `triangle`, .3);
            break;
        case `join`:
            [523, 659, 784].forEach( (e, t) => O(n + t * .08, e, .15, `triangle`, .35));
            break;
        case `shoot`:
            O(n, 520, .12, `square`, .18, 120),
            pt(n, .08, .25, 2500);
            break;
        case `bounce`:
            O(n, 900, .05, `triangle`, .14, 600);
            break;
        case `boom`:
            pt(n, .5, .9, 700),
            O(n, 140, .4, `sine`, .8, 35);
            break;
        case `hit`:
            pt(n, .1, .5, 1800),
            O(n, 220, .12, `square`, .22, 90);
            break;
        case `good`:
            O(n, 660, .1, `triangle`, .4),
            O(n + .09, 990, .18, `triangle`, .4);
            break;
        case `bad`:
            O(n, 220, .16, `sawtooth`, .22, 150),
            O(n + .13, 160, .25, `sawtooth`, .22, 100);
            break;
        case `tick`:
            O(n, 1200, .03, `square`, .12);
            break;
        case `spin`:
            O(n, 800, .03, `triangle`, .25);
            break;
        case `count`:
            O(n, 440, .18, `square`, .25);
            break;
        case `go`:
            O(n, 880, .5, `square`, .28),
            O(n, 1320, .5, `triangle`, .25);
            break;
        case `jump`:
            O(n, 280, .16, `square`, .16, 620);
            break;
        case `dash`:
            pt(n, .18, .4, 3500),
            O(n, 300, .14, `sawtooth`, .12, 700);
            break;
        case `fall`:
            O(n, 700, .5, `triangle`, .35, 80);
            break;
        case `kick`:
            O(n, 180, .12, `sine`, .7, 60);
            break;
        case `beat`:
            O(n, 160, .12, `sine`, .9, 60),
            O(n, 1e3, .03, `square`, .12);
            break;
        case `goal`:
            [523, 659, 784, 1047, 784, 1047].forEach( (e, t) => O(n + t * .09, e, .16, `square`, .2)),
            pt(n, .9, .2, 1500);
            break;
        case `win`:
            [523, 523, 523, 659, 784, 1047].forEach( (e, t) => O(n + t * .13, e, .28, `triangle`, .4))
        }
    }
};
function O(e, t, n, r, i, a, o=at) {
    let s = E.createOscillator()
      , c = E.createGain();
    s.type = r,
    s.frequency.setValueAtTime(t, e),
    a && s.frequency.exponentialRampToValueAtTime(a, e + n),
    c.gain.setValueAtTime(0, e),
    c.gain.linearRampToValueAtTime(i, e + .006),
    c.gain.exponentialRampToValueAtTime(.001, e + n),
    s.connect(c),
    c.connect(o),
    s.start(e),
    s.stop(e + n + .02)
}
function pt(e, t, n, r, i=at, a=!1) {
    let o = E.createBufferSource()
      , s = E.createGain()
      , c = E.createBiquadFilter();
    o.buffer = ot,
    o.loop = !0,
    c.type = a ? `highpass` : `lowpass`,
    c.frequency.value = r,
    s.gain.setValueAtTime(n, e),
    s.gain.exponentialRampToValueAtTime(.001, e + t),
    o.connect(c),
    c.connect(s),
    s.connect(i),
    o.start(e),
    o.stop(e + t + .02)
}
var mt = [[0, 5, 7, 0], [0, 9, 5, 7], [0, 3, 5, 10], [0, 7, 9, 5]]
  , ht = [0, 2, 4, 7, 9, 12, 14, 16];
function gt() {
    if (!E || ct === `off` || E.state !== `running`)
        return;
    ut < E.currentTime - .5 && (ut = E.currentTime + .05);
    let e = 60 / (ct === `menu` ? 104 : ct === `play` ? 138 : 120) / 4;
    for (; ut < E.currentTime + .15; ) {
        let t = Math.floor(lt / 16) % 4
          , n = lt % 16
          , r = 48 + mt[(dt + Math.floor(lt / 128)) % 4][t]
          , i = e => 440 * 2 ** ((e - 69) / 12);
        (n % 4 == 0 || ct === `play` && n % 4 == 2) && O(ut, i(r - 12), e * 1.8, `triangle`, .55, void 0, it),
        n % 8 == 0 && O(ut, 120, .14, `sine`, .8, 45, it),
        n % 8 == 4 && pt(ut, .1, .28, 2200, it),
        n % 2 == 0 && ct !== `menu` && pt(ut, .03, .14, 7e3, it, !0);
        let a = (lt * 7919 + dt * 131 + Math.floor(lt / 64) % 2 * 17 + n * n * 31) % 13;
        if ((ct === `tense` ? n % 4 == 2 : a > (ct === `menu` ? 8 : 6)) && O(ut, i(r + 12 + ht[(a * 3 + n) % 8]), e * 1.7, ct === `menu` ? `triangle` : `square`, ct === `menu` ? .26 : .1, void 0, it),
        n === 0 || n === 8 && ct === `menu`)
            for (let t of [0, 4, 7])
                O(ut, i(r + t), e * 6, `sine`, .12, void 0, it);
        ut += e,
        lt++
    }
}
var _t = class {
    constructor() {
        b(this, `ps`, []),
        b(this, `ts`, []),
        b(this, `rings`, []),
        b(this, `shakeV`, 0)
    }
    burst(e, t, n, r=14, i=260, a=9, o=0) {
        for (let s = 0; s < r && this.ps.length < 500; s++) {
            let r = y(0, f)
              , s = y(.25, 1) * i;
            this.ps.push({
                x: e,
                y: t,
                vx: Math.cos(r) * s,
                vy: Math.sin(r) * s,
                t: 0,
                life: y(.35, .8),
                r: y(.4, 1) * a,
                col: Array.isArray(n) ? v(n) : n,
                g: 0,
                kind: o
            })
        }
    }
    boom(e, t, n=1) {
        this.burst(e, t, [`#ffd93d`, `#ff8a1f`, `#ff4757`, `#fff`], 24 * n, 420 * n, 16 * n),
        this.burst(e, t, `#5b5470`, 8, 160, 18 * n),
        this.ring(e, t, 110 * n, `#fff`),
        this.shake(12 * n)
    }
    ring(e, t, n, r) {
        this.rings.push({
            x: e,
            y: t,
            t: 0,
            r: n,
            col: r
        })
    }
    puff(e, t, n=`rgba(255,255,255,.6)`, r=8) {
        this.ps.length < 400 && this.ps.push({
            x: e,
            y: t,
            vx: y(-20, 20),
            vy: y(-20, 20),
            t: 0,
            life: .4,
            r,
            col: n,
            g: 0,
            kind: 0
        })
    }
    confetti(e=80) {
        for (let t = 0; t < e && this.ps.length < 700; t++)
            this.ps.push({
                x: y(0, 1600),
                y: y(-200, -10),
                vx: y(-60, 60),
                vy: y(80, 260),
                t: 0,
                life: y(2.5, 4.5),
                r: y(6, 12),
                col: v([`#ff4757`, `#ffc312`, `#2ed573`, `#2e86ff`, `#ff7ad9`, `#9b59ff`]),
                g: 120,
                kind: v([1, 2])
            })
    }
    pop(e, t, n, r=`#fff`, i=34) {
        this.ts.length < 40 && this.ts.push({
            x: e,
            y: t,
            s: n,
            col: r,
            t: 0,
            size: i
        })
    }
    shake(e) {
        this.shakeV = Math.min(24, Math.max(this.shakeV, e))
    }
    update(e) {
        for (let t of this.ps)
            t.t += e,
            t.x += t.vx * e,
            t.y += t.vy * e,
            t.g ? t.vy += t.g * e * .3 : (t.vx *= 1 - 3 * e,
            t.vy *= 1 - 3 * e);
        this.ps = this.ps.filter(e => e.t < e.life);
        for (let t of this.ts)
            t.t += e,
            t.y -= 50 * e;
        this.ts = this.ts.filter(e => e.t < 1.1);
        for (let t of this.rings)
            t.t += e;
        this.rings = this.rings.filter(e => e.t < .4),
        this.shakeV = Math.max(0, this.shakeV - 40 * e)
    }
    draw(t) {
        for (let e of this.rings)
            t.globalAlpha = 1 - e.t / .4,
            _(t, e.x, e.y, e.r * (.2 + .8 * e.t / .4), void 0, 10 * (1 - e.t / .4), e.col);
        for (let e of this.ps) {
            let n = 1 - e.t / e.life;
            t.globalAlpha = Math.min(1, n * 2),
            e.kind === 0 ? _(t, e.x, e.y, e.r * (.3 + .7 * n), e.col) : e.kind === 1 ? se(t, e.x, e.y, e.r, e.col, 0, e.t * 4) : (t.save(),
            t.translate(e.x, e.y),
            t.rotate(e.t * 5),
            t.fillStyle = e.col,
            t.fillRect(-e.r, -e.r * .5, e.r * 2, e.r * Math.cos(e.t * 8)),
            t.restore())
        }
        for (let n of this.ts)
            t.globalAlpha = Math.min(1, (1.1 - n.t) * 3),
            e(t, n.s, n.x, n.y, n.size * Math.min(1, .5 + n.t * 4), n.col);
        t.globalAlpha = 1
    }
    clear() {
        this.ps = [],
        this.ts = [],
        this.rings = [],
        this.shakeV = 0
    }
}
;
function vt(e) {
    return -1
}
function yt(e, t) {
    let n = vt(t);
    if (n >= 0)
        return n;
    let r = `vi_rot_` + e
      , i = [];
    try {
        i = JSON.parse(localStorage.getItem(r) || `[]`).filter(e => e >= 0 && e < t)
    } catch {}
    if (!i.length) {
        let e = +(localStorage.getItem(r + `_l`) ?? -1);
        i = Array.from({
            length: t
        }, (e, t) => t).sort( () => Math.random() - .5),
        i[0] === e && t > 1 && i.push(i.shift())
    }
    let a = i.shift();
    try {
        localStorage.setItem(r, JSON.stringify(i)),
        localStorage.setItem(r + `_l`, String(a))
    } catch {}
    return a
}
function markerX(index, count, gap) {
    return 800 + (index - (count - 1) / 2) * Math.min(gap, 1560 / count);
}
function stripX(index, count) {
    const gap = count > 6 ? 178 : 190;
    return index < Math.ceil(count / 2) ? 16 + index * gap : m - 8 - (count - index) * gap;
}
var k = class {
    constructor(e) {
        b(this, `env`, void 0),
        b(this, `over`, !1),
        b(this, `t`, 0),
        b(this, `limit`, 90),
        b(this, `hideTimer`, !1),
        b(this, `ps`, void 0),
        b(this, `fx`, void 0),
        b(this, `sc`, new Map),
        b(this, `ts`, [0, 0]),
        this.env = e,
        this.ps = e.ps,
        this.fx = e.fx;
        for (let e of this.ps)
            this.sc.set(e, 0)
    }
    act(e, t) {}
    timeUp() {
        this.over = !0
    }
    add(e, t) {
        this.sc.set(e, (this.sc.get(e) || 0) + t)
    }
    winner() {
        return this.ts[0] === this.ts[1] ? -1 : this.ts[0] > this.ts[1] ? 0 : 1
    }
    team(e) {
        return this.ps.filter(t => t.team === e)
    }
    edge(e) {
        let t = this.team(e).length
          , n = this.team(1 - e).length;
        return t && n > t ? Math.min(3, n / t) : 1
    }
    pad(e, t=!0, n=!1, steering=false) {
        for (let r of this.ps)
            r.setView({
                v: `pad`,
                stick: t,
                steering,
                btns: e,
                tint: n ? r.tcol : r.col
            })
    }
    sfx(e) {
        D.play(e)
    }
    strip(t, n, r) {
        let i = this.ps.length;
        this.ps.forEach( (a, o) => {
            let s = stripX(o, i);
            t.globalAlpha = r?.(a) ? .4 : 1,
            t.fillStyle = `rgba(36,26,69,.75)`,
            t.beginPath(),
            t.roundRect(s, 8, i > 6 ? 171 : 176, 50, 25),
            t.fill(),
            g(t, s + 26, 36, 16, a.col, a.avatar, {
                noShadow: !0,
                mood: r?.(a) ? `dead` : `ok`
            }),
            e(t, a.name, s + 50, 34, 20, `#fff`, {
                w: 0,
                align: `left`,
                max: 84
            });
            let c = String(n(a));
            e(t, c, s + 190 - 28, 34, 24, `#ffd93d`, {
                w: 0,
                align: `right`
            }),
            t.globalAlpha = 1,
            a.status(c)
        }
        )
    }
    teamScore(t, n=this.ts[0], r=this.ts[1]) {
        for (let e of this.ps)
            e.status(`🔴 ${n} : ${r} 🔵`);
        [n, r].forEach( (n, r) => {
            let i = r ? m / 2 + 170 : m / 2 - 170;
            t.fillStyle = C[r],
            t.strokeStyle = w,
            t.lineWidth = 5,
            t.beginPath(),
            t.roundRect(i - 65, 8, 130, 56, 20),
            t.fill(),
            t.stroke(),
            e(t, String(n), i, 38, 38)
        }
        )
    }
}
  , bt = class {
    constructor(e) {
        b(this, `p`, void 0),
        b(this, `x`, 0),
        b(this, `y`, 0),
        b(this, `vx`, 0),
        b(this, `vy`, 0),
        b(this, `r`, 30),
        b(this, `face`, Math.PI / 2),
        b(this, `walk`, 0),
        b(this, `alive`, !0),
        b(this, `stun`, 0),
        b(this, `cd`, 0),
        b(this, `inv`, 0),
        b(this, `dash`, 0),
        b(this, `respawn`, 0),
        this.p = e
    }
    move(e, t, n=10) {
        let r = this.stun <= 0
          , i = u(n * e, 0, 1);
        this.vx += ((r ? this.p.x : 0) * t - this.vx) * i,
        this.vy += ((r ? this.p.y : 0) * t - this.vy) * i,
        this.x += this.vx * e,
        this.y += this.vy * e,
        r && Math.hypot(this.p.x, this.p.y) > .2 && (this.face = pe(this.face, Math.atan2(this.p.y, this.p.x), e * 16)),
        this.walk = Math.hypot(this.vx, this.vy) > 40 ? this.walk + e * 13 : 0,
        this.stun = Math.max(0, this.stun - e),
        this.cd = Math.max(0, this.cd - e),
        this.inv = Math.max(0, this.inv - e),
        this.dash = Math.max(0, this.dash - e)
    }
    solid(e) {
        for (let t of e) {
            let e = c(this, this.r, t);
            if (e) {
                let t = this.vx * e.nx + this.vy * e.ny;
                t < 0 && (this.vx -= t * e.nx,
                this.vy -= t * e.ny)
            }
        }
    }
    bound(e=0, t=70, n=m, r=900) {
        let i = u(this.x, e + this.r, n - this.r)
          , a = u(this.y, t + this.r, r - this.r);
        i !== this.x && (this.vx = 0),
        a !== this.y && (this.vy = 0),
        this.x = i,
        this.y = a
    }
    draw(e, t={}) {
        this.inv > 0 && Math.floor(this.inv * 12) % 2 && (e.globalAlpha = .45),
        g(e, this.x, this.y, this.r, t.team ? this.p.tcol : this.p.col, this.p.avatar, {
            face: this.face,
            walk: this.walk,
            name: this.p.name,
            accent: t.team ? this.p.col : void 0,
            mood: this.stun > 0 ? `dead` : `ok`,
            ...t
        }),
        e.globalAlpha = 1
    }
}
;
function xt(e, t=.5, n) {
    for (let r = 0; r < e.length; r++)
        for (let i = r + 1; i < e.length; i++) {
            let a = e[r]
              , o = e[i];
            if (!a.alive || !o.alive)
                continue;
            let s = h(a, o)
              , c = a.r + o.r;
            if (s >= c)
                continue;
            s < .01 && (a.x += y(-1, 1),
            a.y += y(-1, 1),
            s = Math.max(.5, h(a, o)));
            let l = (o.x - a.x) / s
              , u = (o.y - a.y) / s
              , d = (c - s) / 2;
            a.x -= l * d,
            a.y -= u * d,
            o.x += l * d,
            o.y += u * d;
            let f = (a.vx - o.vx) * l + (a.vy - o.vy) * u;
            if (f > 0) {
                let e = f * (1 + t) / 2;
                a.vx -= e * l,
                a.vy -= e * u,
                o.vx += e * l,
                o.vy += e * u,
                n?.(a, o, f)
            }
        }
}
function St(e, t, n, r, i) {
    let a = y(0, 6.28);
    e.forEach( (o, s) => {
        let c = a + s / e.length * Math.PI * 2;
        o.x = t + Math.cos(c) * r,
        o.y = n + Math.sin(c) * i
    }
    )
}
var Ct = e => [...e].sort( (e, t) => e.y - t.y)
  , wt = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `bs`, []),
        b(this, `round`, 0),
        b(this, `rounds`, 3),
        b(this, `wait`, 0),
        b(this, `outN`, 0),
        b(this, `msg`, ``),
        b(this, `msgT`, 0)
    }
    begin() {
        this.round++,
        this.outN = 0,
        this.bs = this.ps.map(e => new bt(e)),
        this.setup(),
        this.wait = 0,
        this.msg = this.rounds > 1 ? `Runda ${this.round}/${this.rounds}` : ``,
        this.msgT = 1.6
    }
    get alive() {
        return this.bs.filter(e => e.alive)
    }
    kill(e, t=!0) {
        e.alive && (e.alive = !1,
        e.p.buzz(250),
        e.p.fx(`ko`, `Ispao si!`),
        e.p.stats.deaths++,
        t && this.add(e.p, this.outN),
        this.outN++)
    }
    between(e) {
        if (this.msgT -= e,
        this.wait > 0)
            return this.wait -= e,
            this.wait <= 0 && (this.round >= this.rounds ? this.over = !0 : this.begin()),
            !0;
        let t = this.alive;
        if (t.length <= 1) {
            for (let e of t)
                this.add(e.p, this.ps.length),
                e.p.fx(`win`, `Runda je tvoja!`),
                this.fx.pop(e.x, e.y - 60, `Pobeda!`, `#ffd93d`, 50),
                this.fx.confetti(40);
            return this.sfx(`good`),
            this.wait = 2,
            !0
        }
        return !1
    }
    banner(t) {
        this.msgT > 0 && this.msg && (t.globalAlpha = Math.min(1, this.msgT * 2),
        e(t, this.msg, m / 2, 450, 90, `#ffd93d`),
        t.globalAlpha = 1)
    }
    timeUp() {
        if (this.wait <= 0)
            for (let e of this.alive)
                this.add(e.p, this.ps.length - 1);
        this.over = !0
    }
}
  , Tt = {
    r: {
        e: `🚀`,
        n: `Raketa tragač`
    },
    c: {
        e: `🎆`,
        n: `Kasetni metak`
    },
    s: {
        e: `🛡️`,
        n: `Štit`
    }
}
  , A = 120
  , Et = 80
  , Dt = 95
  , Ot = class extends wt {
    constructor(...e) {
        super(...e),
        b(this, `walls`, []),
        b(this, `sh`, []),
        b(this, `bg`, void 0),
        b(this, `pw`, []),
        b(this, `pwT`, 5),
        b(this, `gun`, new Map),
        b(this, `shield`, new Map)
    }
    start() {
        this.rounds = 3;
        for (let e of this.ps)
            e.setView({
                v: `pad`,
                stick: !0,
                stickLabel: 'VOZI I NIŠANI',
                tint: e.col,
                btns: [{
                    l: `PUCAJ 💥`,
                    c: `#ff4757`
                }]
            });
        this.begin()
    }
    setup() {
        this.hideTimer = true;
        this.roundLeft = 45;
        this.sh = [],
        this.walls = [],
        this.pw = [],
        this.pwT = y(4, 6),
        this.gun.clear(),
        this.shield.clear();
        let e = Array.from({
            length: 6
        }, () => Array(12).fill(!0))
          , t = Array.from({
            length: 6
        }, () => Array(12).fill(!0))
          , r = new Set
          , i = [[0, 0]];
        for (r.add(0); i.length; ) {
            let[n,a] = i[i.length - 1]
              , o = l([[1, 0], [-1, 0], [0, 1], [0, -1]]).find( ([e,t]) => n + e >= 0 && n + e < 12 && a + t >= 0 && a + t < 6 && !r.has((a + t) * 12 + n + e));
            if (!o) {
                i.pop();
                continue
            }
            let[s,c] = o;
            s ? e[a][s > 0 ? n : n - 1] = !1 : t[c > 0 ? a : a - 1][n] = !1,
            r.add((a + c) * 12 + n + s),
            i.push([n + s, a + c])
        }
        for (let n = 0; n < 6; n++)
            for (let r = 0; r < 12; r++)
                Math.random() < .42 && (e[n][r] = !1),
                Math.random() < .42 && (t[n][r] = !1),
                r < 11 && e[n][r] && this.walls.push({
                    x: Et + (r + 1) * A - 7,
                    y: Dt + n * A - 7,
                    w: 14,
                    h: 134
                }),
                n < 5 && t[n][r] && this.walls.push({
                    x: Et + r * A - 7,
                    y: Dt + (n + 1) * A - 7,
                    w: 134,
                    h: 14
                });
        this.walls.push({
            x: 66,
            y: 81,
            w: 1468,
            h: 14
        }, {
            x: 66,
            y: 815,
            w: 1468,
            h: 14
        }, {
            x: 66,
            y: Dt,
            w: 14,
            h: 720
        }, {
            x: 1520,
            y: Dt,
            w: 14,
            h: 720
        });
        // Cache the walls near each maze cell, including contacts across cell boundaries.
        this.localWalls = Array.from({length: 72}, (_, index) => {
            const left = Et + (index % 12) * A, top = Dt + Math.floor(index / 12) * A;
            return this.walls.filter(wall => wall.x <= left + A + 25 && wall.x + wall.w >= left - 25
                && wall.y <= top + A + 25 && wall.y + wall.h >= top - 25);
        });
        let a = l([[0, 0], [11, 5], [11, 0], [0, 5], [5, 0], [6, 5], [3, 3], [8, 2]].slice(0, Math.max(6, this.bs.length)));
        this.bs.forEach( (e, t) => {
            let[n,r] = a[t];
            e.x = Et + (n + .5) * A,
            e.y = Dt + (r + .5) * A,
            e.r = 25,
            e.face = Math.atan2(455 - e.y, 800 - e.x),
            e.p.hud('')
        }
        ),
        this.bg = x(e => {
            e.fillStyle = `#4a3f7a`,
            e.fillRect(0, 0, m, 900);
            for (let t = 0; t < 6; t++)
                for (let n = 0; n < 12; n++)
                    e.fillStyle = (n + t) % 2 ? `#f6e3b4` : `#f0d9a2`,
                    e.fillRect(Et + n * A, Dt + t * A, A, A);
            for (let t of this.walls)
                n(e, t.x, t.y + 6, t.w, t.h, 6, `#7a4a2b`, 4);
            for (let t of this.walls)
                n(e, t.x, t.y, t.w, t.h, 6, `#c9804a`, 3)
        }
        )
    }
    wallsAt(x, y) {
        const col = u(Math.floor((x - Et) / A), 0, 11);
        const row = u(Math.floor((y - Dt) / A), 0, 5);
        return this.localWalls[row * 12 + col];
    }
    update(e) {
        if (this.between(e)) return;
        this.roundLeft -= e;
        if (this.roundLeft <= 0) {
            for (const tank of this.alive) this.add(tank.p, this.ps.length - 1);
            this.msg = 'Vreme je isteklo!';
            this.msgT = this.wait = 2;
            return;
        }
        for (let r of this.alive) {
            let i = Math.hypot(r.p.x, r.p.y);
            r.cd -= e;
            let a = 0;
            if (i > .08) r.face = Math.atan2(r.p.y, r.p.x);
            a = Math.max(0, (i - .2) / .8);
            r.walk += e * 10 * a;
            if (r.vx = Math.cos(r.face) * 190 * a,
            r.vy = Math.sin(r.face) * 190 * a,
            r.x += r.vx * e,
            r.y += r.vy * e,
            r.solid(this.wallsAt(r.x, r.y)),
            r.p.pressed(0) && r.cd <= 0 && this.sh.filter(e => e.o === r && e.k !== `p`).length < 4) {
                r.cd = .28;
                let i = Math.cos(r.face), a = Math.sin(r.face)
                  , e = r.x + i * 34, n = r.y + a * 34;
                this.wallsAt(e, n).some(r => t(e, n, r, 7)) && (e = r.x,
                n = r.y);
                let o = this.gun.get(r)
                  , s = o === `r` || o === `c` ? o : `n`
                  , c = s === `r` ? 270 : 360;
                s !== `n` && (this.gun.delete(r),
                r.p.hud(``)),
                this.sh.push({
                    x: e,
                    y: n,
                    vx: i * c,
                    vy: a * c,
                    t: 0,
                    o: r,
                    b: 0,
                    k: s
                }),
                this.sfx(s === `n` ? `shoot` : `dash`),
                this.fx.puff(e, n, `#fff`, 10)
            }
            for (let e of this.pw)
                h(e, r) < 44 && (e.x = -999,
                this.sfx(`good`),
                r.p.buzz(60),
                this.fx.pop(r.x, r.y - 50, Tt[e.k].e + ` ` + Tt[e.k].n, `#ffd93d`, 30),
                e.k === `s` ? this.shield.set(r, 5) : (this.gun.set(r, e.k),
                r.p.hud(`${Tt[e.k].e} Sledeći hitac: ${Tt[e.k].n}!`)));
            let o = this.shield.get(r);
            o != null && (o - e <= 0 ? this.shield.delete(r) : this.shield.set(r, o - e))
        }
        this.pw = this.pw.filter(e => e.x > 0),
        this.pwT -= e;
        if (this.pwT <= 0) {
            this.pwT = y(5, 8);
            if (this.pw.length < 2) this.spawnPow();
        }
        for (let t of this.sh) {
            if (t.k === `r`) {
                let n = this.alive.filter(e => e !== t.o).sort( (e, n) => h(e, t) - h(n, t))[0] || (t.t > .6 ? t.o : null);
                if (n) {
                    let r = pe(Math.atan2(t.vy, t.vx), Math.atan2(n.y - t.y, n.x - t.x), e * 2.6)
                      , i = Math.hypot(t.vx, t.vy);
                    t.vx = Math.cos(r) * i,
                    t.vy = Math.sin(r) * i
                }
                Math.random() < .5 && this.fx.puff(t.x, t.y, `#ffb36b`, 6)
            }
            t.k === `c` && t.t > .9 && (t.t = 99,
            this.burst(t))
        }
        for (let r of this.sh) {
            r.t += e;
            for (let n = 0; n < 2; n++) {
                let n = e / 2;
                r.x += r.vx * n,
                this.wallsAt(r.x, r.y).some(e => t(r.x, r.y, e, 6)) && (r.x -= r.vx * n,
                r.vx *= -1,
                r.b++,
                this.sfx(`bounce`)),
                r.y += r.vy * n,
                this.wallsAt(r.x, r.y).some(e => t(r.x, r.y, e, 6)) && (r.y -= r.vy * n,
                r.vy *= -1,
                r.b++,
                this.sfx(`bounce`))
            }
            if (r.t < 99) {
                for (let e of this.alive)
                    if ((e !== r.o || r.b > 0 || r.t > (r.k === `r` ? .6 : .35)) && Math.hypot(e.x - r.x, e.y - r.y) < e.r + 5) {
                        if (r.k === `c` && this.burst(r),
                        this.shield.has(e)) {
                            r.t = 99,
                            this.sfx(`bounce`),
                            this.fx.ring(e.x, e.y, 50, `#8ee7ff`);
                            break
                        }
                        r.t = 99,
                        this.fx.boom(e.x, e.y),
                        this.fx.burst(e.x, e.y, e.p.col, 14, 300, 12),
                        this.sfx(`boom`),
                        this.kill(e),
                        r.o === e ? this.fx.pop(e.x, e.y - 40, `Samoubistvo!`, `#ff7ad9`) : (this.add(r.o.p, 2),
                        r.o.p.stats.kills++,
                        this.fx.pop(r.o.x, r.o.y - 40, `+2`, `#ffd93d`));
                        break
                    }
            }
        }
        this.sh = this.sh.filter(e => e.t < (e.k === `p` ? 1.4 : 6)),
        xt(this.alive, 0);
        for (let e of this.alive)
            e.solid(this.wallsAt(e.x, e.y))
    }
    burst(e) {
        this.sfx(`boom`),
        this.fx.burst(e.x, e.y, e.o.p.col, 12, 260, 8, 1);
        for (let t = 0; t < 8; t++) {
            let n = t / 8 * f + .2;
            this.sh.push({
                x: e.x,
                y: e.y,
                vx: Math.cos(n) * 330,
                vy: Math.sin(n) * 330,
                t: 0,
                o: e.o,
                b: 1,
                k: `p`
            })
        }
    }
    spawnPow() {
        for (let e = 0; e < 30; e++) {
            let e = {
                x: Et + (o(12) + .5) * A,
                y: Dt + (o(6) + .5) * A,
                k: v([`r`, `r`, `c`, `c`, `s`])
            };
            if (this.alive.every(t => h(t, e) > 160) && this.pw.every(t => h(t, e) > 200)) {
                this.pw.push(e),
                this.fx.ring(e.x, e.y, 40, `#ffd93d`);
                return
            }
        }
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900);
        for (let a of Ct(this.alive)) {
            t.save(),
            t.translate(a.x, a.y),
            p(t, 0, 8, 30, 24),
            t.rotate(a.face);
            for (let e of [-1, 1]) {
                n(t, -25, e * 18 - 8, 50, 16, 6, `#3a3350`, 4),
                t.fillStyle = `#6a6288`;
                for (let n = 0; n < 4; n++)
                    t.fillRect(-20 + n * 12 + a.walk % 1 * 5, e * 18 - 4, 4, 8)
            }
            n(t, -20, -17, 40, 34, 9, a.p.col, 4),
            n(t, 4, -6, 32, 12, 4, r(a.p.col, -.2), 4),
            _(t, 44, 0, 4, `#fff`, 2),
            _(t, 0, 0, 13, r(a.p.col, .25), 4),
            t.restore(),
            e(t, a.p.name, a.x, a.y - 40, 19, `#fff`, {
                w: 5
            });
            let o = this.gun.get(a);
            o && i(t, Tt[o].e, a.x + 30, a.y - 30, 26);
            let s = this.shield.get(a);
            s != null && (s > 1.2 || Math.floor(s * 8) % 2) && (t.globalAlpha = .35,
            _(t, a.x, a.y, 40, `#8ee7ff`),
            t.globalAlpha = 1,
            _(t, a.x, a.y, 40, void 0, 4, `#8ee7ff`))
        }
        for (let e of this.pw) {
            let n = 1 + Math.sin(this.t * 5) * .1;
            _(t, e.x, e.y, 28 * n, `#fff`, 4),
            i(t, Tt[e.k].e, e.x, e.y + 2, 34 * n)
        }
        for (let e of this.sh)
            e.k === `r` ? (t.save(),
            t.translate(e.x, e.y),
            t.rotate(Math.atan2(e.vy, e.vx)),
            n(t, -14, -6, 28, 12, 5, e.o.p.col, 3),
            _(t, 13, 0, 5, `#fff`, 2),
            t.restore()) : e.k === `c` ? _(t, e.x, e.y, 11, `#ffd93d`, 4) : _(t, e.x, e.y, e.k === `p` ? 5 : 7, e.o.p.col, 3);
        e(t, `Runda ${this.round}/3  ·  ${Math.max(0, Math.ceil(this.roundLeft))} s`, 800, 863, 36, `#ffd93d`),
        this.strip(t, e => this.sc.get(e) || 0, e => !this.bs.find(t => t.p === e).alive),
        this.banner(t)
    }
}
  , kt = class extends wt {
    constructor(...e) {
        super(...e),
        b(this, `R`, 390),
        b(this, `bg`, x(e => {
            e.fillStyle = `#1f9bd8`,
            e.fillRect(0, 0, m, 900);
            for (let t = 0; t < 90; t++) {
                e.strokeStyle = `rgba(255,255,255,.25)`,
                e.lineWidth = 5;
                let t = y(0, m)
                  , n = y(0, 900);
                e.beginPath(),
                e.arc(t, n, 22, .3, 2.8),
                e.stroke()
            }
        }
        )),
        b(this, `hitBy`, new Map),
        b(this, `spin`, new Map)
    }
    start() {
        this.pad([{
            l: `DRŽI = JURI 💪`,
            c: `#ff8a1f`
        }], !1),
        this.begin()
    }
    setup() {
        this.R = 385,
        this.bs.forEach(e => this.spin.set(e, 1)),
        this.hitBy.clear(),
        St(this.bs, 800, 480, 250, 250),
        this.bs.forEach(e => {
            e.r = 34,
            e.face = Math.atan2(480 - e.y, 800 - e.x)
        }
        )
    }
    update(e) {
        let t = this.between(e);
        t || (this.R = Math.max(0, this.R - (this.R > 150 ? 13 : 9) * e));
        for (let n of this.alive) {
            let r = n.p.holding(0) && !t;
            n.cd > 0 && !r && this.spin.set(n, -this.spin.get(n)),
            r && n.cd <= 0 && (this.sfx(`dash`),
            this.fx.ring(n.x, n.y, 40, n.p.col)),
            n.cd = r ? n.cd + e : 0,
            n.dash = r ? Math.min(1, n.cd) : 0,
            r ? (n.vx += Math.cos(n.face) * 900 * e,
            n.vy += Math.sin(n.face) * 900 * e) : n.face += this.spin.get(n) * 3.4 * e;
            let i = Math.max(0, 1 - 1.7 * e);
            n.vx *= i,
            n.vy *= i,
            n.x += n.vx * e,
            n.y += n.vy * e,
            n.walk = r ? n.walk + e * 14 : 0
        }
        xt(this.alive, .9, (e, t, n) => {
            if (n > 120 && (this.sfx(`hit`),
            this.fx.burst((e.x + t.x) / 2, (e.y + t.y) / 2, `#fff`, 8, 200, 7, 1),
            n > 400 && this.fx.shake(6)),
            this.hitBy.set(e, t),
            this.hitBy.set(t, e),
            e.dash > t.dash) {
                let n = .45;
                t.vx += (t.x - e.x) * n * 10,
                t.vy += (t.y - e.y) * n * 10
            } else
                t.dash > e.dash && (e.vx += (e.x - t.x) * 4.5,
                e.vy += (e.y - t.y) * 4.5)
        }
        );
        for (let e of [...this.alive])
            if (Math.hypot(e.x - 800, e.y - 480) > this.R + 4 && !t) {
                this.fx.burst(e.x, e.y, [`#fff`, `#9be3ff`, `#4bc3ff`], 30, 340, 12),
                this.sfx(`fall`),
                this.fx.pop(e.x, e.y, `PLJUS!`, `#fff`, 44);
                let t = this.hitBy.get(e);
                t?.alive && t.p.stats.kills++,
                this.kill(e)
            }
    }
    draw(e) {
        e.drawImage(this.bg, 0, 0, m, 900),
        this.R > 1 && (e.save(),
        e.translate(0, 16),
        _(e, 800, 480, this.R, `#7cc6ea`, 6),
        e.restore(),
        _(e, 800, 480, this.R, `#e8f8ff`, 6),
        _(e, 800, 480, this.R * .72, void 0, 8, `#bfe6f7`),
        _(e, 800, 480, this.R * .3, void 0, 8, `#ffb3b3`));
        for (let t of Ct(this.alive))
            t.draw(e, {
                mood: t.dash > 0 ? `mad` : `ok`
            }),
            e.save(),
            e.translate(t.x, t.y),
            e.rotate(t.face),
            e.beginPath(),
            e.moveTo(48, -14),
            e.lineTo(80, 0),
            e.lineTo(48, 14),
            e.closePath(),
            e.fillStyle = t.dash > 0 ? `#ffd93d` : `#fff`,
            e.fill(),
            e.lineWidth = 5,
            e.strokeStyle = w,
            e.lineJoin = `round`,
            e.stroke(),
            e.restore();
        this.strip(e, e => this.sc.get(e) || 0, e => !this.bs.find(t => t.p === e).alive),
        this.banner(e)
    }
}
  , j = (e, t, n, r) => ({
    x: e,
    y: t,
    w: n,
    h: r
})
  , At = [{
    n: `Dvorište`,
    f: [`#ffcf8f`, `#ffc57a`],
    c: [`#ff8fb0`, `#c4537a`],
    w: [j(380, 260, 180, 46), j(1040, 260, 180, 46), j(380, 640, 180, 46), j(1040, 640, 180, 46), j(777, 390, 46, 170)]
}, {
    n: `Stubovi`,
    f: [`#bfe6ff`, `#aedcfa`],
    c: [`#7fb2ff`, `#4a6fc4`],
    w: [330, 600, 930, 1200].flatMap(e => [250, 620].map(t => j(e, t, 70, 70)))
}, {
    n: `Hodnici`,
    f: [`#b7ef8f`, `#a7e47c`],
    c: [`#5fae4a`, `#3b7a2e`],
    w: [j(200, 300, 450, 40), j(950, 300, 450, 40), j(200, 600, 450, 40), j(950, 600, 450, 40), j(777, 110, 46, 150), j(777, 690, 46, 150)]
}, {
    n: `Uglovi`,
    f: [`#e3d6ff`, `#d7c6ff`],
    c: [`#9b59ff`, `#6a35c4`],
    w: [j(200, 190, 220, 40), j(200, 190, 40, 200), j(1180, 190, 220, 40), j(1360, 190, 40, 200), j(200, 680, 220, 40), j(200, 520, 40, 200), j(1180, 680, 220, 40), j(1360, 520, 40, 200), j(740, 420, 120, 110)]
}]
  , jt = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `bs`, this.ps.map(e => new bt(e))),
        b(this, `lives`, new Map),
        b(this, `holder`, null),
        b(this, `fuse`, 0),
        b(this, `pass`, 0),
        b(this, `gap`, 1),
        b(this, `order`, 0),
        b(this, `trail`, []),
        b(this, `map`, At[yt(`bomb`, At.length)]),
        b(this, `walls`, this.map.w),
        b(this, `bg`, x(e => {
            _e(e, this.map.f[0], this.map.f[1], 80);
            for (let t of this.walls)
                oe(e, t, this.map.c[0], this.map.c[1])
        }
        )),
        b(this, `stam`, new Map)
    }
    free(e) {
        let t = () => this.walls.some(t => c(e, e.r + 12, t)) || this.bs.some(t => t !== e && h(t, e) < 110);
        for (let n = 0; n < 80 && t(); n++)
            e.x = y(120, m - 120),
            e.y = y(170, 800)
    }
    start() {
        let e = this.ps.length <= 3 ? 2 : 1;
        this.ps.forEach(t => this.lives.set(t, e)),
        this.pad([{
            l: `SPRINT 💨`,
            c: `#2ed573`
        }]),
        St(this.bs, 800, 480, 600, 310),
        this.bs.forEach(e => {
            e.r = 32,
            this.stam.set(e, 1),
            this.free(e)
        }
        )
    }
    get alive() {
        return this.bs.filter(e => e.alive)
    }
    give(e) {
        if (this.holder) this.holder.p.hud('Beži od bombe!');
        e.p.hud('💣 Kod tebe je! Dodirni rivala.');
        this.holder = e,
        this.pass = .7,
        e.stun = .35,
        e.p.buzz(120),
        this.sfx(`hit`),
        this.fx.pop(e.x, e.y - 70, `BOMBA!`, `#ff4757`, 40)
    }
    update(e) {
        this.holder || (this.gap -= e,
        this.gap <= 0 && (this.fuse = y(8, 15),
        this.give(v(this.alive))));
        for (let t of this.alive) {
            let n = this.stam.get(t)
              , r = t.p.holding(0) && n > .05 && Math.hypot(t.p.x, t.p.y) > .2;
            n = u(n + (r ? -.55 : .22) * e, 0, 1),
            this.stam.set(t, n),
            t.move(e, (t === this.holder ? 335 : 290) * (r ? 1.45 : 1), 9),
            r && this.fx.puff(t.x, t.y + 25)
        }
        let t = this.holder;
        if (this.pass -= e,
        t) {
            if (this.pass <= 0) {
                for (let e of this.alive)
                    if (e !== t && h(e, t) < e.r + t.r + 6) {
                        this.give(e);
                        break
                    }
            }
            let n = Math.floor(this.fuse * (this.fuse < 4 ? 5 : 2));
            if (this.fuse -= e,
            Math.floor(this.fuse * (this.fuse < 4 ? 5 : 2)) !== n && this.sfx(`tick`),
            this.fuse <= 0) {
                let e = this.holder;
                this.fx.boom(e.x, e.y, 1.8),
                this.sfx(`boom`),
                e.p.buzz(400),
                this.holder = null,
                this.gap = 1.8,
                e.p.stats.deaths++;
                let t = this.lives.get(e.p) - 1;
                e.p.hud(t > 0 ? 'Beži od bombe!' : 'Kraj za tebe');
                this.lives.set(e.p, t),
                e.p.fx(t <= 0 ? `ko` : `hit`, t <= 0 ? `BUM! Ispao si!` : `BUM! −1 ❤️`),
                t <= 0 ? (e.alive = !1,
                this.add(e.p, ++this.order)) : (e.stun = 1,
                e.inv = 2),
                this.alive.length <= 1 && this.finish()
            }
        }
        xt(this.alive, .3);
        for (let e of this.alive)
            e.solid(this.walls),
            e.bound(20, 80, m - 20, 880)
    }
    finish() {
        if (!this.over) {
            for (let e of this.alive)
                this.add(e.p, 100 + (this.lives.get(e.p) || 0));
            this.over = !0
        }
    }
    timeUp() {
        this.finish()
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900);
        for (let e of Ct(this.alive)) {
            let n = e === this.holder;
            if (n && (t.globalAlpha = .35,
            _(t, e.x, e.y, 60 + Math.sin(this.t * 14) * 8, `#ff4757`),
            t.globalAlpha = 1),
            e.draw(t, {
                mood: n ? `mad` : e.stun > 0 ? `dead` : `ok`,
                nameDy: n ? -62 : 0
            }),
            ve(t, e.x - 25, e.y + 42, 50, 9, this.stam.get(e), `#2ed573`),
            n) {
                let n = 1 + Math.sin(this.t * 18) * .1
                  , r = e.y - 70;
                _(t, e.x, r, 26 * n, `#33294d`, 5),
                _(t, e.x - 9, r - 9, 6, `rgba(255,255,255,.5)`),
                se(t, e.x + 22, r - 26, 14 * n, `#ffd93d`, 3, this.t * 6)
            }
        }
        this.strip(t, e => `❤️`.repeat(Math.max(0, this.lives.get(e) || 0)) || `💀`, e => !this.bs.find(t => t.p === e).alive),
        this.t < 2.5 && (t.globalAlpha = Math.min(1, (2.5 - this.t) * 2),
        e(t, `Mapa: ${this.map.n}`, m / 2, 850, 44, `#fff`),
        t.globalAlpha = 1)
    }
}
  , Mt = 88
  , Nt = 16
  , Pt = 9
  , Ft = 96
  , It = 88
  , Lt = 4
  , Rt = class extends wt {
    constructor(...e) {
        super(...e),
        b(this, `tile`, []),
        b(this, `drop`, []),
        b(this, `air`, new Map),
        b(this, `on`, new Map),
        b(this, `stay`, new Map),
        b(this, `rt`, 0),
        b(this, `melt`, 0)
    }
    start() {
        this.pad([{
            l: `SKOK 🦘`,
            c: `#2ed573`
        }]),
        this.begin()
    }
    setup() {
        let e = this.ps.length
          , t = e <= 2 ? 8 : e <= 4 ? 11 : 14
          , n = e <= 2 ? 5 : e <= 4 ? 6 : 7
          , r = Math.floor((Nt - t) / 2)
          , i = Math.floor((Pt - n) / 2);
        this.rt = this.melt = 0,
        this.tile = Array.from({
            length: 144
        }, (e, a) => {
            let o = a % Nt
              , s = Math.floor(a / Nt);
            return o >= r && o < r + t && s >= i && s < i + n ? 0 : Lt
        }
        ),
        this.drop = Array(144).fill(0),
        St(this.bs, Ft + (r + t / 2) * Mt, It + (i + n / 2) * Mt, t * Mt * .32, n * Mt * .3),
        this.bs.forEach(e => {
            e.r = 28,
            e.inv = 1.2,
            this.air.set(e, 0),
            this.on.set(e, -1),
            this.stay.set(e, 0)
        }
        )
    }
    at(e, t) {
        let n = Math.floor((e - Ft) / Mt)
          , r = Math.floor((t - It) / Mt);
        return n < 0 || r < 0 || n >= Nt || r >= Pt ? -1 : r * Nt + n
    }
    step(e) {
        e < 0 || this.tile[e] >= 3 || (this.tile[e]++,
        this.tile[e] === 3 && (this.drop[e] = .55))
    }
    update(e) {
        let t = this.between(e);
        if (!t && (this.rt += e,
        this.rt > 22 && (this.melt -= e,
        this.melt <= 0))) {
            this.melt = Math.max(.12, .5 - (this.rt - 22) * .012);
            let e = this.tile.map( (e, t) => e < 3 ? t : -1).filter(e => e >= 0);
            e.length && this.step(v(e))
        }
        for (let t = 0; t < this.tile.length; t++)
            this.drop[t] > 0 && (this.drop[t] -= e,
            this.drop[t] <= 0 && (this.tile[t] = Lt));
        for (let n of [...this.alive]) {
            let r = this.air.get(n);
            if (n.move(e, 300, r > 0 ? 3 : 10),
            r > 0 ? (r -= e,
            r <= 0 && (this.fx.puff(n.x, n.y + 25),
            this.on.set(n, -1))) : n.p.pressed(0) && n.cd <= 0 && (r = .5,
            n.cd = .95,
            this.sfx(`jump`)),
            this.air.set(n, r),
            n.bound(36, 28, 1564, 940),
            r <= 0 && !t) {
                let t = [this.at(n.x, n.y + 14), this.at(n.x - 14, n.y + 14), this.at(n.x + 14, n.y + 14)]
                  , r = t.filter(e => e >= 0 && this.tile[e] < Lt);
                if (!r.length)
                    n.inv <= 0 && (this.sfx(`fall`),
                    this.fx.pop(n.x, n.y, `AAAA!`, `#fff`, 40),
                    this.fx.burst(n.x, n.y, n.p.col, 14, 180, 10),
                    this.kill(n));
                else if (n.inv <= 0) {
                    let i = r.includes(t[0]) ? t[0] : r[0]
                      , a = this.stay.get(n) + e;
                    i === this.on.get(n) ? a > 1.6 && (a = 0,
                    this.step(i)) : (this.on.set(n, i),
                    a = 0,
                    this.step(i)),
                    this.stay.set(n, a)
                }
            }
        }
        xt(this.alive.filter(e => this.air.get(e) <= 0), .4)
    }
    draw(e) {
        e.fillStyle = `#2b1d55`,
        e.fillRect(0, 0, m, 900);
        for (let t = 0; t < 40; t++)
            e.fillStyle = `rgba(255,255,255,.35)`,
            e.fillRect(t * 397 % m, (t * 251 + this.t * 12 * (1 + t % 3)) % 900, 4, 4);
        let t = [`#8dff9a`, `#ffd93d`, `#ff9a3d`, `#ff4757`];
        for (let r = 0; r < Pt; r++)
            for (let i = 0; i < Nt; i++) {
                let a = r * Nt + i
                  , o = this.tile[a];
                if (o >= Lt)
                    continue;
                let s = this.drop[a]
                  , c = o === 3 ? Mt * (.72 + .28 * Math.max(0, s / .55)) : Mt
                  , l = Ft + (i + .5) * Mt - c / 2 + (s > 0 ? Math.sin(this.t * 60 + i) * 3 : 0)
                  , u = It + (r + .5) * Mt - c / 2;
                if (n(e, l + 2, u + 8, c - 4, c - 4, 14, `#1a1038`),
                n(e, l + 2, u + 2, c - 4, c - 6, 14, t[o], 4),
                o) {
                    e.strokeStyle = w,
                    e.lineWidth = 4,
                    e.lineCap = e.lineJoin = `round`;
                    for (let t = 0; t < Math.min(o, 2); t++)
                        e.save(),
                        e.translate(l + c / 2, u + c / 2),
                        e.rotate(t * 1.7 + a % 4),
                        e.beginPath(),
                        e.moveTo(-c * .36, -4),
                        e.lineTo(-c * .12, 8),
                        e.lineTo(c * .08, -8),
                        e.lineTo(c * .34, 5),
                        e.stroke(),
                        e.restore()
                }
            }
        for (let t of Ct(this.alive)) {
            let n = this.air.get(t)
              , r = n > 0 ? Math.sin(n / .5 * Math.PI) * 60 : 0;
            p(e, t.x, t.y + 26, 24),
            g(e, t.x, t.y - r, t.r, t.p.col, t.p.avatar, {
                face: t.face,
                walk: t.walk,
                name: t.p.name,
                noShadow: !0
            })
        }
        this.strip(e, e => this.sc.get(e) || 0, e => !this.bs.find(t => t.p === e).alive),
        this.banner(e)
    }
}
  , zt = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `all`, []),
        b(this, `flags`, [[200, 220], [1400, 220], [800, 480], [200, 770], [1400, 770]].map( ([e,t]) => ({
            x: e,
            y: t,
            lit: 0
        }))),
        b(this, `bg`, x(e => {
            _e(e, `#9be08a`, `#8fd77d`, 80);
            for (let t of this.flags)
                _(e, t.x, t.y, 58, `#cfc6f2`, 6)
        }
        ))
    }
    start() {
        this.pad([{
            l: `UDAR 👊`,
            c: `#ff4757`
        }]);
        for (let e of this.ps)
            e.hud(`Pronađi koji si ti! 3 promašaja i ispadaš.`);
        for (let e = 0; e < 30 + this.ps.length; e++)
            this.all.push({
                x: y(80, m - 80),
                y: y(140, 840),
                a: y(0, f),
                go: Math.random() < .6,
                t: y(0, 2),
                p: e < this.ps.length ? this.ps[e] : null,
                alive: !0,
                face: 1.5,
                walk: 0,
                stun: 0,
                miss: 0,
                flags: new Set,
                cd: 0,
                fade: 0
            });
        this.all = l(this.all)
    }
    update(e) {
        for (let t of this.flags)
            t.lit = Math.max(0, t.lit - e);
        for (let t of this.all) {
            if (!t.alive) {
                t.fade += e;
                continue
            }
            if (t.stun -= e,
            t.cd -= e,
            t.stun > 0)
                continue;
            let n = 0
              , r = 0;
            if (t.p) {
                let e = Math.hypot(t.p.x, t.p.y);
                e > .3 && (n = t.p.x / e,
                r = t.p.y / e)
            } else
                t.t -= e,
                t.t <= 0 && (t.go = Math.random() < .65,
                t.t = t.go ? y(.6, 2.6) : y(.3, 1.6),
                t.a = Math.random() < .35 ? Math.atan2(v(this.flags).y - t.y, v(this.flags).x - t.x) : y(0, f)),
                t.go && (n = Math.cos(t.a),
                r = Math.sin(t.a)),
                (t.x < 60 || t.x > 1540 || t.y < 120 || t.y > 850) && (t.a = Math.atan2(480 - t.y, 800 - t.x) + y(-.5, .5),
                t.go = !0);
            if (t.x = u(t.x + n * 120 * e, 40, m - 40),
            t.y = u(t.y + r * 120 * e, 100, 865),
            n || r ? (t.face = Math.atan2(r, n),
            t.walk += e * 9) : t.walk = 0,
            !t.p)
                continue;
            let i = t.p;
            if (this.flags.forEach( (e, n) => {
                !t.flags.has(n) && h(t, e) < 56 && (t.flags.add(n),
                e.lit = 1.2,
                this.add(i, 1),
                i.buzz(40),
                i.hud(`Statue: ${t.flags.size}/5  ·  Promašaji: ${t.miss}/3`),
                this.sfx(`good`),
                t.flags.size === 5 && (this.add(i, 3),
                this.fx.pop(800, 200, `${i.name} – sve statue!`, `#ffd93d`, 60),
                this.over = !0))
            }
            ),
            i.pressed(0) && t.cd <= 0 && this.t > 2) {
                t.cd = .8,
                t.stun = .35,
                this.sfx(`dash`);
                let e = t.x + Math.cos(t.face) * 34
                  , n = t.y + Math.sin(t.face) * 34;
                this.fx.ring(e, n, 40, `#fff`);
                let r = this.all.filter(r => r !== t && r.alive && Math.hypot(r.x - e, r.y - n) < 46).sort( (e, n) => +!!n.p - !!e.p || h(e, t) - h(n, t))[0];
                r && (r.alive = !1,
                this.fx.burst(r.x, r.y, `#fff`, 16, 240, 10),
                this.sfx(`hit`),
                r.p ? (this.add(i, 3),
                i.stats.kills++,
                r.p.stats.deaths++,
                r.p.buzz(350),
                r.p.hud(`Otkrili su te!`),
                this.fx.pop(r.x, r.y - 30, `${i.name} 👊 ${r.p.name}`, `#ffd93d`, 40)) : (t.miss++,
                i.buzz(150),
                i.hud(`Statue: ${t.flags.size}/5  ·  Promašaji: ${t.miss}/3`),
                this.fx.pop(r.x, r.y - 30, `Promašaj!`, `#ff7ad9`),
                t.miss >= 3 && (t.alive = !1,
                i.hud(`3 promašaja – ispao si!`))))
            }
        }
        this.all.filter(e => e.p && e.alive).length <= 1 && this.end()
    }
    end() {
        if (!this.over) {
            for (let e of this.all)
                e.p && e.alive && this.add(e.p, 2);
            this.over = !0
        }
    }
    timeUp() {
        this.end()
    }
    draw(e) {
        e.drawImage(this.bg, 0, 0, m, 900);
        for (let t of this.flags)
            t.lit > 0 && (e.globalAlpha = t.lit * .7,
            _(e, t.x, t.y, 75, `#ffd93d`),
            e.globalAlpha = 1),
            p(e, t.x, t.y + 20, 34),
            i(e, `🗿`, t.x, t.y - 8, 64);
        for (let t of [...this.all].sort( (e, t) => e.y - t.y))
            t.alive ? this.over && t.p ? g(e, t.x, t.y, 30, t.p.col, t.p.avatar, {
                face: t.face,
                name: t.p.name,
                mood: `happy`
            }) : g(e, t.x, t.y, 25, `#b9b3c9`, -1, {
                face: t.face,
                walk: t.walk
            }) : (t.fade < 1.2 || this.over) && (e.globalAlpha = this.over ? .5 : 1 - t.fade / 1.2,
            g(e, t.x, t.y, 25, t.p ? t.p.col : `#b9b3c9`, t.p ? t.p.avatar : -1, {
                mood: `dead`
            }),
            e.globalAlpha = 1);
        this.strip(e, e => this.sc.get(e) || 0, e => !this.all.find(t => t.p === e).alive)
    }
}
  , Bt = {
    Životinja: [`mačka`, `slon`, `zmija`, `žirafa`, `pingvin`, `kornjača`, `leptir`, `ajkula`, `puž`, `krokodil`, `sova`, `paun`, `kengur`, `pauk`, `zec`],
    Hrana: [`pica`, `burek`, `sladoled`, `banana`, `hamburger`, `torta`, `jaje`, `lubenica`, `kokice`, `špageti`, `krofna`, `sir`, `pečurka`, `roštilj`, `sarma`],
    Predmet: [`naočare`, `kišobran`, `telefon`, `makaze`, `stolica`, `lampa`, `gitara`, `sat`, `ključ`, `televizor`, `merdevine`, `kofer`, `četkica`, `usisivač`, `balon`],
    Mesto: [`plaža`, `bolnica`, `škola`, `planina`, `zatvor`, `stadion`, `aerodrom`, `bioskop`, `kafana`, `pijaca`, `most`, `groblje`, `teretana`, `zoološki vrt`],
    Prevoz: [`bicikl`, `avion`, `traktor`, `brod`, `autobus`, `raketa`, `helikopter`, `voz`, `tramvaj`, `podmornica`, `trotinet`],
    Zanimanje: [`policajac`, `doktor`, `kuvar`, `vatrogasac`, `frizer`, `konobar`, `pekar`, `astronaut`, `pevač`, `zubar`],
    "Bajka i mašta": [`zmaj`, `vampir`, `duh`, `veštica`, `kralj`, `robot`, `vanzemaljac`, `jednorog`, `sirena`, `gusar`],
    Priroda: [`duga`, `vulkan`, `sneško`, `drvo`, `munja`, `mesec`, `kaktus`, `ostrvo`, `tornado`, `suncokret`]
}
  , testing = location.pathname === '/test' || location.pathname === '/test/'
  , Ht = new Set(testing ? [] : re.get('local', 'vi_seen') ?? []);
const response = await fetch('/sr.json');
if (!response.ok) throw Error(`Ne mogu da učitam zbirku pitanja: ${response.status}`);
const bank = await response.json();
for (const item of bank.words) (Bt[item.category] ??= []).push(item.word);

function Ut(pool, key, offered = []) {
    let available = pool.filter(item => !Ht.has(key(item)) && !offered.includes(item));
    if (!available.length) {
        for (const item of pool) Ht.delete(key(item));
        available = pool.filter(item => !offered.includes(item));
    }
    const pick = v(available);
    Ht.add(key(pick));
    if (!testing) re.set('local', 'vi_seen', [...Ht]);
    return pick;
}
var Wt = (t, n, r) => {
    t.fillStyle = r,
    t.fillRect(0, 0, 1600, 900),
    t.globalAlpha = .08;
    for (let r = 0; r < 12; r++)
        e(t, `?`, r * 301 % m, 900 - (r * 211 + n * 25) % 1100 + 100, 160, `#fff`, {
            w: 0
        });
    t.globalAlpha = 1
}
  , Gt = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `hideTimer`, !0),
        b(this, `asked`, []),
        b(this, `cat`, ``),
        b(this, `rounds`, 8),
        b(this, `n`, 0),
        b(this, `phase`, `q`),
        b(this, `pt`, 0),
        b(this, `q`, ``),
        b(this, `opts`, []),
        b(this, `ok`, 0),
        b(this, `ans`, new Map),
        b(this, `gain`, new Map)
    }
    start() {
        this.next()
    }
    next() {
        if (this.n >= this.rounds) {
            this.over = !0;
            return
        }
        this.n++,
        this.phase = `q`,
        this.pt = 15,
        this.ans.clear(),
        this.gain.clear();
        const item = Ut(bank.questions, q => `q` + q.prompt, this.asked);
        this.asked.push(item);
        this.cat = item.category;
        this.q = item.prompt;
        this.opts = l([item.correct, ...item.wrong]);
        this.ok = this.opts.indexOf(item.correct);
        for (let e of this.ps)
            e.setView({
                v: `choice`,
                q: this.q,
                opts: this.opts
            })
    }
    act(e, t) {
        this.phase === `q` && t.a === `choice` && !this.ans.has(e) && t.i >= 0 && t.i < 4 && (this.ans.set(e, {
            i: t.i,
            ms: 15 - this.pt
        }),
        this.sfx(`tap`),
        e.setView({
            v: `wait`,
            title: `Odgovor poslat!`,
            emoji: `🤞`
        }))
    }
    update(e) {
        if (this.pt -= e,
        this.phase === `q`) {
            if (this.pt > 0 && !this.ps.every(e => this.ans.has(e) || !e.on))
                return;
            this.phase = `r`,
            this.pt = 4.2;
            let e = !1;
            for (let t of this.ps) {
                let n = this.ans.get(t)
                  , r = n?.i === this.ok
                  , i = r ? Math.round(5 + 5 * (1 - n.ms / 15)) : 0;
                e || (e = r),
                this.gain.set(t, i),
                this.add(t, i),
                t.setView({
                    v: `wait`,
                    title: r ? `Tačno! +${i}` : n ? `Netačno` : `Nema odgovora`,
                    emoji: r ? `🎉` : `😬`,
                    sub: `Odgovor: ` + this.opts[this.ok]
                }),
                r || t.buzz(150)
            }
            this.sfx(e ? `good` : `bad`)
        } else
            this.pt <= 0 && this.next()
    }
    draw(t) {
        Wt(t, this.t, `#3b6fd6`),
        e(t, `${this.cat} · ${this.n}/${this.rounds}`, 800, 60, 38, `#ffd93d`),
        n(t, 120, 110, 1360, 190, 36, `#fff`, 8),
        d(t, this.q, 800, 205, this.q.length > 70 ? 44 : 54, 1280, `#241a45`, !1),
        this.phase === `q` && ve(t, 250, 325, 1100, 24, Math.max(0, this.pt / 15), this.pt < 4 ? `#ff4757` : `#2ed573`);
        let r = [`#ff4757`, `#2e86ff`, `#ffb300`, `#27ae60`]
          , i = [`▲`, `◆`, `●`, `■`];
        this.opts.forEach( (a, o) => {
            let s = 130 + o % 2 * 680
              , c = 380 + (o >> 1) * 145;
            t.globalAlpha = this.phase === `r` && o !== this.ok ? .3 : 1,
            n(t, s, c, 660, 125, 30, r[o], 7),
            e(t, i[o], s + 60, c + 64, 46),
            e(t, a, s + 370, c + 64, 46, `#fff`, {
                max: 520
            }),
            t.globalAlpha = 1
        }
        );
        this.ps.forEach( (n, r) => {
            let i = markerX(r, this.ps.length, 240)
              , o = this.ans.get(n);
            g(t, i, 780, 42, n.col, n.avatar, {
                name: n.name,
                mood: this.phase === `r` ? this.gain.get(n) ? `happy` : `dead` : o ? `happy` : `ok`
            }),
            e(t, this.phase === `r` ? this.gain.get(n) ? `+` + this.gain.get(n) : `0` : o ? `✔` : `…`, i + 72, 780, 34, `#8dff9a`),
            e(t, String(this.sc.get(n) || 0), i, 862, 34, `#ffd93d`)
        }
        )
    }
}
;
function Kt(e, t) {
    if (Math.abs(e.length - t.length) > 1 || t.length < 4)
        return !1;
    let n = 0;
    for (; n < e.length && e[n] === t[n]; )
        n++;
    return e.slice(n + 1) === t.slice(n + 1) || e.slice(n) === t.slice(n + 1) || e.slice(n + 1) === t.slice(n)
}
var qt = 60
  , Jt = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `hideTimer`, !0),
        b(this, `order`, l(this.ps)),
        b(this, `n`, -1),
        b(this, `phase`, `c`),
        b(this, `pt`, 0),
        b(this, `word`, ``),
        b(this, `cat`, ``),
        b(this, `dr`, this.ps[0]),
        b(this, `got`, []),
        b(this, `chat`, []),
        b(this, `pick3`, []),
        b(this, `open`, []),
        b(this, `art`, new me)
    }
    start() {
        this.next()
    }
    next() {
        for (this.n++; this.n < this.order.length && !this.order[this.n].on; )
            this.n++;
        if (this.n >= this.order.length) {
            this.over = !0;
            return
        }
        this.dr = this.order[this.n],
        this.phase = `c`,
        this.pt = 12,
        this.got = [],
        this.chat = [],
        this.art.clear();
        if (this.dr.bot) {
            const sketch = Ut(bank.sketches, item => 'bot:' + item.id);
            this.pick3 = [['Skica', sketch.id]];
            this.botLines = sketch.lines;
        } else {
            const words = Object.entries(Bt).flatMap(([category, entries]) => entries.map(word => [category, word]));
            this.pick3 = [];
            while (this.pick3.length < 3) this.pick3.push(Ut(words, item => 'w' + item[1], this.pick3));
        }
        for (let e of this.ps)
            e.setView(e === this.dr ? {
                v: `choice`,
                q: `Šta ćeš da crtaš?`,
                opts: this.pick3.map(e => e[1])
            } : {
                v: `wait`,
                title: `${this.dr.name} bira reč…`,
                emoji: `🎨`
            })
    }
    go(e) {
        [this.cat,this.word] = this.pick3[e],
        this.phase = `d`,
        this.pt = qt;
        let t = [...this.word].map( (e, t) => e === ` ` ? -1 : t).filter(e => e >= 0);
        this.open = l(t).slice(0, Math.min(3, Math.floor(t.length / 2)));
        for (let e of this.ps)
            e.setView(e === this.dr ? {
                v: `draw`,
                word: this.word,
                k: this.n
            } : {
                v: `text`,
                q: `${this.dr.name} crta. Šta je to? (${this.len()} slova)`
            })
    }
    len() {
        return this.word.split(` `).filter(Boolean).map(e => [...e].length).join(` + `)
    }
    act(e, t) {
        if (this.phase === `c`)
            e === this.dr && t.a === `choice` && this.pick3[t.i] && this.go(t.i);
        else if (this.phase === `d`) {
            if (e === this.dr) {
                let e = ge[t.c] ? t.c : 0
                  , n = this.art;
                if (t.a === `clear` && n.clear(),
                t.a === `undo` && n.undo(),
                t.a === `fill` && Number.isFinite(t.x + t.y) && n.ops.length < 3e3 && n.fill(e, t.x, t.y),
                t.a === `draw` && Array.isArray(t.pts) && t.pts.length > 1 && t.pts.length <= 400 && t.pts.length % 2 == 0 && t.pts.every(Number.isFinite) && n.ops.length < 3e3) {
                    let r = n.ops[n.ops.length - 1];
                    !t.n && r && `pts` in r ? n.extend(t.pts) : n.stroke(e, ae[t.w] ? t.w : 1, t.pts)
                }
            } else if (t.a === `text` && !this.got.includes(e)) {
                let n = String(t.s || ``).slice(0, 30).trim();
                if (!s(n))
                    return;
                if (s(n) === s(this.word)) {
                    let t = Math.max(4, Math.round(5 + 5 * this.pt / qt) - this.got.length);
                    this.got.push(e),
                    this.add(e, t),
                    this.add(this.dr, 3),
                    this.sfx(`good`),
                    e.buzz(60),
                    e.setView({
                        v: `wait`,
                        title: `Pogodak! +${t}`,
                        emoji: `🎯`
                    }),
                    this.chat.push({
                        p: e,
                        s: `✔ pogodak!`
                    })
                } else
                    Kt(s(n), s(this.word)) ? (this.chat.push({
                        p: e,
                        s: `🔥 blizu si!`
                    }),
                    e.buzz(80),
                    this.sfx(`tap`)) : (this.chat.push({
                        p: e,
                        s: n
                    }),
                    this.sfx(`tap`));
                this.chat.length > 9 && this.chat.shift()
            }
        }
    }
    update(e) {
        // A page refresh should not end the artist's turn before the phone reconnects.
        if (this.phase !== 'r' && !this.dr.on && this.dr.awayT < 8) return;
        if (this.pt -= e,
        this.phase === `c`)
            this.dr.on ? this.pt <= 0 && this.go(o(this.pick3.length)) : this.next();
        else if (this.phase === `d`) {
            if (this.dr.bot) {
                const count = Math.min(this.botLines.length, Math.ceil(this.botLines.length * (qt - this.pt) / 7));
                while (this.art.ops.length < count) this.art.stroke(0, 1, this.botLines[this.art.ops.length]);
            }
            let e = this.ps.filter(e => e !== this.dr && e.on);
            if (this.pt > 0 && this.dr.on && !(e.length && e.every(e => this.got.includes(e))))
                return;
            this.phase = `r`,
            this.pt = 3.5;
            for (let e of this.ps)
                e.setView({
                    v: `wait`,
                    title: `Reč je bila: ` + this.word,
                    emoji: `🎨`
                })
        } else
            this.pt <= 0 && this.next()
    }
    draw(t) {
        if (Wt(t, this.t, `#8b5cf6`),
        e(t, this.phase === `c` ? `${this.dr.name} bira reč` : `${this.dr.name} crta`, 560, 55, 44, `#ffd93d`, {
            max: 760
        }),
        g(t, 100, 62, 34, this.dr.col, this.dr.avatar, {
            noShadow: !0
        }),
        e(t, String(Math.ceil(Math.max(0, this.pt))), 1090, 55, 52, this.pt < 10 ? `#ff9aa5` : `#fff`),
        n(t, 40, 125, 1090, 610, 20, `#fff`, 8),
        t.save(),
        t.beginPath(),
        t.roundRect(44, 129, 1082, 602, 16),
        t.clip(),
        t.drawImage(this.art.cv, 0, 0, ue, 560, 40, 125, 1090, 610),
        t.restore(),
        this.phase === `c`)
            e(t, `🎨`, 585, 430, 200, `#fff`, {
                w: 0
            });
        else {
            let n = this.open.slice(0, Math.max(0, Math.floor((1 - this.pt / qt) * 4)));
            e(t, this.phase === `r` ? this.word.toUpperCase() : [...this.word].map( (e, t) => e === ` ` ? ` ` : n.includes(t) ? e.toUpperCase() : `_`).join(` `) + `  (${this.len()})`, 585, 815, 64, `#ffd93d`, {
                max: 1080
            }),
            e(t, this.cat, 1370, 55, 34)
        }
        this.chat.forEach( (n, r) => {
            let i = 130 + r * 52;
            _(t, 1165, i, 16, n.p.col, 4),
            e(t, `${n.p.name}: ${n.s}`, 1192, i, 28, n.s[0] === `✔` ? `#8dff9a` : n.s.startsWith(`🔥`) ? `#ffd93d` : `#fff`, {
                align: `left`,
                max: 390,
                w: 5
            })
        }
        ),
        this.ps.forEach( (n, r) => {
            let i = 1180 + r % 2 * 210
              , a = 660 + (r >> 1) * (this.ps.length > 6 ? 62 : 80);
            g(t, i, a, 26, n.col, n.avatar, {
                mood: this.got.includes(n) ? `happy` : `ok`,
                noShadow: !0
            }),
            e(t, `${n.name} ${this.sc.get(n) || 0}`, i + 34, a, 26, `#ffd93d`, {
                align: `left`,
                max: 150,
                w: 5
            })
        }
        )
    }
}
  , Yt = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `hideTimer`, !0),
        b(this, `rounds`, 3),
        b(this, `n`, 0),
        b(this, `phase`, `see`),
        b(this, `pt`, 0),
        b(this, `word`, ``),
        b(this, `cat`, ``),
        b(this, `liar`, this.ps[0]),
        b(this, `order`, []),
        b(this, `who`, 0),
        b(this, `votes`, new Map),
        b(this, `caught`, !1),
        b(this, `lies`, l(this.ps))
    }
    start() {
        this.next()
    }
    next() {
        if (this.n >= this.rounds) {
            this.over = !0;
            return
        }
        let e = this.ps.filter(e => e.on);
        if (e.length < 2) {
            this.over = !0;
            return
        }
        this.n++,
        this.phase = `see`,
        this.pt = 8,
        this.votes.clear(),
        this.who = 0,
        this.order = l(this.ps);
        let t = Bt;
        this.cat = v(Object.keys(t)),
        this.word = Ut(t[this.cat], e => `w` + e),
        this.assignLiar();
        for (let e of this.ps)
            e.setView({
                v: `wait`,
                title: e === this.liar ? `TI LAŽEŠ!` : this.word.toUpperCase(),
                sub: e === this.liar ? `Ne znaš reč. Kategorija: ${this.cat}. Uklopi se!` : `Kategorija: ${this.cat}. Opiši je, ali ne previše očigledno.`,
                emoji: e === this.liar ? `🤥` : `🤫`
            })
    }
    assignLiar() {
        this.liar = this.lies.find(player => player.on) || v(this.voters());
        this.lies = this.lies.filter(player => player !== this.liar);
    }
    voters() {
        return this.ps.filter(e => e.on)
    }
    act(e, t) {
        if (this.phase !== `vote` || t.a !== `choice` || this.votes.has(e))
            return;
        let n = this.ps.filter(t => t !== e)[t.i];
        n && (this.votes.set(e, n),
        this.sfx(`tap`),
        e.setView({
            v: `wait`,
            title: `Glas je predat`,
            emoji: `🗳️`
        }))
    }
    update(e) {
        if (this.pt -= e,
        this.phase === `vote` && this.voters().every(e => this.votes.has(e)) && (this.pt = 0),
        this.phase === `say`)
            for (; this.pt > 0 && this.order[this.who] && !this.order[this.who].on; )
                this.who++,
                this.who >= this.order.length && (this.pt = 0);
        if (!(this.pt > 0)) {
            if (this.phase === `see`)
                this.phase = `say`,
                this.pt = 8,
                this.sfx(`go`);
            else if (this.phase === `say`)
                this.who++,
                this.pt = 8,
                this.sfx(`tick`),
                this.who >= this.order.length && (this.phase = `talk`,
                this.pt = 20,
                this.sfx(`go`));
            else if (this.phase === `talk`) {
                this.vote('Ko laže?')
            } else if (this.phase === `vote`) {
                this.phase = `res`,
                this.pt = 6;
                let e = e => [...this.votes.values()].filter(t => t === e).length
                  , t = e(this.liar);
                this.caught = t > 0 && this.ps.every(n => n === this.liar || e(n) < t);
                for (let e of this.ps) {
                    let t = 0;
                    e === this.liar ? t = this.caught ? 0 : 5 : (this.caught && (t += 2),
                    this.votes.get(e) === this.liar && (t += 2)),
                    this.add(e, t),
                    e.setView({
                        v: `wait`,
                        title: t ? `+${t}` : `0 poena`,
                        emoji: t ? `🎉` : `😬`,
                        sub: `Lagao/la: ${this.liar.name}. Reč: ${this.word}`
                    })
                }
                this.sfx(this.caught ? `good` : `bad`)
            } else
                this.next()
        }
    }
    vote(question) {
        this.phase = 'vote';
        this.pt = 20;
        for (const p of this.ps)
            p.setView({ v: 'choice', q: question, opts: this.ps.filter(other => other !== p).map(other => other.name) });
        this.sfx('go');
    }
    draw(t) {
        Wt(t, this.t, `#c0396b`),
        e(t, `Runda ${this.n}/${this.rounds}`, 800, 60, 38, `#ffd93d`);
        let n = {
            see: `Pogledaj tajno u svoj telefon!`,
            say: `${this.order[this.who]?.name || ``} – reci jednu reč naglas!`,
            talk: `Raspravljajte – ko laže?`,
            vote: `Glasajte na telefonu!`,
            res: this.caught ? `Uhvaćen!` : `Lažov je pobegao!`
        }[this.phase];
        e(t, n, 800, 180, 76, `#fff`, {
            max: 1450
        }),
        e(t, this.phase === `res` ? `Reč: ${this.word.toUpperCase()}` : `Kategorija: ` + this.cat, 800, 280, 48, `#ffd93d`),
        this.phase !== `res` && e(t, String(Math.ceil(Math.max(0, this.pt))), 800, 380, 90);
        this.ps.forEach( (n, i) => {
            let a = markerX(i, this.ps.length, 245)
              , o = this.phase === `say` && this.order[this.who] === n
              , s = this.phase === `res` && n === this.liar;
            (o || s) && (t.globalAlpha = .4,
            _(t, a, 620, Math.min(120, 704 / this.ps.length) + Math.sin(this.t * 6) * 8, s ? `#ff4757` : `#ffd93d`),
            t.globalAlpha = 1),
            g(t, a, 620, o || s ? 82 : 66, n.col, n.avatar, {
                name: n.name,
                mood: s ? `mad` : `ok`
            }),
            e(t, this.phase === `vote` ? this.votes.has(n) ? `✔` : `…` : this.phase === `res` ? `glasova: ${[...this.votes.values()].filter(e => e === n).length}` : ``, a, 750, 30),
            e(t, String(this.sc.get(n) || 0), a, 815, 42, `#ffd93d`)
        }
        )
    }
}
;
function replayInk(player, art) {
    for (const op of art.ops) {
        if (!op.pts) player.send({ t: 'ink', gen: player.gen, ...op });
        else for (let i = 0; i < op.pts.length; i += 2000) {
            player.send({ t: 'ink', gen: player.gen, c: op.c, w: op.w, extend: i > 0, pts: op.pts.slice(i, i + 2000) });
        }
    }
}

class DrawingImpostor extends Yt {
    art = new me();
    used = [];
    next() {
        if (this.n === this.rounds) {
            this.over = true;
            return;
        }
        this.n++;
        this.assignLiar();
        this.order = l(this.ps);
        this.who = 0;
        this.phase = 'see';
        this.frames = 300;
        this.art.clear();
        this.votes.clear();
        const practice = this.ps.some(p => p.bot);
        const item = Ut(practice ? bank.sketches : bank.words, w => 'ink:' + w.id, this.used);
        this.used.push(item);
        this.word = practice ? item.id : item.word;
        this.lines = item.lines;
        for (const p of this.ps) this.wait(p, 'Tajno pogledaj svoju ulogu');
    }
    role(p) {
        return p === this.liar ? 'TI SI IMPOSTOR' : this.word.toUpperCase();
    }
    wait(p, sub) {
        p.setView({ v: 'wait', title: this.role(p), emoji: p === this.liar ? '🎭' : '🤫', sub });
    }
    turn() {
        this.phase = 'pen';
        this.frames = 480;
        this.firstStroke = this.art.ops.length;
        const player = this.order[this.who];
        for (const p of this.ps) {
            if (p !== player) this.wait(p, `${player.name} crta · ${p === this.order[this.who + 1] ? 'ti si sledeći!' : 'gledaj TV'}`);
            else {
                p.setView({ v: 'draw', word: this.role(p), shared: true, k: this.n });
                replayInk(p, this.art);
                p.buzz(60);
            }
        }
        if (player.bot) {
            const lines = player === this.liar ? v(bank.sketches.filter(s => s.id !== this.word)).lines : this.lines;
            const segments = lines.flatMap(line => {
                const parts = [];
                for (let i = 0; i + 3 < line.length; i += 2) parts.push(line.slice(i, i + 4));
                return parts;
            });
            const start = Math.floor(segments.length * this.who / this.ps.length);
            const end = Math.floor(segments.length * (this.who + 1) / this.ps.length);
            this.parts = segments.slice(start, Math.max(start + 1, end));
        }
        this.sfx('tick');
    }
    act(p, msg) {
        if (this.phase === 'vote') return super.act(p, msg);
        if (this.phase !== 'pen' || this.order[this.who] !== p || msg.a !== 'draw') return;
        const { pts, c, w } = msg;
        if (!Array.isArray(pts) || pts.length < 2 || pts.length > 400 || pts.length % 2 ||
            !pts.every((n, i) => Number.isFinite(n) && n >= 0 && n < (i % 2 ? 560 : 1000)) ||
            !Number.isInteger(c) || !ge[c] || c === 1 || !Number.isInteger(w) || !ae[w]) return;
        if (msg.n && this.art.ops.length - this.firstStroke < 480) this.art.stroke(c, w, pts);
        else if (!msg.n && this.art.ops.length > this.firstStroke) this.art.extend(pts);
    }
    update(dt) {
        if (this.phase === 'vote' || this.phase === 'res') return super.update(dt);
        this.frames--;
        if (this.phase === 'see') {
            if (!this.frames) this.turn();
            return;
        }
        const player = this.order[this.who];
        if (player.bot) {
            const count = Math.floor((480 - this.frames) * this.parts.length / 420);
            for (let i = this.art.ops.length - this.firstStroke; i < Math.min(count, this.parts.length); i++)
                this.art.stroke(0, 1, this.parts[i]);
        } else if (this.frames && this.frames % 60 === 0) {
            player.send({ t: 'partyTime', gen: player.gen, seconds: this.frames / 60 });
        }
        if (!this.frames) {
            if (++this.who < this.order.length) this.turn();
            else this.vote('Ko je impostor? Izaberi jednog igrača.');
        }
    }
    draw(ctx) {
        Wt(ctx, this.t, '#7348b6');
        if (!this.n) return;
        const result = this.phase === 'res', vote = this.phase === 'vote';
        const current = this.phase === 'pen' && this.order[this.who];
        const title = result ? `${this.caught ? 'Uhvaćen' : 'Pobegao'}: ${this.liar.name} · ${this.word.toUpperCase()}`
            : vote ? 'Ko je impostor? Glasajte!' : current ? `${current.name} crta · ${this.who + 1}/${this.ps.length}` : 'Pogledaj svoj telefon!';
        e(ctx, `${this.n}/3 · ${title}`, 720, 64, 52, '#ffd93d', { max: 1340 });
        e(ctx, `${Math.ceil(vote || result ? this.pt : this.frames / 60)} s`, 1490, 64, 48);
        n(ctx, 45, 140, 1100, 620, 24, '#fff', 7);
        ctx.drawImage(this.art.cv, 55, 148, 1080, 605);
        if (current) ve(ctx, 45, 795, 1100, 30, this.frames / 480, '#ffd93d');
        this.order.forEach((p, i) => {
            const y = 161 + i * 85;
            const active = current === p || (result && this.liar === p);
            n(ctx, 1180, y - 36, 380, 74, 22, active ? '#ffbf35' : '#241a45', 4);
            g(ctx, 1225, y, 26, p.col, p.avatar, { noShadow: true });
            e(ctx, p.name, 1270, y, 29, '#fff', { align: 'left', max: 195 });
            const label = result ? `×${[...this.votes.values()].filter(t => t === p).length}`
                : vote ? this.votes.has(p) ? '✓' : '…' : current === p ? '✎' : i < this.who ? '✓' : i + 1;
            e(ctx, label, 1510, y, 32);
        });
    }
}

import { circuit, circuitCount, startingGrid, tangent } from './circuits.js';
import { newGames } from './challenges.js';
import { arenaGames } from './arenas.js';
import { partyGames } from './party.js';
import { visualGames } from './visual.js';
import { loungeGames } from './lounge.js';
const [words, geography, atlas] = await Promise.all(['reci', 'geography', 'atlas'].map(async file => {
    const response = await fetch(`/${file}.json`);
    if (!response.ok) throw Error(`Greška pri učitavanju ${file}: ${response.status}`);
    return response.json();
}));
const gameArt = { text: e, box: n, circle: _, avatar: g, shuffle: l, clamp: u, tiles: _e, teams: C, collide: xt };
const $t = 9;
var nn = class {
    constructor(e) {
        b(this, `p`, void 0),
        b(this, `x`, 0),
        b(this, `y`, 0),
        b(this, `vx`, 0),
        b(this, `vy`, 0),
        b(this, `a`, 0),
        b(this, `idx`, 0),
        b(this, `prog`, 0),
        b(this, `lap`, 0),
        b(this, `turbo`, 1),
        b(this, `on`, 0),
        b(this, `done`, 0),
        b(this, `lost`, 0),
        b(this, `pad`, 0),
        this.p = e
    }
}
  , rn = 128
  , an = 3
  , on = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `lay`, circuit(yt(`race`, circuitCount))),
        b(this, `pts`, this.lay.path),
        b(this, `n`, this.pts.length),
        b(this, `cars`, this.ps.map(e => new nn(e))),
        b(this, `place`, 0),
        b(this, `firstT`, 0),
        b(this, `pads`, [.18, .48, .78].map(e => Math.floor(e * this.n))),
        b(this, `bg`, x(e => this.paint(e))),
        b(this, `top`, this.lay.bridge == null ? null : x(e => this.bridge(e)))
    }
    up(e) {
        let t = this.lay.bridge;
        if (t == null)
            return 0;
        let n = Math.abs(e.idx - t);
        return n = Math.min(n, this.n - n),
        +(n <= $t)
    }
    bridge(e) {
        let t = this.lay.bridge
          , n = Array.from({
            length: 25
        }, (e, n) => this.pts[(t - $t - 3 + n + this.n) % this.n])
          , r = () => {
            e.beginPath(),
            n.forEach(t => e.lineTo(t.x, t.y))
        }
        ;
        e.lineJoin = `round`,
        e.lineCap = `butt`,
        e.save(),
        e.translate(10, 18),
        r(),
        e.lineWidth = 168,
        e.strokeStyle = `rgba(20,10,50,.35)`,
        e.stroke(),
        e.restore(),
        r(),
        e.lineWidth = 162,
        e.strokeStyle = w,
        e.stroke(),
        r(),
        e.lineWidth = 150,
        e.strokeStyle = `#c9c3dc`,
        e.stroke(),
        r(),
        e.lineWidth = rn,
        e.strokeStyle = `#6e6888`,
        e.stroke(),
        e.setLineDash([22, 30]),
        r(),
        e.lineWidth = 4,
        e.strokeStyle = `rgba(255,255,255,.35)`,
        e.stroke(),
        e.setLineDash([])
    }
    start() {
        this.pad([{
            l: `TURBO 🔥`,
            c: `#ff8a1f`
        }, {
            l: `DRIFT`,
            c: `#2e86ff`
        }], true, false, true);
        const grid = startingGrid(this.pts, this.cars.length);
        l(this.cars).forEach((car, slot) => Object.assign(car, grid[slot]));
    }
    tan(e) {
        return tangent(this.pts, e);
    }
    paint(e) {
        _e(e, `#7ed957`, `#74cf4e`, 80);
        for (let t = 0; t < 70; t++) {
            let t = y(0, m)
              , n = y(80, 900);
            this.pts.every(e => Math.hypot(e.x - t, e.y - n) > 105) && (p(e, t, n + 14, 22),
            _(e, t, n, y(14, 24), v([`#3fae49`, `#58c24f`, `#2f9e57`]), 4))
        }
        let t = () => {
            e.beginPath(),
            this.pts.forEach(t => e.lineTo(t.x, t.y)),
            e.closePath()
        }
        ;
        e.lineJoin = `round`,
        t(),
        e.lineWidth = 162,
        e.strokeStyle = w,
        e.stroke(),
        t(),
        e.lineWidth = 152,
        e.strokeStyle = `#fff`,
        e.stroke(),
        e.setLineDash([30, 30]),
        t(),
        e.strokeStyle = `#ff4757`,
        e.stroke(),
        e.setLineDash([]),
        t(),
        e.lineWidth = rn,
        e.strokeStyle = `#5d5873`,
        e.stroke(),
        e.setLineDash([22, 30]),
        t(),
        e.lineWidth = 4,
        e.strokeStyle = `rgba(255,255,255,.3)`,
        e.stroke(),
        e.setLineDash([]);
        let r = this.pts[0]
          , i = this.tan(0);
        e.save(),
        e.translate(r.x, r.y),
        e.rotate(Math.atan2(i.y, i.x));
        for (let t = 0; t < 8; t++)
            for (let n = 0; n < 2; n++)
                e.fillStyle = (t + n) % 2 ? `#fff` : w,
                e.fillRect(-16 + n * 16, -64 + t * 16, 16, 16);
        e.restore();
        for (let j = 10; j < this.n - 17; j += 18) {
            const point = this.pts[j], direction = this.tan(j);
            if (this.pads.some(index => Math.abs(index - j) < 4)) continue;
            e.save();
            e.translate(point.x, point.y);
            e.rotate(Math.atan2(direction.y, direction.x));
            e.strokeStyle = '#ffffff90';
            e.lineWidth = 5;
            e.beginPath();
            e.moveTo(-9, -12);
            e.lineTo(6, 0);
            e.lineTo(-9, 12);
            e.stroke();
            e.restore();
        }
        for (let t of this.pads) {
            let r = this.pts[t]
              , i = this.tan(t);
            e.save(),
            e.translate(r.x, r.y),
            e.rotate(Math.atan2(i.y, i.x)),
            n(e, -34, -32, 68, 64, 12, `#ffd93d`, 4),
            e.strokeStyle = `#ff5b4d`,
            e.lineWidth = 9;
            for (let t of [-14, 8])
                e.beginPath(),
                e.moveTo(t, -18),
                e.lineTo(t + 14, 0),
                e.lineTo(t, 18),
                e.stroke();
            e.restore()
        }
    }
    update(e) {
        let t = Math.max(...this.cars.map(e => e.prog));
        for (let n of this.cars) {
            if (n.p.bot) {
                const target = this.pts[(n.idx + 6) % this.n];
                const heading = Math.atan2(target.y - n.y, target.x - n.x);
                const turn = Math.abs(a(n.a, heading));
                const throttle = turn > .45 ? .42 : .73 + .03 * (n.p.color % 4);
                n.p.x = throttle * Math.cos(heading);
                n.p.y = throttle * Math.sin(heading);
                n.p.held = 0;
                n.p.q[0] = Number(this.t > 1 + n.p.color * .18 && turn < .08 && n.turbo >= .95);
            }
            let r = n.p
              , i = !n.done
              , o = i ? Math.hypot(r.x, r.y) : 0
              , s = i && r.holding(1);
            n.pad = Math.max(0, n.pad - e),
            n.on = Math.max(0, n.on - e),
            n.turbo = Math.min(1, n.turbo + e * .16),
            i && r.pressed(0) && n.turbo >= .5 && (n.turbo -= .5,
            n.on = .9,
            this.sfx(`dash`));
            let c = Math.cos(n.a)
              , l = Math.sin(n.a)
              , d = n.vx * c + n.vy * l
              , f = Math.abs(d);
            o > .2 && (n.a = pe(n.a, Math.atan2(r.y, r.x), e * (s ? 5.2 : 3.6) * u(f / 160, .55, 1)));
            let p = h(this.near(n), n) > 72
              , g = n.on > 0 || n.pad > 0
              , _ = u((t - n.prog) / this.n, 0, .6) * .16
              , v = o > .2 ? 620 * o : 0;
            (o > .2 ? Math.abs(a(n.a, Math.atan2(r.y, r.x))) : 0) > 2 && (v *= .35),
            v *= 1 + _,
            g && (v += 560),
            p && (v *= .6),
            n.vx += c * v * e,
            n.vy += l * v * e;
            let ee = (p ? 3.6 : 1.55) * e;
            n.vx *= 1 - ee,
            n.vy *= 1 - ee;
            let y = -n.vx * Math.sin(n.a) + n.vy * Math.cos(n.a)
              , b = u((s ? 2.2 : 7.5) * e, 0, 1);
            n.vx += Math.sin(n.a) * y * b,
            n.vy -= Math.cos(n.a) * y * b,
            n.x = u(n.x + n.vx * e, 20, m - 20),
            n.y = u(n.y + n.vy * e, 84, 880),
            (Math.abs(y) > 110 || p && f > 100) && this.fx.puff(n.x - c * 20, n.y - l * 20, p ? `#8a6d3b` : `rgba(230,230,240,.5)`, 7),
            g && this.fx.puff(n.x - c * 26, n.y - l * 26, `#ff8a1f`, 9);
            let x = 1e9
              , S = n.idx;
            for (let e = -6; e <= 10; e++) {
                let t = (n.idx + e + this.n) % this.n
                  , r = h(this.pts[t], n);
                r < x && (x = r,
                S = t)
            }
            let te = S - n.idx;
            if (te > this.n / 2 && (te -= this.n),
            te < -this.n / 2 && (te += this.n),
            n.idx = S,
            n.prog += te,
            n.lost = x > 190 ? n.lost + e : 0,
            n.lost > 1.3) {
                let e = this.pts[n.idx]
                  , t = this.tan(n.idx);
                n.x = e.x,
                n.y = e.y,
                n.vx = n.vy = 0,
                n.a = Math.atan2(t.y, t.x),
                n.lost = 0,
                this.fx.ring(e.x, e.y, 60, r.col)
            }
            for (let e of this.pads)
                h(this.pts[e], n) < 46 && n.pad <= 0 && (n.pad = .6,
                this.sfx(`dash`));
            i && n.prog >= (n.lap + 1) * this.n && (n.lap++,
            r.buzz(40),
            n.lap >= an ? (n.done = ++this.place,
            this.add(r, 1e3 - n.done),
            r.fx(n.done === 1 ? `win` : `goal`, n.done + `. mesto!`),
            this.fx.confetti(40),
            this.sfx(`good`),
            this.fx.pop(n.x, n.y - 40, n.done + `. mesto!`, `#ffd93d`, 44),
            n.done === 1 && (this.firstT = this.t)) : (this.fx.pop(n.x, n.y - 40, n.lap === 2 ? `Poslednji krug!` : `Krug ` + (n.lap + 1), `#fff`),
            this.sfx(`tap`)))
        }
        for (let e = 0; e < this.cars.length; e++)
            for (let t = e + 1; t < this.cars.length; t++) {
                let n = this.cars[e]
                  , r = this.cars[t]
                  , i = h(n, r);
                if (i > 44 || n.done || r.done || this.up(n) !== this.up(r))
                    continue;
                let a = i ? (r.x - n.x) / i : 1
                  , o = i ? (r.y - n.y) / i : 0
                  , s = (44 - i) / 2;
                n.x -= a * s,
                n.y -= o * s,
                r.x += a * s,
                r.y += o * s;
                let c = (n.vx - r.vx) * a + (n.vy - r.vy) * o;
                c > 0 && (n.vx -= c * .75 * a,
                n.vy -= c * .75 * o,
                r.vx += c * .75 * a,
                r.vy += c * .75 * o,
                c > 90 && (this.sfx(`hit`),
                this.fx.burst((n.x + r.x) / 2, (n.y + r.y) / 2, `#ffd93d`, 6, 160, 6, 1)))
            }
        (this.place === this.cars.length || this.place && (this.t - this.firstT > 15 || this.place >= this.cars.length - 1 && this.t - this.firstT > 3 && this.cars.length > 1 && this.t - this.firstT > 10)) && this.finish()
    }
    near(e) {
        let t = this.pts[e.idx]
          , n = 1e9;
        for (let r = -6; r <= 8; r++) {
            let i = this.pts[(e.idx + r + this.n) % this.n]
              , a = h(i, e);
            a < n && (n = a,
            t = i)
        }
        return t
    }
    finish() {
        if (!this.over) {
            for (let e of this.cars)
                e.done || this.add(e.p, u(e.prog / this.n, 0, 3) * 100);
            this.over = !0
        }
    }
    timeUp() {
        this.finish()
    }
    draw(e) {
        e.drawImage(this.bg, 0, 0, m, 900);
        let t = [...this.cars].sort( (e, t) => e.y - t.y);
        this.cars_(e, t.filter(e => !this.up(e))),
        this.top && (e.drawImage(this.top, 0, 0, m, 900),
        this.cars_(e, t.filter(e => this.up(e)))),
        this.strip(e, e => {
            let t = this.cars.find(t => t.p === e);
            return t.done ? t.done + `.` : Math.max(1, Math.min(an, t.lap + 1)) + `/3`
        }
        )
    }
    cars_(t, i) {
        for (let a of i) {
            a.p.hud(`${this.lay.name} · ${a.turbo >= .5 ? '🔥 Turbo spreman' : 'Punjenje turba…'}`);
            a.done && (t.globalAlpha = .45),
            t.save(),
            t.translate(a.x, a.y + 6),
            t.rotate(a.a),
            t.fillStyle = `rgba(20,10,50,.3)`,
            t.fillRect(-28, -18, 58, 36),
            t.restore(),
            t.save(),
            t.translate(a.x, a.y),
            t.rotate(a.a),
            t.lineJoin = `round`;
            for (let[e,r] of [[-20, -19], [-20, 19], [18, -17], [18, 17]])
                n(t, e - 8, r - 5, 16, 10, 3, `#2a2438`, 3);
            n(t, -30, -17, 9, 34, 3, r(a.p.col, -.35), 4),
            n(t, 26, -16, 8, 32, 3, r(a.p.col, -.35), 4),
            n(t, -26, -11, 56, 22, 10, a.p.col, 4),
            n(t, 6, -4, 24, 8, 3, `#fff`, 0),
            _(t, -4, 0, 8, `#fff3d6`, 3),
            t.restore();
            const grid = this.t < 1.4;
            const below = grid && a.y > this.pts[a.idx].y;
            e(t, a.p.name, u(a.x, 52, m - 52), a.y + (below ? 47 : -40), 20, `#fff`, {
                w: 5, max: grid ? 62 : 100
            }),
            ve(t, a.x - 24, a.y + 28, 48, 10, a.turbo, a.turbo >= .5 ? `#ff8a1f` : `#8a84a8`),
            t.globalAlpha = 1
        }
    }
}
  , sn = `🍕 🐸 🚀 🎃 🐔 🍉 👑 🦄 ⚽ 🌵 🍔 🐙
          🥑 🍓 🍩 🌽 🍒 🍌 🍟 🍿 🍇 🥨 🥝 🧀
          🐼 🦊 🐝 🐢 🐬 🐧 🦁 🐵 🐳 🦋 🐷 🦀
          🚒 🚲 🚁 🛸 🚂 ⛵ 🎸 🎯 🎲 🎮 🎺 🏆
          🌈 🔥 ⛄ 🌙 🌻 💎 🔑 🎈 🎁 🧲 ⏰ 👽`.split(/\s+/)
  , cn = [[`CRVENO`, `#ff4757`], [`PLAVO`, `#2e86ff`], [`ZELENO`, `#2ed573`], [`ŽUTO`, `#ffc312`], [`LJUBIČASTO`, `#9b59ff`], [`ROZE`, `#ff7ad9`]]
  , ln = [[`BANANA`, `BANENA`, `BANNANA`, `BENANA`, `BANANE`], [`KOBASICA`, `KOBISACA`, `KOBASIKA`, `KOBASICE`, `KOPASICA`], [`PALAČINKA`, `PALAČINKE`, `PALAMINKA`, `PALIČANKA`, `PALANČIKA`], [`TRAKTOR`, `FAKTOR`, `TRAKOTR`, `TRATKOR`, `REAKTOR`], [`ŠRAFCIGER`, `ŠRAFCINGER`, `ŠARFCIGER`, `ŠRAFCIGAR`, `SRAFCIGER`], [`PRESTOLONASLEDNIK`, `PRESTONASLEDNIK`, `PRESTOLONASLEDIK`, `PERSTOLONASLEDNIK`, `PRESTOLONASLENDIK`], [`NEUSTRAŠIV`, `NEUSTARŠIV`, `NEUSRTAŠIV`, `NEUSTRAŠAV`, `NEOSTRAŠIV`], [`KRASTAVAC`, `KRASTAVAĆ`, `KARSTAVAC`, `KRASTEVAC`, `KRASATVAC`], [`ĐUVEČ`, `DJUVEČ`, `ĐUVEĆ`, `ĐUBEČ`, `DUVEČ`], [`KOMPJUTER`, `KOMPUJTER`, `KOMJPUTER`, `KOMPJUTAR`, `KONPJUTER`], [`NILSKI KONJ`, `NILKSI KONJ`, `NILSKI KOJN`, `NISLKI KONJ`, `NILSKI KONI`], [`VEVERICA`, `VERVERICA`, `VEVRICA`, `VEVERIGA`, `VEREVICA`], [`MARMELADA`, `MARMALADA`, `MERMELADA`, `MARMELEDA`, `MRAMELADA`], [`HELIKOPTER`, `HELIKOTPER`, `HEIKOPTER`, `HELIKOPTAR`, `HELKIOPTER`], [`ŽIRAFA`, `ŽIRFAA`, `ŽARIFA`, `ZIRAFA`, `ŽIRAVA`], [`FRIŽIDER`, `FRIŽDER`, `FIRŽIDER`, `FRIŽIDAR`, `FRIZIDER`], [`ČOKOLADA`, `ČOKOALDA`, `ČOKOLEDA`, `COKOLADA`, `ČOKLOADA`], [`PROTIVPOŽARNI`, `PROTIPOŽARNI`, `PROTIVPOŽRANI`, `PROTIVOPOŽARNI`, `PORTIVPOŽARNI`], [`DINOSAURUS`, `DINOSARUS`, `DINOSAUROS`, `DIONSAURUS`, `DINASAURUS`], [`KIŠOBRAN`, `KIŠOBARN`, `KIŠOBRAM`, `KIŠBORAN`, `KISOBRAN`], [`PALATALIZACIJA`, `PALATIZACIJA`, `PALATALIZACJA`, `PALATALAZICIJA`, `PALTALIZACIJA`], [`ŠPAGETE`, `ŠPAGEDE`, `ŠAPGETE`, `ŠPEGATE`, `SPAGETE`]]
;
for (const word of `PAPRIKA JAGODA LIMUNADA KROFNA KOKICE SENDVIČ BUREK ČEVAPČIĆ TULUMBA LUBENICA
    KENGUR NOSOROG PINGVIN LEOPARD KROKODIL PAPAGAJ MEDVED DELFIN LEPTIR ZEBRA
    STUDENJAK MENZAŠ KOLOKVIJUM SKRIPTA INDEKS PROFESOR BIBLIOTEKA FAKULTET ČITAONICA CIMERKA
    SEMAFOR AUTOBUS TRAMVAJ BICIKL AUTOMOBIL AVION KAMION RASKRSNICA TROLEJBUS ROLERKOSTER
    KOŠARKA ODBOJKA FUDBAL GOLMAN STADION ZVIŽDALJKA TRENER MARATON KLIZALJKE TERETANA
    PLANINA ČARAPA SUNCOKRET RANAC JASTUK BATERIJA OGLEDALO TELEFON MERDEVINE TASTATURA`.split(/\s+/)) {
    const variants = new Set();
    for (let i = 1; i < word.length; i++) {
        if (word[i] !== word[i - 1])
            variants.add(word.slice(0, i - 1) + word[i] + word[i - 1] + word.slice(i + 1));
        variants.add(word.slice(0, i) + word.slice(i + 1));
    }
    ln.push([word, ...variants]);
}
var un = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `hideTimer`, !0),
        b(this, `rounds`, 8),
        b(this, `round`, 0),
        b(this, `kinds`, l(['emoji', 'color', 'math', 'word', 'emoji', 'color', 'math', 'word'])),
        b(this, `phase`, `rule`),
        b(this, `pt`, 0),
        b(this, `kind`, `emoji`),
        b(this, `rule`, ``),
        b(this, `cur`, null),
        b(this, `good`, null),
        b(this, `isGood`, !1),
        b(this, `left`, 0),
        b(this, `itemT`, 0),
        b(this, `since`, 0),
        b(this, `resp`, new Map),
        b(this, `order`, 0),
        b(this, `fake`, () => null)
    }
    start() {
        this.pad([{
            l: `PRITISNI!`,
            c: `#ff4757`
        }], !1),
        this.next()
    }
    next() {
        if (this.round >= this.rounds)
            this.over = !0;
        else {
            if (this.round++,
            this.phase = `rule`,
            this.pt = 2.6,
            this.resp.clear(),
            this.order = 0,
            this.isGood = !1,
            this.cur = null,
            this.kind = this.kinds.pop(),
            this.left = 2 + o(6),
            this.kind === `emoji`) {
                this.good = Ut(sn, emoji => 'fastEmoji:' + emoji);
                const others = l(sn.filter(emoji => emoji !== this.good));
                this.fake = () => others.pop();
                this.rule = `Pritisni kad vidiš ${this.good}`
            }
            if (this.kind === `color`) {
                let e = l(cn);
                this.good = {
                    w: v(e)[0],
                    c: e[0][1]
                },
                this.fake = () => {
                    let t = v(e.slice(1));
                    return {
                        w: v(e)[0],
                        c: t[1]
                    }
                }
                ,
                this.rule = `Pritisni kad BOJA bude ${e[0][0]} (ne čitaj!)`
            }
            if (this.kind === `math`) {
                let e = e => {
                    let t = 2 + o(9)
                      , n = 2 + o(9)
                      , r = Math.random() < .4;
                    return `${t} ${r ? `×` : `+`} ${n} = ${(r ? t * n : t + n) + (e ? 0 : v([-2, -1, 1, 2]))}`
                }
                ;
                this.good = e(!0),
                this.fake = () => e(!1),
                this.rule = `Pritisni kad je račun TAČAN`
            }
            if (this.kind === `word`) {
                let e = Ut(ln, group => 'fastWord:' + group[0]);
                this.good = e[0],
                this.fake = () => v(e.slice(1)),
                this.rule = `Pritisni kad piše tačno ${e[0]}`
            }
        }
    }
    update(e) {
        if (this.pt -= e,
        this.phase === `rule`) {
            this.pt <= 0 && (this.phase = `show`,
            this.cur = null,
            this.itemT = y(.4, 1));
            return
        }
        if (this.phase === `res`) {
            this.pt <= 0 && this.next();
            return
        }
        if (this.itemT -= e,
        this.since += e,
        this.itemT <= 0) {
            if (this.isGood)
                return this.finish();
            if (this.left-- <= 0)
                this.cur = this.good,
                this.isGood = !0,
                this.itemT = 2.6;
            else {
                let e = this.fake();
                for (let t = 0; t < 5 && JSON.stringify(e) === JSON.stringify(this.cur); t++)
                    e = this.fake();
                this.cur = e,
                this.itemT = (this.kind === `math` ? 1.5 : .95) + y(-.25, .5)
            }
            this.since = 0,
            this.sfx(`tick`)
        }
        let t = this.ps.filter(e => e.pressed(0) && !this.resp.has(e)).sort( (e, t) => t.rtt - e.rtt);
        for (let e of t) {
            let t = this.since * 1e3 - u(e.rtt / 2, 0, 150);
            this.isGood && t > 0 ? (this.resp.set(e, {
                ms: t,
                ok: !0
            }),
            e.buzz(40),
            this.sfx(`good`)) : (this.resp.set(e, {
                ms: 0,
                ok: !1
            }),
            this.add(e, -2),
            e.buzz(300),
            this.sfx(`bad`))
        }
        (this.isGood && this.ps.every(e => this.resp.has(e) || !e.on) || !this.isGood && this.ps.every(e => this.resp.has(e) || !e.on)) && this.finish()
    }
    finish() {
        this.phase = `res`,
        this.pt = 2.8,
        [...this.resp].filter( ([,e]) => e.ok).sort( (e, t) => e[1].ms - t[1].ms).forEach( ([e,t], n) => {
            this.add(e, this.ps.length - n + 1),
            (!e.stats.best || t.ms < e.stats.best) && (e.stats.best = t.ms)
        }
        )
    }
    draw(t) {
        t.fillStyle = this.phase === `show` && this.kind === `color` && this.cur ? this.cur.c : `#5b43b8`,
        t.fillRect(0, 0, 1600, 900),
        t.globalAlpha = .12;
        for (let e = 0; e < 14; e++)
            _(t, e * 263 % m, (e * 191 + this.t * 30) % 1e3 - 50, 50 + e * 4, `#fff`);
        if (t.globalAlpha = 1,
        e(t, `${this.round} / ${this.rounds}`, 800, 100, 40, `#ffd93d`),
        this.phase === `rule`)
            e(t, this.rule, 800, 430, 78, `#fff`, {
                max: 1450
            }),
            e(t, `Prerano ili pogrešno: −2`, 800, 540, 40, `#ffb3c7`);
        else {
            e(t, this.rule, 800, 165, 36, `#fff`);
            let r = this.kind === `word` ? 1e3 : 600;
            n(t, 800 - r / 2, 220, r, 400, 50, this.kind === `color` ? `rgba(255,255,255,.25)` : `#fff`, 8);
            let a = this.cur;
            a == null ? e(t, `...`, 800, 400, 120) : this.kind === `emoji` ? i(t, a, 800, 430, 260) : this.kind === `color` ? e(t, a.w, 800, 425, 100, `#fff`, {
                max: 560
            }) : e(t, a, 800, 425, 100, `#ffd93d`, {
                max: r - 40
            }),
            this.phase === `show` && this.isGood && !this.resp.size && (t.globalAlpha = .5,
            t.globalAlpha = 1)
        }
        this.ps.forEach( (n, i) => {
            let a = this.resp.get(n)
              , o = markerX(i, this.ps.length, 240);
            g(t, o, 730, 44, n.col, n.avatar, {
                mood: a ? a.ok ? `happy` : `dead` : `ok`,
                name: n.name
            }),
            e(t, a ? a.ok ? Math.round(a.ms) + ` ms` : `GREŠKA` : ``, o, 812, 30, a?.ok ? `#8dff9a` : `#ff9aa5`),
            e(t, String(this.sc.get(n) || 0), o, 856, 36, `#ffd93d`)
        }
        )
    }
}
  , dn = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `hideTimer`, !0),
        b(this, `rounds`, 5),
        b(this, `n`, 0),
        b(this, `phase`, `rule`),
        b(this, `pt`, 0),
        b(this, `goals`, l(Array.from({ length: 13 }, (_, i) => 5 + i / 2))),
        b(this, `goal`, 0),
        b(this, `hide`, 0),
        b(this, `clock`, 0),
        b(this, `hit`, new Map),
        b(this, `got`, new Map)
    }
    start() {
        this.pad([{
            l: `STOP!`,
            c: `#ff4757`
        }], !1),
        this.next()
    }
    next() {
        this.n >= this.rounds ? this.over = !0 : (this.n++,
        this.phase = `rule`,
        this.pt = 3.2,
        this.goal = this.goals.pop(),
        this.hide = y(1.5, Math.min(4, this.goal - 2.5)),
        this.clock = 0,
        this.hit.clear(),
        this.got.clear())
    }
    update(e) {
        if (this.pt -= e,
        this.phase === `rule`)
            this.pt <= 0 && (this.phase = `run`,
            this.sfx(`go`));
        else if (this.phase === `res`)
            this.pt <= 0 && this.next();
        else {
            this.clock += e;
            for (let e of this.ps)
                e.pressed(0) && !this.hit.has(e) && (this.hit.set(e, Math.max(0, this.clock - u(e.rtt / 2e3, 0, .15))),
                e.buzz(60),
                this.sfx(`tap`));
            if (this.clock > this.goal + 4 || this.ps.every(e => this.hit.has(e) || !e.on)) {
                this.phase = `res`,
                this.pt = 4.5;
                let e = e => Math.round(Math.abs(this.hit.get(e) - this.goal) * 100)
                  , t = this.ps.filter(e => this.hit.has(e));
                for (let n of t) {
                    let r = t.filter(t => e(t) < e(n)).length
                      , i = this.ps.length - r + (e(n) <= 5 ? 2 : 0);
                    this.got.set(n, i),
                    this.add(n, i)
                }
                this.sfx(t.length ? `good` : `bad`)
            }
        }
    }
    draw(t) {
        _e(t, `#ff8a5c`, `#f97f50`, 100),
        e(t, `${this.n} / ${this.rounds}`, 800, 50, 38, `#ffd93d`),
        e(t, `Zaustavi na ${this.goal.toFixed(1)} s`, 800, 130, 80);
        let r = this.phase !== `run` || this.clock < this.hide;
        _(t, 800, 400, 205, `#fff`, 14),
        n(t, 775, 168, 50, 36, 10, `#ff4757`, 6);
        for (let e = 0; e < 12; e++) {
            let n = e / 12 * f;
            _(t, 800 + Math.cos(n) * 178, 400 + Math.sin(n) * 178, 7, w)
        }
        e(t, this.phase === `rule` ? `0.00` : this.phase === `res` ? this.goal.toFixed(2) : r ? this.clock.toFixed(2) : `?`, 800, 405, 110, `#ffd93d`),
        this.phase === `run` && !r && e(t, `Broj u sebi!`, 800, 500, 30, `#fff`);
        this.ps.forEach( (n, r) => {
            let a = markerX(r, this.ps.length, 245)
              , o = this.hit.get(n)
              , s = this.phase === `res`;
            g(t, a, 705, 46, n.col, n.avatar, {
                name: n.name,
                mood: s ? this.got.get(n) === Math.max(...this.got.values()) ? `happy` : o == null ? `dead` : `ok` : o == null ? `ok` : `happy`
            }),
            e(t, s ? o == null ? `–` : `${o.toFixed(2)} s` : o == null ? `` : `✔`, a, 790, 34, `#8dff9a`),
            e(t, (s && this.got.get(n) ? `+${this.got.get(n)}  ` : ``) + (this.sc.get(n) || 0), a, 850, 36, `#ffd93d`)
        }
        )
    }
}
  , fn = 800
  , pn = 480
  , mn = 385
  , hn = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `pd`, this.ps.map( (e, t) => ({
            p: e,
            a0: t / this.ps.length * f,
            a: 0,
            d: 1,
            l: 4,
            fl: 0
        }))),
        b(this, `span`, Math.PI / this.ps.length),
        b(this, `w`, Math.min(.3, this.span * .4)),
        b(this, `balls`, []),
        b(this, `order`, 0),
        b(this, `bg`, x(e => {
            _e(e, `#2b7a78`, `#277270`, 80),
            _(e, fn, pn, 405, `#17252a`, 8),
            _(e, fn, pn, mn, `#3aafa9`, 4),
            _(e, fn, pn, 120, void 0, 6, `rgba(255,255,255,.3)`)
        }
        ))
    }
    start() {
        this.pad([{
            l: `PROMENI SMER ↔`,
            c: `#2e86ff`
        }], !1),
        this.serve()
    }
    get live() {
        return this.pd.filter(e => e.l > 0)
    }
    serve() {
        let e = v(this.live).a0 + y(-this.span, this.span) * .6;
        this.balls.push({
            x: fn,
            y: pn,
            vx: Math.cos(e) * 330,
            vy: Math.sin(e) * 330,
            wait: .9
        })
    }
    update(e) {
        let t = this.t > 25 ? 2 : 1;
        this.balls.length < t && this.serve();
        for (let t of this.live) {
            t.fl -= e,
            t.p.pressed(0) && (t.d *= -1,
            this.sfx(`tap`)),
            t.a += t.d * (this.span * 1.25 + .25) * e;
            let n = this.span - this.w;
            Math.abs(t.a) > n && (t.a = Math.sign(t.a) * n,
            t.d = -Math.sign(t.a))
            t.p.hud(t.d > 0 ? '↻ U smeru kazaljke' : '↺ Suprotno od kazaljke');
        }
        for (let t of [...this.balls]) {
            if ((t.wait -= e) > 0 || (t.x += t.vx * e,
            t.y += t.vy * e,
            Math.hypot(t.x - fn, t.y - pn) < 363))
                continue;
            let n = Math.atan2(t.y - pn, t.x - fn)
              , r = Math.cos(n)
              , i = Math.sin(n)
              , o = [...this.pd].sort( (e, t) => Math.abs(a(e.a0, n)) - Math.abs(a(t.a0, n)))[0]
              , s = a(o.a0 + o.a, n);
            if (o.l > 0 && Math.abs(s) > this.w + .05) {
                if (o.l--,
                o.fl = .6,
                o.p.fx(o.l > 0 ? `hit` : `ko`, o.l > 0 ? `−1 ❤️` : `Ispao si!`),
                this.balls = this.balls.filter(e => e !== t),
                this.sfx(`fall`),
                o.p.buzz(250),
                this.fx.burst(t.x, t.y, o.p.col, 24, 320, 11),
                this.fx.shake(8),
                o.l <= 0 && (this.add(o.p, ++this.order),
                o.p.stats.deaths++,
                this.fx.pop(t.x, t.y, `Ispao!`, `#fff`, 40),
                this.live.length <= 1))
                    return this.finish();
                continue
            }
            let c = Math.min(760, Math.hypot(t.vx, t.vy) * 1.045)
              , l = o.l > 0 ? s / this.w * .55 : y(-.3, .3)
              , d = t.vx * r + t.vy * i
              , f = t.vx - 2 * d * r
              , p = t.vy - 2 * d * i
              , m = Math.atan2(p, f) - l
              , h = n + Math.PI;
            m = h + u(a(h, m), -1, 1),
            f = Math.cos(m) * c,
            p = Math.sin(m) * c,
            t.vx = f,
            t.vy = p,
            t.x = fn + r * 361,
            t.y = pn + i * 361,
            this.sfx(`bounce`),
            this.fx.puff(t.x, t.y, `#fff`, 10)
        }
    }
    finish() {
        if (!this.over) {
            for (let e of this.live)
                this.add(e.p, 100 + e.l);
            this.over = !0
        }
    }
    timeUp() {
        this.finish()
    }
    draw(e) {
        e.drawImage(this.bg, 0, 0, m, 900),
        e.lineCap = `butt`;
        for (let t of this.pd) {
            e.beginPath(),
            e.arc(fn, pn, 393, t.a0 - this.span + .015, t.a0 + this.span - .015),
            e.lineWidth = 16,
            e.strokeStyle = t.l > 0 ? t.fl > 0 && Math.floor(t.fl * 12) % 2 ? `#fff` : t.p.col : `#6b7280`,
            e.stroke(),
            t.l > 0 && (e.beginPath(),
            e.arc(fn, pn, 375, t.a0 + t.a - this.w, t.a0 + t.a + this.w),
            e.lineWidth = 30,
            e.strokeStyle = w,
            e.stroke(),
            e.lineWidth = 19,
            e.strokeStyle = r(t.p.col, .25),
            e.stroke());
            let n = fn + Math.cos(t.a0) * 470 * 1.2
              , i = u(pn + Math.sin(t.a0) * 395, 140, 830);
            g(e, n, i, 30, t.p.col, t.p.avatar, {
                name: t.p.name,
                mood: t.l > 0 ? `ok` : `dead`
            })
        }
        for (let t of this.balls)
            _(e, t.x, t.y, 18, `#fff`, 5),
            t.wait > 0 && _(e, t.x, t.y, 18 + t.wait * 60, void 0, 4, `#ffd93d`);
        this.strip(e, e => `❤️`.repeat(this.pd.find(t => t.p === e).l) || `💀`, e => !this.pd.find(t => t.p === e).l)
    }
}
  , gn = class extends wt {
    constructor(...e) {
        super(...e),
        b(this, `trail`, new Map),
        b(this, `cv`, void 0),
        b(this, `g`, void 0),
        b(this, `gap`, new Map),
        b(this, `rt`, 0)
    }
    start() {
        this.pad([{
            l: `⟲ LEVO`,
            c: `#2e86ff`
        }, {
            l: `DESNO ⟳`,
            c: `#ff8a1f`
        }], !1),
        this.begin()
    }
    setup() {
        this.trail.clear(),
        this.rt = 0,
        this.cv = x( () => {}
        ),
        this.g = this.cv.getContext(`2d`),
        this.g.lineCap = `round`,
        St(this.bs, 800, 480, 480, 250),
        this.bs.forEach(e => {
            e.r = 14,
            e.face = Math.atan2(480 - e.y, 800 - e.x) + y(-.5, .5),
            this.gap.set(e, y(1, 2))
        }
        )
    }
    mark(body) {
        const cell = Math.floor(body.y / 32) * 64 + Math.floor(body.x / 32);
        if (!this.trail.has(cell)) this.trail.set(cell, []);
        this.trail.get(cell).push({ x: body.x, y: body.y, t: this.rt, b: body });
    }
    touchesTrail(body) {
        // Only cells within the 12 px contact radius can contain a collision.
        for (let row = Math.floor((body.y - 12) / 32); row <= Math.floor((body.y + 12) / 32); row++) {
            for (let col = Math.floor((body.x - 12) / 32); col <= Math.floor((body.x + 12) / 32); col++) {
                const points = this.trail.get(row * 64 + col);
                if (points?.some(pt => (pt.b !== body || this.rt - pt.t > .3)
                    && (pt.x - body.x) ** 2 + (pt.y - body.y) ** 2 < 144)) return true;
            }
        }
        return false;
    }
    update(e) {
        let t = this.between(e);
        if (this.rt += e,
        t || this.rt < 1)
            return;
        let n = 165 + Math.min(70, this.rt * 2);
        for (let t of [...this.alive]) {
            t.face += (+!!t.p.holding(1) - !!t.p.holding(0)) * 2.9 * e;
            let r = t.x
              , i = t.y;
            t.x += Math.cos(t.face) * n * e,
            t.y += Math.sin(t.face) * n * e;
            let a = this.gap.get(t) - e;
            a < -.28 && (a = y(1.3, 2.4)),
            this.gap.set(t, a),
            a > 0 && (this.mark(t),
            this.g.strokeStyle = t.p.col,
            this.g.lineWidth = 12,
            this.g.beginPath(),
            this.g.moveTo(r, i),
            this.g.lineTo(t.x, t.y),
            this.g.stroke())
        }
        let r = this.alive.filter(e => e.x < 32 || e.x > 1568 || e.y < 92 || e.y > 868 || this.touchesTrail(e))
          , i = this.outN;
        for (let e of r)
            this.fx.boom(e.x, e.y, .7),
            this.sfx(`boom`),
            this.outN = i,
            this.kill(e);
        this.outN = i + r.length
    }
    draw(t) {
        t.fillStyle = `#1c1438`,
        t.fillRect(0, 0, m, 900),
        n(t, 20, 80, m - 40, 800, 18, `#2b2350`, 8, `#ffd93d`),
        t.drawImage(this.cv, 0, 0, m, 900);
        for (let n of this.alive) {
            _(t, n.x, n.y, 13, r(n.p.col, .3), 4);
            for (let e of [-.6, .6])
                _(t, n.x + Math.cos(n.face + e) * 8, n.y + Math.sin(n.face + e) * 8, 4, `#fff`, 2);
            this.rt < 2 && (e(t, n.p.name, n.x, n.y - 40, 24, n.p.col, {
                w: 5
            }),
            t.lineWidth = 6,
            t.strokeStyle = `#fff`,
            t.beginPath(),
            t.moveTo(n.x + Math.cos(n.face) * 22, n.y + Math.sin(n.face) * 22),
            t.lineTo(n.x + Math.cos(n.face) * 58, n.y + Math.sin(n.face) * 58),
            t.stroke())
        }
        this.strip(t, e => this.sc.get(e) || 0, e => !this.bs.find(t => t.p === e).alive),
        this.banner(t)
    }
}
  , _n = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `rs`, this.ps.map(e => ({
            p: e,
            y: 0,
            v: 0,
            j: 0,
            l: 3,
            inv: 0,
            out: 0,
            hit: new Set
        }))),
        b(this, `ob`, []),
        b(this, `next`, 900),
        b(this, `order`, 0),
        b(this, `dist`, 0),
        b(this, `lh`, 820 / this.ps.length),
        b(this, `u`, Math.min(1, this.lh / 200))
    }
    start() {
        this.pad([{
            l: `SKOK`,
            c: `#2ed573`
        }], !1)
    }
    get sp() {
        return 400 + Math.min(420, this.t * 9)
    }
    update(e) {
        let t = this.sp * e;
        this.dist += t;
        for (let e of this.ob)
            e.x -= t;
        if (this.next -= t,
        this.ob = this.ob.filter(e => e.x > -80),
        this.next <= 0) {
            let e = Math.random();
            this.ob.push({
                x: m + 60,
                k: this.t < 6 || e < .5 ? 0 : e < .78 ? 1 : 2
            }),
            this.next = this.sp * y(.95, 1.6)
        }
        let n = [];
        for (let t of this.rs)
            if (!(t.l <= 0)) {
                t.inv -= e,
                t.y <= 0 && t.v <= 0 && (t.y = t.v = 0,
                t.j = 0),
                t.p.pressed(0) && t.j < 2 && (t.v = t.j ? 400 : 440,
                t.j++,
                this.sfx(`jump`)),
                t.j && (t.v -= 1350 * e,
                t.y = Math.max(0, t.y + t.v * e),
                t.y || (t.v = 0,
                t.j = 0));
                t.p.hud(`Preostalo skokova: ${2 - t.j}`);
                for (let e of this.ob)
                    !t.hit.has(e) && t.inv <= 0 && Math.abs(e.x - 260) < 34 && (e.k === 0 ? t.y < 36 : e.k === 1 ? t.y < 78 : t.y > 30) && (t.hit.add(e),
                    t.l--,
                    t.inv = 1.1,
                    t.p.buzz(150),
                    this.sfx(`hit`),
                    t.l <= 0 && (n.push(t),
                    t.p.stats.deaths++))
            }
        for (let e of n)
            this.add(e.p, this.order + 1);
        this.order += n.length,
        this.rs.filter(e => e.l > 0).length <= 1 && this.finish()
    }
    finish() {
        if (!this.over) {
            for (let e of this.rs)
                e.l > 0 && this.add(e.p, 100 + e.l);
            this.over = !0
        }
    }
    timeUp() {
        this.finish()
    }
    draw(t) {
        t.fillStyle = `#1c1438`,
        t.fillRect(0, 0, m, 900),
        this.rs.forEach( (r, i) => {
            let a = 72 + i * this.lh
              , o = a + this.lh - 28 * this.u
              , s = this.u;
            t.save(),
            t.beginPath(),
            t.rect(0, a, m, this.lh - 4),
            t.clip(),
            t.fillStyle = r.l > 0 ? `#9be3ff` : `#8a84a8`,
            t.fillRect(0, a, m, this.lh);
            for (let e = 0; e < 9; e++) {
                let n = ((e * 230 - this.dist * .3) % 2e3 + 2e3) % 2e3 - 150;
                _(t, n, o + 20, 90 * s, `#7fcf8f`)
            }
            t.fillStyle = `#c98b4a`,
            t.fillRect(0, o, m, 60),
            t.fillStyle = `#7ed957`,
            t.fillRect(0, o, m, 10 * s);
            for (let e of this.ob)
                if (e.k === 2) {
                    let n = o - 92 * s;
                    _(t, e.x, n, 26 * s, `#9b59ff`, 4),
                    se(t, e.x, n, 14 * s, `#fff`);
                    for (let r of [-1, 1])
                        t.beginPath(),
                        t.ellipse(e.x + r * 30 * s, n - Math.sin(this.t * 16) * 8 * s, 22 * s, 9 * s, r * .4, 0, f),
                        t.fillStyle = `#d9c8ff`,
                        t.fill(),
                        t.lineWidth = 3,
                        t.strokeStyle = w,
                        t.stroke()
                } else {
                    let r = (e.k ? 92 : 48) * s;
                    n(t, e.x - 18 * s, o - r, 36 * s, r + 4, 8, e.k ? `#ff4757` : `#a0622d`, 4)
                }
            let c = o - 34 * s - r.y * s;
            r.l > 0 ? (r.inv > 0 && Math.floor(r.inv * 12) % 2 && (t.globalAlpha = .4),
            p(t, 260, o + 2, 26 * s),
            g(t, 260, c, 32 * s, r.p.col, r.p.avatar, {
                face: 0,
                walk: r.y ? 1 : this.t * 18,
                noShadow: !0
            }),
            t.globalAlpha = 1) : e(t, `Ispao/la`, 400, a + this.lh / 2, 40 * s + 10),
            e(t, r.p.name, 20, a + 26, 26, `#fff`, {
                align: `left`,
                w: 5
            }),
            e(t, `❤️`.repeat(Math.max(0, r.l)), 20, a + 58, 22, `#fff`, {
                align: `left`,
                w: 0
            }),
            t.restore()
        }
        ),
        e(t, `Crveno: dupli skok · Ljubičasto: ne skači`, 24, 36, 28, `#ffd93d`, {
            align: `left`,
            w: 5
        })
    }
}
  , vn = 78
  , yn = 20
  , bn = 20
  , xn = 70
  , Sn = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `bs`, this.ps.map(e => new bt(e))),
        b(this, `own`, new Int8Array(3198).fill(-1)),
        b(this, `cnt`, this.ps.map( () => 0)),
        b(this, `spin`, this.ps.map( () => 1)),
        b(this, `was`, this.ps.map( () => !1)),
        b(this, `cv`, x( () => {}
        )),
        b(this, `g`, this.cv.getContext(`2d`)),
        b(this, `gifts`, []),
        b(this, `giftT`, 4),
        b(this, `has`, this.ps.map( () => !1)),
        b(this, `fly`, [])
    }
    start() {
        this.pad([{
            l: `DRŽI = IDI`,
            c: `#2ed573`
        }, {
            l: `BOMBA 🎨`,
            c: `#ff7ad9`
        }], !1),
        St(this.bs, 800, 480, 520, 260),
        this.bs.forEach(e => {
            e.r = 30,
            e.face = y(0, f)
        }
        )
    }
    update(e) {
        this.bs.forEach( (t, n) => {
            let r = t.p.holding(0);
            this.was[n] && !r && (this.spin[n] *= -1),
            this.was[n] = r,
            r || (t.face += this.spin[n] * 3.3 * e);
            let i = r ? 345 : 0
              , a = u(9 * e, 0, 1);
            t.vx += (Math.cos(t.face) * i - t.vx) * a,
            t.vy += (Math.sin(t.face) * i - t.vy) * a,
            t.x += t.vx * e,
            t.y += t.vy * e,
            t.walk = r ? t.walk + e * 13 : 0,
            t.bound(bn, xn, 1580, 890),
            this.paint(n, t.x, t.y, 46);
            for (let e of this.gifts)
                !this.has[n] && Math.hypot(e.x - t.x, e.y - t.y) < 55 && (this.has[n] = !0,
                e.x = -999,
                this.sfx(`good`),
                t.p.buzz(40),
                this.fx.pop(t.x, t.y - 60, `BOMBA!`, `#ff7ad9`, 34));
            this.has[n] && t.p.pressed(1) && (this.has[n] = !1,
            this.sfx(`dash`),
            this.fly.push({
                i: n,
                x0: t.x,
                y0: t.y,
                x1: u(t.x + Math.cos(t.face) * 300, 60, 1540),
                y1: u(t.y + Math.sin(t.face) * 300, 110, 850),
                t: 0
            }))
            t.p.hud(this.has[n] ? '🎨 Bomba spremna!' : 'Pokupi paletu za bombu');
        }
        ),
        this.gifts = this.gifts.filter(e => e.x > 0),
        this.giftT -= e,
        this.giftT <= 0 && (this.giftT = y(4, 7),
        this.gifts.length < 2 && this.gifts.push({
            x: y(140, 1460),
            y: y(170, 790)
        }));
        for (let t of this.fly)
            t.t += e / .6,
            t.t >= 1 && (this.paint(t.i, t.x1, t.y1, 135),
            this.sfx(`boom`),
            this.fx.burst(t.x1, t.y1, this.ps[t.i].col, 26, 420, 14, 1),
            this.fx.ring(t.x1, t.y1, 140, this.ps[t.i].col));
        this.fly = this.fly.filter(e => e.t < 1),
        xt(this.bs, 1, (e, t, n) => {
            n > 150 && (this.sfx(`hit`),
            this.fx.burst((e.x + t.x) / 2, (e.y + t.y) / 2, [e.p.col, t.p.col], 10, 260, 10))
        }
        )
    }
    paint(e, t, n, i) {
        let a = Math.floor((t - i - bn) / yn)
          , o = Math.floor((n - i - xn) / yn)
          , s = Math.ceil(2 * i / yn) + 1;
        this.g.fillStyle = r(this.ps[e].col, .15);
        for (let r = Math.max(0, o); r <= Math.min(40, o + s); r++)
            for (let o = Math.max(0, a); o <= Math.min(77, a + s); o++)
                if (Math.hypot(bn + (o + .5) * yn - t, xn + (r + .5) * yn - n) < i) {
                    let t = r * vn + o
                      , n = this.own[t];
                    if (n === e)
                        continue;
                    n >= 0 && this.cnt[n]--,
                    this.own[t] = e,
                    this.cnt[e]++,
                    this.g.fillRect(bn + o * yn, xn + r * yn, 20.5, 20.5)
                }
    }
    timeUp() {
        this.ps.forEach( (e, t) => this.add(e, this.cnt[t])),
        this.over = !0
    }
    draw(e) {
        e.fillStyle = `#5b43b8`,
        e.fillRect(0, 0, m, 900),
        n(e, bn, xn, 1560, 820, 4, `#f7f1ff`, 6),
        e.drawImage(this.cv, 0, 0, m, 900);
        for (let t of this.gifts) {
            let n = 1 + Math.sin(this.t * 6) * .08;
            p(e, t.x, t.y + 26, 26),
            _(e, t.x, t.y, 30 * n, `#fff`, 5),
            i(e, `🎨`, t.x, t.y + 2, 40 * n)
        }
        for (let t of this.fly) {
            let n = t.x0 + (t.x1 - t.x0) * t.t
              , r = t.y0 + (t.y1 - t.y0) * t.t - Math.sin(t.t * Math.PI) * 140;
            p(e, t.x0 + (t.x1 - t.x0) * t.t, t.y0 + (t.y1 - t.y0) * t.t + 10, 20),
            _(e, n, r, 22, this.ps[t.i].col, 5)
        }
        for (let t of Ct(this.bs))
            Cn(e, t, t.p.holding(0)),
            t.draw(e),
            this.has[this.ps.indexOf(t.p)] && i(e, `🎨`, t.x, t.y - 72, 34);
        this.strip(e, e => Math.round(this.cnt[this.ps.indexOf(e)] / 3198 * 100) + `%`)
    }
}
;
function Cn(e, t, n) {
    e.save(),
    e.translate(t.x, t.y),
    e.rotate(t.face),
    e.beginPath();
    let r = t.r + 12;
    e.moveTo(r, -13),
    e.lineTo(r + 28, 0),
    e.lineTo(r, 13),
    e.closePath(),
    e.fillStyle = n ? `#ffd93d` : `#fff`,
    e.fill(),
    e.lineWidth = 5,
    e.strokeStyle = w,
    e.lineJoin = `round`,
    e.stroke(),
    e.restore()
}
var wn = 8, Tn = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `as`, this.ps.map( (e, t) => ({
            p: e,
            ph: y(0, 9),
            a: y(.9, 1.25),
            b: y(1.35, 1.8),
            x: 800,
            y: 470,
            n: wn,
            cd: 1,
            i: t
        }))),
        b(this, `holes`, []),
        b(this, `bg`, x(e => {
            _e(e, `#e9c46a`, `#e2ba58`, 80)
        }
        )),
        b(this, `ty`, 470)
    }
    get tx() {
        return 800 + Math.sin(this.t * .7) * 190
    }
    start() {
        this.pad([{
            l: `GAĐAJ! 🎯`,
            c: `#ff4757`
        }], !1)
    }
    update(e) {
        for (let t of this.as)
            if (t.ph += e * (1 + Math.min(.6, this.t * .02)),
            t.x = this.tx + Math.sin(t.ph * t.a * 1.7 + t.i) * 330,
            t.y = this.ty + Math.sin(t.ph * t.b * 1.7) * 290,
            t.cd -= e,
            t.n > 0 && t.p.pressed(0) && t.cd <= 0) {
                t.cd = .55,
                t.n--;
                let e = Math.hypot(t.x - this.tx, t.y - this.ty)
                  , n = e < 32 ? 10 : e < 85 ? 7 : e < 145 ? 4 : e < 210 ? 2 : 0;
                this.add(t.p, n),
                this.holes.push({
                    x: t.x - this.tx,
                    y: t.y - this.ty,
                    col: t.p.col
                }),
                this.sfx(n >= 7 ? `good` : `shoot`),
                this.fx.pop(t.x, t.y - 20, n ? `+` + n : `Promašaj`, n === 10 ? `#ffd93d` : `#fff`, n === 10 ? 54 : 34),
                n === 10 && this.fx.burst(t.x, t.y, `#ffd93d`, 16, 300, 10, 1),
                t.p.buzz(30)
            }
        this.as.every(e => !e.n || !e.p.on) && (this.over = !0)
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900),
        p(t, this.tx, 760, 220, 40),
        [[210, `#fff`], [145, `#2e86ff`], [85, `#ff4757`], [32, `#ffd93d`]].forEach( ([e,n]) => _(t, this.tx, this.ty, e, n, 6));
        for (let e of this.holes)
            _(t, this.tx + e.x, this.ty + e.y, 7, e.col, 3);
        for (let e of this.as)
            if (e.n) {
                t.strokeStyle = w,
                t.lineWidth = 13;
                for (let n = 0; n < 2; n++) {
                    t.beginPath(),
                    t.arc(e.x, e.y, 25, 0, f);
                    for (let[n,r] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
                        t.moveTo(e.x + n * 14, e.y + r * 14),
                        t.lineTo(e.x + n * 42, e.y + r * 42);
                    t.stroke(),
                    t.strokeStyle = e.p.col,
                    t.lineWidth = 7
                }
            }
        this.strip(t, e => this.sc.get(e) || 0, e => !this.as[this.ps.indexOf(e)].n),
        this.as.forEach( (n, r) => {
            n.p.hud(`Preostalo: ${n.n} / ${wn} · Poeni: ${this.sc.get(n.p)}`);
            let a = stripX(r, this.ps.length);
            e(t, `●`.repeat(n.n), a + 88, 76, 20, n.p.col, {
                w: 4
            })
        }
        )
    }
}
, En = 34, Dn = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `sky`, void 0),
        b(this, `cw`, 1560 / this.ps.length),
        b(this, `w0`, Math.min(230, this.cw * .62)),
        b(this, `tw`, this.ps.map( (e, t) => ({
            p: e,
            cx: 20 + (t + .5) * this.cw,
            st: [{
                x: 0,
                w: this.w0
            }],
            x: 0,
            d: 1,
            done: !1,
            cam: 0
        })))
    }
    start() {
        this.pad([{
            l: `SPUSTI ⬇`,
            c: `#ff8a1f`
        }], !1),
        this.tw.forEach(e => {
            e.x = -this.cw * .3
        }
        )
    }
    update(e) {
        for (let t of this.tw) {
            if (t.cam += (Math.max(0, t.st.length - 12) * En - t.cam) * Math.min(1, e * 6),
            t.done)
                continue;
            let n = t.st[t.st.length - 1]
              , r = (this.cw - n.w) / 2 - 4
              , i = this.w0 * (1.15 + Math.min(1.5, t.st.length * .05));
            if (t.x += t.d * i * e,
            Math.abs(t.x) > r && (t.x = Math.sign(t.x) * r,
            t.d = -Math.sign(t.x)),
            !t.p.pressed(0))
                continue;
            let a = t.x - n.x
              , o = n.w - Math.abs(a)
              , s = 840 - (t.st.length + 1) * En + t.cam;
            if (o < 5) {
                t.done = !0,
                this.sfx(`fall`),
                t.p.buzz(250),
                this.fx.pop(t.cx, s - 30, `Promašaj!`, `#ff7ad9`, 36);
                continue
            }
            let c = Math.abs(a) < Math.max(4, this.w0 * .03);
            t.st.push(c ? {
                x: n.x,
                w: Math.min(this.w0, n.w + 4)
            } : {
                x: n.x + a / 2,
                w: o
            }),
            this.sfx(c ? `good` : `kick`),
            this.fx.burst(t.cx + t.x, s, c ? `#ffd93d` : `#fff`, c ? 12 : 5, 200, 7, 1),
            c && this.fx.pop(t.cx, s - 30, `SAVRŠENO!`, `#ffd93d`, 28),
            t.d *= -1,
            t.x = t.d * -r
        }
        this.tw.every(e => e.done || !e.p.on) && this.finish()
    }
    finish() {
        if (!this.over) {
            for (let e of this.tw)
                this.add(e.p, e.st.length - 1);
            this.over = !0
        }
    }
    timeUp() {
        this.finish()
    }
    draw(t) {
        if (!this.sky) {
            let e = t.createLinearGradient(0, 0, 0, 900);
            e.addColorStop(0, `#4361ee`),
            e.addColorStop(1, `#ffb3c7`),
            this.sky = e
        }
        t.fillStyle = this.sky,
        t.fillRect(0, 0, m, 900);
        for (let i of this.tw) {
            if (t.save(),
            t.beginPath(),
            t.rect(i.cx - this.cw / 2 + 3, 70, this.cw - 6, 770),
            t.fillStyle = `rgba(255,255,255,.1)`,
            t.fill(),
            t.clip(),
            i.st.forEach( (e, a) => {
                let o = 840 - (a + 1) * En + i.cam;
                o > 60 && o < 860 && n(t, i.cx + e.x - e.w / 2, o, e.w, En, 6, r(i.p.col, a % 2 ? .18 : 0), 4)
            }
            ),
            !i.done) {
                let e = i.st[i.st.length - 1].w;
                n(t, i.cx + i.x - e / 2, 840 - (i.st.length + 1) * En + i.cam, e, En, 6, `#fff`, 4)
            }
            t.restore(),
            e(t, i.p.name, i.cx, 862, 30, `#fff`, {
                max: this.cw - 10
            }),
            e(t, String(i.st.length - 1), i.cx, 125, 60, `#ffd93d`),
            i.done && e(t, `GOTOVO`, i.cx, 190, 34)
        }
    }
}
, M = (e, t, n, r, i) => ({
    v: e,
    d: e,
    min: t,
    max: n,
    step: r,
    label: i
}), On = {
    crew: {
        gun: M(11, 1, 25, .5, `Kupola (topdžija), brzina okretanja`),
        auto: M(7, 1, 20, .5, `Auto-nišan samca, brzina okretanja`),
        assist: M(.3, 0, 1, .05, `Pomoć pri nišanjenju (širina, rad)`),
        lead: M(.25, 0, 1, .05, `Auto-nišan cilja ispred broda`),
        shot: M(850, 300, 1500, 10, `Brzina metka`),
        life: M(1.35, .4, 3, .05, `Trajanje metka (s)`),
        cd: M(.3, .05, 1, .01, `Pauza između hitaca (s)`),
        dmg: M(8, 1, 30, 1, `Šteta metka`),
        thrust: M(430, 100, 1e3, 10, `Potisak broda`),
        turn: M(5, 1, 15, .5, `Okretanje broda`),
        turbo: M(380, 0, 900, 10, `Jačina turba`),
        repair: M(1, 0, 4, .1, `Popravka po tapu (×)`),
        rock: M(7, 0, 30, 1, `Šteta asteroida`),
        edge: M(.2, 0, 1, .05, `Bonus manjem timu`),
        edgeSolo: M(.4, 0, 1, .05, `Bonus samcu`),
        swap: M(25, 5, 60, 1, `Zamena uloga (s)`),
        win: M(3, 1, 10, 1, `Pobeda na (uništenja)`)
    }
}, kn = (e, t) => 485 + (e - (t - 1) / 2) * 130, An = C.map(e => r(e, -.4)), jn = class extends k {
    constructor(...e) {
        super(...e),
        b(this, `bs`, this.ps.map(e => new bt(e))),
        b(this, `edges`, [this.edge(0), this.edge(1)])
    }
    steerBot(body, x, y, speed = .8) {
        const dx = x - body.x, dy = y - body.y;
        const scale = speed / Math.max(28, Math.hypot(dx, dy));
        body.p.x = dx * scale;
        body.p.y = dy * scale;
    }
    home(e, t=190) {
        let n = this.team(e.p.team)
          , r = n.indexOf(e.p);
        e.x = e.p.team ? m - t : t,
        e.y = kn(r, n.length),
        e.vx = e.vy = 0,
        e.face = e.p.team ? Math.PI : 0
    }
}
, Mn = {
    stit: [`🛡️`, `ŠTIT!`, 5],
    leci: [`❤️`, `ISCELJENJE!`, 0],
    brz: [`⚡`, `BRZINA!`, 7],
    tri: [`🔱`, `TROSTRUKI METAK!`, 8],
    jak: [`💥`, `DUPLA ŠTETA!`, 8]
}, Nn = [[800, 310], [800, 660], [660, 485], [940, 485], [420, 310], [1180, 660], [420, 660], [1180, 310]], Pn = class extends jn {
    constructor(...e) {
        super(...e),
        b(this, `hp`, [100, 100]),
        b(this, `life`, new Map),
        b(this, `shots`, []),
        b(this, `nades`, []),
        b(this, `gcd`, new Map),
        b(this, `kills`, [0, 0]),
        b(this, `gun`, new Map),
        b(this, `want`, new Map),
        b(this, `items`, []),
        b(this, `it`, 4),
        b(this, `buff`, new Map),
        b(this, `core`, [{
            x: 100,
            y: 485
        }, {
            x: m - 100,
            y: 485
        }]),
        b(this, `walls`, [{
            x: 300,
            y: 220,
            w: 46,
            h: 170
        }, {
            x: 300,
            y: 580,
            w: 46,
            h: 170
        }, {
            x: m - 346,
            y: 220,
            w: 46,
            h: 170
        }, {
            x: m - 346,
            y: 580,
            w: 46,
            h: 170
        }, {
            x: 520,
            y: 440,
            w: 46,
            h: 90
        }, {
            x: m - 566,
            y: 440,
            w: 46,
            h: 90
        }, {
            x: 700,
            y: 190,
            w: 200,
            h: 46
        }, {
            x: 700,
            y: 730,
            w: 200,
            h: 46
        }, {
            x: 777,
            y: 400,
            w: 46,
            h: 170
        }]),
        b(this, `bg`, x(e => {
            _e(e, `#b6e07a`, `#abd86c`, 80);
            for (let t of [0, 1])
                e.fillStyle = C[t] + `44`,
                e.fillRect(t ? m - 260 : 0, 0, 260, 900);
            for (let t of this.walls)
                oe(e, t, `#d9a066`, `#8f5f30`)
        }
        ))
    }
    has(e, t) {
        return (this.buff.get(e)?.get(t) || 0) > 0
    }
    max(e) {
        return Math.round(4 * this.edges[e.p.team])
    }
    start() {
        this.pad([{
            l: `PUCAJ 🔫`,
            c: `#ff4757`,
            aim: !0
        }, {
            l: `BOMBA 💣`,
            c: `#ff8a1f`,
            aim: !0
        }], !0, !0);
        for (let e of this.bs)
            e.r = 28,
            this.buff.set(e, new Map),
            this.home(e),
            this.life.set(e, this.max(e)),
            this.gcd.set(e, 0)
    }
    hurt(e, t, n) {
        if (!e.alive || e.inv > 0)
            return;
        if (this.has(e, `stit`)) {
            this.sfx(`bounce`),
            this.fx.ring(e.x, e.y, 60, `#9be3ff`);
            return
        }
        let r = this.life.get(e) - t;
        this.life.set(e, r),
        e.p.buzz(60),
        this.fx.burst(e.x, e.y, e.p.tcol, 8, 180, 8),
        this.sfx(`hit`),
        r <= 0 && (e.alive = !1,
        e.respawn = 3,
        this.buff.get(e).clear(),
        this.kills[n.p.team]++,
        n.p.stats.kills++,
        e.p.stats.deaths++,
        this.fx.boom(e.x, e.y, .7),
        this.fx.pop(e.x, e.y - 30, `${n.p.name} ☠ ${e.p.name}`, C[n.p.team], 28))
    }
    hit(e, t) {
        let n = this.hp[e];
        this.hp[e] = Math.max(0, n - t),
        this.sfx(`kick`),
        this.fx.burst(this.core[e].x, this.core[e].y, `#fff`, 6, 220, 8, 1),
        this.hp[e] <= 0 && !this.over && (this.fx.boom(this.core[e].x, this.core[e].y, 2.2),
        this.sfx(`boom`),
        this.over = !0)
    }
    winner() {
        let e = this.hp[0] - this.hp[1] || this.kills[0] - this.kills[1];
        return e > 0 ? 0 : e < 0 ? 1 : -1
    }
    fire(e, t) {
        for (let n of this.has(e, `tri`) ? [0, -.2, .2] : [0])
            this.shots.push({
                x: e.x + Math.cos(t + n) * 34,
                y: e.y + Math.sin(t + n) * 34,
                vx: Math.cos(t + n) * 720,
                vy: Math.sin(t + n) * 720,
                t: 0,
                o: e
            });
        this.gun.set(e, t),
        this.sfx(`shoot`)
    }
    nadeTo(e) {
        let t = e.p.aim[1]
          , n = Math.hypot(t.x, t.y)
          , r = n > .1 ? Math.atan2(t.y, t.x) : e.face
          , i = n > .1 ? 110 + n * 350 : 330;
        return {
            x: u(e.x + Math.cos(r) * i, 20, m - 20),
            y: u(e.y + Math.sin(r) * i, 90, 880)
        }
    }
    grab(e) {
        if (this.it -= e,
        this.it <= 0 && this.items.length < 3) {
            this.it = 5;
            let e = v(Nn.filter(e => !this.items.some(t => t.x === e[0] && t.y === e[1])));
            this.items.push({
                x: e[0],
                y: e[1],
                k: v(Object.keys(Mn))
            }),
            this.fx.ring(e[0], e[1], 60, `#ffd93d`)
        }
        for (let t of this.bs) {
            let n = this.buff.get(t);
            for (let[t,r] of n)
                r > e ? n.set(t, r - e) : n.delete(t);
            if (!t.alive)
                continue;
            let r = this.items.find(e => h(e, t) < t.r + 28);
            if (!r)
                continue;
            this.items = this.items.filter(e => e !== r);
            let[,i,a] = Mn[r.k];
            a ? n.set(r.k, a) : (this.life.set(t, this.max(t)),
            this.hp[t.p.team] = Math.min(100, this.hp[t.p.team] + 8)),
            this.sfx(`good`),
            t.p.buzz(60),
            this.fx.pop(t.x, t.y - 60, i, `#ffd93d`, 36)
        }
    }
    update(e) {
        this.grab(e);
        for (let t of this.bs) {
            if (!t.alive) {
                t.respawn -= e,
                t.respawn <= 0 && (t.alive = !0,
                this.home(t),
                this.life.set(t, this.max(t)),
                t.inv = 1.5,
                t.stun = 0);
                continue
            }
            if (t.p.bot) {
                const target = this.core[1 - t.p.team];
                const lane = t.p.color % 2 ? 318 : 652;
                const distance = Math.abs(target.x - t.x);
                const nearHome = Math.abs(this.core[t.p.team].x - t.x) < 290;
                if (nearHome) this.steerBot(t, t.p.team ? 1190 : 410, 485);
                else if (distance > 375) this.steerBot(t, t.x + (t.p.team ? -145 : 145), lane);
                else this.steerBot(t, target.x + (t.p.team ? 275 : -275), 485);
                const enemy = this.bs.find(p => p.alive && p.p.team !== t.p.team && h(p, t) < 320);
                const aim = enemy && distance > 380 ? enemy : target;
                const angle = Math.atan2(aim.y - t.y, aim.x - t.x);
                const strength = u((h(aim, t) - 110) / 350, .15, 1);
                t.p.aim[0] = { x: Math.cos(angle), y: Math.sin(angle) };
                t.p.aim[1] = { x: Math.cos(angle) * strength, y: Math.sin(angle) * strength };
                if (h(t, aim) > 490) t.p.q[1] = 0;
            }
            let n = this.edges[t.p.team];
            t.move(e, 265 * (1 + (n - 1) * .12) * (this.has(t, `brz`) ? 1.45 : 1), 12),
            t.solid(this.walls);
            for (let e of this.core) {
                let n = h(t, e);
                n < 92 && n > 0 && (t.x = e.x + (t.x - e.x) / n * 92,
                t.y = e.y + (t.y - e.y) / n * 92)
            }
            t.bound(10, 76, m - 10, 890),
            this.gcd.set(t, Math.max(0, this.gcd.get(t) - e));
            let r = t.p.aim[0]
              , i = t.p.aim[1];
            if (t.p.holding(0) && Math.hypot(r.x, r.y) > .1 ? this.gun.set(t, Math.atan2(r.y, r.x)) : t.p.holding(1) && Math.hypot(i.x, i.y) > .1 ? this.gun.set(t, Math.atan2(i.y, i.x)) : Math.hypot(t.p.x, t.p.y) > .2 && t.cd <= 0 && this.gun.set(t, t.face),
            this.want.set(t, t.p.pressed(0) ? .3 : (this.want.get(t) || 0) - e),
            this.want.get(t) > 0 && t.cd <= 0) {
                this.want.set(t, 0),
                t.cd = .3 / (1 + (n - 1) * .35);
                let e = Math.hypot(r.x, r.y)
                  , i = e > .1 ? Math.atan2(r.y, r.x) : t.face
                  , o = e > .1 ? .09 : .38
                  , s = i;
                for (let e of [...this.bs.filter(e => e.alive && e.p.team !== t.p.team), this.core[1 - t.p.team]]) {
                    let n = Math.abs(a(s, Math.atan2(e.y - t.y, e.x - t.x)));
                    h(e, t) < 560 && n < o && (o = n,
                    i = Math.atan2(e.y - t.y, e.x - t.x))
                }
                this.fire(t, i)
            }
            if (t.p.pressed(1) && this.gcd.get(t) <= 0) {
                this.gcd.set(t, 3.5 / n);
                let e = this.nadeTo(t);
                this.nades.push({
                    x: t.x,
                    y: t.y,
                    sx: t.x,
                    sy: t.y,
                    tx: e.x,
                    ty: e.y,
                    t: 0,
                    o: t
                }),
                this.sfx(`jump`)
            }
        }
        for (let n of this.shots) {
            if (n.t += e,
            n.x += n.vx * e,
            n.y += n.vy * e,
            n.t > 1.1 || this.walls.some(e => t(n.x, n.y, e, 5))) {
                n.t <= 1.1 && this.fx.puff(n.x, n.y),
                n.t = 9;
                continue
            }
            let r = 1 - n.o.p.team;
            if (h(n, this.core[r]) < 68)
                this.hit(r, this.has(n.o, `jak`) ? 3 : 1.5),
                n.t = 9;
            else if (h(n, this.core[n.o.p.team]) < 60)
                n.t = 9;
            else
                for (let e of this.bs)
                    if (e.alive && e.p.team === r && h(n, e) < e.r + 8) {
                        this.hurt(e, this.has(n.o, `jak`) ? 2 : 1, n.o),
                        n.t = 9;
                        break
                    }
        }
        this.shots = this.shots.filter(e => e.t < 2);
        for (let t of this.nades)
            if (t.t += e / .75,
            t.x = ee(t.sx, t.tx, Math.min(1, t.t)),
            t.y = ee(t.sy, t.ty, Math.min(1, t.t)),
            t.t >= 1) {
                this.fx.boom(t.x, t.y),
                this.sfx(`boom`);
                let e = 1 - t.o.p.team;
                for (let n of this.bs)
                    n.alive && n.p.team === e && h(n, t) < 115 && (n.vx += (n.x - t.x) * 8,
                    n.vy += (n.y - t.y) * 8,
                    this.hurt(n, 2, t.o));
                h(t, this.core[e]) < 150 && this.hit(e, 5)
            }
        this.nades = this.nades.filter(e => e.t < 1),
        xt(this.bs, .2);
        for (let e of this.bs)
            e.alive && e.solid(this.walls)
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900),
        this.core.forEach( (e, r) => {
            p(t, e.x, e.y + 52, 80),
            n(t, e.x - 62, e.y - 50, 124, 100, 16, An[r], 6);
            for (let i = 0; i < 3; i++)
                n(t, e.x - 62 + i * 46, e.y - 76, 32, 34, 6, An[r], 5);
            _(t, e.x, e.y, 34 + Math.sin(this.t * 4) * 2, C[r], 6),
            se(t, e.x, e.y, 20, `#fff`, 3),
            ve(t, e.x - 70, e.y + 66, 140, 18, this.hp[r] / 100, this.hp[r] > 35 ? `#2ed573` : `#ff4757`)
        }
        );
        for (let e of this.items)
            _(t, e.x, e.y, 28 + Math.sin(this.t * 5) * 3, `#fff3b0`, 5),
            i(t, Mn[e.k][0], e.x, e.y + 3, 34);
        for (let r of Ct(this.bs)) {
            if (!r.alive) {
                let n = r.p.team ? m - 190 : 190;
                t.globalAlpha = .7,
                e(t, `${r.p.name}: ${Math.ceil(r.respawn)}`, n, kn(this.team(r.p.team).indexOf(r.p), this.team(r.p.team).length), 24),
                t.globalAlpha = 1;
                continue
            }
            if (r.draw(t, {
                team: !0
            }),
            t.save(),
            t.translate(r.x, r.y + 8),
            t.rotate(this.gun.get(r) ?? r.face),
            n(t, 12, -6, 36, 12, 4, `#3a3350`, 3),
            r.p.holding(0) && (t.setLineDash([14, 12]),
            t.lineWidth = 5,
            t.strokeStyle = `rgba(255,255,255,.75)`,
            t.beginPath(),
            t.moveTo(56, 0),
            t.lineTo(330, 0),
            t.stroke(),
            t.setLineDash([])),
            t.restore(),
            r.p.holding(1)) {
                let e = this.nadeTo(r);
                _(t, e.x, e.y, 115, `rgba(255,138,31,.18)`, 4, this.gcd.get(r) > 0 ? `#8a84a8` : `#ff8a1f`)
            }
            this.has(r, `stit`) && _(t, r.x, r.y, 46, `rgba(120,220,255,.25)`, 5, `#9be3ff`),
            e(t, [...this.buff.get(r).keys()].map(e => Mn[e][0]).join(``), r.x, r.y - 76, 24, `#fff`, {
                w: 0
            });
            let i = this.max(r);
            for (let e = 0; e < i; e++)
                t.fillStyle = e < this.life.get(r) ? `#8dff9a` : `#3a3350`,
                t.fillRect(r.x - i * 6 + e * 12, r.y + 38, 10, 7)
        }
        for (let e of this.shots)
            _(t, e.x, e.y, 8, C[e.o.p.team], 3);
        for (let e of this.nades)
            p(t, e.x, e.y, 14),
            i(t, `💣`, e.x, e.y - Math.sin(e.t * Math.PI) * 120, 40),
            _(t, e.tx, e.ty, 115 * e.t, void 0, 3, `rgba(255,71,87,.6)`);
        this.teamScore(t, Math.ceil(this.hp[0]), Math.ceil(this.hp[1]))
    }
}
, Fn = class extends jn {
    constructor(...e) {
        super(...e),
        b(this, `fl`, [0, 1].map(e => ({
            x: e ? m - 130 : 130,
            y: 485,
            hx: e ? m - 130 : 130,
            hy: 485,
            by: null,
            away: 0
        }))),
        b(this, `walls`, [{
            x: 330,
            y: 200,
            w: 180,
            h: 46
        }, {
            x: 330,
            y: 724,
            w: 180,
            h: 46
        }, {
            x: m - 510,
            y: 200,
            w: 180,
            h: 46
        }, {
            x: m - 510,
            y: 724,
            w: 180,
            h: 46
        }, {
            x: 470,
            y: 400,
            w: 46,
            h: 170
        }, {
            x: m - 516,
            y: 400,
            w: 46,
            h: 170
        }, {
            x: 720,
            y: 300,
            w: 160,
            h: 46
        }, {
            x: 720,
            y: 624,
            w: 160,
            h: 46
        }]),
        b(this, `bg`, x(e => {
            _e(e, `#f3d8a0`, `#ecce90`, 80);
            for (let t of [0, 1])
                _(e, t ? m - 130 : 130, 485, 105, C[t] + `66`, 8, C[t]);
            e.setLineDash([24, 18]),
            e.beginPath(),
            e.moveTo(800, 80),
            e.lineTo(800, 900),
            e.lineWidth = 8,
            e.strokeStyle = `rgba(255,255,255,.6)`,
            e.stroke(),
            e.setLineDash([]);
            for (let t of this.walls)
                oe(e, t, `#79c267`, `#467f3d`)
        }
        ))
    }
    start() {
        this.pad([{
            l: `UDAR 👊`,
            c: `#ff8a1f`
        }], !0, !0);
        for (let e of this.bs)
            e.r = 29,
            this.home(e, 260)
    }
    drop(e) {
        for (let t of this.fl)
            t.by === e && (t.by = null,
            t.away = 8,
            t.x = e.x,
            t.y = e.y)
    }
    chaseFlag(body, carrying, dt) {
        const player = body.p;
        const home = this.fl[player.team], enemy = this.fl[1 - player.team];
        const team = this.team(player.team);
        const defender = team.length > 1 && team[0] === player;
        const target = carrying ? {x: home.hx, y: home.hy} : defender && home.by ? home.by :
            defender ? {x: home.hx + (player.team ? -130 : 130), y: 485} : enemy;
        const lane = player.color % 2 ? 653 : 317;
        // Pass the side barriers outside, then cross between the two central walls.
        const right = target.x > body.x;
        const x = right ? body.x : m - body.x;
        const end = right ? target.x : m - target.x;
        const goal = (ahead, y) => this.steerBot(body, right ? ahead : m - ahead, y);
        if (x < 555 && end > 550) goal(595, lane);
        else if (x < 914 && end > 915) goal(937, 485);
        else if (x < 1000 && end > 1150 && Math.abs(body.y - lane) > 30) goal(967, lane);
        else if (x < 1160 && end > 1150) goal(1190, lane);
        else this.steerBot(body, target.x, target.y);
        const rival = this.bs.find(p => p.p.team !== player.team && h(body, p) < 127);
        player.q[0] = Number(!carrying && !!rival && Math.random() < dt * 1.6);
        if (player.q[0]) this.steerBot(body, rival.x, rival.y);
    }
    update(e) {
        for (let t of this.bs) {
            let n = this.edges[t.p.team]
              , r = this.fl.some(e => e.by === t);
            if (t.p.bot) this.chaseFlag(t, r, e);
            t.move(e, 290 * (1 + (n - 1) * .14) * (r ? .86 : 1), t.dash > 0 ? 2 : 10),
            t.p.pressed(0) && t.cd <= 0 && t.stun <= 0 && (t.cd = 1.3 / n,
            t.dash = .22,
            t.vx = Math.cos(t.face) * 720,
            t.vy = Math.sin(t.face) * 720,
            this.sfx(`dash`)),
            t.solid(this.walls),
            t.bound(10, 80, m - 10, 890)
        }
        xt(this.bs, .4, (e, t) => {
            for (let[n,r] of [[e, t], [t, e]])
                n.dash > 0 && n.p.team !== r.p.team && r.inv <= 0 && (r.stun = .9,
                r.inv = 1.6,
                r.vx += Math.cos(n.face) * 420,
                r.vy += Math.sin(n.face) * 420,
                n.dash = 0,
                this.sfx(`hit`),
                this.fx.burst(r.x, r.y, `#ffd93d`, 14, 280, 9, 1),
                r.p.buzz(150),
                n.p.stats.kills++,
                this.drop(r))
        }
        );
        for (let e of this.bs)
            e.solid(this.walls);
        this.fl.forEach( (t, n) => {
            if (t.by) {
                if (t.x = t.by.x,
                t.y = t.by.y,
                !t.by.p.on)
                    this.drop(t.by);
                else if (Math.hypot(t.x - this.fl[1 - n].hx, t.y - this.fl[1 - n].hy) < 100) {
                    this.ts[1 - n]++;
                    for (let e of this.ps)
                        e.fx(e.team === 1 - n ? `goal` : `sad`, e.team === 1 - n ? `ZASTAVA!` : `Uzeli su zastavu`);
                    this.fx.confetti(50),
                    this.sfx(`goal`),
                    this.fx.pop(800, 300, `${t.by.p.name} donosi zastavu!`, C[1 - n], 60),
                    t.by = null,
                    t.x = t.hx,
                    t.y = t.hy,
                    t.away = 0,
                    this.ts[1 - n] >= 3 && (this.over = !0)
                }
            } else {
                t.away > 0 && (t.away -= e,
                t.away <= 0 && (t.x = t.hx,
                t.y = t.hy,
                this.fx.ring(t.x, t.y, 80, C[n])));
                for (let e of this.bs)
                    if (h(e, t) < 46 && e.stun <= 0) {
                        if (e.p.team === n)
                            t.away > 0 && (t.away = 0,
                            t.x = t.hx,
                            t.y = t.hy,
                            this.sfx(`good`),
                            this.fx.pop(e.x, e.y - 50, `Vraćena!`, C[n]));
                        else if (!this.fl.some(t => t.by === e)) {
                            t.by = e,
                            t.away = 0,
                            this.sfx(`jump`),
                            e.p.buzz(80),
                            this.fx.pop(e.x, e.y - 60, `Ima zastavu!`, `#fff`);
                            break
                        }
                    }
            }
        }
        )
    }
    flag(e, t, n, r) {
        e.lineWidth = 8,
        e.strokeStyle = w,
        e.lineCap = `round`,
        e.beginPath(),
        e.moveTo(t, n + 24),
        e.lineTo(t, n - 56),
        e.stroke();
        let i = Math.sin(this.t * 6) * 6;
        e.beginPath(),
        e.moveTo(t, n - 56),
        e.quadraticCurveTo(t + 28, n - 66 + i, t + 56, n - 50),
        e.lineTo(t + 54, n - 16),
        e.quadraticCurveTo(t + 28, n - 30 + i, t, n - 18),
        e.closePath(),
        e.fillStyle = C[r],
        e.fill(),
        e.lineWidth = 5,
        e.stroke()
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900),
        this.fl.forEach( (n, r) => {
            n.by || (p(t, n.x, n.y + 24, 22),
            this.flag(t, n.x, n.y, r),
            n.away > 0 && e(t, String(Math.ceil(n.away)), n.x, n.y - 90, 30))
        }
        );
        for (let e of Ct(this.bs)) {
            let n = this.fl.findIndex(t => t.by === e);
            e.draw(t, {
                team: !0,
                mood: e.stun > 0 ? `dead` : e.dash > 0 ? `mad` : `ok`
            }),
            n >= 0 && this.flag(t, e.x + 8, e.y - 30, n),
            e.cd > 0 && ve(t, e.x - 25, e.y + 38, 50, 9, 1 - e.cd / 1.3, `#ff8a1f`)
        }
        this.teamScore(t)
    }
}
, N = 110, In = 100, Ln = m - 220, Rn = 760, zn = 350, Bn = 610, Vn = class extends jn {
    constructor(...e) {
        super(...e),
        b(this, `swing`, new Map),
        b(this, `b`, {
            x: 800,
            y: 480,
            vx: 0,
            vy: 0,
            r: 26,
            a: 0
        }),
        b(this, `last`, null),
        b(this, `freeze`, 0),
        b(this, `pu`, []),
        b(this, `pt`, 6),
        b(this, `eff`, new Map),
        b(this, `bg`, x(e => {
            e.fillStyle = `#2f9e57`,
            e.fillRect(0, 0, m, 900);
            for (let t = 0; t < 12; t++)
                e.fillStyle = t % 2 ? `#58c96b` : `#4fbf62`,
                e.fillRect(N + t * Ln / 12, In, Ln / 12 + 1, Rn);
            e.strokeStyle = `#fff`,
            e.lineWidth = 7,
            e.strokeRect(N, In, Ln, Rn),
            e.beginPath(),
            e.moveTo(800, In),
            e.lineTo(800, 860),
            e.stroke(),
            _(e, 800, 480, 110, void 0, 7, `#fff`);
            for (let t of [0, 1]) {
                e.strokeRect(t ? N + Ln - 160 : N, 290, 160, 380);
                let r = t ? N + Ln : 30;
                n(e, r, zn, 80, 260, 8, C[t] + `aa`, 6),
                e.lineWidth = 2,
                e.strokeStyle = `rgba(255,255,255,.5)`;
                for (let t = 1; t < 5; t++)
                    e.beginPath(),
                    e.moveTo(r + t * 16, zn),
                    e.lineTo(r + t * 16, Bn),
                    e.stroke();
                for (let t = 1; t < 12; t++)
                    e.beginPath(),
                    e.moveTo(r, zn + t * 22),
                    e.lineTo(r + 80, zn + t * 22),
                    e.stroke();
                e.strokeStyle = `#fff`
            }
        }
        ))
    }
    aimA(e) {
        let t = this.b;
        if (h(e, t) > e.r + t.r + 34)
            return e.face;
        let n = Math.atan2(t.y - e.y, t.x - e.x);
        return n + u(a(n, e.face), -1.1, 1.1)
    }
    boot(e, t) {
        let r = this.swing.get(t) || 0
          , i = this.aimA(t)
          , a = t.r + 6 + Math.sin(Math.min(1, r / .22) * Math.PI) * 26;
        e.save(),
        e.translate(t.x + Math.cos(i) * a, t.y + 8 + Math.sin(i) * a),
        e.rotate(i),
        Math.cos(i) < 0 && e.scale(1, -1),
        e.lineJoin = `round`,
        e.strokeStyle = w,
        e.lineWidth = 4,
        e.beginPath(),
        e.moveTo(-16, -16),
        e.lineTo(0, -16),
        e.quadraticCurveTo(4, -5, 18, -4),
        e.quadraticCurveTo(28, -1, 27, 9),
        e.lineTo(-16, 9),
        e.closePath(),
        e.fillStyle = t.p.col,
        e.fill(),
        e.stroke(),
        e.fillStyle = `#fff`,
        e.fillRect(-14, 6, 39, 5);
        for (let t of [-11, 1, 13])
            n(e, t, 11, 7, 7, 2, `#fff`, 3);
        e.beginPath(),
        e.moveTo(3, -8),
        e.lineTo(9, -1),
        e.moveTo(9, -9),
        e.lineTo(15, -2),
        e.strokeStyle = `#fff`,
        e.lineWidth = 3,
        e.stroke(),
        e.restore(),
        e.save(),
        e.translate(t.x, t.y + 8),
        e.rotate(i),
        e.globalAlpha = .8,
        e.beginPath(),
        e.moveTo(t.r + 46, -9),
        e.lineTo(t.r + 66, 0),
        e.lineTo(t.r + 46, 9),
        e.closePath(),
        e.fillStyle = `#fff`,
        e.fill(),
        e.lineWidth = 3,
        e.strokeStyle = w,
        e.stroke(),
        e.restore()
    }
    start() {
        this.pad([{
            l: `ŠUT ⚽`,
            c: `#ff8a1f`
        }, {
            l: `SPRINT 💨`,
            c: `#2e86ff`
        }], !0, !0),
        this.kick()
    }
    kick() {
        this.b = {
            x: 800,
            y: 480,
            vx: 0,
            vy: 0,
            r: 26,
            a: 0
        },
        this.last = null;
        for (let e of this.bs)
            e.r = 31,
            this.home(e, 420);
        this.eff.clear()
    }
    update(e) {
        let t = this.b;
        if (this.freeze > 0) {
            this.freeze -= e,
            this.freeze <= 0 && this.kick(),
            t.x += t.vx * e * .3;
            return
        }
        this.pt -= e,
        this.pt <= 0 && this.pu.length < 2 && (this.pt = 8,
        this.pu.push({
            x: y(350, 1250),
            y: y(200, 760),
            k: v([`brz`, `velik`, `top`])
        }));
        for (let n of this.bs) {
            if (n.p.bot) {
                const dir = n.p.team ? -1 : 1;
                const distance = h(n, t);
                const nearer = this.bs.filter(body => body.p.team === n.p.team && h(body, t) < distance).length;
                const goal = dir > 0 ? 1490 : 110;
                const aligned = (t.x - n.x) * dir > 0;
                const kick = distance < 88 && aligned && (this.swing.get(n) || 0) <= 0;
                if (kick) this.steerBot(n, goal, 480 + (n.p.color % 3 - 1) * 55);
                else if (!nearer) this.steerBot(n, t.x - dir * 43, t.y + (aligned ? 0 : t.y > 480 ? -65 : 65), .91);
                else this.steerBot(n, u(t.x - dir * (130 + nearer * 90), 185, 1415),
                    u(t.y + (nearer % 2 ? -1 : 1) * 105, 160, 800), .72);
                n.p.q[0] = Number(kick);
                n.p.q[1] = Number(!nearer && distance > 325 && aligned);
            }
            let r = this.eff.get(n);
            r && (r.t -= e,
            r.t <= 0 && this.eff.delete(n));
            let i = this.eff.get(n)?.k
              , a = this.edges[n.p.team];
            n.r = i === `velik` ? 48 : 31,
            n.p.pressed(1) && n.cd <= 0 && (n.cd = 2 / a,
            n.dash = .35,
            this.sfx(`dash`)),
            n.move(e, 285 * (1 + (a - 1) * .13) * (i === `brz` ? 1.35 : 1) * (n.dash > 0 ? 1.9 : 1), 9),
            n.bound(105, 95, N + Ln + 5, 865);
            for (let e of this.pu)
                if (h(e, n) < n.r + 26) {
                    this.eff.set(n, {
                        k: e.k,
                        t: 7
                    }),
                    this.pu = this.pu.filter(t => t !== e),
                    this.sfx(`good`),
                    this.fx.pop(n.x, n.y - 50, {
                        brz: `BRZINA!`,
                        velik: `DŽIN!`,
                        top: `TOP ŠUT!`
                    }[e.k], `#ffd93d`);
                    break
                }
            let o = h(n, t)
              , s = n.r + t.r;
            if (o < s) {
                let e = o ? (t.x - n.x) / o : 1
                  , r = o ? (t.y - n.y) / o : 0;
                t.x = n.x + e * s,
                t.y = n.y + r * s;
                let i = (n.vx - t.vx) * e + (n.vy - t.vy) * r;
                i > 0 && (t.vx += e * i * 1.15,
                t.vy += r * i * 1.15),
                this.last = n
            }
            if (this.swing.set(n, Math.max(0, (this.swing.get(n) || 0) - e)),
            n.p.pressed(0) && this.swing.set(n, .22),
            n.p.pressed(0) && o < s + 34) {
                let e = this.aimA(n)
                  , r = i === `top` ? 1250 : 820;
                t.vx = Math.cos(e) * r,
                t.vy = Math.sin(e) * r,
                this.last = n,
                this.sfx(`kick`),
                this.fx.burst(t.x, t.y, `#fff`, 8, 200, 7),
                i === `top` && (this.fx.boom(t.x, t.y, .5),
                this.eff.delete(n))
            }
        }
        xt(this.bs, .6);
        for (let n = 0; n < 3; n++) {
            let n = e / 3;
            t.x += t.vx * n,
            t.y += t.vy * n;
            let r = t.y > 354 && t.y < 606;
            if (t.y < In + t.r && (t.y = In + t.r,
            t.vy = Math.abs(t.vy) * .8),
            t.y > 860 - t.r && (t.y = 860 - t.r,
            t.vy = -Math.abs(t.vy) * .8),
            r || (t.x < N + t.r && (t.x = N + t.r,
            t.vx = Math.abs(t.vx) * .8,
            this.sfx(`bounce`)),
            t.x > N + Ln - t.r && (t.x = N + Ln - t.r,
            t.vx = -Math.abs(t.vx) * .8,
            this.sfx(`bounce`))),
            t.x < 96 || t.x > N + Ln + 14) {
                let e = +(t.x < 800);
                this.ts[e]++,
                this.freeze = 1.8;
                for (let t of this.ps)
                    t.fx(t.team === e ? `goal` : `sad`, t.team === e ? `GOOOL!` : `Primili ste gol`);
                this.sfx(`goal`),
                this.fx.confetti(70),
                this.fx.shake(14);
                let n = this.last && this.last.p.team !== e;
                this.last && !n && this.last.p.stats.kills++,
                this.fx.pop(800, 400, n ? `AUTOGOL – ${this.last.p.name}!` : `GOOOL!` + (this.last ? ` ` + this.last.p.name : ``), C[e], 80),
                this.ts[e] >= 5 && (this.over = !0);
                break
            }
            (t.x < 144 || t.x > N + Ln - 34) && !r && Math.hypot(t.vx, t.vy) < 40 && (t.vx += Math.sign(800 - t.x) * 200 * n),
            (t.y < 134 || t.y > 826) && Math.hypot(t.vx, t.vy) < 40 && (t.vy += Math.sign(480 - t.y) * 200 * n)
        }
        t.vx *= 1 - .75 * e,
        t.vy *= 1 - .75 * e;
        let n = Math.hypot(t.vx, t.vy);
        n > 1400 && (t.vx *= 1400 / n,
        t.vy *= 1400 / n),
        t.a += t.vx * e / 26,
        n > 700 && this.fx.puff(t.x, t.y, `rgba(255,255,255,.5)`, 14)
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900);
        for (let e of this.pu)
            _(t, e.x, e.y, 28 + Math.sin(this.t * 5) * 3, `#fff3b0`, 5),
            i(t, {
                brz: `⚡`,
                velik: `🍄`,
                top: `🚀`
            }[e.k], e.x, e.y + 3, 34);
        for (let n of Ct(this.bs)) {
            n.draw(t, {
                team: !0,
                mood: n.dash > 0 ? `mad` : `ok`
            }),
            this.boot(t, n);
            let r = this.eff.get(n);
            r && e(t, {
                brz: `⚡`,
                velik: `🍄`,
                top: `🚀`
            }[r.k], n.x + n.r, n.y - n.r, 28, `#fff`, {
                w: 0
            }),
            n.cd > 0 && ve(t, n.x - 25, n.y + n.r + 8, 50, 9, 1 - n.cd / 2, `#4bd5ff`)
        }
        let n = this.b;
        p(t, n.x, n.y + 22, 24),
        _(t, n.x, n.y, n.r, `#fff`, 5),
        t.save(),
        t.translate(n.x, n.y),
        t.rotate(n.a),
        se(t, 0, 0, 13, w);
        for (let e = 0; e < 5; e++)
            _(t, Math.cos(e * f / 5 - Math.PI / 2) * 20, Math.sin(e * f / 5 - Math.PI / 2) * 20, 4, w);
        t.restore(),
        this.freeze > 0 && e(t, `${this.ts[0]} : ${this.ts[1]}`, 800, 540, 140, `#fff`),
        this.teamScore(t)
    }
}
, Hn = class extends jn {
    constructor(...e) {
        super(...e),
        b(this, `sky`, void 0),
        b(this, `pos`, 0),
        b(this, `vel`, 0),
        b(this, `beat`, 0),
        b(this, `per`, .72),
        b(this, `bt`, 1),
        b(this, `fb`, new Map),
        b(this, `used`, new Map),
        b(this, `wins`, [0, 0]),
        b(this, `pause`, 0),
        b(this, `rt`, 0)
    }
    start() {
        this.pad([{
            l: `VUCI!`,
            c: `#ff4757`
        }], !1, !0)
    }
    update(e) {
        for (let t of this.fb.values())
            t.t -= e;
        if (this.pause > 0)
            this.pause -= e,
            this.pause <= 0 && (this.pos = this.vel = 0,
            this.rt = 0,
            this.bt = this.per);
        else {
            this.rt += e,
            this.per = Math.max(.4, .72 - this.rt * .011),
            this.bt -= e,
            this.bt <= 0 && (this.beat++,
            this.bt += this.per,
            this.sfx(`beat`));
            for (let e of this.ps)
                if (e.pressed(0)) {
                    let t = this.bt + u(e.rtt / 2e3, 0, .15)
                      , n = this.per - t
                      , r = Math.min(Math.abs(t), Math.abs(n))
                      , i = n < t ? this.beat : this.beat + 1;
                    if (this.used.get(e) === i) {
                        this.fb.set(e, {
                            s: `SMIRI SE!`,
                            t: .5,
                            c: `#ff9aa5`
                        });
                        continue
                    }
                    this.used.set(e, i);
                    let a = r < .075 ? 1 : r < .15 ? .55 : -.25
                      , o = this.team(e.team).length;
                    this.vel += (e.team ? 1 : -1) * a * .09 / o * (1 + (this.edges[e.team] - 1) * .06),
                    this.fb.set(e, a === 1 ? {
                        s: `SAVRŠENO!`,
                        t: .6,
                        c: `#8dff9a`
                    } : a > 0 ? {
                        s: `DOBRO`,
                        t: .5,
                        c: `#ffd93d`
                    } : {
                        s: `PROMAŠAJ`,
                        t: .5,
                        c: `#ff9aa5`
                    }),
                    a === 1 && e.buzz(20)
                }
            if (this.vel *= Math.max(0, 1 - 2.4 * e),
            this.pos += this.vel * e * 3,
            Math.abs(this.pos) >= 1) {
                let e = +(this.pos > 0);
                this.ts[e]++,
                this.pos = Math.sign(this.pos),
                this.fx.confetti(60),
                this.sfx(`goal`),
                this.fx.pop(800, 350, `Vuča za ` + (e ? `PLAVE!` : `CRVENE!`), C[e], 70),
                this.ts[e] >= 2 ? this.over = !0 : this.pause = 2
            }
        }
    }
    timeUp() {
        this.ts[0] === this.ts[1] && Math.abs(this.pos) > .03 && (this.ts[+(this.pos > 0)] += 1),
        this.over = !0
    }
    draw(t) {
        if (!this.sky) {
            let e = t.createLinearGradient(0, 0, 0, 900);
            e.addColorStop(0, `#6fd0ff`),
            e.addColorStop(1, `#d6f4ff`),
            this.sky = e
        }
        t.fillStyle = this.sky,
        t.fillRect(0, 0, m, 900);
        for (let e = 0; e < 5; e++) {
            let n = (e * 380 + this.t * 14) % 1900 - 150;
            for (let[r,i,a] of [[0, 0, 44], [45, 10, 34], [-45, 10, 34]])
                _(t, n + r, 190 + e % 2 * 70 + i, a, `rgba(255,255,255,.85)`)
        }
        t.fillStyle = `#7ed957`,
        t.fillRect(0, 560, m, 340),
        t.fillStyle = `#8f5f30`,
        t.fillRect(700, 560, 200, 60),
        t.fillStyle = `#6b4322`,
        t.beginPath(),
        t.ellipse(800, 620, 150, 46, 0, 0, f),
        t.fill();
        let r = this.pos * (this.ps.length > 6 ? 155 : 230);
        t.lineCap = `round`,
        t.lineWidth = 20,
        t.strokeStyle = w,
        t.beginPath(),
        t.moveTo(150 + r, 560),
        t.lineTo(1450 + r, 560),
        t.stroke(),
        t.lineWidth = 12,
        t.strokeStyle = `#d9a066`,
        t.stroke(),
        n(t, 790 + r, 530, 22, 70, 5, `#ff4757`, 4);
        for (let n of [0, 1])
            this.team(n).forEach( (i, a) => {
                let o = 800 + (n ? 1 : -1) * (this.ps.length > 6 ? 212 + a * 110 : 260 + a * 150) + r
                  , s = (this.bt / this.per > .8 ? 8 : 0) * (n ? 1 : -1);
                g(t, o + s, 560, 46, i.tcol, i.avatar, {
                    face: n ? Math.PI : 0,
                    accent: i.col,
                    name: i.name,
                    mood: `mad`,
                    walk: this.t * 6
                });
                let c = this.fb.get(i);
                c && c.t > 0 && e(t, c.s, o, 660, 30, c.c)
            }
            );
        let i = 70 + 130 * (this.bt / this.per);
        _(t, 800, 320, 70, `#fff`, 8),
        _(t, 800, 320, 54, this.bt / this.per > .85 ? `#ffd93d` : `#ff4757`, 5),
        _(t, 800, 320, i, void 0, 9, `rgba(36,26,69,.6)`),
        e(t, `TAP`, 800, 322, 40),
        e(t, `Pritisni kad se krugovi spoje!`, 800, 800, 44),
        this.teamScore(t)
    }
}
, P = On.crew, Un = e => e.crew.length === 1 ? P.edgeSolo.v : P.edge.v, Wn = class extends jn {
    constructor(...e) {
        super(...e),
        b(this, `ships`, [0, 1].map(e => ({
            k: e,
            x: e ? 1300 : 300,
            y: 480,
            vx: 0,
            vy: 0,
            a: e ? Math.PI : 0,
            gun: e ? Math.PI : 0,
            hp: 100,
            cd: 0,
            inv: 2,
            dead: 0,
            crew: this.team(e),
            rep: 0
        }))),
        b(this, `shots`, []),
        b(this, `rocks`, []),
        b(this, `rot`, 0),
        b(this, `swap`, P.swap.v),
        b(this, `bg`, x(e => {
            let t = e.createRadialGradient(800, 450, 80, 800, 450, 950);
            t.addColorStop(0, `#4b2f8f`),
            t.addColorStop(1, `#170d3a`),
            e.fillStyle = t,
            e.fillRect(0, 0, m, 900);
            for (let t = 0; t < 180; t++)
                e.globalAlpha = y(.3, 1),
                _(e, y(0, m), y(0, 900), y(1, 3.5), `#fff`);
            e.globalAlpha = 1,
            e.globalAlpha = .28,
            _(e, 1250, 720, 110, `#ff8fb0`),
            _(e, 330, 250, 70, `#4bd5ff`),
            e.globalAlpha = 1
        }
        ))
    }
    roles(e) {
        let t = this.ships[e.team].crew
          , n = (t.indexOf(e) + this.rot) % t.length;
        return t.length === 1 ? [`PILOT`, `TOPDŽIJA`, `MEHANIČAR`] : t.length === 2 ? n ? [`TOPDŽIJA`] : [`PILOT`, `MEHANIČAR`] : [[`PILOT`, `TOPDŽIJA`, `MEHANIČAR`, `KOPILOT`][n]]
    }
    views() {
        for (let e of this.ps) {
            let t = this.roles(e)
              , n = t.length === 3;
            e.setView({
                v: `pad`,
                stick: t[0] === `PILOT` || t[0] === `TOPDŽIJA`,
                tint: e.tcol,
                title: t.join(` + `),
                btns: t[0] === `PILOT` && this.ships[e.team].crew.length === 4 ? [] : n ? [{
                    l: `PUCAJ 🔫`,
                    c: `#ff4757`
                }, {
                    l: `POPRAVI 🔧`,
                    c: `#2ed573`
                }] : t[0] === `TOPDŽIJA` ? [{
                    l: `PUCAJ 🔫`,
                    c: `#ff4757`
                }] : (t[0] === `PILOT` || t[0] === `KOPILOT`) && t.length === 1 ? [{
                    l: `TURBO 🔥`,
                    c: `#ff8a1f`
                }] : [{
                    l: `POPRAVI 🔧`,
                    c: `#2ed573`
                }]
            })
        }
    }
    start() {
        for (let e = 0; e < 7; e++)
            this.rock();
        this.views()
    }
    rock() {
        let e = Math.random() < .5;
        this.rocks.push({
            x: e ? 800 + y(-150, 150) : y(0, m),
            y: e ? y(100, 900) : v([60, 900]),
            vx: y(-70, 70),
            vy: y(-70, 70),
            r: y(26, 52),
            a: y(0, 6),
            hp: 2
        })
    }
    lead(e, t, n) {
        let r = h(e, t) / P.shot.v * n;
        return Math.atan2(t.y + t.vy * r - e.y, t.x + t.vx * r - e.x)
    }
    hurt(e, t) {
        if (!(e.dead > 0 || e.inv > 0)) {
            e.hp -= t,
            this.fx.burst(e.x, e.y, C[e.k], 10, 220, 9),
            this.sfx(`hit`),
            this.fx.shake(5);
            for (let t of e.crew)
                t.buzz(60);
            if (e.hp <= 0) {
                this.fx.boom(e.x, e.y, 2),
                this.sfx(`boom`),
                e.dead = 2.5,
                this.ts[1 - e.k]++;
                for (let t of e.crew)
                    t.stats.deaths++;
                this.ts[1 - e.k] >= P.win.v && (this.over = !0)
            }
        }
    }
    update(e) {
        if (this.swap -= e,
        this.swap <= 0 && (this.swap = P.swap.v,
        this.rot++,
        this.ships.some(e => e.crew.length > 1))) {
            this.views(),
            this.fx.pop(800, 300, `ZAMENA ULOGA!`, `#ffd93d`, 80),
            this.sfx(`go`);
            for (let e of this.ps)
                e.buzz(200)
        }
        for (let t of this.ships) {
            let n = this.ships[1 - t.k]
              , r = this.edges[t.k];
            if (t.cd -= e,
            t.inv -= e,
            t.dead > 0)
                t.dead -= e,
                t.dead <= 0 && (t.hp = 100,
                t.x = t.k ? 1300 : 300,
                t.y = 480,
                t.vx = t.vy = 0,
                t.inv = 2);
            else {
                for (let i of t.crew) {
                    let o = this.roles(i)
                      , s = o.length === 3;
                    if (i.bot && o[0] === 'TOPDŽIJA') {
                        const angle = this.lead(t, n, .55) + .15 * Math.sin(this.t * 3 + i.color);
                        i.x = Math.cos(angle);
                        i.y = Math.sin(angle);
                        i.held = n.dead > 0 ? 0 : 1;
                    }
                    const c = Math.hypot(i.x, i.y);
                    if (o.includes(`PILOT`)) {
                        if (c > .2) {
                            let n = Math.atan2(i.y, i.x);
                            t.a = pe(t.a, n, e * P.turn.v),
                            t.vx += i.x * P.thrust.v * e,
                            t.vy += i.y * P.thrust.v * e,
                            this.fx.puff(t.x - Math.cos(t.a) * 44, t.y - Math.sin(t.a) * 44, `#ffb03b`, 10)
                        }
                    }
                    if (o[0] === 'KOPILOT' || o[0] === 'PILOT' && o.length === 1 && t.crew.length < 4) {
                        i.pressed(0) && t.rep <= 0 && (t.rep = 1.6,
                        t.vx += Math.cos(t.a) * P.turbo.v,
                        t.vy += Math.sin(t.a) * P.turbo.v,
                        this.sfx(`dash`))
                    }
                    if (o.includes(`TOPDŽIJA`)) {
                        if (s)
                            t.gun = pe(t.gun, this.lead(t, n, P.lead.v), e * P.auto.v);
                        else if (c > .25) {
                            let r = Math.atan2(i.y, i.x)
                              , o = this.lead(t, n, .5);
                            t.gun = pe(t.gun, n.dead <= 0 && Math.abs(a(r, o)) < P.assist.v ? o : r, e * P.gun.v)
                        }
                        (i.holding(0) || i.pressed(0)) && t.cd <= 0 && (t.cd = P.cd.v / (1 + (r - 1) * Un(t)),
                        this.shots.push({
                            x: t.x + Math.cos(t.gun) * 50,
                            y: t.y + Math.sin(t.gun) * 50,
                            vx: Math.cos(t.gun) * P.shot.v + t.vx * .4,
                            vy: Math.sin(t.gun) * P.shot.v + t.vy * .4,
                            t: 0,
                            k: t.k
                        }),
                        this.sfx(`shoot`))
                    }
                    if (o.includes(`MEHANIČAR`)) {
                        let e = Math.min(2, i.presses(+!!s));
                        e && t.hp < 100 && (t.hp = Math.min(100, t.hp + e * P.repair.v * (s || o.length === 2 ? .8 : 1) / (t.crew.length > 3 ? 1.3 : 1)),
                        this.fx.puff(t.x + y(-30, 30), t.y + y(-30, 30), `#8dff9a`, 7))
                    }
                }
                t.rep -= e,
                t.vx *= 1 - .9 * e,
                t.vy *= 1 - .9 * e,
                t.x += t.vx * e,
                t.y += t.vy * e,
                (t.x < 50 || t.x > 1550) && (t.x = u(t.x, 50, m - 50),
                t.vx *= -.6),
                (t.y < 120 || t.y > 850) && (t.y = u(t.y, 120, 850),
                t.vy *= -.6)
            }
        }
        let[t,n] = this.ships
          , r = h(t, n);
        if (t.dead <= 0 && n.dead <= 0 && r < 92) {
            let e = r ? (n.x - t.x) / r : 1
              , i = r ? (n.y - t.y) / r : 0
              , a = (92 - r) / 2;
            t.x -= e * a,
            t.y -= i * a,
            n.x += e * a,
            n.y += i * a;
            let o = (t.vx - n.vx) * e + (t.vy - n.vy) * i;
            o > 0 && (t.vx -= o * e * .9,
            t.vy -= o * i * .9,
            n.vx += o * e * .9,
            n.vy += o * i * .9,
            o > 120 && (this.hurt(t, 4),
            this.hurt(n, 4)))
        }
        for (let t of this.shots) {
            t.t += e,
            t.x += t.vx * e,
            t.y += t.vy * e;
            let n = this.ships[1 - t.k];
            if (n.dead <= 0 && h(n, t) < 46)
                t.t = 9,
                this.hurt(n, P.dmg.v * (1 + (this.edges[t.k] - 1) * Un(this.ships[t.k])));
            else
                for (let e of this.rocks)
                    if (h(e, t) < e.r) {
                        t.t = 9,
                        e.vx += t.vx * .08,
                        e.vy += t.vy * .08,
                        --e.hp <= 0 && (this.fx.burst(e.x, e.y, `#a68fc9`, 16, 260, 12),
                        this.sfx(`hit`));
                        break
                    }
        }
        this.shots = this.shots.filter(e => e.t < P.life.v);
        let i = this.rocks.length;
        this.rocks = this.rocks.filter(e => e.hp > 0);
        for (let e = this.rocks.length; e < i; e++) {
            this.rock();
            let e = this.rocks[this.rocks.length - 1];
            e.x = v([-50, m + 50]),
            e.y = y(100, 900),
            e.vx = e.x < 0 ? 70 : -70
        }
        for (let t of this.rocks) {
            t.a += e * .6,
            t.x += t.vx * e,
            t.y += t.vy * e,
            t.x < -60 && (t.x = m + 55),
            t.x > 1660 && (t.x = -55),
            t.y < 20 && (t.y = 955),
            t.y > 960 && (t.y = 25);
            let n = Math.hypot(t.vx, t.vy);
            n > 130 && (t.vx *= 130 / n,
            t.vy *= 130 / n);
            for (let e of this.ships)
                if (e.dead <= 0 && h(e, t) < t.r + 38) {
                    let n = h(e, t) || 1;
                    e.vx += (e.x - t.x) / n * 240,
                    e.vy += (e.y - t.y) / n * 240,
                    this.hurt(e, P.rock.v),
                    t.hp = 0,
                    this.fx.burst(t.x, t.y, `#a68fc9`, 14, 240, 11)
                }
        }
    }
    winner() {
        let e = this.ts[0] - this.ts[1] || this.ships[0].hp - this.ships[1].hp;
        return e > .5 ? 0 : e < -.5 ? 1 : -1
    }
    draw(t) {
        t.drawImage(this.bg, 0, 0, m, 900);
        for (let e of this.rocks) {
            t.save(),
            t.translate(e.x, e.y),
            t.rotate(e.a),
            t.beginPath();
            for (let n = 0; n < 9; n++) {
                let r = e.r * (.85 + .18 * Math.sin(n * 2.7 + e.r));
                t.lineTo(Math.cos(n / 9 * f) * r, Math.sin(n / 9 * f) * r)
            }
            t.closePath(),
            t.fillStyle = `#8f7bb5`,
            t.fill(),
            t.lineWidth = 5,
            t.strokeStyle = w,
            t.stroke(),
            _(t, -e.r * .25, -e.r * .2, e.r * .22, `#75619b`),
            t.restore()
        }
        for (let e of this.shots)
            _(t, e.x, e.y, 9, C[e.k], 3, `#fff`);
        for (let e of this.ships)
            e.dead > 0 || (e.inv > 0 && _(t, e.x, e.y, 66, `rgba(120,220,255,.2)`, 4, `#9be3ff`),
            t.save(),
            t.translate(e.x, e.y),
            t.rotate(e.a),
            t.lineJoin = `round`,
            t.beginPath(),
            t.moveTo(54, 0),
            t.quadraticCurveTo(20, -40, -40, -38),
            t.lineTo(-26, 0),
            t.lineTo(-40, 38),
            t.quadraticCurveTo(20, 40, 54, 0),
            t.closePath(),
            t.fillStyle = C[e.k],
            t.fill(),
            t.lineWidth = 6,
            t.strokeStyle = w,
            t.stroke(),
            _(t, 16, 0, 14, `#cdeeff`, 4),
            t.restore(),
            t.save(),
            t.translate(e.x, e.y),
            t.rotate(e.gun),
            n(t, 0, -8, 56, 16, 6, `#fff`, 4),
            _(t, 0, 0, 16, An[e.k], 4),
            t.restore(),
            ve(t, e.x - 50, e.y - 78, 100, 14, e.hp / 100, e.hp > 35 ? `#2ed573` : `#ff4757`));
        let r = {
            PILOT: `🕹️`,
            TOPDŽIJA: `🔫`,
            MEHANIČAR: `🔧`,
            KOPILOT: `🔥`
        };
        for (let n of this.ships)
            n.crew.forEach( (i, a) => e(t, `${this.roles(i).map(e => r[e]).join(``)} ${i.name}`, n.k ? m - 24 : 24, 38 + a * 36, 26, `#fff`, {
                align: n.k ? `right` : `left`,
                w: 5,
                max: 450
            }));
        e(t, `Zamena: ${Math.ceil(this.swap)}`, 800, 92, 24, `#ffd93d`, {
            w: 5
        }),
        this.teamScore(t)
    }
}
, Gn = `🕹️`, F = [...visualGames(k, { ...gameArt, pick: Ut }), ...partyGames(k, { ...gameArt, pick: Ut }, { words, geography, atlas, familiar: bank.words.map(item => item.word) }), ...loungeGames(k, { ...gameArt, pick: Ut }, { questions: bank.questions }), ...arenaGames(k, gameArt), ...newGames(k, gameArt), {
    id: `race`,
    name: `Formule`,
    emoji: `🏎️`,
    team: !1,
    min: 2,
    limit: 120,
    color: `#ff4757`,
    desc: `Vozi tri kruga u smeru strelica. Žuta polja ubrzavaju, a 🔥 znači da je turbo spreman.`,
    keys: [[Gn, `Gas i smer`], [`🔥`, `Turbo`], [`🌀`, `Drži za drift`]],
    make: e => new on(e)
}, {
    id: `reflex`,
    name: `Brzi prst`,
    emoji: `⚡`,
    team: !1,
    min: 2,
    limit: 180,
    color: `#ffc312`,
    desc: `Pritisni tek kad se pojavi pravi znak. Prerano ili pogrešno: −2!`,
    keys: [[`🔴`, `Jedno veliko dugme`]],
    music: `tense`,
    make: e => new un(e)
}, {
    id: `tanks`,
    name: `Tenkovi u lavirintu`,
    emoji: `🛡️`,
    team: !1,
    min: 2,
    limit: 150,
    color: `#c9804a`,
    desc: `Tenk puca u smeru vožnje. Pusti džojstik da staneš i zadržiš nišan. Pazi na odbijene metke! Tri runde po 45 sekundi.`,
    keys: [[Gn, `Vozi i nišani`], [`💥`, `Dodir za hitac`]],
    make: e => new Ot(e)
}, {
    id: `sumo`,
    name: `Sumo na ledu`,
    emoji: `🧊`,
    team: !1,
    min: 2,
    limit: 130,
    color: `#4bd5ff`,
    desc: `Izguraj ostale u vodu dok se led topi. Tri runde.`,
    keys: [[`🔄`, `Pusti: strelica se vrti`], [`💪`, `Drži: juri pravo`]],
    make: e => new kt(e)
}, {
    id: `bomb`,
    name: `Vruća bomba`,
    emoji: `💣`,
    team: !1,
    min: 2,
    limit: 130,
    color: `#ff8a1f`,
    desc: `Dodirni drugog da mu predaš bombu pre nego što eksplodira!`,
    keys: [[Gn, `Beži ili juri`], [`💨`, `Drži za sprint`]],
    music: `tense`,
    make: e => new jt(e)
}, {
    id: `floor`,
    name: `Pod koji nestaje`,
    emoji: `🪂`,
    team: !1,
    min: 2,
    limit: 200,
    color: `#8dff9a`,
    desc: `Pločica izdrži dva prelaska, a posle trećeg propada. Poslednji koji stoji pobeđuje!`,
    keys: [[Gn, `Trči`], [`🦘`, `Skok`]],
    make: e => new Rt(e)
}, {
    id: `hidden`,
    name: `Nađi sebe`,
    emoji: `🕵️`,
    team: !1,
    min: 2,
    limit: 90,
    color: `#9be08a`,
    desc: `Svi izgledaju isto! Otkrij koji si ti, obiđi 5 statua i udari prave igrače. Tri promašaja i ispadaš.`,
    keys: [[Gn, `Hodaj neupadljivo`], [`👊`, `Udar`]],
    music: `tense`,
    make: e => new zt(e)
}, {
    id: `quiz`,
    name: `Trivia`,
    emoji: `🧠`,
    team: !1,
    min: 2,
    limit: 240,
    color: `#2e86ff`,
    desc: `Osam lakih pitanja iz opšteg znanja. Brži tačan odgovor donosi više poena.`,
    keys: [[`📱`, `Biraj odgovor na telefonu`]],
    music: `tense`,
    make: e => new Gt(e)
}, {
    id: `draw`,
    name: `Crtaj i pogađaj`,
    emoji: `🎨`,
    team: !1,
    min: 2,
    limit: 480,
    color: `#9b59ff`,
    desc: `Izaberi jednu od tri reči i crtaj preko celog telefona. Ostali pogađaju kucanjem.`,
    keys: [[`✏️`, `Crtaj`], [`⌨️`, `Pogađaj`]],
    music: `tense`,
    make: e => new Jt(e)
}, {
    id: `liar`,
    name: `Ko laže?`,
    emoji: `🎭`,
    team: !1,
    min: 3,
    limit: 400,
    color: `#c0396b`,
    desc: `Svi znaju tajnu reč osim jednog. Svako naglas kaže po jednu reč, pa se glasa.`,
    keys: [[`🤫`, `Pogledaj tajno`], [`🗳️`, `Glasaj`]],
    music: `tense`,
    make: e => new Yt(e)
}, {
    id: 'inkLiar',
    name: 'Impostor 2',
    emoji: '🕵️',
    min: 3,
    team: false,
    color: '#7841bc',
    startOnPlay: true,
    limit: 300,
    desc: 'Svi osim impostora znaju reč. Redom dopunite isti crtež, svako po 8 sekundi. Potom glasajte za impostora. Tri runde!',
    keys: [['✏️', 'Dodaj mali deo'], ['🗳️', 'Glasaj']],
    make: env => new DrawingImpostor(env)
}, {
    id: `timer`,
    name: `Tajmer`,
    emoji: `⏱️`,
    team: !1,
    min: 2,
    limit: 240,
    color: `#ff8a5c`,
    desc: `Sat krene pa nestane. Zaustavi ga što bliže zadatom vremenu!`,
    keys: [[`🔴`, `Stop`]],
    music: `off`,
    make: e => new dn(e)
}, {
    id: `guard`,
    name: `Čuvari kruga`,
    emoji: `🏓`,
    team: !1,
    min: 2,
    limit: 150,
    color: `#3aafa9`,
    desc: `Tvoj štit sam klizi. Dodirom menjaš smer i braniš svoj deo kruga.`,
    keys: [[`↔️`, `Promeni smer`]],
    make: e => new hn(e)
}, {
    id: `snakes`,
    name: `Zmijice`,
    emoji: `🐍`,
    team: !1,
    min: 2,
    limit: 150,
    color: `#6ab04c`,
    desc: `Zmija ide sama i ostavlja trag. Ne udari ni u šta! Tri runde.`,
    keys: [[`⟲`, `Skreći levo`], [`⟳`, `Skreći desno`]],
    make: e => new gn(e)
}, {
    id: `runner`,
    name: `Trkači`,
    emoji: `🏃`,
    team: !1,
    min: 2,
    limit: 100,
    color: `#4bc3ff`,
    desc: `Preskači prepreke! Crveno traži dupli skok, a ispod ljubičastog ne skači.`,
    keys: [[`🦘`, `Skok, još jednom za dupli`]],
    make: e => new _n(e)
}, {
    id: `splash`,
    name: `Bojenje`,
    emoji: `🖌️`,
    team: !1,
    min: 2,
    limit: 50,
    color: `#ff7ad9`,
    desc: `Oboji što više poda. Možeš i preko tuđe boje!`,
    keys: [[`🔄`, `Pusti: okrećeš se`], [`🟢`, `Drži: ideš pravo`]],
    make: e => new Sn(e)
}, {
    id: `aim`,
    name: `Meta`,
    emoji: `🎯`,
    team: !1,
    min: 2,
    limit: 50,
    color: `#e9a23b`,
    desc: `Nišan šeta sam. Pritisni kad je na sredini! Imaš 8 hitaca.`,
    keys: [[`🔴`, `Pucaj`]],
    music: `tense`,
    make: e => new Tn(e)
}, {
    id: `tower`,
    name: `Kula`,
    emoji: `🧱`,
    team: !1,
    min: 2,
    limit: 60,
    color: `#4361ee`,
    desc: `Spuštaj blokove tačno jedan na drugi. Višak se odseca!`,
    keys: [[`⬇️`, `Spusti blok`]],
    make: e => new Dn(e)
}, {
    id: `war`,
    name: `Rat baza`,
    emoji: `🏰`,
    team: !0,
    min: 2,
    limit: 120,
    color: `#b6e07a`,
    desc: `Uništite protivničku bazu i pokupite pojačanja pre protivnika!`,
    keys: [[Gn, `Kretanje`], [`🔫`, `Nišani pa pusti`], [`💣`, `Nišani pa pusti`]],
    make: e => new Pn(e)
}, {
    id: `flag`,
    name: `Ukradi zastavu`,
    emoji: `🚩`,
    team: !0,
    min: 2,
    limit: 120,
    color: `#f3d8a0`,
    desc: `Donesite protivničku zastavu u svoju bazu. Udarcem izbijate zastavu. Igra se do 3.`,
    keys: [[Gn, `Trči`], [`👊`, `Udar u zaletu`]],
    make: e => new Fn(e)
}, {
    id: `ball`,
    name: `Ludi fudbal`,
    emoji: `⚽`,
    team: !0,
    min: 2,
    limit: 120,
    color: `#58c96b`,
    desc: `Fudbal sa pojačanjima. Igra se do 5 golova.`,
    keys: [[Gn, `Kretanje`], [`⚽`, `Šut`], [`💨`, `Sprint`]],
    make: e => new Vn(e)
}, {
    id: `tug`,
    name: `Nadvlačenje konopca`,
    emoji: `🪢`,
    team: !0,
    min: 2,
    limit: 75,
    color: `#6fd0ff`,
    desc: `Pritisnite u ritmu, kad se krugovi spoje. Ko samo lupa, odmaže timu! Do dve pobede.`,
    keys: [[`🔴`, `Vuci u ritmu`]],
    make: e => new Hn(e)
}, {
    id: `crew`,
    name: `Posada broda`,
    emoji: `🚀`,
    team: !0,
    min: 2,
    limit: 130,
    color: `#7b5cd6`,
    desc: `Jedan vozi, drugi puca, treći popravlja. Uloge se menjaju na 25 sekundi! Igra se do 3.`,
    keys: [[`🕹️`, `Pilot`], [`🔫`, `Topdžija`], [`🔧`, `Mehaničar: tapkaj`]],
    make: e => new Wn(e)
}], Kn = class {
    constructor(e=600) {
        b(this, `buf`, void 0),
        b(this, `i`, 0),
        b(this, `n`, 0),
        this.buf = new Float64Array(e)
    }
    push(e) {
        this.buf[this.i] = e,
        this.i = (this.i + 1) % this.buf.length,
        this.n < this.buf.length && this.n++
    }
    stats() {
        if (!this.n)
            return {
                avg: 0,
                p95: 0,
                p99: 0,
                max: 0
            };
        let e = Array.from(this.buf.subarray(0, this.n)).sort( (e, t) => e - t)
          , t = t => e[Math.min(e.length - 1, Math.floor(t * e.length))];
        return {
            avg: e.reduce( (e, t) => e + t, 0) / e.length,
            p95: t(.95),
            p99: t(.99),
            max: e[e.length - 1]
        }
    }
}
, Jn = class {
    constructor(code, key) {
        this.epoch = le(8);
        this.known = new Set();
        this.sock = new ce(() => `${S}/room/${code}?role=host&key=${key}`);
        this.sock.onmsg = ({t, id, d, ids}) => {
            if (t === 'peers') {
                this.known = new Set(ids);
                this.onpeers(ids);
            } else if (t === 'leave') {
                this.known.delete(id);
                this.onleave(id);
            } else if (t === 'm') {
                this.known.add(id);
                if (Array.isArray(d)) this.oninput(id, d);
                else if (d.t === 'pi') this.send(id, { t: 'po', ts: d.ts });
                else this.onmsg(id, d);
            }
        };
    }
    send(to, d) {
        return this.sock.send({ to, d });
    }
    close() {
        this.sock.close();
    }
}
, Yn = () => ({
    wins: 0,
    last: 0,
    teamWins: 0,
    kills: 0,
    deaths: 0,
    best: 0
}), Xn = class {
    rate() {
        this.pps = this.pk - this.pk0,
        this.pk0 = this.pk
    }
    constructor(e, t) {
        b(this, `id`, void 0),
        b(this, `name`, void 0),
        b(this, `color`, 0),
        b(this, `avatar`, 0),
        b(this, `score`, 0),
        b(this, `team`, 0),
        b(this, `ready`, !1),
        b(this, `kicked`, !1),
        b(this, `on`, !1),
        b(this, `awayT`, 0),
        b(this, `stats`, Yn()),
        b(this, `x`, 0),
        b(this, `y`, 0),
        b(this, `held`, 0),
        b(this, `rtt`, 0),
        b(this, `rttMax`, 0),
        b(this, `bot`, !1),
        b(this, `pk`, 0),
        b(this, `pps`, 0),
        b(this, `pk0`, 0),
        b(this, `dropped`, 0),
        b(this, `tm`, null),
        b(this, `forceRelay`, !1),
        b(this, `aim`, [{
            x: 0,
            y: 0
        }, {
            x: 0,
            y: 0
        }]),
        b(this, `gen`, 0),
        b(this, `view`, null),
        b(this, `q`, [0, 0]),
        b(this, `seen`, null),
        b(this, `sid`, -1),
        b(this, `seq`, -1),
        b(this, `lastPkt`, 0),
        b(this, `send`, () => {}
        ),
        b(this, `stat`, ``),
        b(this, `bt`, 0),
        b(this, `ans`, 0),
        this.id = e,
        this.name = t
    }
    get col() {
        return de[this.color]
    }
    get tcol() {
        return C[this.team]
    }
    setView(e) {
        let t = this.view && JSON.stringify(this.view) === JSON.stringify(e);
        this.view = e,
        e.v !== `pad` && (this.stat = this.lastHud = ``),
        t && e.v !== `choice` && e.v !== `text` && e.v !== `draw` || (this.gen = (this.gen + 1) % 1e5,
        this.zero(),
        this.send({
            t: `view`,
            gen: this.gen,
            view: e
        }))
    }
    resend() {
        this.view && this.send({
            t: `view`,
            gen: this.gen,
            view: this.view
        }),
        this.stat && this.send({
            t: `st`,
            s: this.stat
        })
        if (this.lastHud) this.send({ t: 'hud', s: this.lastHud });
    }
    hud(e) {
        if (this.lastHud === e) return;
        this.lastHud = e;
        this.send({
            t: `hud`,
            s: e
        })
    }
    status(e) {
        e !== this.stat && (this.stat = e,
        this.send({
            t: `st`,
            s: e
        }))
    }
    fx(e, t=``) {
        this.send({
            t: `fx`,
            k: e,
            s: t
        })
    }
    buzz(e=60) {
        this.send({
            t: `buzz`,
            ms: e
        })
    }
    zero() {
        this.x = this.y = this.held = 0,
        this.q = [0, 0],
        this.aim = [{
            x: 0,
            y: 0
        }, {
            x: 0,
            y: 0
        }]
    }
    newSession() {
        this.zero(),
        this.sid = -1,
        this.seq = -1,
        this.seen = null
    }
    clearPresses() {
        this.q[0] = this.q[1] = 0
    }
    pressed(e) {
        return this.q[e] > 0
    }
    presses(e) {
        return this.q[e]
    }
    holding(e) {
        return !!(this.held & 1 << e)
    }
    packet(e) {
        if (!e.every(Number.isFinite) || e.length < 9)
            return;
        let[t,n,r,i,a,o,s,c,l] = e;
        if (n !== this.sid && (this.sid = n,
        this.seq = -1,
        this.seen = null),
        r <= this.seq)
            return;
        this.seq = r,
        this.pk++,
        this.lastPkt = performance.now(),
        this.rtt = u(l, 0, 600),
        e.length >= 14 && (this.rttMax = u(e[13], 0, 9999));
        let d = [s, c];
        if (this.seen || (this.seen = d),
        t === this.gen) {
            this.x = u(i, -1, 1),
            this.y = u(a, -1, 1);
            let t = Math.hypot(this.x, this.y);
            t > 1 && (this.x /= t,
            this.y /= t),
            this.held = o,
            e.length >= 13 && (this.aim = [0, 1].map(t => {
                let n = u(e[9 + t * 2], -1, 1)
                  , r = u(e[10 + t * 2], -1, 1)
                  , i = Math.max(1, Math.hypot(n, r));
                return {
                    x: n / i,
                    y: r / i
                }
            }
            ));
            for (let e = 0; e < 2; e++) {
                let t = d[e] - this.seen[e];
                t > 0 && (this.q[e] += Math.min(t, 8))
            }
        }
        this.seen = d
    }
    idle(e) {
        return e - this.lastPkt
    }
    stale(e) {
        !this.bot && e - this.lastPkt > 1500 && (this.x || this.y || this.held) && (this.x = this.y = this.held = 0)
    }
    think(e, t) {
        if (this.bt -= e,
        this.bt < 0) {
            this.bt = y(.2, .9);
            let e = y(0, 6.28)
              , t = Math.random() < .15 ? 0 : 1;
            this.x = Math.cos(e) * t,
            this.y = Math.sin(e) * t,
            this.held = o(4),
            this.aim = [0, 1].map( () => ({
                x: y(-.7, .7),
                y: y(-.7, .7)
            }))
        }
        for (let t = 0; t < 2; t++)
            Math.random() < e * 2.2 && this.q[t]++;
        let n = this.view;
        n && this.ans !== this.gen && Math.random() < e * .6 && (n.v === `ready` && (t({
            t: `act`,
            a: `ready`
        }),
        this.ans = this.gen),
        n.v === `choice` && (t({
            t: `act`,
            gen: this.gen,
            a: `choice`,
            i: o(n.opts.length)
        }),
        this.ans = this.gen),
        n.v === `text` && G?.phase === 'd' && G.art.ops.length && qt - G.pt > 9 + this.color && t({
            t: `act`,
            gen: this.gen,
            a: `text`,
            s: G.word
        }))
    }
}
, Zn = document.getElementById(`stage`), Qn = document.getElementById(`ui`), $n = document.getElementById(`cv`), I = $n.getContext(`2d`, {alpha: false}), er = document.getElementById(`net`), tr = !1, rr = `vi_room`, ir = [10, 7, 5, 3, 2, 1, 1, 1], L = `home`, R = 0, z = null, ar = ``, or = ``, B = [], V = ``, sr = `vi_off`, cr = e => Array.isArray(e) ? e.filter(e => F.some(t => t.id === e)) : [], H = {
    len: 5,
    sound: !0,
    off: cr(re.get(`local`, sr))
}, lr = [], U = 0, ur = [], W, G = null, K = [], dr = !1, fr = ``, pr = 0, mr = 0, hr = new Map, gr = ``, _r = [], vr = null, q = new _t, yr = new Set, J = {
    on: tr,
    show: !0,
    speed: 1,
    freeze: !1,
    step: 0,
    force: ``,
    fps: 60,
    tickMs: 0,
    lag: 0,
    jit: 0,
    loss: 0
}, br = [];
const display = document.getElementById('display');
const practice = document.getElementById('practice');
const controller = document.getElementById('controller');
const pauseButton = document.getElementById('pause-game');
const breakPanel = document.getElementById('break');
let paused = false;
function roster() {
    const list = document.getElementById('roster');
    list.replaceChildren();
    if (testing) return;
    for (const player of B) {
        const button = document.createElement('button');
        button.className = 'remove-player';
        button.style.backgroundColor = player.col;
        button.textContent = `${player.id === V ? '👑 ' : ''}${player.name}  ✕`;
        button.setAttribute('aria-label', `Izbaci ${player.name}`);
        button.onclick = () => removePlayer(player, true);
        list.append(button);
    }
}
function pauseGame(value) {
    if (value === paused || (value && !Rr() && L !== 'board')) return;
    paused = value;
    pauseButton.hidden = value || !(Rr() || L === 'board');
    breakPanel.hidden = !value;
    Qn.inert = value;
    document.getElementById('retry').disabled = value;
    document.getElementById('stop-game').textContent = testing ? 'Izbor igara' : 'Završi partiju';
    if (paused) {
        document.getElementById('break-note').textContent = '';
        roster();
        D.set(false);
        document.getElementById('resume-game').focus();
    } else {
        D.set(H.sound);
        si = performance.now();
        ci = 0;
        if (testing) controller.focus();
    }
    for (const player of B) {
        player.zero();
        player.send({ t: 'paused', value });
    }
}
pauseButton.onclick = () => pauseGame(true);
document.getElementById('resume-game').onclick = () => pauseGame(false);
document.getElementById('stop-game').onclick = () => {
    if (testing) return location.assign('/test');
    pauseGame(false);
    Z('lobby');
};
let testSize = 4;
new Kn,
new Kn,
new Kn,
new Kn(200);
function Y(e) {
    J.on && (br.push(`${new Date().toLocaleTimeString(`sr-RS`)}  ${e}`),
    br.length > 150 && br.shift())
}
function xr() {
    const width = display.clientWidth, height = display.clientHeight;
    const n = Math.min(width / m, height / 900);
    Zn.style.transform = `translate(${(width - m * n) / 2}px,${(height - 900 * n) / 2}px) scale(${n})`;
    let r = Math.min(2, n * (devicePixelRatio || 1));
    $n.width = Math.round(m * r),
    $n.height = Math.round(900 * r)
}
addEventListener(`resize`, xr),
xr();
var Sr = (e, t=`ok`, n=90) => `<img src="${ye(e.col, e.avatar, t)}" width="${n}" height="${n}" alt="">`
  , X = () => B.filter(e => e.on)
  , Cr = () => lr.length
  , wr = () => {
    let e = F.filter(e => !H.off.includes(e.id));
    return e.length ? e : F
}
  , Tr = () => F.map(e => ({
    id: e.id,
    name: e.name,
    emoji: e.emoji,
    team: e.team,
    min: e.min
}));
function Er(e) {
    e = [...new Set(cr(e))],
    e.length >= F.length || (H.off = e,
    re.set(`local`, sr, e))
}
function Dr(e) {
    Er(H.off.includes(e) ? H.off.filter(t => t !== e) : [...H.off, e]),
    D.play(`tap`),
    Q(),
    Or()
}
const returning = new Map();
const nameKey = name => name.normalize('NFC').toLowerCase();
function nameTaken(name, id) {
    return [...B, ...returning.values()].some(p => p.id !== id && nameKey(p.name) === nameKey(name));
}
function Or() {
    kr()
}
function kr() {
    if (testing) return;
    if (!ar)
        return re.set(`session`, rr, null);
    let e = ![`home`, `lobby`].includes(L);
    re.set(`session`, rr, {
        code: ar,
        key: or,
        hostId: V,
        settings: H,
        plan: lr,
        idx: U,
        usedGames: ur,
        inMatch: e,
        fin: L === `podium`,
        mid: [`wheel`, `intro`, `count`, `play`, `pick`].includes(L),
        players: [...B, ...returning.values()].filter(e => !e.bot).map(e => ({
            id: e.id,
            name: e.name,
            color: e.color,
            avatar: e.avatar,
            score: e.score,
            stats: e.stats
        }))
    })
}
function Ar(e, t) {
    if (ar && ar !== e) returning.clear();
    ar = e,
    or = t,
    z?.close(),
    z = new Jn(ar,or),
    z.sock.onstate = e => {
        er.textContent = e ? `` : `⚠ Povezivanje sa serverom…`,
        er.className = e ? `` : `show`
        if (e && testing && controller.getAttribute('src') !== `/play.html?s=${ar}&test=1`) {
            controller.src = `/play.html?s=${ar}&test=1`;
        }
    }
    ,
    z.sock.onfatal = e => {
        if (e === 4009) {
            Ar(jr(), le());
            for (let e of B)
                e.bot || Mr(e, !1);
            L === `home` || L === `lobby` ? Z(`lobby`) : L === `podium` ? gi() : (Gr(`Nova soba – uđite ponovo kodom ` + ar),
            dr = !0,
            Q()),
            Y(`Kod je zauzet, nova soba ${ar}`)
        } else
            er.textContent = e === 4e3 ? `Ova soba je otvorena u drugom prozoru.` : `Soba je zauzeta. Osveži stranicu.`,
            er.className = `show`
    }
    ,
    z.onmsg = Fr,
    z.oninput = (e, t) => {
        let n = B.find(t => t.id === e);
        if (!n) return;
        if (!n.on) Mr(n, true);
        n.packet(t);
        // Consume cumulative presses during pause so they can't fire on resume.
        if (paused) n.zero();
    }
    ,
    z.onleave = e => {
        let t = B.find(t => t.id === e);
        if (t) removePlayer(t);
    }
    ,
    z.onpeers = e => {
        for (let t of B)
            if (!t.bot && !e.includes(t.id)) removePlayer(t);
    }
    ,
    z.sock.open(),
    Or()
}
var jr = () => Array.from({
    length: 4
}, () => v([...`ABCDEFGHJKLMNPRSTUVZ`])).join(``);
function Mr(e, t) {
    e.on !== t && (e.on = t,
    Y(`${e.name} ${t ? `ponovo povezan` : `izgubio vezu`}`),
    e.awayT = 0,
    t || e.zero(),
    Q())
}
function Nr(e) {
    e.bot || (e.send = t => z?.send(e.id, t))
}
function Pr(e, t) {
    let n = B.filter(e => e !== t).map(e => e.color);
    return n.includes(e) ? de.map( (e, t) => t).find(e => !n.includes(e)) ?? e : e
}
function Fr(e, t) {
    let n = B.find(t => t.id === e);
    if (t.t === `hello`) {
        if (t.b && t.b !== 0x1a266564f07)
            return t.b < 0x1a266564f07 ? z.send(e, {
                t: `old`
            }) : (Ir(),
            z.send(e, {
                t: `hostold`
            }));
        let r = String(t.name || ``).replace(/\s+/g, ` `).trim().slice(0, 12) || `Igrač`;
        const saved = returning.get(e);
        if (saved) r = saved.name;
        if ((!n || t.edit) && nameTaken(r, e)) return z.send(e, { t: 'taken' });
        if (n)
            L === `lobby` && t.edit && (n.name = r,
            n.color = Pr(u(t.color | 0, 0, de.length - 1), n),
            n.avatar = fe(t.avatar));
        else {
            if (B.length >= capacity) {
                let t = B.find(e => e.bot && !K.includes(e)) || B.find(e => !e.on && !K.includes(e) && (L === `lobby` || e.awayT > 60));
                if (!t)
                    return z.send(e, {
                        t: `full`
                    });
                Lr(t)
            }
            n = saved ?? new Xn(e,r);
            returning.delete(e);
            n.color = Pr(saved?.color ?? u(t.color | 0, 0, de.length - 1)),
            n.avatar = saved?.avatar ?? fe(t.avatar),
            B.push(n),
            Nr(n),
            D.play(`join`),
            Y(`Ušao: ${r}`)
        }
        if (L === 'podium') {
            _r = Kr();
            gi();
        }
        t.fresh && n.newSession(),
        n.on = !0,
        n.awayT = 0,
        n.send({
            t: `welcome`,
            epoch: z.epoch,
            color: n.color,
            name: n.name,
            avatar: n.avatar
        }),
        n.view || (n.view = {
            v: `wait`,
            title: `Samo trenutak…`
        }),
        B.some(e => e.id === V) || (V = n.id),
        Rr() && !K.includes(n) && n.setView({
            v: `wait`,
            title: `Igra je u toku`,
            sub: `Ulaziš od sledeće igre!`,
            emoji: `👀`
        }),
        Q(),
        n.resend(),
        Or()
        n.send({ t: 'paused', value: paused });
        if (paused) roster();
        if (L === 'play' && n.view.v === 'draw' && G.art) replayInk(n, G.art);
        if (testing && L === 'lobby' && B.length === 1) {
            for (let i = 1; i < testSize; i++) Di();
            Vr();
        }
    } else
        n ? (n.on || Mr(n, !0),
        t.t === `bye` ? removePlayer(n) : t.t === `act` && zr(n, t)) : z.send(e, {
            t: `who`
        })
}
function Ir() {
    er.textContent = `🔄 Izašla je nova verzija igre. Pritisni F5 – soba i poeni ostaju.`,
    er.className = `show`,
    Y(`Telefon ima noviju verziju – osveži glavni ekran`)
}
function Lr(e) {
    B = B.filter(t => t !== e),
    V === e.id && (V = X().find(player => !player.bot)?.id || ``)
}
function removePlayer(player, kicked = false) {
    if (!B.includes(player)) return;
    if (kicked) player.send({ t: 'kicked' });
    player.on = false;
    player.zero();
    Lr(player);
    if (!testing && !kicked && !player.bot) {
        player.view = null;
        player.stat = player.lastHud = '';
        returning.set(player.id, player);
    }
    hr.delete(player);
    if (L === 'board' && gr.includes(player.name)) gr = 'Rezultati';
    if (K.includes(player) && Rr() && L !== 'end') {
        // The mini-games own fixed arrays of actors, teams and roles. Rebuild only
        // this round rather than letting a removed character influence its outcome.
        ur.pop();
        if (X().length < W.min) {
            if (paused) pauseGame(false);
            Gr(`Za nastavak je potrebno ${W.min} igrača`);
        } else {
            Z('pick', W);
            if (paused) document.getElementById('break-note').textContent = 'Ova igra kreće ispočetka. Dosadašnji poeni ostaju.';
        }
    } else {
        if (L === 'podium') {
            _r = Kr();
            gi();
        }
        Q();
        Or();
    }
    if (paused) roster();
}
var Rr = () => [`pick`, `wheel`, `intro`, `count`, `play`, `end`].includes(L);
function zr(e, t) {
    if (paused) return;
    let n = e.id === V;
    if ([`choice`, `text`, `draw`, `clear`, `undo`, `fill`, `answer`, `route`, `clock`].includes(t.a))
        L === `play` && G && K.includes(e) && t.gen === e.gen && Wr( () => G.act(e, t));
    else if (t.a === `ready`)
        L === `intro` && K.includes(e) && (e.ready = !0,
        e.setView({
            v: `wait`,
            title: `Spreman/na!`,
            sub: `Čekamo ostale…`,
            emoji: `👍`
        }),
        D.play(`tap`));
    else if (n) {
        if (t.a === `set` && L === `lobby`) {
            let e = t.s || {};
            H = {
                ...H,
                len: lengths.includes(e.len) ? e.len : H.len,
                sound: typeof e.sound === 'boolean' ? e.sound : H.sound
            },
            Array.isArray(e.off) && Er(e.off),
            D.set(H.sound),
            D.play(`tap`),
            Q(),
            Or()
        }
        if (t.a === 'toggle' && L === 'lobby' && F.some(game => game.id === t.id)) Dr(t.id);
        if (t.a === 'bot' && L === 'lobby') Di();
        if (t.a === `start` && L === `lobby` && X().length >= 2 && Vr(),
        t.a === `kick` && [`lobby`, `board`].includes(L)) {
            let n = B[t.i];
            if (n && n !== e && n.name === t.n) removePlayer(n, true);
        }
        if (t.a === `crown` && [`lobby`, `board`].includes(L)) {
            let e = B[t.i];
            e?.on && !e.bot && e.name === t.n && (V = e.id,
            Q(),
            Or())
        }
        t.a === `sound` && (H.sound = !H.sound,
        D.set(H.sound)),
        L === `board` && t.a === `next` && t.k === U && Br(),
        t.a === `reset` && [`board`, `podium`].includes(L) && (X().length >= 2 ? Vr() : Z(`lobby`)),
        t.a === `main` && [`board`, `podium`].includes(L) && Z(`lobby`)
    }
}
function Br() {
    if (U >= Cr())
        return Z(`podium`);
    if (X().length < 2) return;
    if (!remainingGames().length) {
        lr.length = U;
        return Z('podium');
    }
    dr = !1;
    Z('pick')
}
function allowedGames() {
    const count = X().length;
    return wr().filter(game => game.min <= count);
}
function remainingGames() {
    return allowedGames().filter(game => !ur.includes(game.id));
}
function Vr() {
    const pool = allowedGames();
    if (!pool.length) {
        Z('lobby');
        return;
    }
    for (let e of [...B, ...returning.values()])
        e.score = 0,
        e.stats = Yn();
    const count = Math.min(H.len, pool.length);
    const teamCount = count === 1 ? Number(v(pool).team) : Math.floor(count / 2);
    lr = l(Array.from({ length: count }, (_, i) => i < teamCount)),
    U = 0,
    ur = [],
    dr = !1,
    Z(`pick`)
}
function Hr() {
    const pool = remainingGames();
    const fresh = pool.filter(game => !yr.has(game.id));
    const choices = fresh.length ? fresh : pool;
    const preferred = choices.filter(game => game.team === lr[U]);
    return v(preferred.length ? preferred : choices);
}
function Z(e, replay) {
    if (paused && ['home', 'lobby', 'podium'].includes(e)) pauseGame(false);
    pauseButton.hidden = paused || ['home', 'lobby', 'podium'].includes(e);
    if (L = e,
    R = 0,
    Qn.className = e,
    pr = 0,
    e === `lobby`) {
        dr = false;
        G = null,
        K = [],
        lr = [],
        U = 0,
        q.clear();
        for (let e of [...B, ...returning.values()])
            e.score = 0,
            e.team = 0;
        B = B.filter(e => e.on || e.awayT < 60),
        D.music(`menu`)
    }
    if (e === `pick`) {
        K = X();
        for (let e of K)
            e.ready = !1,
            e.clearPresses();
        G = null,
        q.clear(),
        W = replay ?? Hr(),
        ur.push(W.id),
        yr.add(W.id),
        wr().every(e => yr.has(e.id)) && yr.clear(),
        ti(),
        D.music(`menu`),
        Ur(`Biramo igru…`, `🎲`)
        if (testing || replay) {
            if (W.team) Jr();
            for (const player of K) player.ready = player.bot;
            return Z('intro');
        }
    }
    if (e === `wheel` && Jr(),
    e === `intro`)
        for (let e of K)
            e.setView({
                v: `ready`,
                game: W.id,
                title: W.name,
                emoji: W.emoji,
                desc: W.desc,
                team: W.team ? te[e.team] : void 0,
                tint: W.team ? e.tcol : e.col
            });
    if (!(e === `count` && (mr = 4,
    D.music(`off`),
    fr = ``,
    !Wr( () => {
        G = W.make({
            ps: K,
            fx: q
        }),
        G.limit = W.id === 'draw' ? Math.max(W.limit, K.length * (12 + qt + 4)) : W.limit;
        for (let e of K)
            e.setView({
                v: `wait`,
                title: `Pripremi se!`,
                sub: `Gledaj u glavni ekran`,
                emoji: `👀`
            });
        W.startOnPlay || [`quiz`, `draw`, `liar`].includes(W.id) || G.start()
    }
    )))) {
        if (e === `play`) {
            for (let e of K)
                e.clearPresses();
            D.music(W.music || `play`),
            (W.startOnPlay || [`quiz`, `draw`, `liar`].includes(W.id)) && Wr( () => G.start())
        }
        if (e === `end`) {
            D.music(`off`),
            D.play(`win`);
            for (let e of K)
                e.setView({
                    v: `wait`,
                    title: `Kraj!`,
                    emoji: `🏁`
                })
        }
        e === `board` && (D.music(`menu`),
        qr()),
        e === `podium` && (D.music(`menu`),
        D.play(`win`),
        _r = Kr(),
        dr = !1),
        Y(`→ ${e}${[`pick`, `intro`, `play`].includes(e) && W ? ` (${W.name})` : ``}`),
        gi(),
        Q(),
        Or()
    }
}
function Ur(e, t) {
    for (let n of B)
        n.setView({
            v: `wait`,
            title: e,
            emoji: t
        })
}
function Wr(e) {
    try {
        return e(),
        !0
    } catch (e) {
        return console.error(`GREŠKA U IGRI`, W?.id, e),
        Y(`GREŠKA (${W?.id}): ${e}`),
        Gr(`Igra je prekinuta zbog greške – bez poena.`),
        !1
    }
}
function Gr(e) {
    fr = e,
    Z(`board`)
}
var Kr = () => [...B].sort( (e, t) => t.score - e.score);
function qr() {
    if (hr = new Map,
    fr || !G) {
        gr = fr || `Nastavljamo gde smo stali!`,
        fr = ``,
        G = null,
        K = [];
        return
    }
    let e = U === Cr() - 1 ? 2 : 1
      , t = G
      , n = [];
    if (W.team) {
        let r = t.winner();
        gr = r < 0 ? `Nerešeno!` : `Pobedili su ${te[r]}!`;
        for (let t of K) {
            let n = (r < 0 ? 5 : t.team === r ? 8 : 2) * e;
            hr.set(t, n),
            t.team === r && (t.stats.teamWins++,
            t.stats.wins++)
        }
        r >= 0 && (n = K.filter(e => e.team !== r))
    } else {
        let r = [...K].sort( (e, n) => t.sc.get(n) - t.sc.get(e))
          , i = r.every(e => t.sc.get(e) === t.sc.get(r[0]));
        for (let n of K) {
            let a = r.filter(e => t.sc.get(e) > t.sc.get(n)).length;
            hr.set(n, (i ? 4 : ir[a]) * e),
            !i && a === 0 && n.stats.wins++
        }
        let a = t.sc.get(r[r.length - 1]);
        i || (n = r.filter(e => t.sc.get(e) === a));
        for (let e of n)
            e.stats.last++;
        let o = r.filter(e => t.sc.get(e) === t.sc.get(r[0]));
        gr = i ? `Svi isto!` : `${o.map(e => e.name).join(` i `)} ${o.length > 1 ? `dele pobedu!` : `pobeđuje!`}`
    }
    for (const player of hr.keys()) {
        if (!B.includes(player)) {
            if (returning.has(player.id)) player.score += hr.get(player);
            if (gr.includes(player.name)) gr = 'Rezultati';
            hr.delete(player);
        }
    }
    for (let[e,t] of hr)
        e.score += t;
    {
        let e = Math.max(...hr.values());
        for (let[t,r] of hr)
            r === e && !n.includes(t) && gr !== `Svi isto!` && gr !== `Nerešeno!` ? t.fx(`win`, `POBEDA!`) : n.includes(t) && t.fx(`sad`, `Sledeći put!`)
    }
    Y(`Kraj igre: ${gr}`),
    U++,
    G = null,
    K = [],
    q.clear(),
    q.confetti(60)
}
function Jr() {
    let e = l(K)
      , t = Math.ceil(e.length / 2)
      , n = o(2);
    vr = {
        order: e,
        sizes: n ? [e.length - t, t] : [t, e.length - t],
        i: 0,
        a: Math.random() * f,
        from: 0,
        to: 0,
        t: -1,
        hold: .6,
        first: n,
        done: []
    },
    vr.order.forEach( (e, t) => {
        e.team = (t + n) % 2
    }
    ),
    Ur(`Točak bira timove!`, `🎡`)
}
function Yr(e) {
    let t = vr
      , n = K.filter(e => !t.done.includes(e));
    if (t.i >= t.order.length) {
        t.hold -= e,
        t.hold <= 0 && Z(`intro`);
        return
    }
    if (t.t < 0) {
        if (t.hold -= e,
        t.hold > 0)
            return;
        let r = t.order[t.i]
          , i = n.length
          , a = n.indexOf(r)
          , o = -Math.PI / 2 - (a + .5 + (Math.random() - .5) * .6) / i * f;
        t.from = t.a;
        let s = o;
        for (; s < t.a + f * (i > 1 ? 3 : 0); )
            s += f;
        t.to = i > 1 ? s : t.a,
        t.t = i > 1 ? 0 : 1
    }
    let r = t.a;
    if (t.t = Math.min(1, t.t + e / 2.1),
    t.a = t.from + (t.to - t.from) * (1 - (1 - t.t) ** 3),
    Math.floor(r / (f / Math.max(2, n.length * 2))) !== Math.floor(t.a / (f / Math.max(2, n.length * 2))) && D.play(`spin`),
    t.t >= 1) {
        let e = t.order[t.i];
        t.done.push(e),
        t.i++,
        t.t = -1,
        t.hold = t.i >= t.order.length ? 2.6 : .55,
        D.play(`good`),
        q.burst(800, 170, e.tcol, 24, 420, 12, 1),
        e.buzz(150),
        e.setView({
            v: `wait`,
            title: `Ti si ${e.team ? `PLAVI` : `CRVENI`} tim!`,
            emoji: e.team ? `🔵` : `🔴`
        })
    }
}
function Xr() {
    let t = vr
      , n = K.filter(e => !t.done.includes(e));
    e(I, `${W.emoji} ${W.name}: timovi`, 800, 58, 54, `#ffd93d`);
    for (let n of [0, 1]) {
        let r = n ? 1150 : 40;
        I.fillStyle = C[n],
        I.beginPath(),
        I.roundRect(r, 130, 410, 720, 40),
        I.fill(),
        I.lineWidth = 8,
        I.strokeStyle = w,
        I.stroke(),
        e(I, te[n], r + 205, 190, 58),
        t.done.filter(e => e.team === n).forEach( (t, n) => {
            g(I, r + 105, 300 + n * 165, 52, t.col, t.avatar, {
                mood: `happy`
            }),
            e(I, t.name, r + 180, 300 + n * 165, 40, `#fff`, {
                align: `left`,
                max: 215
            })
        }
        )
    }
    if (t.i >= t.order.length && t.sizes[0] !== t.sizes[1]) {
        let n = t.sizes[0] < t.sizes[1] ? 0 : 1;
        e(I, `BONUS manjem timu 💪`, n ? 1355 : 245, 800, 34, `#ffd93d`, {
            max: 390
        })
    }
    I.save(),
    I.translate(800, 490),
    _(I, 0, 12, 306, `rgba(0,0,0,.25)`),
    _(I, 0, 0, 308, `#ffd93d`, 8),
    I.rotate(t.a),
    n.length || _(I, 0, 0, 290, `#8d7bd8`, 6),
    n.forEach( (t, r) => {
        let i = r / n.length * f
          , a = (r + 1) / n.length * f;
        I.beginPath(),
        I.moveTo(0, 0),
        I.arc(0, 0, 290, i, a),
        I.closePath(),
        I.fillStyle = t.col,
        I.fill(),
        I.lineWidth = 5,
        I.strokeStyle = w,
        I.stroke(),
        I.save(),
        I.rotate((i + a) / 2),
        e(I, t.name, 179.8, 0, 36, `#fff`, {
            max: 190
        }),
        I.restore()
    }
    ),
    I.restore(),
    _(I, 800, 490, 44, `#fff`, 8),
    e(I, n.length ? `?` : `✔`, 800, 494, 52, `#ffd93d`),
    I.beginPath(),
    I.moveTo(765, 150),
    I.lineTo(835, 150),
    I.lineTo(800, 225),
    I.closePath(),
    I.fillStyle = `#ff4757`,
    I.fill(),
    I.lineWidth = 7,
    I.strokeStyle = w,
    I.lineJoin = `round`,
    I.stroke()
}
var Zr = []
  , Qr = 0
  , $r = 0
  , ei = F;
function ti() {
    ei = wr().includes(W) ? wr() : F;
    let e = ei.indexOf(W);
    Zr = Array.from({
        length: 18
    }, () => o(ei.length)),
    Zr.push(e),
    Qr = 0,
    $r = 0
}
var ni = 0;
function ri(e) {
    if (paused) return;
    R += e;
    let t = performance.now();
    if (ni += e,
    ni >= 1) {
        ni = 0;
        for (let e of B)
            e.rate()
    }
    for (let n of B) {
        n.stale(t);
        if (n.bot) n.think(e, e => zr(n, e));
        if (!n.on) n.awayT += e;
    }
    let n = B.find(e => e.id === V);
    if ((!n || !n.on && n.awayT > 12 || n.bot && X().some(e => !e.bot)) && X().some(e => e.id !== V) && (V = X().find(e => !e.bot)?.id || X()[0].id,
    Q(),
    Or()),
    [`intro`, `count`, `play`, `wheel`, `pick`].includes(L) && (pr = K.filter(e => e.on).length < 2 ? pr + e : 0,
    pr > 15))
        return Gr(`Premalo igrača – igra je prekinuta, bez poena.`);
    if (L === `pick`)
        $r -= e,
        $r <= 0 && Qr < Zr.length ? (bi(Zr[Qr], Qr === Zr.length - 1),
        Qr++,
        $r = Qr >= Zr.length ? 2 : .06 + .3 * (Qr / Zr.length) ** 2.5,
        D.play(Qr >= Zr.length ? `good` : `spin`)) : $r <= 0 && Z(W.team ? `wheel` : `intro`);
    else if (L === `wheel`)
        Yr(e);
    else if (L === `intro`)
        Si(),
        (R > 20 || R > 1.5 && K.every(e => e.ready || !e.on)) && Z(`count`);
    else if (L === `count`) {
        let e = 3 - Math.floor(R / .85);
        e !== mr && e > 0 && (mr = e,
        D.play(`count`)),
        R > 2.55 && (D.play(`go`),
        Z(`play`))
    } else
        L === `play` && G ? Wr( () => {
            let t = G;
            t.t += e,
            t.update(e);
            for (let e of K)
                e.clearPresses();
            !t.over && t.t >= t.limit && t.timeUp(),
            t.over && Z(`end`)
        }
        ) : L === `end` ? R > 2.6 && Z(`board`) : L === `board` ? (!dr && X().length >= 2 ? R > 25 && Br() : R > 1 && (R = Math.min(R, 24)),
        Ci()) : L === `podium` && Math.random() < e * 2 && q.confetti(20);
    q.update(e)
}
function ii(e) {
    _e(I, `#5b43b8`, `#5640ae`, 100),
    I.globalAlpha = .9;
    for (let t = 0; t < 8; t++) {
        let n = (t * 233 + e * 22) % 1900 - 150
          , r = 120 + t * 317 % 720;
        I.globalAlpha = .18,
        g(I, n, r + Math.sin(e * 2 + t) * 14, 46, de[t % 6], t % 8, {
            walk: e * 6 + t,
            face: 0,
            noShadow: !0
        })
    }
    I.globalAlpha = 1
}
function ai(t) {
    let n = $n.width / m;
    if (I.setTransform(n, 0, 0, $n.height / 900, 0, 0),
    I.save(),
    q.shakeV > .5 && I.translate((Math.random() - .5) * q.shakeV, (Math.random() - .5) * q.shakeV),
    G && [`count`, `play`, `end`].includes(L)) {
        if (Wr( () => G?.draw(I)),
        !G) {
            I.restore();
            return
        }
        if (q.draw(I),
        !G.hideTimer && L !== `end`) {
            let t = Math.max(0, Math.ceil(G.limit - G.t));
            I.fillStyle = t <= 10 ? `#ff4757` : `rgba(36,26,69,.85)`,
            I.beginPath(),
            I.roundRect(740, 8, 120, 54, 27),
            I.fill(),
            e(I, `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`, 800, 37, 36, `#fff`, {
                w: 0
            })
        }
        if (L === `count`) {
            I.fillStyle = `rgba(36,26,69,.45)`,
            I.fillRect(0, 0, m, 900);
            let t = 3 - Math.floor(R / .85)
              , n = 1 - R % .85 / .85;
            e(I, t > 0 ? String(t) : `KRENI!`, 800, 450, 200 + 120 * n, `#ffd93d`)
        }
        if (L === `play` && R < .7 && !G.hideTimer && (I.globalAlpha = 1 - R / .7,
        e(I, `KRENI!`, 800, 100, 58 + R * 28, `#8dff9a`),
        I.globalAlpha = 1),
        L === `end`) {
            let t = Math.min(1, R * 4);
            if (I.fillStyle = `rgba(36,26,69,${.5 * t})`,
            I.fillRect(0, 0, m, 900),
            e(I, `KRAJ!`, 800, 420, 200 * t, `#ffd93d`),
            W.team) {
                let n = G.winner();
                e(I, n < 0 ? `Nerešeno` : te[n] + ` pobeđuju!`, 800, 590, 80 * t, n < 0 ? `#fff` : C[n])
            }
        }
    } else
        ii(t),
        L === `wheel` && vr && Xr(),
        L === `podium` && oi(t),
        q.draw(I);
    I.restore()
}
function oi(t) {
    let n = _r
      , i = [[800, 330], [440, 250], [1160, 190]];
    e(I, `POBEDNIK VEČERI`, 800, 60, 60, `#ffd93d`),
    n.slice(0, 3).forEach( (n, a) => {
        let[o,s] = i[a]
          , c = u(R * 1.4 - (2 - a) * .9, 0, 1)
          , l = 780 - s * c;
        I.fillStyle = [`#ffd93d`, `#d5dbe8`, `#e0a06a`][a],
        I.beginPath(),
        I.roundRect(o - 155, l, 310, 900 - l, 24),
        I.fill(),
        I.lineWidth = 8,
        I.strokeStyle = w,
        I.stroke(),
        e(I, String(a + 1), o, l + 70, 90),
        c > .9 && (g(I, o, l - 78 - (a ? 0 : Math.abs(Math.sin(t * 5)) * 24), a ? 66 : 82, n.col, n.avatar, {
            mood: `happy`
        }),
        e(I, n.name, o, l - (a ? 200 : 260), 44),
        e(I, `${n.score} poena`, o, l + 145, 40, r(`#ffffff`, 0)))
    }
    )
}
const step = 1 / 60;
let si = performance.now(), ci = step / 2, li = 0;
let sampleAt = si, renders = 0, steps = 0;
let fpsText = 'Merenje…';
function ui(now) {
    requestAnimationFrame(ui);
    if (paused) {
        sampleAt = si = now;
        renders = steps = 0;
        return;
    }
    // The TV clock never depends on phone packets or monitor refresh rate.
    ci += Math.min(.1, Math.max(0, now - si) / 1000);
    si = now;
    while (ci >= step) {
        ci -= step;
        li += step;
        ri(step);
        steps++;
    }
    ai(li);
    renders++;
    const elapsed = now - sampleAt;
    if (elapsed >= 1000) {
        fpsText = `${Math.round(1000 * renders / elapsed)} FPS · ${Math.round(1000 * steps / elapsed)} Hz`;
        if (testing) document.getElementById('fps').textContent = fpsText;
        sampleAt = now;
        renders = steps = 0;
    }
}
var di = () => B.map( (e, t) => ({
    i: t,
    name: e.name,
    color: e.color,
    avatar: e.avatar,
    on: e.on,
    bot: e.bot,
    host: e.id === V
}));
function Q() {
    let e = di();
    for (let t of B) {
        let n = t.id === V;
        if (L === `lobby` && t.setView({
            v: `lobby`,
            host: n,
            settings: { ...H, off: [...H.off] },
            count: Math.min(H.len, allowedGames().length),
            players: e,
            games: Tr()
        }),
        L === `board`) {
            let r = Kr().indexOf(t)
              , i = hr.get(t);
            t.setView({
                v: `board`,
                host: n,
                title: i == null ? `Pauza između igara` : `+${i} poena`,
                sub: `${r + 1}. mesto · ${t.score} ukupno`,
                emoji: r === 0 ? `👑` : i == null ? `👀` : `⭐`,
                players: e,
                canNext: X().length >= 2,
                last: U >= Cr(),
                k: U
            })
        }
        if (L === `podium`) {
            let e = _r.indexOf(t);
            t.setView({
                v: `podium`,
                host: n,
                title: e === 0 ? `POBEDA!` : `${e + 1}. mesto`,
                sub: `${t.score} poena`
            })
        }
    }
    (L === `lobby` || L === `board`) && gi()
}
var fi = ``
  , pi = ``;
const mi = () => `${location.origin}/play.html?s=${ar}`;
async function hi() {
    let e = mi();
    if (e === fi)
        return;
    fi = e,
    pi = await nt.toDataURL(e, {
        width: 520,
        margin: 1,
        color: {
            dark: w,
            light: `#ffffff`
        }
    });
    let t = document.getElementById(`qr`);
    t && (t.src = pi)
}
function testCatalog() {
    Qn.innerHTML = `<section class="gpanel lab">
      <h2>Probaj jednu od ${F.length} igara</h2>
      <div class="grid">${F.map(game => `<button class="gc" data-test="${game.id}" style="--c:${game.color}">
        <span>${game.emoji}</span><b>${game.name}</b><i>${game.team ? 'TIMSKA' : 'SOLO'} · ${game.min}+</i>
      </button>`).join('')}</div>
      <div class="gbar"><a class="btn alt" href="/">← Početak</a>
        <b>Ti i botovi:</b>${[2, 4, 6, 8].map(n => `<button class="btn ${testSize === n ? 'on' : 'alt'}" data-size="${n}">${n}</button>`).join('')}
        <b>Izaberi igru za probu</b>
      </div></section>`;
    for (const button of Qn.querySelectorAll('[data-size]')) button.onclick = () => {
        testSize = Number(button.dataset.size);
        testCatalog();
    };
    for (const button of Qn.querySelectorAll('[data-test]')) {
        const game = F.find(g => g.id === button.dataset.test);
        button.disabled = game.min > testSize;
        button.onclick = () => {
            Ti();
            H = { ...H, len: 1, off: F.filter(g => g !== game).map(g => g.id) };
            practice.hidden = false;
            xr();
            Ar(jr(), le());
            Z('lobby');
        };
    }
}
document.getElementById('retry').onclick = () => {
    if (testing && X().length >= 2) {
        Vr();
        controller.focus();
    }
};
function gi() {
    if (testing && L === 'home') return testCatalog();
    if (testing && L === 'lobby') {
        Qn.innerHTML = '<div class="home"><h1>Povezivanje kontrolera…</h1></div>';
        return;
    }
    if (L === `home`)
        Qn.innerHTML = `<div class="home"><h1 class="logo">STUDENJAK<br>1G IGRE</h1><p>Okupi ekipu pred ekranom. Svaki telefon je džojstik!</p><button id="mk" class="btn big">NAPRAVI SOBU</button><a class="btn alt" href="/play.html">PRIDRUŽI SE TELEFONOM</a><button id="gsel" class="btn alt">🎲 IZBOR IGARA (${wr().length}/${F.length})</button><a href="/test" class="btn blue lab-link">🎮 TEST IGARA</a></div>`,
        document.getElementById(`gsel`).onclick = () => {
            Ti(),
            _i = !0,
            gi()
        }
        ,
        document.getElementById(`mk`).onclick = () => {
            Ti();
            document.documentElement.requestFullscreen?.().catch(error => console.warn('Ceo ekran:', error));
            Ar(jr(), le());
            Z(`lobby`);
        }
        ;
    else if (L === `lobby`) {
        hi();
        let e = mi().replace(/^https?:\/\//, ``).split(`?`)[0]
          , t = B.find(e => e.id === V);
        const local = ['localhost', '127.0.0.1'].includes(location.hostname);
        const count = Math.min(H.len, allowedGames().length);
        Qn.innerHTML = `<div class="lobby"><div class="left card"><a href="${mi()}" target="_blank" rel="noopener" title="Otvori kontroler na računaru"><img id="qr" src="${pi}" width="400" height="400" alt="QR kod sobe"></a><div class="codel">KOD SOBE</div><div class="code">${ar}</div><div class="url">${local ? 'Klikni QR za probu na računaru.<br>Za telefone pokreni Pokreni.cmd.' : be(e)}</div></div>
    <div class="right"><h1 class="logo sm">STUDENJAK 1G IGRE</h1><div class="slots">${Array.from({
            length: capacity
        }, (e, t) => {
            let n = B[t];
            return n ? `<div class="slot" style="background:${n.col};opacity:${n.on ? 1 : .45}">${Sr(n, `happy`, 130)}<b>${n.id === V ? `👑 ` : ``}${be(n.name)}</b><button class="kick" data-seat="${t}" aria-label="Izbaci ${be(n.name)}">✕</button></div>` : `<div class="slot empty"><span>+</span><b>Skeniraj QR</b></div>`
        }
        ).join(``)}</div>
    <div class="sets"><b>Broj igara</b>${lengths.map(len => `<button class="gsel" data-length="${len}" aria-pressed="${H.len === len}">${len}</button>`).join('')}
      <button id="gsel" class="gsel">🎲 Igre: ${wr().length}/${F.length}</button><button id="sound" class="gsel" aria-label="Zvuk">${H.sound ? `🔊` : `🔇`}</button></div>
    <div class="sets"><button class="gsel" id="bot" ${B.length >= capacity ? 'disabled' : ''}>+ Bot</button>
      <button class="gsel" id="start" ${!count ? 'disabled' : ''}>POČNI${count ? ` · ${count}` : ''}</button>
      <button class="gsel" id="home">Početak</button></div>
    <div class="hint">${X().length < 2 ? `Potrebna su bar 2 igrača…` : !count ? 'Dodaj igrača ili uključi drugu igru.' : `👑 ${be(t?.name || `TV`)} · ${X().length}/${capacity} igrača`}</div></div></div>`,
        document.getElementById(`gsel`).onclick = () => {
            _i = !0,
            gi()
        }
        for (const btn of Qn.querySelectorAll('[data-seat]')) {
            const player = B[Number(btn.dataset.seat)];
            btn.onclick = () => removePlayer(player, true);
        }
        for (const btn of Qn.querySelectorAll('[data-length]')) btn.onclick = () => {
            H.len = Number(btn.dataset.length);
            Q();
            Or();
        };
        document.getElementById('sound').onclick = () => {
            H.sound = !H.sound;
            D.set(H.sound);
            Q();
            Or();
        };
        document.getElementById('bot').onclick = Di;
        document.getElementById('start').onclick = Vr;
        document.getElementById('home').onclick = () => {
            for (const player of B) player.send({ t: 'closed' });
            z.close();
            ar = V = '';
            B = [];
            returning.clear();
            Z('home');
        };
    } else if (L === `pick`)
        Qn.innerHTML = `<div class="pick"><h2>Igra ${U + 1} od ${Cr()}${U === Cr() - 1 ? ` · FINALE: DUPLI POENI!` : ``}</h2><div class="grid">${ei.map( (e, t) => `<div class="gc" id="g${t}" style="--c:${e.color}"><span>${e.emoji}</span><b>${e.name}</b><i>${e.team ? `TIMSKA` : `SOLO`}</i></div>`).join(``)}</div></div>`;
    else if (L === `intro`)
        Qn.innerHTML = `<div class="intro"><div class="card" style="--c:${W.color}"><div class="ie">${W.emoji}</div><h1>${W.name}</h1><p>${W.desc}</p><div class="keys">${W.keys.map(e => `<div><span>${e[0]}</span>${e[1]}</div>`).join(``)}</div></div><div class="rdy" id="rdy"></div><div class="hint" id="it"></div></div>`,
        xi = ``;
    else if (L === `board`) {
        let e = Kr()
          , t = Math.max(1, ...e.map(e => e.score))
          , n = B.find(e => e.id === V);
        Qn.innerHTML = `<div class="board"><h1>${be(gr)}</h1><div class="rows">${e.map( (e, n) => `<div class="row" style="opacity:${e.on ? 1 : .5}"><b class="n">${n + 1}.</b>${Sr(e, n ? `ok` : `happy`, 84)}<div class="bw"><div class="bb" style="width:${18 + 82 * e.score / t}%;background:${e.col}">${be(e.name)}</div></div><b class="g">${hr.has(e) ? `+` + hr.get(e) : ``}</b><b class="s">${e.score}</b></div>`).join(``)}</div><div class="foot">${U >= Cr() ? `Kraj partije!` : `Odigrano ${U} od ${Cr()}`} · <span id="bt"></span></div><button class="btn alt" id="advance">${U >= Cr() ? 'Podijum' : 'Sledeća igra'} →</button></div>`,
        document.getElementById('advance').onclick = Br,
        Ci()
    } else if (L === `podium`) {
        let e = yi()
          , t = _r.slice(3);
        Qn.innerHTML = `<div class="podium"><div class="titles">${e.map(e => `<div><b>${e[0]}</b>${be(e[1])}</div>`).join(``)}</div>${t.length ? `<div class="rest">${t.map( (e, t) => `<div>${t + 4}. ${be(e.name)} <b>${e.score}</b></div>`).join(``)}</div>` : ``}</div>`
    } else
        Qn.innerHTML = ``;
    if (!testing && L === 'podium') {
        const back = document.createElement('button');
        back.className = 'btn alt back-lobby';
        back.textContent = 'U sobu';
        back.onclick = () => Z('lobby');
        Qn.append(back);
    }
    _i && (L === `home` || L === `lobby`) ? vi() : _i = !1
}
var _i = !1;
function vi() {
    let e = wr().length
      , t = document.createElement(`div`);
    t.className = `gpanel`,
    t.innerHTML = `<h2>Izaberi igre · uključeno ${e} od ${F.length}</h2><div class="grid">${F.map(e => `<button class="gc sel${H.off.includes(e.id) ? ` off` : ``}" data-id="${e.id}" style="--c:${e.color}"><span>${e.emoji}</span><b>${e.name}</b><i>${e.team ? `TIMSKA` : `SOLO`}${e.min > 2 ? ` · ${e.min}+` : ``}</i></button>`).join(``)}</div><div class="gbar"><button class="btn alt" data-all="1">SVE ✅</button><button class="btn alt" data-all="s">SAMO SOLO</button><button class="btn alt" data-all="t">SAMO TIMSKE</button><button class="btn big" data-done="1">GOTOVO ✔</button></div>`,
    t.onclick = e => {
        let t = e.target.closest(`button`);
        if (t) {
            if (t.dataset.id)
                Dr(t.dataset.id);
            else if (t.dataset.all) {
                let e = t.dataset.all;
                Er(e === `1` ? [] : F.filter(t => e === `s` ? t.team : !t.team).map(e => e.id)),
                D.play(`tap`),
                Q(),
                Or()
            } else
                t.dataset.done && (_i = !1);
            gi()
        }
    }
    ,
    Qn.append(t)
}
function yi() {
    let e = []
      , t = (t, n) => {
        let r = [...B].sort( (e, t) => n(t) - n(e))[0];
        r && n(r) > 0 && e.push([t, r.name])
    }
    ;
    return t(`🔪 Strah i trepet`, e => e.stats.kills),
    t(`🎯 Meta večeri`, e => e.stats.deaths),
    t(`🤝 Duša tima`, e => e.stats.teamWins),
    t(`⚡ Najbrži prst`, e => e.stats.best ? 1 / e.stats.best : 0),
    t(`🥄 Baksuz večeri`, e => e.stats.last),
    e.slice(0, 5)
}
function bi(e, t) {
    document.querySelectorAll(`.gc.on`).forEach(e => e.classList.remove(`on`));
    let n = document.getElementById(`g` + e);
    n?.classList.add(`on`),
    t && (n?.classList.add(`win`),
    q.confetti(50))
}
var xi = ``;
function Si() {
    let e = K.map(e => `${e.ready}${e.on}`).join()
      , t = document.getElementById(`it`);
    if (t) {
        let e = `Počinje za ${Math.max(0, Math.ceil(20 - R))}`;
        t.textContent !== e && (t.textContent = e)
    }
    if (e === xi)
        return;
    xi = e;
    let n = document.getElementById(`rdy`);
    n && (n.innerHTML = K.map(e => `<div style="background:${W.team ? e.tcol : e.col};opacity:${e.on ? 1 : .4}">${Sr(e, e.ready ? `happy` : `ok`, 70)}<b>${e.ready ? `✔ ` : ``}${be(e.name)}</b></div>`).join(``))
}
function Ci() {
    let e = document.getElementById(`bt`);
    if (!e)
        return;
    let t = dr ? `⏸ PAUZA` : X().length < 2 ? `Čekamo bar 2 igrača…` : `${U >= Cr() ? `Podijum` : `Sledeća igra`} za ${Math.max(0, Math.ceil(25 - R))}`;
    e.textContent !== t && (e.textContent = t)
}
async function wi() {
    try {
        await navigator.wakeLock?.request(`screen`)
    } catch {}
}
function Ti() {
    D.unlock(),
    D.set(!paused && H.sound),
    wi()
}
controller.addEventListener('load', () => {
    if (!testing) return;
    controller.contentWindow.addEventListener('keydown', event => {
        if (event.code === 'KeyP' && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey &&
            !event.target.matches('input, textarea')) pauseGame(!paused);
    });
});
addEventListener(`pointerdown`, Ti),
addEventListener(`keydown`, e => {
    if (e.key === 'Escape' && _i) {
        _i = false;
        gi();
        return;
    }
    if (e.code === 'KeyP' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) {
        pauseGame(!paused);
        return;
    }
    if (paused) return;
    Ti(),
    (e.key === `n` || e.key === `N`) && ji(),
    e.key !== `b` && e.key !== `B` || e.repeat || (e.shiftKey ? Oi() : Di()),
    (e.key === `f` || e.key === `F`) && (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch( () => {}
    ))
}
),
document.addEventListener(`visibilitychange`, () => {
    if (!document.hidden) {
        sampleAt = si = performance.now();
        steps = renders = 0;
        wi();
    }
}
),
addEventListener(`beforeunload`, e => {
    !testing && Rr() && (e.preventDefault(),
    e.returnValue = ``)
}
);
var $ = !testing && re.get(`session`, rr);
$?.code ? (H = {
    ...H,
    ...$.settings,
    off: cr($.settings?.off ?? H.off)
},
V = $.hostId,
lr = $.plan,
U = $.idx,
ur = $.usedGames,
$.players.forEach(e => {
    let t = new Xn(e.id,e.name);
    t.color = e.color,
    t.avatar = e.avatar,
    t.score = e.score,
    t.stats = e.stats,
    returning.set(t.id, t)
}
),
Ar($.code, $.key),
$.inMatch ? $.fin ? Z(`podium`) : ($.mid && ur.pop(),
fr = `Nastavljamo gde smo stali!`,
Z(`board`),
dr = !0,
Q()) : Z(`lobby`)) : Z(`home`);
var Ei = [`Bot Ana`, `Bot Marko`, `Bot Mina`, `Bot Luka`, `Bot Sara`, `Bot Pera`, `Bot Una`, `Bot Jovan`];
function Di() {
    if (L !== 'lobby' || !ar || B.length >= capacity)
        return Y(`Nema sobe ili je soba puna`);
    let e = Ei.find(e => !nameTaken(e)) || `Bot`
      , t = new Xn(`bot` + le(6),e);
    t.bot = !0,
    t.on = !0,
    t.color = Pr(o(de.length)),
    t.avatar = o(14) + 16 * o(5),
    B.push(t),
    Y(`Dodat bot ${e}`),
    D.play(`join`),
    Q(),
    Or()
}
function Oi() {
    let e = [...B].reverse().find(e => e.bot && !K.includes(e));
    e ? (Lr(e),
    Y(`Uklonjen bot ${e.name}`),
    Q(),
    Or()) : Y(`Nema bota van igre`)
}
var ki = null, Ai;
function ji() {
    if (ki) {
        ki.remove(),
        ki = null,
        clearInterval(Ai);
        return
    }
    ki = document.createElement(`div`),
    ki.id = `netstat`,
    document.body.append(ki);
    let e = () => {
        let e = performance.now()
          , t = B.filter(e => e.on && !e.bot)
          , i = B.filter(e => e.bot).length;
        ki.innerHTML = `<b>${fpsText}</b> · Lokalno · 📱 ${t.length} · 🤖 ${i}` + t.map(t => {
            let n = t.idle(e)
              , r = Math.round(t.rtt);
            return `<div><i style="background:${t.col}"></i>${be(t.name)} · ${r} ms · ${t.pps}/s${n > 1500 && t.view?.v === `pad` ? ` · tišina ${(n / 1e3).toFixed(1)} s` : ``}</div>`
        }
        ).join(``)
    }
    ;
    e(),
    Ai = setInterval(e, 500)
}
document.fonts?.load(`800 40px "Baloo 2"`, `AšČ`).catch( () => {}
),
requestAnimationFrame(ui);
