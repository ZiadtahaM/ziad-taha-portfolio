(async () => {
  (function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload")) return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]')) n(i);
    new MutationObserver((i) => {
      for (const r of i) if (r.type === "childList") for (const a of r.addedNodes) a.tagName === "LINK" && a.rel === "modulepreload" && n(a);
    }).observe(document, {
      childList: true,
      subtree: true
    });
    function t(i) {
      const r = {};
      return i.integrity && (r.integrity = i.integrity), i.referrerPolicy && (r.referrerPolicy = i.referrerPolicy), i.crossOrigin === "use-credentials" ? r.credentials = "include" : i.crossOrigin === "anonymous" ? r.credentials = "omit" : r.credentials = "same-origin", r;
    }
    function n(i) {
      if (i.ep) return;
      i.ep = true;
      const r = t(i);
      fetch(i.href, r);
    }
  })();
  const Da = "168", Si = {
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2
  }, Mi = {
    ROTATE: 0,
    PAN: 1,
    DOLLY_PAN: 2,
    DOLLY_ROTATE: 3
  }, Il = 0, oo = 1, Ul = 2, Fc = 1, Nl = 2, fn = 3, xn = 0, Ct = 1, Jt = 2, Un = 0, Ei = 1, co = 2, lo = 3, ho = 4, Ol = 5, Yn = 100, Fl = 101, Bl = 102, kl = 103, zl = 104, Hl = 200, Vl = 201, Gl = 202, Wl = 203, jr = 204, Zr = 205, Xl = 206, ql = 207, Yl = 208, Kl = 209, jl = 210, Zl = 211, $l = 212, Jl = 213, Ql = 214, eh = 0, th = 1, nh = 2, Ys = 3, ih = 4, sh = 5, rh = 6, ah = 7, Bc = 0, oh = 1, ch = 2, Nn = 0, lh = 1, hh = 2, uh = 3, dh = 4, fh = 5, ph = 6, mh = 7, uo = "attached", gh = "detached", kc = 300, Ri = 301, Ci = 302, $r = 303, Jr = 304, nr = 306, Pi = 1e3, Ln = 1001, Ks = 1002, wt = 1003, zc = 1004, $i = 1005, Nt = 1006, zs = 1007, mn = 1008, vn = 1009, Hc = 1010, Vc = 1011, ns = 1012, Ia = 1013, $n = 1014, Yt = 1015, as = 1016, Ua = 1017, Na = 1018, Li = 1020, Gc = 35902, Wc = 1021, Xc = 1022, kt = 1023, qc = 1024, Yc = 1025, Ti = 1026, Di = 1027, Oa = 1028, Fa = 1029, Kc = 1030, Ba = 1031, ka = 1033, Hs = 33776, Vs = 33777, Gs = 33778, Ws = 33779, Qr = 35840, ea = 35841, ta = 35842, na = 35843, ia = 36196, sa = 37492, ra = 37496, aa = 37808, oa = 37809, ca = 37810, la = 37811, ha = 37812, ua = 37813, da = 37814, fa = 37815, pa = 37816, ma = 37817, ga = 37818, _a = 37819, xa = 37820, va = 37821, Xs = 36492, Ma = 36494, ya = 36495, jc = 36283, Sa = 36284, Ea = 36285, Ta = 36286, is = 2300, ss = 2301, dr = 2302, fo = 2400, po = 2401, mo = 2402, _h = 2500, xh = 0, Zc = 1, ba = 2, vh = 3200, Mh = 3201, $c = 0, yh = 1, Pn = "", vt = "srgb", gt = "srgb-linear", za = "display-p3", ir = "display-p3-linear", js = "linear", Qe = "srgb", Zs = "rec709", $s = "p3", ni = 7680, go = 519, Sh = 512, Eh = 513, Th = 514, Jc = 515, bh = 516, Ah = 517, wh = 518, Rh = 519, Aa = 35044, _o = "300 es", gn = 2e3, Js = 2001;
  class Qn {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      const n = this._listeners;
      n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
    }
    hasEventListener(e, t) {
      if (this._listeners === void 0) return false;
      const n = this._listeners;
      return n[e] !== void 0 && n[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      if (this._listeners === void 0) return;
      const i = this._listeners[e];
      if (i !== void 0) {
        const r = i.indexOf(t);
        r !== -1 && i.splice(r, 1);
      }
    }
    dispatchEvent(e) {
      if (this._listeners === void 0) return;
      const n = this._listeners[e.type];
      if (n !== void 0) {
        e.target = this;
        const i = n.slice(0);
        for (let r = 0, a = i.length; r < a; r++) i[r].call(this, e);
        e.target = null;
      }
    }
  }
  const St = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "0a",
    "0b",
    "0c",
    "0d",
    "0e",
    "0f",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "1a",
    "1b",
    "1c",
    "1d",
    "1e",
    "1f",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "2a",
    "2b",
    "2c",
    "2d",
    "2e",
    "2f",
    "30",
    "31",
    "32",
    "33",
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "3a",
    "3b",
    "3c",
    "3d",
    "3e",
    "3f",
    "40",
    "41",
    "42",
    "43",
    "44",
    "45",
    "46",
    "47",
    "48",
    "49",
    "4a",
    "4b",
    "4c",
    "4d",
    "4e",
    "4f",
    "50",
    "51",
    "52",
    "53",
    "54",
    "55",
    "56",
    "57",
    "58",
    "59",
    "5a",
    "5b",
    "5c",
    "5d",
    "5e",
    "5f",
    "60",
    "61",
    "62",
    "63",
    "64",
    "65",
    "66",
    "67",
    "68",
    "69",
    "6a",
    "6b",
    "6c",
    "6d",
    "6e",
    "6f",
    "70",
    "71",
    "72",
    "73",
    "74",
    "75",
    "76",
    "77",
    "78",
    "79",
    "7a",
    "7b",
    "7c",
    "7d",
    "7e",
    "7f",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "88",
    "89",
    "8a",
    "8b",
    "8c",
    "8d",
    "8e",
    "8f",
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "9a",
    "9b",
    "9c",
    "9d",
    "9e",
    "9f",
    "a0",
    "a1",
    "a2",
    "a3",
    "a4",
    "a5",
    "a6",
    "a7",
    "a8",
    "a9",
    "aa",
    "ab",
    "ac",
    "ad",
    "ae",
    "af",
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "ba",
    "bb",
    "bc",
    "bd",
    "be",
    "bf",
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
    "ca",
    "cb",
    "cc",
    "cd",
    "ce",
    "cf",
    "d0",
    "d1",
    "d2",
    "d3",
    "d4",
    "d5",
    "d6",
    "d7",
    "d8",
    "d9",
    "da",
    "db",
    "dc",
    "dd",
    "de",
    "df",
    "e0",
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "ea",
    "eb",
    "ec",
    "ed",
    "ee",
    "ef",
    "f0",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "fa",
    "fb",
    "fc",
    "fd",
    "fe",
    "ff"
  ];
  let xo = 1234567;
  const Qi = Math.PI / 180, Ii = 180 / Math.PI;
  function Kt() {
    const s = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
    return (St[s & 255] + St[s >> 8 & 255] + St[s >> 16 & 255] + St[s >> 24 & 255] + "-" + St[e & 255] + St[e >> 8 & 255] + "-" + St[e >> 16 & 15 | 64] + St[e >> 24 & 255] + "-" + St[t & 63 | 128] + St[t >> 8 & 255] + "-" + St[t >> 16 & 255] + St[t >> 24 & 255] + St[n & 255] + St[n >> 8 & 255] + St[n >> 16 & 255] + St[n >> 24 & 255]).toLowerCase();
  }
  function Mt(s, e, t) {
    return Math.max(e, Math.min(t, s));
  }
  function Ha(s, e) {
    return (s % e + e) % e;
  }
  function Ch(s, e, t, n, i) {
    return n + (s - e) * (i - n) / (t - e);
  }
  function Ph(s, e, t) {
    return s !== e ? (t - s) / (e - s) : 0;
  }
  function es(s, e, t) {
    return (1 - t) * s + t * e;
  }
  function Lh(s, e, t, n) {
    return es(s, e, 1 - Math.exp(-t * n));
  }
  function Dh(s, e = 1) {
    return e - Math.abs(Ha(s, e * 2) - e);
  }
  function Ih(s, e, t) {
    return s <= e ? 0 : s >= t ? 1 : (s = (s - e) / (t - e), s * s * (3 - 2 * s));
  }
  function Uh(s, e, t) {
    return s <= e ? 0 : s >= t ? 1 : (s = (s - e) / (t - e), s * s * s * (s * (s * 6 - 15) + 10));
  }
  function Nh(s, e) {
    return s + Math.floor(Math.random() * (e - s + 1));
  }
  function Oh(s, e) {
    return s + Math.random() * (e - s);
  }
  function Fh(s) {
    return s * (0.5 - Math.random());
  }
  function Bh(s) {
    s !== void 0 && (xo = s);
    let e = xo += 1831565813;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  }
  function kh(s) {
    return s * Qi;
  }
  function zh(s) {
    return s * Ii;
  }
  function Hh(s) {
    return (s & s - 1) === 0 && s !== 0;
  }
  function Vh(s) {
    return Math.pow(2, Math.ceil(Math.log(s) / Math.LN2));
  }
  function Gh(s) {
    return Math.pow(2, Math.floor(Math.log(s) / Math.LN2));
  }
  function Wh(s, e, t, n, i) {
    const r = Math.cos, a = Math.sin, o = r(t / 2), c = a(t / 2), l = r((e + n) / 2), h = a((e + n) / 2), u = r((e - n) / 2), d = a((e - n) / 2), f = r((n - e) / 2), g = a((n - e) / 2);
    switch (i) {
      case "XYX":
        s.set(o * h, c * u, c * d, o * l);
        break;
      case "YZY":
        s.set(c * d, o * h, c * u, o * l);
        break;
      case "ZXZ":
        s.set(c * u, c * d, o * h, o * l);
        break;
      case "XZX":
        s.set(o * h, c * g, c * f, o * l);
        break;
      case "YXY":
        s.set(c * f, o * h, c * g, o * l);
        break;
      case "ZYZ":
        s.set(c * g, c * f, o * h, o * l);
        break;
      default:
        console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
    }
  }
  function qt(s, e) {
    switch (e.constructor) {
      case Float32Array:
        return s;
      case Uint32Array:
        return s / 4294967295;
      case Uint16Array:
        return s / 65535;
      case Uint8Array:
        return s / 255;
      case Int32Array:
        return Math.max(s / 2147483647, -1);
      case Int16Array:
        return Math.max(s / 32767, -1);
      case Int8Array:
        return Math.max(s / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Ye(s, e) {
    switch (e.constructor) {
      case Float32Array:
        return s;
      case Uint32Array:
        return Math.round(s * 4294967295);
      case Uint16Array:
        return Math.round(s * 65535);
      case Uint8Array:
        return Math.round(s * 255);
      case Int32Array:
        return Math.round(s * 2147483647);
      case Int16Array:
        return Math.round(s * 32767);
      case Int8Array:
        return Math.round(s * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  const Qc = {
    DEG2RAD: Qi,
    RAD2DEG: Ii,
    generateUUID: Kt,
    clamp: Mt,
    euclideanModulo: Ha,
    mapLinear: Ch,
    inverseLerp: Ph,
    lerp: es,
    damp: Lh,
    pingpong: Dh,
    smoothstep: Ih,
    smootherstep: Uh,
    randInt: Nh,
    randFloat: Oh,
    randFloatSpread: Fh,
    seededRandom: Bh,
    degToRad: kh,
    radToDeg: zh,
    isPowerOfTwo: Hh,
    ceilPowerOfTwo: Vh,
    floorPowerOfTwo: Gh,
    setQuaternionFromProperEuler: Wh,
    normalize: Ye,
    denormalize: qt
  };
  class Me {
    constructor(e = 0, t = 0) {
      Me.prototype.isVector2 = true, this.x = e, this.y = t;
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return this.x = e, this.y = t, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      const t = this.x, n = this.y, i = e.elements;
      return this.x = i[0] * t + i[3] * n + i[6], this.y = i[1] * t + i[4] * n + i[7], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
    }
    clamp(e, t) {
      return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this;
    }
    clampScalar(e, t) {
      return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this;
    }
    clampLength(e, t) {
      const n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      const t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      const n = this.dot(e) / t;
      return Math.acos(Mt(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      const t = this.x - e.x, n = this.y - e.y;
      return t * t + n * n;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this;
    }
    rotateAround(e, t) {
      const n = Math.cos(t), i = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
      return this.x = r * n - a * i + e.x, this.y = r * i + a * n + e.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  }
  class Ue {
    constructor(e, t, n, i, r, a, o, c, l) {
      Ue.prototype.isMatrix3 = true, this.elements = [
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ], e !== void 0 && this.set(e, t, n, i, r, a, o, c, l);
    }
    set(e, t, n, i, r, a, o, c, l) {
      const h = this.elements;
      return h[0] = e, h[1] = i, h[2] = o, h[3] = t, h[4] = r, h[5] = c, h[6] = n, h[7] = a, h[8] = l, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(e) {
      const t = this.elements, n = e.elements;
      return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
    }
    extractBasis(e, t, n) {
      return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(e) {
      const t = e.elements;
      return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      const n = e.elements, i = t.elements, r = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], h = n[4], u = n[7], d = n[2], f = n[5], g = n[8], _ = i[0], m = i[3], p = i[6], E = i[1], y = i[4], T = i[7], U = i[2], A = i[5], R = i[8];
      return r[0] = a * _ + o * E + c * U, r[3] = a * m + o * y + c * A, r[6] = a * p + o * T + c * R, r[1] = l * _ + h * E + u * U, r[4] = l * m + h * y + u * A, r[7] = l * p + h * T + u * R, r[2] = d * _ + f * E + g * U, r[5] = d * m + f * y + g * A, r[8] = d * p + f * T + g * R, this;
    }
    multiplyScalar(e) {
      const t = this.elements;
      return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
    }
    determinant() {
      const e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], o = e[5], c = e[6], l = e[7], h = e[8];
      return t * a * h - t * o * l - n * r * h + n * o * c + i * r * l - i * a * c;
    }
    invert() {
      const e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], o = e[5], c = e[6], l = e[7], h = e[8], u = h * a - o * l, d = o * c - h * r, f = l * r - a * c, g = t * u + n * d + i * f;
      if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const _ = 1 / g;
      return e[0] = u * _, e[1] = (i * l - h * n) * _, e[2] = (o * n - i * a) * _, e[3] = d * _, e[4] = (h * t - i * c) * _, e[5] = (i * r - o * t) * _, e[6] = f * _, e[7] = (n * c - l * t) * _, e[8] = (a * t - n * r) * _, this;
    }
    transpose() {
      let e;
      const t = this.elements;
      return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      const t = this.elements;
      return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
    }
    setUvTransform(e, t, n, i, r, a, o) {
      const c = Math.cos(r), l = Math.sin(r);
      return this.set(n * c, n * l, -n * (c * a + l * o) + a + e, -i * l, i * c, -i * (-l * a + c * o) + o + t, 0, 0, 1), this;
    }
    scale(e, t) {
      return this.premultiply(fr.makeScale(e, t)), this;
    }
    rotate(e) {
      return this.premultiply(fr.makeRotation(-e)), this;
    }
    translate(e, t) {
      return this.premultiply(fr.makeTranslation(e, t)), this;
    }
    makeTranslation(e, t) {
      return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
    }
    makeRotation(e) {
      const t = Math.cos(e), n = Math.sin(e);
      return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
    }
    makeScale(e, t) {
      return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
    }
    equals(e) {
      const t = this.elements, n = e.elements;
      for (let i = 0; i < 9; i++) if (t[i] !== n[i]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      const n = this.elements;
      return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  }
  const fr = new Ue();
  function el(s) {
    for (let e = s.length - 1; e >= 0; --e) if (s[e] >= 65535) return true;
    return false;
  }
  function rs(s) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", s);
  }
  function Xh() {
    const s = rs("canvas");
    return s.style.display = "block", s;
  }
  const vo = {};
  function bi(s) {
    s in vo || (vo[s] = true, console.warn(s));
  }
  function qh(s, e, t) {
    return new Promise(function(n, i) {
      function r() {
        switch (s.clientWaitSync(e, s.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case s.WAIT_FAILED:
            i();
            break;
          case s.TIMEOUT_EXPIRED:
            setTimeout(r, t);
            break;
          default:
            n();
        }
      }
      setTimeout(r, t);
    });
  }
  const Mo = new Ue().set(0.8224621, 0.177538, 0, 0.0331941, 0.9668058, 0, 0.0170827, 0.0723974, 0.9105199), yo = new Ue().set(1.2249401, -0.2249404, 0, -0.0420569, 1.0420571, 0, -0.0196376, -0.0786361, 1.0982735), Hi = {
    [gt]: {
      transfer: js,
      primaries: Zs,
      luminanceCoefficients: [
        0.2126,
        0.7152,
        0.0722
      ],
      toReference: (s) => s,
      fromReference: (s) => s
    },
    [vt]: {
      transfer: Qe,
      primaries: Zs,
      luminanceCoefficients: [
        0.2126,
        0.7152,
        0.0722
      ],
      toReference: (s) => s.convertSRGBToLinear(),
      fromReference: (s) => s.convertLinearToSRGB()
    },
    [ir]: {
      transfer: js,
      primaries: $s,
      luminanceCoefficients: [
        0.2289,
        0.6917,
        0.0793
      ],
      toReference: (s) => s.applyMatrix3(yo),
      fromReference: (s) => s.applyMatrix3(Mo)
    },
    [za]: {
      transfer: Qe,
      primaries: $s,
      luminanceCoefficients: [
        0.2289,
        0.6917,
        0.0793
      ],
      toReference: (s) => s.convertSRGBToLinear().applyMatrix3(yo),
      fromReference: (s) => s.applyMatrix3(Mo).convertLinearToSRGB()
    }
  }, Yh = /* @__PURE__ */ new Set([
    gt,
    ir
  ]), He = {
    enabled: true,
    _workingColorSpace: gt,
    get workingColorSpace() {
      return this._workingColorSpace;
    },
    set workingColorSpace(s) {
      if (!Yh.has(s)) throw new Error(`Unsupported working color space, "${s}".`);
      this._workingColorSpace = s;
    },
    convert: function(s, e, t) {
      if (this.enabled === false || e === t || !e || !t) return s;
      const n = Hi[e].toReference, i = Hi[t].fromReference;
      return i(n(s));
    },
    fromWorkingColorSpace: function(s, e) {
      return this.convert(s, this._workingColorSpace, e);
    },
    toWorkingColorSpace: function(s, e) {
      return this.convert(s, e, this._workingColorSpace);
    },
    getPrimaries: function(s) {
      return Hi[s].primaries;
    },
    getTransfer: function(s) {
      return s === Pn ? js : Hi[s].transfer;
    },
    getLuminanceCoefficients: function(s, e = this._workingColorSpace) {
      return s.fromArray(Hi[e].luminanceCoefficients);
    }
  };
  function Ai(s) {
    return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
  }
  function pr(s) {
    return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
  }
  let ii;
  class Kh {
    static getDataURL(e) {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
      let t;
      if (e instanceof HTMLCanvasElement) t = e;
      else {
        ii === void 0 && (ii = rs("canvas")), ii.width = e.width, ii.height = e.height;
        const n = ii.getContext("2d");
        e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), t = ii;
      }
      return t.width > 2048 || t.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), t.toDataURL("image/jpeg", 0.6)) : t.toDataURL("image/png");
    }
    static sRGBToLinear(e) {
      if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
        const t = rs("canvas");
        t.width = e.width, t.height = e.height;
        const n = t.getContext("2d");
        n.drawImage(e, 0, 0, e.width, e.height);
        const i = n.getImageData(0, 0, e.width, e.height), r = i.data;
        for (let a = 0; a < r.length; a++) r[a] = Ai(r[a] / 255) * 255;
        return n.putImageData(i, 0, 0), t;
      } else if (e.data) {
        const t = e.data.slice(0);
        for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Ai(t[n] / 255) * 255) : t[n] = Ai(t[n]);
        return {
          data: t,
          width: e.width,
          height: e.height
        };
      } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
    }
  }
  let jh = 0;
  class tl {
    constructor(e = null) {
      this.isSource = true, Object.defineProperty(this, "id", {
        value: jh++
      }), this.uuid = Kt(), this.data = e, this.dataReady = true, this.version = 0;
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    toJSON(e) {
      const t = e === void 0 || typeof e == "string";
      if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
      const n = {
        uuid: this.uuid,
        url: ""
      }, i = this.data;
      if (i !== null) {
        let r;
        if (Array.isArray(i)) {
          r = [];
          for (let a = 0, o = i.length; a < o; a++) i[a].isDataTexture ? r.push(mr(i[a].image)) : r.push(mr(i[a]));
        } else r = mr(i);
        n.url = r;
      }
      return t || (e.images[this.uuid] = n), n;
    }
  }
  function mr(s) {
    return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? Kh.getDataURL(s) : s.data ? {
      data: Array.from(s.data),
      width: s.width,
      height: s.height,
      type: s.data.constructor.name
    } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  let Zh = 0;
  class mt extends Qn {
    constructor(e = mt.DEFAULT_IMAGE, t = mt.DEFAULT_MAPPING, n = Ln, i = Ln, r = Nt, a = mn, o = kt, c = vn, l = mt.DEFAULT_ANISOTROPY, h = Pn) {
      super(), this.isTexture = true, Object.defineProperty(this, "id", {
        value: Zh++
      }), this.uuid = Kt(), this.name = "", this.source = new tl(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new Me(0, 0), this.repeat = new Me(1, 1), this.center = new Me(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ue(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
    }
    get image() {
      return this.source.data;
    }
    set image(e = null) {
      this.source.data = e;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
    }
    toJSON(e) {
      const t = e === void 0 || typeof e == "string";
      if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
      const n = {
        metadata: {
          version: 4.6,
          type: "Texture",
          generator: "Texture.toJSON"
        },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(e).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [
          this.repeat.x,
          this.repeat.y
        ],
        offset: [
          this.offset.x,
          this.offset.y
        ],
        center: [
          this.center.x,
          this.center.y
        ],
        rotation: this.rotation,
        wrap: [
          this.wrapS,
          this.wrapT
        ],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment
      };
      return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
    transformUv(e) {
      if (this.mapping !== kc) return e;
      if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
        case Pi:
          e.x = e.x - Math.floor(e.x);
          break;
        case Ln:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case Ks:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
      if (e.y < 0 || e.y > 1) switch (this.wrapT) {
        case Pi:
          e.y = e.y - Math.floor(e.y);
          break;
        case Ln:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case Ks:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
      return this.flipY && (e.y = 1 - e.y), e;
    }
    set needsUpdate(e) {
      e === true && (this.version++, this.source.needsUpdate = true);
    }
    set needsPMREMUpdate(e) {
      e === true && this.pmremVersion++;
    }
  }
  mt.DEFAULT_IMAGE = null;
  mt.DEFAULT_MAPPING = kc;
  mt.DEFAULT_ANISOTROPY = 1;
  class Je {
    constructor(e = 0, t = 0, n = 0, i = 1) {
      Je.prototype.isVector4 = true, this.x = e, this.y = t, this.z = n, this.w = i;
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, t, n, i) {
      return this.x = e, this.y = t, this.z = n, this.w = i, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this.w = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setW(e) {
      return this.w = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        case 3:
          this.w = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this.w += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
    }
    applyMatrix4(e) {
      const t = this.x, n = this.y, i = this.z, r = this.w, a = e.elements;
      return this.x = a[0] * t + a[4] * n + a[8] * i + a[12] * r, this.y = a[1] * t + a[5] * n + a[9] * i + a[13] * r, this.z = a[2] * t + a[6] * n + a[10] * i + a[14] * r, this.w = a[3] * t + a[7] * n + a[11] * i + a[15] * r, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      this.w = 2 * Math.acos(e.w);
      const t = Math.sqrt(1 - e.w * e.w);
      return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
    }
    setAxisAngleFromRotationMatrix(e) {
      let t, n, i, r;
      const c = e.elements, l = c[0], h = c[4], u = c[8], d = c[1], f = c[5], g = c[9], _ = c[2], m = c[6], p = c[10];
      if (Math.abs(h - d) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
        if (Math.abs(h + d) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(l + f + p - 3) < 0.1) return this.set(1, 0, 0, 0), this;
        t = Math.PI;
        const y = (l + 1) / 2, T = (f + 1) / 2, U = (p + 1) / 2, A = (h + d) / 4, R = (u + _) / 4, F = (g + m) / 4;
        return y > T && y > U ? y < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(y), i = A / n, r = R / n) : T > U ? T < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(T), n = A / i, r = F / i) : U < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(U), n = R / r, i = F / r), this.set(n, i, r, t), this;
      }
      let E = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (d - h) * (d - h));
      return Math.abs(E) < 1e-3 && (E = 1), this.x = (m - g) / E, this.y = (u - _) / E, this.z = (d - h) / E, this.w = Math.acos((l + f + p - 1) / 2), this;
    }
    setFromMatrixPosition(e) {
      const t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
    }
    clamp(e, t) {
      return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this.w = Math.max(e.w, Math.min(t.w, this.w)), this;
    }
    clampScalar(e, t) {
      return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this.w = Math.max(e, Math.min(t, this.w)), this;
    }
    clampLength(e, t) {
      const n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  }
  class $h extends Qn {
    constructor(e = 1, t = 1, n = {}) {
      super(), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = 1, this.scissor = new Je(0, 0, e, t), this.scissorTest = false, this.viewport = new Je(0, 0, e, t);
      const i = {
        width: e,
        height: t,
        depth: 1
      };
      n = Object.assign({
        generateMipmaps: false,
        internalFormat: null,
        minFilter: Nt,
        depthBuffer: true,
        stencilBuffer: false,
        resolveDepthBuffer: true,
        resolveStencilBuffer: true,
        depthTexture: null,
        samples: 0,
        count: 1
      }, n);
      const r = new mt(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
      r.flipY = false, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
      const a = n.count;
      for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true;
      this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
    }
    get texture() {
      return this.textures[0];
    }
    set texture(e) {
      this.textures[0] = e;
    }
    setSize(e, t, n = 1) {
      if (this.width !== e || this.height !== t || this.depth !== n) {
        this.width = e, this.height = t, this.depth = n;
        for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = e, this.textures[i].image.height = t, this.textures[i].image.depth = n;
        this.dispose();
      }
      this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
      for (let n = 0, i = e.textures.length; n < i; n++) this.textures[n] = e.textures[n].clone(), this.textures[n].isRenderTargetTexture = true;
      const t = Object.assign({}, e.texture.image);
      return this.texture.source = new tl(t), this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  }
  class Jn extends $h {
    constructor(e = 1, t = 1, n = {}) {
      super(e, t, n), this.isWebGLRenderTarget = true;
    }
  }
  class nl extends mt {
    constructor(e = null, t = 1, n = 1, i = 1) {
      super(null), this.isDataArrayTexture = true, this.image = {
        data: e,
        width: t,
        height: n,
        depth: i
      }, this.magFilter = wt, this.minFilter = wt, this.wrapR = Ln, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
    }
    addLayerUpdate(e) {
      this.layerUpdates.add(e);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  }
  class Jh extends mt {
    constructor(e = null, t = 1, n = 1, i = 1) {
      super(null), this.isData3DTexture = true, this.image = {
        data: e,
        width: t,
        height: n,
        depth: i
      }, this.magFilter = wt, this.minFilter = wt, this.wrapR = Ln, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
  }
  class Pt {
    constructor(e = 0, t = 0, n = 0, i = 1) {
      this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = i;
    }
    static slerpFlat(e, t, n, i, r, a, o) {
      let c = n[i + 0], l = n[i + 1], h = n[i + 2], u = n[i + 3];
      const d = r[a + 0], f = r[a + 1], g = r[a + 2], _ = r[a + 3];
      if (o === 0) {
        e[t + 0] = c, e[t + 1] = l, e[t + 2] = h, e[t + 3] = u;
        return;
      }
      if (o === 1) {
        e[t + 0] = d, e[t + 1] = f, e[t + 2] = g, e[t + 3] = _;
        return;
      }
      if (u !== _ || c !== d || l !== f || h !== g) {
        let m = 1 - o;
        const p = c * d + l * f + h * g + u * _, E = p >= 0 ? 1 : -1, y = 1 - p * p;
        if (y > Number.EPSILON) {
          const U = Math.sqrt(y), A = Math.atan2(U, p * E);
          m = Math.sin(m * A) / U, o = Math.sin(o * A) / U;
        }
        const T = o * E;
        if (c = c * m + d * T, l = l * m + f * T, h = h * m + g * T, u = u * m + _ * T, m === 1 - o) {
          const U = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
          c *= U, l *= U, h *= U, u *= U;
        }
      }
      e[t] = c, e[t + 1] = l, e[t + 2] = h, e[t + 3] = u;
    }
    static multiplyQuaternionsFlat(e, t, n, i, r, a) {
      const o = n[i], c = n[i + 1], l = n[i + 2], h = n[i + 3], u = r[a], d = r[a + 1], f = r[a + 2], g = r[a + 3];
      return e[t] = o * g + h * u + c * f - l * d, e[t + 1] = c * g + h * d + l * u - o * f, e[t + 2] = l * g + h * f + o * d - c * u, e[t + 3] = h * g - o * u - c * d - l * f, e;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(e) {
      this._w = e, this._onChangeCallback();
    }
    set(e, t, n, i) {
      return this._x = e, this._y = t, this._z = n, this._w = i, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(e) {
      return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
    }
    setFromEuler(e, t = true) {
      const n = e._x, i = e._y, r = e._z, a = e._order, o = Math.cos, c = Math.sin, l = o(n / 2), h = o(i / 2), u = o(r / 2), d = c(n / 2), f = c(i / 2), g = c(r / 2);
      switch (a) {
        case "XYZ":
          this._x = d * h * u + l * f * g, this._y = l * f * u - d * h * g, this._z = l * h * g + d * f * u, this._w = l * h * u - d * f * g;
          break;
        case "YXZ":
          this._x = d * h * u + l * f * g, this._y = l * f * u - d * h * g, this._z = l * h * g - d * f * u, this._w = l * h * u + d * f * g;
          break;
        case "ZXY":
          this._x = d * h * u - l * f * g, this._y = l * f * u + d * h * g, this._z = l * h * g + d * f * u, this._w = l * h * u - d * f * g;
          break;
        case "ZYX":
          this._x = d * h * u - l * f * g, this._y = l * f * u + d * h * g, this._z = l * h * g - d * f * u, this._w = l * h * u + d * f * g;
          break;
        case "YZX":
          this._x = d * h * u + l * f * g, this._y = l * f * u + d * h * g, this._z = l * h * g - d * f * u, this._w = l * h * u - d * f * g;
          break;
        case "XZY":
          this._x = d * h * u - l * f * g, this._y = l * f * u - d * h * g, this._z = l * h * g + d * f * u, this._w = l * h * u + d * f * g;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
      }
      return t === true && this._onChangeCallback(), this;
    }
    setFromAxisAngle(e, t) {
      const n = t / 2, i = Math.sin(n);
      return this._x = e.x * i, this._y = e.y * i, this._z = e.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e) {
      const t = e.elements, n = t[0], i = t[4], r = t[8], a = t[1], o = t[5], c = t[9], l = t[2], h = t[6], u = t[10], d = n + o + u;
      if (d > 0) {
        const f = 0.5 / Math.sqrt(d + 1);
        this._w = 0.25 / f, this._x = (h - c) * f, this._y = (r - l) * f, this._z = (a - i) * f;
      } else if (n > o && n > u) {
        const f = 2 * Math.sqrt(1 + n - o - u);
        this._w = (h - c) / f, this._x = 0.25 * f, this._y = (i + a) / f, this._z = (r + l) / f;
      } else if (o > u) {
        const f = 2 * Math.sqrt(1 + o - n - u);
        this._w = (r - l) / f, this._x = (i + a) / f, this._y = 0.25 * f, this._z = (c + h) / f;
      } else {
        const f = 2 * Math.sqrt(1 + u - n - o);
        this._w = (a - i) / f, this._x = (r + l) / f, this._y = (c + h) / f, this._z = 0.25 * f;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(e, t) {
      let n = e.dot(t) + 1;
      return n < Number.EPSILON ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
    }
    angleTo(e) {
      return 2 * Math.acos(Math.abs(Mt(this.dot(e), -1, 1)));
    }
    rotateTowards(e, t) {
      const n = this.angleTo(e);
      if (n === 0) return this;
      const i = Math.min(1, t / n);
      return this.slerp(e, i), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(e) {
      return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let e = this.length();
      return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
    }
    multiply(e) {
      return this.multiplyQuaternions(this, e);
    }
    premultiply(e) {
      return this.multiplyQuaternions(e, this);
    }
    multiplyQuaternions(e, t) {
      const n = e._x, i = e._y, r = e._z, a = e._w, o = t._x, c = t._y, l = t._z, h = t._w;
      return this._x = n * h + a * o + i * l - r * c, this._y = i * h + a * c + r * o - n * l, this._z = r * h + a * l + n * c - i * o, this._w = a * h - n * o - i * c - r * l, this._onChangeCallback(), this;
    }
    slerp(e, t) {
      if (t === 0) return this;
      if (t === 1) return this.copy(e);
      const n = this._x, i = this._y, r = this._z, a = this._w;
      let o = a * e._w + n * e._x + i * e._y + r * e._z;
      if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n, this._y = i, this._z = r, this;
      const c = 1 - o * o;
      if (c <= Number.EPSILON) {
        const f = 1 - t;
        return this._w = f * a + t * this._w, this._x = f * n + t * this._x, this._y = f * i + t * this._y, this._z = f * r + t * this._z, this.normalize(), this;
      }
      const l = Math.sqrt(c), h = Math.atan2(l, o), u = Math.sin((1 - t) * h) / l, d = Math.sin(t * h) / l;
      return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = i * u + this._y * d, this._z = r * u + this._z * d, this._onChangeCallback(), this;
    }
    slerpQuaternions(e, t, n) {
      return this.copy(e).slerp(t, n);
    }
    random() {
      const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
      return this.set(i * Math.sin(e), i * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
    }
    fromArray(e, t = 0) {
      return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
    }
    fromBufferAttribute(e, t) {
      return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  }
  class C {
    constructor(e = 0, t = 0, n = 0) {
      C.prototype.isVector3 = true, this.x = e, this.y = t, this.z = n;
    }
    set(e, t, n) {
      return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this;
    }
    multiplyVectors(e, t) {
      return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
    }
    applyEuler(e) {
      return this.applyQuaternion(So.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(So.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      const t = this.x, n = this.y, i = this.z, r = e.elements;
      return this.x = r[0] * t + r[3] * n + r[6] * i, this.y = r[1] * t + r[4] * n + r[7] * i, this.z = r[2] * t + r[5] * n + r[8] * i, this;
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      const t = this.x, n = this.y, i = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * i + r[15]);
      return this.x = (r[0] * t + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * i + r[14]) * a, this;
    }
    applyQuaternion(e) {
      const t = this.x, n = this.y, i = this.z, r = e.x, a = e.y, o = e.z, c = e.w, l = 2 * (a * i - o * n), h = 2 * (o * t - r * i), u = 2 * (r * n - a * t);
      return this.x = t + c * l + a * u - o * h, this.y = n + c * h + o * l - r * u, this.z = i + c * u + r * h - a * l, this;
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      const t = this.x, n = this.y, i = this.z, r = e.elements;
      return this.x = r[0] * t + r[4] * n + r[8] * i, this.y = r[1] * t + r[5] * n + r[9] * i, this.z = r[2] * t + r[6] * n + r[10] * i, this.normalize();
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
    }
    clamp(e, t) {
      return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this;
    }
    clampScalar(e, t) {
      return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this;
    }
    clampLength(e, t) {
      const n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      const n = e.x, i = e.y, r = e.z, a = t.x, o = t.y, c = t.z;
      return this.x = i * c - r * o, this.y = r * a - n * c, this.z = n * o - i * a, this;
    }
    projectOnVector(e) {
      const t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      const n = e.dot(this) / t;
      return this.copy(e).multiplyScalar(n);
    }
    projectOnPlane(e) {
      return gr.copy(this).projectOnVector(e), this.sub(gr);
    }
    reflect(e) {
      return this.sub(gr.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      const t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      const n = this.dot(e) / t;
      return Math.acos(Mt(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      const t = this.x - e.x, n = this.y - e.y, i = this.z - e.z;
      return t * t + n * n + i * i;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, n) {
      const i = Math.sin(t) * e;
      return this.x = i * Math.sin(n), this.y = Math.cos(t) * e, this.z = i * Math.cos(n), this;
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, n) {
      return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
    }
    setFromMatrixPosition(e) {
      const t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this;
    }
    setFromMatrixScale(e) {
      const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), i = this.setFromMatrixColumn(e, 2).length();
      return this.x = t, this.y = n, this.z = i, this;
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    setFromEuler(e) {
      return this.x = e._x, this.y = e._y, this.z = e._z, this;
    }
    setFromColor(e) {
      return this.x = e.r, this.y = e.g, this.z = e.b, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
      return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  }
  const gr = new C(), So = new Pt();
  class Mn {
    constructor(e = new C(1 / 0, 1 / 0, 1 / 0), t = new C(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = true, this.min = e, this.max = t;
    }
    set(e, t) {
      return this.min.copy(e), this.max.copy(t), this;
    }
    setFromArray(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Gt.fromArray(e, t));
      return this;
    }
    setFromBufferAttribute(e) {
      this.makeEmpty();
      for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Gt.fromBufferAttribute(e, t));
      return this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      const n = Gt.copy(t).multiplyScalar(0.5);
      return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
    }
    setFromObject(e, t = false) {
      return this.makeEmpty(), this.expandByObject(e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.min.copy(e.min), this.max.copy(e.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return this.min.min(e), this.max.max(e), this;
    }
    expandByVector(e) {
      return this.min.sub(e), this.max.add(e), this;
    }
    expandByScalar(e) {
      return this.min.addScalar(-e), this.max.addScalar(e), this;
    }
    expandByObject(e, t = false) {
      e.updateWorldMatrix(false, false);
      const n = e.geometry;
      if (n !== void 0) {
        const r = n.getAttribute("position");
        if (t === true && r !== void 0 && e.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a, Gt) : Gt.fromBufferAttribute(r, a), Gt.applyMatrix4(e.matrixWorld), this.expandByPoint(Gt);
        else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), us.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), us.copy(n.boundingBox)), us.applyMatrix4(e.matrixWorld), this.union(us);
      }
      const i = e.children;
      for (let r = 0, a = i.length; r < a; r++) this.expandByObject(i[r], t);
      return this;
    }
    containsPoint(e) {
      return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
    }
    containsBox(e) {
      return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
    }
    getParameter(e, t) {
      return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(e) {
      return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
    }
    intersectsSphere(e) {
      return this.clampPoint(e.center, Gt), Gt.distanceToSquared(e.center) <= e.radius * e.radius;
    }
    intersectsPlane(e) {
      let t, n;
      return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
    }
    intersectsTriangle(e) {
      if (this.isEmpty()) return false;
      this.getCenter(Vi), ds.subVectors(this.max, Vi), si.subVectors(e.a, Vi), ri.subVectors(e.b, Vi), ai.subVectors(e.c, Vi), Sn.subVectors(ri, si), En.subVectors(ai, ri), kn.subVectors(si, ai);
      let t = [
        0,
        -Sn.z,
        Sn.y,
        0,
        -En.z,
        En.y,
        0,
        -kn.z,
        kn.y,
        Sn.z,
        0,
        -Sn.x,
        En.z,
        0,
        -En.x,
        kn.z,
        0,
        -kn.x,
        -Sn.y,
        Sn.x,
        0,
        -En.y,
        En.x,
        0,
        -kn.y,
        kn.x,
        0
      ];
      return !_r(t, si, ri, ai, ds) || (t = [
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ], !_r(t, si, ri, ai, ds)) ? false : (fs.crossVectors(Sn, En), t = [
        fs.x,
        fs.y,
        fs.z
      ], _r(t, si, ri, ai, ds));
    }
    clampPoint(e, t) {
      return t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return this.clampPoint(e, Gt).distanceTo(e);
    }
    getBoundingSphere(e) {
      return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Gt).length() * 0.5), e;
    }
    intersect(e) {
      return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(e) {
      return this.min.min(e.min), this.max.max(e.max), this;
    }
    applyMatrix4(e) {
      return this.isEmpty() ? this : (on[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), on[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), on[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), on[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), on[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), on[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), on[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), on[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(on), this);
    }
    translate(e) {
      return this.min.add(e), this.max.add(e), this;
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
  }
  const on = [
    new C(),
    new C(),
    new C(),
    new C(),
    new C(),
    new C(),
    new C(),
    new C()
  ], Gt = new C(), us = new Mn(), si = new C(), ri = new C(), ai = new C(), Sn = new C(), En = new C(), kn = new C(), Vi = new C(), ds = new C(), fs = new C(), zn = new C();
  function _r(s, e, t, n, i) {
    for (let r = 0, a = s.length - 3; r <= a; r += 3) {
      zn.fromArray(s, r);
      const o = i.x * Math.abs(zn.x) + i.y * Math.abs(zn.y) + i.z * Math.abs(zn.z), c = e.dot(zn), l = t.dot(zn), h = n.dot(zn);
      if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o) return false;
    }
    return true;
  }
  const Qh = new Mn(), Gi = new C(), xr = new C();
  class nn {
    constructor(e = new C(), t = -1) {
      this.isSphere = true, this.center = e, this.radius = t;
    }
    set(e, t) {
      return this.center.copy(e), this.radius = t, this;
    }
    setFromPoints(e, t) {
      const n = this.center;
      t !== void 0 ? n.copy(t) : Qh.setFromPoints(e).getCenter(n);
      let i = 0;
      for (let r = 0, a = e.length; r < a; r++) i = Math.max(i, n.distanceToSquared(e[r]));
      return this.radius = Math.sqrt(i), this;
    }
    copy(e) {
      return this.center.copy(e.center), this.radius = e.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(e) {
      return e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      const t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      const n = this.center.distanceToSquared(e);
      return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
    }
    getBoundingBox(e) {
      return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
    }
    translate(e) {
      return this.center.add(e), this;
    }
    expandByPoint(e) {
      if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
      Gi.subVectors(e, this.center);
      const t = Gi.lengthSq();
      if (t > this.radius * this.radius) {
        const n = Math.sqrt(t), i = (n - this.radius) * 0.5;
        this.center.addScaledVector(Gi, i / n), this.radius += i;
      }
      return this;
    }
    union(e) {
      return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (xr.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Gi.copy(e.center).add(xr)), this.expandByPoint(Gi.copy(e.center).sub(xr))), this);
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }
  const cn = new C(), vr = new C(), ps = new C(), Tn = new C(), Mr = new C(), ms = new C(), yr = new C();
  class os {
    constructor(e = new C(), t = new C(0, 0, -1)) {
      this.origin = e, this.direction = t;
    }
    set(e, t) {
      return this.origin.copy(e), this.direction.copy(t), this;
    }
    copy(e) {
      return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
    }
    at(e, t) {
      return t.copy(this.origin).addScaledVector(this.direction, e);
    }
    lookAt(e) {
      return this.direction.copy(e).sub(this.origin).normalize(), this;
    }
    recast(e) {
      return this.origin.copy(this.at(e, cn)), this;
    }
    closestPointToPoint(e, t) {
      t.subVectors(e, this.origin);
      const n = t.dot(this.direction);
      return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(e) {
      return Math.sqrt(this.distanceSqToPoint(e));
    }
    distanceSqToPoint(e) {
      const t = cn.subVectors(e, this.origin).dot(this.direction);
      return t < 0 ? this.origin.distanceToSquared(e) : (cn.copy(this.origin).addScaledVector(this.direction, t), cn.distanceToSquared(e));
    }
    distanceSqToSegment(e, t, n, i) {
      vr.copy(e).add(t).multiplyScalar(0.5), ps.copy(t).sub(e).normalize(), Tn.copy(this.origin).sub(vr);
      const r = e.distanceTo(t) * 0.5, a = -this.direction.dot(ps), o = Tn.dot(this.direction), c = -Tn.dot(ps), l = Tn.lengthSq(), h = Math.abs(1 - a * a);
      let u, d, f, g;
      if (h > 0) if (u = a * c - o, d = a * o - c, g = r * h, u >= 0) if (d >= -g) if (d <= g) {
        const _ = 1 / h;
        u *= _, d *= _, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * c) + l;
      } else d = r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * c) + l;
      else d = -r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * c) + l;
      else d <= -g ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -c), r), f = -u * u + d * (d + 2 * c) + l) : d <= g ? (u = 0, d = Math.min(Math.max(-r, -c), r), f = d * (d + 2 * c) + l) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -c), r), f = -u * u + d * (d + 2 * c) + l);
      else d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * c) + l;
      return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(vr).addScaledVector(ps, d), f;
    }
    intersectSphere(e, t) {
      cn.subVectors(e.center, this.origin);
      const n = cn.dot(this.direction), i = cn.dot(cn) - n * n, r = e.radius * e.radius;
      if (i > r) return null;
      const a = Math.sqrt(r - i), o = n - a, c = n + a;
      return c < 0 ? null : o < 0 ? this.at(c, t) : this.at(o, t);
    }
    intersectsSphere(e) {
      return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
    }
    distanceToPlane(e) {
      const t = e.normal.dot(this.direction);
      if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
      const n = -(this.origin.dot(e.normal) + e.constant) / t;
      return n >= 0 ? n : null;
    }
    intersectPlane(e, t) {
      const n = this.distanceToPlane(e);
      return n === null ? null : this.at(n, t);
    }
    intersectsPlane(e) {
      const t = e.distanceToPoint(this.origin);
      return t === 0 || e.normal.dot(this.direction) * t < 0;
    }
    intersectBox(e, t) {
      let n, i, r, a, o, c;
      const l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
      return l >= 0 ? (n = (e.min.x - d.x) * l, i = (e.max.x - d.x) * l) : (n = (e.max.x - d.x) * l, i = (e.min.x - d.x) * l), h >= 0 ? (r = (e.min.y - d.y) * h, a = (e.max.y - d.y) * h) : (r = (e.max.y - d.y) * h, a = (e.min.y - d.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a), u >= 0 ? (o = (e.min.z - d.z) * u, c = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, c = (e.min.z - d.z) * u), n > c || o > i) || ((o > n || n !== n) && (n = o), (c < i || i !== i) && (i = c), i < 0) ? null : this.at(n >= 0 ? n : i, t);
    }
    intersectsBox(e) {
      return this.intersectBox(e, cn) !== null;
    }
    intersectTriangle(e, t, n, i, r) {
      Mr.subVectors(t, e), ms.subVectors(n, e), yr.crossVectors(Mr, ms);
      let a = this.direction.dot(yr), o;
      if (a > 0) {
        if (i) return null;
        o = 1;
      } else if (a < 0) o = -1, a = -a;
      else return null;
      Tn.subVectors(this.origin, e);
      const c = o * this.direction.dot(ms.crossVectors(Tn, ms));
      if (c < 0) return null;
      const l = o * this.direction.dot(Mr.cross(Tn));
      if (l < 0 || c + l > a) return null;
      const h = -o * Tn.dot(yr);
      return h < 0 ? null : this.at(h / a, r);
    }
    applyMatrix4(e) {
      return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
    }
    equals(e) {
      return e.origin.equals(this.origin) && e.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }
  class Le {
    constructor(e, t, n, i, r, a, o, c, l, h, u, d, f, g, _, m) {
      Le.prototype.isMatrix4 = true, this.elements = [
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ], e !== void 0 && this.set(e, t, n, i, r, a, o, c, l, h, u, d, f, g, _, m);
    }
    set(e, t, n, i, r, a, o, c, l, h, u, d, f, g, _, m) {
      const p = this.elements;
      return p[0] = e, p[4] = t, p[8] = n, p[12] = i, p[1] = r, p[5] = a, p[9] = o, p[13] = c, p[2] = l, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = g, p[11] = _, p[15] = m, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new Le().fromArray(this.elements);
    }
    copy(e) {
      const t = this.elements, n = e.elements;
      return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
    }
    copyPosition(e) {
      const t = this.elements, n = e.elements;
      return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
    }
    setFromMatrix3(e) {
      const t = e.elements;
      return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
    }
    extractBasis(e, t, n) {
      return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
    }
    makeBasis(e, t, n) {
      return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
    }
    extractRotation(e) {
      const t = this.elements, n = e.elements, i = 1 / oi.setFromMatrixColumn(e, 0).length(), r = 1 / oi.setFromMatrixColumn(e, 1).length(), a = 1 / oi.setFromMatrixColumn(e, 2).length();
      return t[0] = n[0] * i, t[1] = n[1] * i, t[2] = n[2] * i, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromEuler(e) {
      const t = this.elements, n = e.x, i = e.y, r = e.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(i), l = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
      if (e.order === "XYZ") {
        const d = a * h, f = a * u, g = o * h, _ = o * u;
        t[0] = c * h, t[4] = -c * u, t[8] = l, t[1] = f + g * l, t[5] = d - _ * l, t[9] = -o * c, t[2] = _ - d * l, t[6] = g + f * l, t[10] = a * c;
      } else if (e.order === "YXZ") {
        const d = c * h, f = c * u, g = l * h, _ = l * u;
        t[0] = d + _ * o, t[4] = g * o - f, t[8] = a * l, t[1] = a * u, t[5] = a * h, t[9] = -o, t[2] = f * o - g, t[6] = _ + d * o, t[10] = a * c;
      } else if (e.order === "ZXY") {
        const d = c * h, f = c * u, g = l * h, _ = l * u;
        t[0] = d - _ * o, t[4] = -a * u, t[8] = g + f * o, t[1] = f + g * o, t[5] = a * h, t[9] = _ - d * o, t[2] = -a * l, t[6] = o, t[10] = a * c;
      } else if (e.order === "ZYX") {
        const d = a * h, f = a * u, g = o * h, _ = o * u;
        t[0] = c * h, t[4] = g * l - f, t[8] = d * l + _, t[1] = c * u, t[5] = _ * l + d, t[9] = f * l - g, t[2] = -l, t[6] = o * c, t[10] = a * c;
      } else if (e.order === "YZX") {
        const d = a * c, f = a * l, g = o * c, _ = o * l;
        t[0] = c * h, t[4] = _ - d * u, t[8] = g * u + f, t[1] = u, t[5] = a * h, t[9] = -o * h, t[2] = -l * h, t[6] = f * u + g, t[10] = d - _ * u;
      } else if (e.order === "XZY") {
        const d = a * c, f = a * l, g = o * c, _ = o * l;
        t[0] = c * h, t[4] = -u, t[8] = l * h, t[1] = d * u + _, t[5] = a * h, t[9] = f * u - g, t[2] = g * u - f, t[6] = o * h, t[10] = _ * u + d;
      }
      return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromQuaternion(e) {
      return this.compose(eu, e, tu);
    }
    lookAt(e, t, n) {
      const i = this.elements;
      return It.subVectors(e, t), It.lengthSq() === 0 && (It.z = 1), It.normalize(), bn.crossVectors(n, It), bn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? It.x += 1e-4 : It.z += 1e-4, It.normalize(), bn.crossVectors(n, It)), bn.normalize(), gs.crossVectors(It, bn), i[0] = bn.x, i[4] = gs.x, i[8] = It.x, i[1] = bn.y, i[5] = gs.y, i[9] = It.y, i[2] = bn.z, i[6] = gs.z, i[10] = It.z, this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      const n = e.elements, i = t.elements, r = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], h = n[1], u = n[5], d = n[9], f = n[13], g = n[2], _ = n[6], m = n[10], p = n[14], E = n[3], y = n[7], T = n[11], U = n[15], A = i[0], R = i[4], F = i[8], S = i[12], M = i[1], L = i[5], X = i[9], k = i[13], V = i[2], Z = i[6], H = i[10], $ = i[14], z = i[3], ae = i[7], he = i[11], me = i[15];
      return r[0] = a * A + o * M + c * V + l * z, r[4] = a * R + o * L + c * Z + l * ae, r[8] = a * F + o * X + c * H + l * he, r[12] = a * S + o * k + c * $ + l * me, r[1] = h * A + u * M + d * V + f * z, r[5] = h * R + u * L + d * Z + f * ae, r[9] = h * F + u * X + d * H + f * he, r[13] = h * S + u * k + d * $ + f * me, r[2] = g * A + _ * M + m * V + p * z, r[6] = g * R + _ * L + m * Z + p * ae, r[10] = g * F + _ * X + m * H + p * he, r[14] = g * S + _ * k + m * $ + p * me, r[3] = E * A + y * M + T * V + U * z, r[7] = E * R + y * L + T * Z + U * ae, r[11] = E * F + y * X + T * H + U * he, r[15] = E * S + y * k + T * $ + U * me, this;
    }
    multiplyScalar(e) {
      const t = this.elements;
      return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
    }
    determinant() {
      const e = this.elements, t = e[0], n = e[4], i = e[8], r = e[12], a = e[1], o = e[5], c = e[9], l = e[13], h = e[2], u = e[6], d = e[10], f = e[14], g = e[3], _ = e[7], m = e[11], p = e[15];
      return g * (+r * c * u - i * l * u - r * o * d + n * l * d + i * o * f - n * c * f) + _ * (+t * c * f - t * l * d + r * a * d - i * a * f + i * l * h - r * c * h) + m * (+t * l * u - t * o * f - r * a * u + n * a * f + r * o * h - n * l * h) + p * (-i * o * h - t * c * u + t * o * d + i * a * u - n * a * d + n * c * h);
    }
    transpose() {
      const e = this.elements;
      let t;
      return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
    }
    setPosition(e, t, n) {
      const i = this.elements;
      return e.isVector3 ? (i[12] = e.x, i[13] = e.y, i[14] = e.z) : (i[12] = e, i[13] = t, i[14] = n), this;
    }
    invert() {
      const e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], o = e[5], c = e[6], l = e[7], h = e[8], u = e[9], d = e[10], f = e[11], g = e[12], _ = e[13], m = e[14], p = e[15], E = u * m * l - _ * d * l + _ * c * f - o * m * f - u * c * p + o * d * p, y = g * d * l - h * m * l - g * c * f + a * m * f + h * c * p - a * d * p, T = h * _ * l - g * u * l + g * o * f - a * _ * f - h * o * p + a * u * p, U = g * u * c - h * _ * c - g * o * d + a * _ * d + h * o * m - a * u * m, A = t * E + n * y + i * T + r * U;
      if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      const R = 1 / A;
      return e[0] = E * R, e[1] = (_ * d * r - u * m * r - _ * i * f + n * m * f + u * i * p - n * d * p) * R, e[2] = (o * m * r - _ * c * r + _ * i * l - n * m * l - o * i * p + n * c * p) * R, e[3] = (u * c * r - o * d * r - u * i * l + n * d * l + o * i * f - n * c * f) * R, e[4] = y * R, e[5] = (h * m * r - g * d * r + g * i * f - t * m * f - h * i * p + t * d * p) * R, e[6] = (g * c * r - a * m * r - g * i * l + t * m * l + a * i * p - t * c * p) * R, e[7] = (a * d * r - h * c * r + h * i * l - t * d * l - a * i * f + t * c * f) * R, e[8] = T * R, e[9] = (g * u * r - h * _ * r - g * n * f + t * _ * f + h * n * p - t * u * p) * R, e[10] = (a * _ * r - g * o * r + g * n * l - t * _ * l - a * n * p + t * o * p) * R, e[11] = (h * o * r - a * u * r - h * n * l + t * u * l + a * n * f - t * o * f) * R, e[12] = U * R, e[13] = (h * _ * i - g * u * i + g * n * d - t * _ * d - h * n * m + t * u * m) * R, e[14] = (g * o * i - a * _ * i - g * n * c + t * _ * c + a * n * m - t * o * m) * R, e[15] = (a * u * i - h * o * i + h * n * c - t * u * c - a * n * d + t * o * d) * R, this;
    }
    scale(e) {
      const t = this.elements, n = e.x, i = e.y, r = e.z;
      return t[0] *= n, t[4] *= i, t[8] *= r, t[1] *= n, t[5] *= i, t[9] *= r, t[2] *= n, t[6] *= i, t[10] *= r, t[3] *= n, t[7] *= i, t[11] *= r, this;
    }
    getMaxScaleOnAxis() {
      const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], i = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
      return Math.sqrt(Math.max(t, n, i));
    }
    makeTranslation(e, t, n) {
      return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
    }
    makeRotationX(e) {
      const t = Math.cos(e), n = Math.sin(e);
      return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(e) {
      const t = Math.cos(e), n = Math.sin(e);
      return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(e) {
      const t = Math.cos(e), n = Math.sin(e);
      return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(e, t) {
      const n = Math.cos(t), i = Math.sin(t), r = 1 - n, a = e.x, o = e.y, c = e.z, l = r * a, h = r * o;
      return this.set(l * a + n, l * o - i * c, l * c + i * o, 0, l * o + i * c, h * o + n, h * c - i * a, 0, l * c - i * o, h * c + i * a, r * c * c + n, 0, 0, 0, 0, 1), this;
    }
    makeScale(e, t, n) {
      return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
    }
    makeShear(e, t, n, i, r, a) {
      return this.set(1, n, r, 0, e, 1, a, 0, t, i, 1, 0, 0, 0, 0, 1), this;
    }
    compose(e, t, n) {
      const i = this.elements, r = t._x, a = t._y, o = t._z, c = t._w, l = r + r, h = a + a, u = o + o, d = r * l, f = r * h, g = r * u, _ = a * h, m = a * u, p = o * u, E = c * l, y = c * h, T = c * u, U = n.x, A = n.y, R = n.z;
      return i[0] = (1 - (_ + p)) * U, i[1] = (f + T) * U, i[2] = (g - y) * U, i[3] = 0, i[4] = (f - T) * A, i[5] = (1 - (d + p)) * A, i[6] = (m + E) * A, i[7] = 0, i[8] = (g + y) * R, i[9] = (m - E) * R, i[10] = (1 - (d + _)) * R, i[11] = 0, i[12] = e.x, i[13] = e.y, i[14] = e.z, i[15] = 1, this;
    }
    decompose(e, t, n) {
      const i = this.elements;
      let r = oi.set(i[0], i[1], i[2]).length();
      const a = oi.set(i[4], i[5], i[6]).length(), o = oi.set(i[8], i[9], i[10]).length();
      this.determinant() < 0 && (r = -r), e.x = i[12], e.y = i[13], e.z = i[14], Wt.copy(this);
      const l = 1 / r, h = 1 / a, u = 1 / o;
      return Wt.elements[0] *= l, Wt.elements[1] *= l, Wt.elements[2] *= l, Wt.elements[4] *= h, Wt.elements[5] *= h, Wt.elements[6] *= h, Wt.elements[8] *= u, Wt.elements[9] *= u, Wt.elements[10] *= u, t.setFromRotationMatrix(Wt), n.x = r, n.y = a, n.z = o, this;
    }
    makePerspective(e, t, n, i, r, a, o = gn) {
      const c = this.elements, l = 2 * r / (t - e), h = 2 * r / (n - i), u = (t + e) / (t - e), d = (n + i) / (n - i);
      let f, g;
      if (o === gn) f = -(a + r) / (a - r), g = -2 * a * r / (a - r);
      else if (o === Js) f = -a / (a - r), g = -a * r / (a - r);
      else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
      return c[0] = l, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = h, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = f, c[14] = g, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
    }
    makeOrthographic(e, t, n, i, r, a, o = gn) {
      const c = this.elements, l = 1 / (t - e), h = 1 / (n - i), u = 1 / (a - r), d = (t + e) * l, f = (n + i) * h;
      let g, _;
      if (o === gn) g = (a + r) * u, _ = -2 * u;
      else if (o === Js) g = r * u, _ = -1 * u;
      else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
      return c[0] = 2 * l, c[4] = 0, c[8] = 0, c[12] = -d, c[1] = 0, c[5] = 2 * h, c[9] = 0, c[13] = -f, c[2] = 0, c[6] = 0, c[10] = _, c[14] = -g, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
    }
    equals(e) {
      const t = this.elements, n = e.elements;
      for (let i = 0; i < 16; i++) if (t[i] !== n[i]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      const n = this.elements;
      return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
    }
  }
  const oi = new C(), Wt = new Le(), eu = new C(0, 0, 0), tu = new C(1, 1, 1), bn = new C(), gs = new C(), It = new C(), Eo = new Le(), To = new Pt();
  class tn {
    constructor(e = 0, t = 0, n = 0, i = tn.DEFAULT_ORDER) {
      this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = i;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(e) {
      this._order = e, this._onChangeCallback();
    }
    set(e, t, n, i = this._order) {
      return this._x = e, this._y = t, this._z = n, this._order = i, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e, t = this._order, n = true) {
      const i = e.elements, r = i[0], a = i[4], o = i[8], c = i[1], l = i[5], h = i[9], u = i[2], d = i[6], f = i[10];
      switch (t) {
        case "XYZ":
          this._y = Math.asin(Mt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, l), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-Mt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u, r), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(Mt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(c, r));
          break;
        case "ZYX":
          this._y = Math.asin(-Mt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(c, r)) : (this._x = 0, this._z = Math.atan2(-a, l));
          break;
        case "YZX":
          this._z = Math.asin(Mt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
          break;
        case "XZY":
          this._z = Math.asin(-Mt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, l), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
      }
      return this._order = t, n === true && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, t, n) {
      return Eo.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Eo, t, n);
    }
    setFromVector3(e, t = this._order) {
      return this.set(e.x, e.y, e.z, t);
    }
    reorder(e) {
      return To.setFromEuler(this), this.setFromQuaternion(To, e);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  }
  tn.DEFAULT_ORDER = "XYZ";
  class il {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = (1 << e | 0) >>> 0;
    }
    enable(e) {
      this.mask |= 1 << e | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= 1 << e | 0;
    }
    disable(e) {
      this.mask &= ~(1 << e | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
    isEnabled(e) {
      return (this.mask & (1 << e | 0)) !== 0;
    }
  }
  let nu = 0;
  const bo = new C(), ci = new Pt(), ln = new Le(), _s = new C(), Wi = new C(), iu = new C(), su = new Pt(), Ao = new C(1, 0, 0), wo = new C(0, 1, 0), Ro = new C(0, 0, 1), Co = {
    type: "added"
  }, ru = {
    type: "removed"
  }, li = {
    type: "childadded",
    child: null
  }, Sr = {
    type: "childremoved",
    child: null
  };
  class tt extends Qn {
    constructor() {
      super(), this.isObject3D = true, Object.defineProperty(this, "id", {
        value: nu++
      }), this.uuid = Kt(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = tt.DEFAULT_UP.clone();
      const e = new C(), t = new tn(), n = new Pt(), i = new C(1, 1, 1);
      function r() {
        n.setFromEuler(t, false);
      }
      function a() {
        t.setFromQuaternion(n, void 0, false);
      }
      t._onChange(r), n._onChange(a), Object.defineProperties(this, {
        position: {
          configurable: true,
          enumerable: true,
          value: e
        },
        rotation: {
          configurable: true,
          enumerable: true,
          value: t
        },
        quaternion: {
          configurable: true,
          enumerable: true,
          value: n
        },
        scale: {
          configurable: true,
          enumerable: true,
          value: i
        },
        modelViewMatrix: {
          value: new Le()
        },
        normalMatrix: {
          value: new Ue()
        }
      }), this.matrix = new Le(), this.matrixWorld = new Le(), this.matrixAutoUpdate = tt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new il(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
    }
    onBeforeShadow() {
    }
    onAfterShadow() {
    }
    onBeforeRender() {
    }
    onAfterRender() {
    }
    applyMatrix4(e) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(e) {
      return this.quaternion.premultiply(e), this;
    }
    setRotationFromAxisAngle(e, t) {
      this.quaternion.setFromAxisAngle(e, t);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, true);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, t) {
      return ci.setFromAxisAngle(e, t), this.quaternion.multiply(ci), this;
    }
    rotateOnWorldAxis(e, t) {
      return ci.setFromAxisAngle(e, t), this.quaternion.premultiply(ci), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(Ao, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(wo, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(Ro, e);
    }
    translateOnAxis(e, t) {
      return bo.copy(e).applyQuaternion(this.quaternion), this.position.add(bo.multiplyScalar(t)), this;
    }
    translateX(e) {
      return this.translateOnAxis(Ao, e);
    }
    translateY(e) {
      return this.translateOnAxis(wo, e);
    }
    translateZ(e) {
      return this.translateOnAxis(Ro, e);
    }
    localToWorld(e) {
      return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return this.updateWorldMatrix(true, false), e.applyMatrix4(ln.copy(this.matrixWorld).invert());
    }
    lookAt(e, t, n) {
      e.isVector3 ? _s.copy(e) : _s.set(e, t, n);
      const i = this.parent;
      this.updateWorldMatrix(true, false), Wi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? ln.lookAt(Wi, _s, this.up) : ln.lookAt(_s, Wi, this.up), this.quaternion.setFromRotationMatrix(ln), i && (ln.extractRotation(i.matrixWorld), ci.setFromRotationMatrix(ln), this.quaternion.premultiply(ci.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
        return this;
      }
      return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Co), li.child = e, this.dispatchEvent(li), li.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      const t = this.children.indexOf(e);
      return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(ru), Sr.child = e, this.dispatchEvent(Sr), Sr.child = null), this;
    }
    removeFromParent() {
      const e = this.parent;
      return e !== null && e.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(e) {
      return this.updateWorldMatrix(true, false), ln.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), ln.multiply(e.parent.matrixWorld)), e.applyMatrix4(ln), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(Co), li.child = e, this.dispatchEvent(li), li.child = null, this;
    }
    getObjectById(e) {
      return this.getObjectByProperty("id", e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty("name", e);
    }
    getObjectByProperty(e, t) {
      if (this[e] === t) return this;
      for (let n = 0, i = this.children.length; n < i; n++) {
        const a = this.children[n].getObjectByProperty(e, t);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(e, t, n = []) {
      this[e] === t && n.push(this);
      const i = this.children;
      for (let r = 0, a = i.length; r < a; r++) i[r].getObjectsByProperty(e, t, n);
      return n;
    }
    getWorldPosition(e) {
      return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(e) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Wi, e, iu), e;
    }
    getWorldScale(e) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Wi, su, e), e;
    }
    getWorldDirection(e) {
      this.updateWorldMatrix(true, false);
      const t = this.matrixWorld.elements;
      return e.set(t[8], t[9], t[10]).normalize();
    }
    raycast() {
    }
    traverse(e) {
      e(this);
      const t = this.children;
      for (let n = 0, i = t.length; n < i; n++) t[n].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === false) return;
      e(this);
      const t = this.children;
      for (let n = 0, i = t.length; n < i; n++) t[n].traverseVisible(e);
    }
    traverseAncestors(e) {
      const t = this.parent;
      t !== null && (e(t), t.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
    }
    updateMatrixWorld(e) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
      const t = this.children;
      for (let n = 0, i = t.length; n < i; n++) t[n].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, t) {
      const n = this.parent;
      if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === true) {
        const i = this.children;
        for (let r = 0, a = i.length; r < a; r++) i[r].updateWorldMatrix(false, true);
      }
    }
    toJSON(e) {
      const t = e === void 0 || typeof e == "string", n = {};
      t && (e = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {}
      }, n.metadata = {
        version: 4.6,
        type: "Object",
        generator: "Object3D.toJSON"
      });
      const i = {};
      i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === true && (i.castShadow = true), this.receiveShadow === true && (i.receiveShadow = true), this.visible === false && (i.visible = false), this.frustumCulled === false && (i.frustumCulled = false), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.matrixAutoUpdate === false && (i.matrixAutoUpdate = false), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((o) => ({
        boxInitialized: o.boxInitialized,
        boxMin: o.box.min.toArray(),
        boxMax: o.box.max.toArray(),
        sphereInitialized: o.sphereInitialized,
        sphereRadius: o.sphere.radius,
        sphereCenter: o.sphere.center.toArray()
      })), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(e), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (i.boundingSphere = {
        center: i.boundingSphere.center.toArray(),
        radius: i.boundingSphere.radius
      }), this.boundingBox !== null && (i.boundingBox = {
        min: i.boundingBox.min.toArray(),
        max: i.boundingBox.max.toArray()
      }));
      function r(o, c) {
        return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(e)), c.uuid;
      }
      if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (i.environment = this.environment.toJSON(e).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        i.geometry = r(e.geometries, this.geometry);
        const o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          const c = o.shapes;
          if (Array.isArray(c)) for (let l = 0, h = c.length; l < h; l++) {
            const u = c[l];
            r(e.shapes, u);
          }
          else r(e.shapes, c);
        }
      }
      if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
        const o = [];
        for (let c = 0, l = this.material.length; c < l; c++) o.push(r(e.materials, this.material[c]));
        i.material = o;
      } else i.material = r(e.materials, this.material);
      if (this.children.length > 0) {
        i.children = [];
        for (let o = 0; o < this.children.length; o++) i.children.push(this.children[o].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        i.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          const c = this.animations[o];
          i.animations.push(r(e.animations, c));
        }
      }
      if (t) {
        const o = a(e.geometries), c = a(e.materials), l = a(e.textures), h = a(e.images), u = a(e.shapes), d = a(e.skeletons), f = a(e.animations), g = a(e.nodes);
        o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), g.length > 0 && (n.nodes = g);
      }
      return n.object = i, n;
      function a(o) {
        const c = [];
        for (const l in o) {
          const h = o[l];
          delete h.metadata, c.push(h);
        }
        return c;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, t = true) {
      if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
        const i = e.children[n];
        this.add(i.clone());
      }
      return this;
    }
  }
  tt.DEFAULT_UP = new C(0, 1, 0);
  tt.DEFAULT_MATRIX_AUTO_UPDATE = true;
  tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
  const Xt = new C(), hn = new C(), Er = new C(), un = new C(), hi = new C(), ui = new C(), Po = new C(), Tr = new C(), br = new C(), Ar = new C();
  class Qt {
    constructor(e = new C(), t = new C(), n = new C()) {
      this.a = e, this.b = t, this.c = n;
    }
    static getNormal(e, t, n, i) {
      i.subVectors(n, t), Xt.subVectors(e, t), i.cross(Xt);
      const r = i.lengthSq();
      return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
    }
    static getBarycoord(e, t, n, i, r) {
      Xt.subVectors(i, t), hn.subVectors(n, t), Er.subVectors(e, t);
      const a = Xt.dot(Xt), o = Xt.dot(hn), c = Xt.dot(Er), l = hn.dot(hn), h = hn.dot(Er), u = a * l - o * o;
      if (u === 0) return r.set(0, 0, 0), null;
      const d = 1 / u, f = (l * c - o * h) * d, g = (a * h - o * c) * d;
      return r.set(1 - f - g, g, f);
    }
    static containsPoint(e, t, n, i) {
      return this.getBarycoord(e, t, n, i, un) === null ? false : un.x >= 0 && un.y >= 0 && un.x + un.y <= 1;
    }
    static getInterpolation(e, t, n, i, r, a, o, c) {
      return this.getBarycoord(e, t, n, i, un) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(r, un.x), c.addScaledVector(a, un.y), c.addScaledVector(o, un.z), c);
    }
    static isFrontFacing(e, t, n, i) {
      return Xt.subVectors(n, t), hn.subVectors(e, t), Xt.cross(hn).dot(i) < 0;
    }
    set(e, t, n) {
      return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
    }
    setFromPointsAndIndices(e, t, n, i) {
      return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[i]), this;
    }
    setFromAttributeAndIndices(e, t, n, i) {
      return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, i), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
    }
    getArea() {
      return Xt.subVectors(this.c, this.b), hn.subVectors(this.a, this.b), Xt.cross(hn).length() * 0.5;
    }
    getMidpoint(e) {
      return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(e) {
      return Qt.getNormal(this.a, this.b, this.c, e);
    }
    getPlane(e) {
      return e.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(e, t) {
      return Qt.getBarycoord(e, this.a, this.b, this.c, t);
    }
    getInterpolation(e, t, n, i, r) {
      return Qt.getInterpolation(e, this.a, this.b, this.c, t, n, i, r);
    }
    containsPoint(e) {
      return Qt.containsPoint(e, this.a, this.b, this.c);
    }
    isFrontFacing(e) {
      return Qt.isFrontFacing(this.a, this.b, this.c, e);
    }
    intersectsBox(e) {
      return e.intersectsTriangle(this);
    }
    closestPointToPoint(e, t) {
      const n = this.a, i = this.b, r = this.c;
      let a, o;
      hi.subVectors(i, n), ui.subVectors(r, n), Tr.subVectors(e, n);
      const c = hi.dot(Tr), l = ui.dot(Tr);
      if (c <= 0 && l <= 0) return t.copy(n);
      br.subVectors(e, i);
      const h = hi.dot(br), u = ui.dot(br);
      if (h >= 0 && u <= h) return t.copy(i);
      const d = c * u - h * l;
      if (d <= 0 && c >= 0 && h <= 0) return a = c / (c - h), t.copy(n).addScaledVector(hi, a);
      Ar.subVectors(e, r);
      const f = hi.dot(Ar), g = ui.dot(Ar);
      if (g >= 0 && f <= g) return t.copy(r);
      const _ = f * l - c * g;
      if (_ <= 0 && l >= 0 && g <= 0) return o = l / (l - g), t.copy(n).addScaledVector(ui, o);
      const m = h * g - f * u;
      if (m <= 0 && u - h >= 0 && f - g >= 0) return Po.subVectors(r, i), o = (u - h) / (u - h + (f - g)), t.copy(i).addScaledVector(Po, o);
      const p = 1 / (m + _ + d);
      return a = _ * p, o = d * p, t.copy(n).addScaledVector(hi, a).addScaledVector(ui, o);
    }
    equals(e) {
      return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
    }
  }
  const sl = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  }, An = {
    h: 0,
    s: 0,
    l: 0
  }, xs = {
    h: 0,
    s: 0,
    l: 0
  };
  function wr(s, e, t) {
    return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? s + (e - s) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? s + (e - s) * 6 * (2 / 3 - t) : s;
  }
  class we {
    constructor(e, t, n) {
      return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
    }
    set(e, t, n) {
      if (t === void 0 && n === void 0) {
        const i = e;
        i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
      } else this.setRGB(e, t, n);
      return this;
    }
    setScalar(e) {
      return this.r = e, this.g = e, this.b = e, this;
    }
    setHex(e, t = vt) {
      return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, He.toWorkingColorSpace(this, t), this;
    }
    setRGB(e, t, n, i = He.workingColorSpace) {
      return this.r = e, this.g = t, this.b = n, He.toWorkingColorSpace(this, i), this;
    }
    setHSL(e, t, n, i = He.workingColorSpace) {
      if (e = Ha(e, 1), t = Mt(t, 0, 1), n = Mt(n, 0, 1), t === 0) this.r = this.g = this.b = n;
      else {
        const r = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
        this.r = wr(a, r, e + 1 / 3), this.g = wr(a, r, e), this.b = wr(a, r, e - 1 / 3);
      }
      return He.toWorkingColorSpace(this, i), this;
    }
    setStyle(e, t = vt) {
      function n(r) {
        r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
      }
      let i;
      if (i = /^(\w+)\(([^\)]*)\)/.exec(e)) {
        let r;
        const a = i[1], o = i[2];
        switch (a) {
          case "rgb":
          case "rgba":
            if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
            if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, t);
            break;
          case "hsl":
          case "hsla":
            if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + e);
        }
      } else if (i = /^\#([A-Fa-f\d]+)$/.exec(e)) {
        const r = i[1], a = r.length;
        if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
        if (a === 6) return this.setHex(parseInt(r, 16), t);
        console.warn("THREE.Color: Invalid hex color " + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = vt) {
      const n = sl[e.toLowerCase()];
      return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return this.r = e.r, this.g = e.g, this.b = e.b, this;
    }
    copySRGBToLinear(e) {
      return this.r = Ai(e.r), this.g = Ai(e.g), this.b = Ai(e.b), this;
    }
    copyLinearToSRGB(e) {
      return this.r = pr(e.r), this.g = pr(e.g), this.b = pr(e.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(e = vt) {
      return He.fromWorkingColorSpace(Et.copy(this), e), Math.round(Mt(Et.r * 255, 0, 255)) * 65536 + Math.round(Mt(Et.g * 255, 0, 255)) * 256 + Math.round(Mt(Et.b * 255, 0, 255));
    }
    getHexString(e = vt) {
      return ("000000" + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = He.workingColorSpace) {
      He.fromWorkingColorSpace(Et.copy(this), t);
      const n = Et.r, i = Et.g, r = Et.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
      let c, l;
      const h = (o + a) / 2;
      if (o === a) c = 0, l = 0;
      else {
        const u = a - o;
        switch (l = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
          case n:
            c = (i - r) / u + (i < r ? 6 : 0);
            break;
          case i:
            c = (r - n) / u + 2;
            break;
          case r:
            c = (n - i) / u + 4;
            break;
        }
        c /= 6;
      }
      return e.h = c, e.s = l, e.l = h, e;
    }
    getRGB(e, t = He.workingColorSpace) {
      return He.fromWorkingColorSpace(Et.copy(this), t), e.r = Et.r, e.g = Et.g, e.b = Et.b, e;
    }
    getStyle(e = vt) {
      He.fromWorkingColorSpace(Et.copy(this), e);
      const t = Et.r, n = Et.g, i = Et.b;
      return e !== vt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
    }
    offsetHSL(e, t, n) {
      return this.getHSL(An), this.setHSL(An.h + e, An.s + t, An.l + n);
    }
    add(e) {
      return this.r += e.r, this.g += e.g, this.b += e.b, this;
    }
    addColors(e, t) {
      return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
    }
    addScalar(e) {
      return this.r += e, this.g += e, this.b += e, this;
    }
    sub(e) {
      return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
    }
    multiply(e) {
      return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
    }
    multiplyScalar(e) {
      return this.r *= e, this.g *= e, this.b *= e, this;
    }
    lerp(e, t) {
      return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
    }
    lerpColors(e, t, n) {
      return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
    }
    lerpHSL(e, t) {
      this.getHSL(An), e.getHSL(xs);
      const n = es(An.h, xs.h, t), i = es(An.s, xs.s, t), r = es(An.l, xs.l, t);
      return this.setHSL(n, i, r), this;
    }
    setFromVector3(e) {
      return this.r = e.x, this.g = e.y, this.b = e.z, this;
    }
    applyMatrix3(e) {
      const t = this.r, n = this.g, i = this.b, r = e.elements;
      return this.r = r[0] * t + r[3] * n + r[6] * i, this.g = r[1] * t + r[4] * n + r[7] * i, this.b = r[2] * t + r[5] * n + r[8] * i, this;
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
    }
    fromBufferAttribute(e, t) {
      return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  }
  const Et = new we();
  we.NAMES = sl;
  let au = 0;
  class en extends Qn {
    constructor() {
      super(), this.isMaterial = true, Object.defineProperty(this, "id", {
        value: au++
      }), this.uuid = Kt(), this.name = "", this.type = "Material", this.blending = Ei, this.side = xn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = jr, this.blendDst = Zr, this.blendEquation = Yn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new we(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Ys, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = go, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ni, this.stencilZFail = ni, this.stencilZPass = ni, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(e) {
      this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
    }
    onBeforeRender() {
    }
    onBeforeCompile() {
    }
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(e) {
      if (e !== void 0) for (const t in e) {
        const n = e[t];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const i = this[t];
        if (i === void 0) {
          console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[t] = n;
      }
    }
    toJSON(e) {
      const t = e === void 0 || typeof e == "string";
      t && (e = {
        textures: {},
        images: {}
      });
      const n = {
        metadata: {
          version: 4.6,
          type: "Material",
          generator: "Material.toJSON"
        }
      };
      n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Ei && (n.blending = this.blending), this.side !== xn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== jr && (n.blendSrc = this.blendSrc), this.blendDst !== Zr && (n.blendDst = this.blendDst), this.blendEquation !== Yn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== Ys && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite), this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== go && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== ni && (n.stencilFail = this.stencilFail), this.stencilZFail !== ni && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== ni && (n.stencilZPass = this.stencilZPass), this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true), this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true), this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false), this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
      function i(r) {
        const a = [];
        for (const o in r) {
          const c = r[o];
          delete c.metadata, a.push(c);
        }
        return a;
      }
      if (t) {
        const r = i(e.textures), a = i(e.images);
        r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
      }
      return n;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
      const t = e.clippingPlanes;
      let n = null;
      if (t !== null) {
        const i = t.length;
        n = new Array(i);
        for (let r = 0; r !== i; ++r) n[r] = t[r].clone();
      }
      return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    onBuild() {
      console.warn("Material: onBuild() has been removed.");
    }
  }
  class jn extends en {
    constructor(e) {
      super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new we(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new tn(), this.combine = Bc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
    }
  }
  const lt = new C(), vs = new Me();
  class yt {
    constructor(e, t, n = false) {
      if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = true, this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = Aa, this._updateRange = {
        offset: 0,
        count: -1
      }, this.updateRanges = [], this.gpuType = Yt, this.version = 0;
    }
    onUploadCallback() {
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    get updateRange() {
      return bi("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), this._updateRange;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({
        start: e,
        count: t
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
    }
    copyAt(e, t, n) {
      e *= this.itemSize, n *= t.itemSize;
      for (let i = 0, r = this.itemSize; i < r; i++) this.array[e + i] = t.array[n + i];
      return this;
    }
    copyArray(e) {
      return this.array.set(e), this;
    }
    applyMatrix3(e) {
      if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) vs.fromBufferAttribute(this, t), vs.applyMatrix3(e), this.setXY(t, vs.x, vs.y);
      else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) lt.fromBufferAttribute(this, t), lt.applyMatrix3(e), this.setXYZ(t, lt.x, lt.y, lt.z);
      return this;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.count; t < n; t++) lt.fromBufferAttribute(this, t), lt.applyMatrix4(e), this.setXYZ(t, lt.x, lt.y, lt.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++) lt.fromBufferAttribute(this, t), lt.applyNormalMatrix(e), this.setXYZ(t, lt.x, lt.y, lt.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++) lt.fromBufferAttribute(this, t), lt.transformDirection(e), this.setXYZ(t, lt.x, lt.y, lt.z);
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    getComponent(e, t) {
      let n = this.array[e * this.itemSize + t];
      return this.normalized && (n = qt(n, this.array)), n;
    }
    setComponent(e, t, n) {
      return this.normalized && (n = Ye(n, this.array)), this.array[e * this.itemSize + t] = n, this;
    }
    getX(e) {
      let t = this.array[e * this.itemSize];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    setX(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.array[e * this.itemSize] = t, this;
    }
    getY(e) {
      let t = this.array[e * this.itemSize + 1];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    setY(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
    }
    getZ(e) {
      let t = this.array[e * this.itemSize + 2];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    setZ(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
    }
    getW(e) {
      let t = this.array[e * this.itemSize + 3];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    setW(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
    }
    setXY(e, t, n) {
      return e *= this.itemSize, this.normalized && (t = Ye(t, this.array), n = Ye(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
    }
    setXYZ(e, t, n, i) {
      return e *= this.itemSize, this.normalized && (t = Ye(t, this.array), n = Ye(n, this.array), i = Ye(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = i, this;
    }
    setXYZW(e, t, n, i, r) {
      return e *= this.itemSize, this.normalized && (t = Ye(t, this.array), n = Ye(n, this.array), i = Ye(i, this.array), r = Ye(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = i, this.array[e + 3] = r, this;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      const e = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized
      };
      return this.name !== "" && (e.name = this.name), this.usage !== Aa && (e.usage = this.usage), e;
    }
  }
  class rl extends yt {
    constructor(e, t, n) {
      super(new Uint16Array(e), t, n);
    }
  }
  class al extends yt {
    constructor(e, t, n) {
      super(new Uint32Array(e), t, n);
    }
  }
  class zt extends yt {
    constructor(e, t, n) {
      super(new Float32Array(e), t, n);
    }
  }
  let ou = 0;
  const Ft = new Le(), Rr = new tt(), di = new C(), Ut = new Mn(), Xi = new Mn(), ft = new C();
  class Ht extends Qn {
    constructor() {
      super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", {
        value: ou++
      }), this.uuid = Kt(), this.name = "", this.type = "BufferGeometry", this.index = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
        start: 0,
        count: 1 / 0
      }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(e) {
      return Array.isArray(e) ? this.index = new (el(e) ? al : rl)(e, 1) : this.index = e, this;
    }
    getAttribute(e) {
      return this.attributes[e];
    }
    setAttribute(e, t) {
      return this.attributes[e] = t, this;
    }
    deleteAttribute(e) {
      return delete this.attributes[e], this;
    }
    hasAttribute(e) {
      return this.attributes[e] !== void 0;
    }
    addGroup(e, t, n = 0) {
      this.groups.push({
        start: e,
        count: t,
        materialIndex: n
      });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(e, t) {
      this.drawRange.start = e, this.drawRange.count = t;
    }
    applyMatrix4(e) {
      const t = this.attributes.position;
      t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
      const n = this.attributes.normal;
      if (n !== void 0) {
        const r = new Ue().getNormalMatrix(e);
        n.applyNormalMatrix(r), n.needsUpdate = true;
      }
      const i = this.attributes.tangent;
      return i !== void 0 && (i.transformDirection(e), i.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
    }
    applyQuaternion(e) {
      return Ft.makeRotationFromQuaternion(e), this.applyMatrix4(Ft), this;
    }
    rotateX(e) {
      return Ft.makeRotationX(e), this.applyMatrix4(Ft), this;
    }
    rotateY(e) {
      return Ft.makeRotationY(e), this.applyMatrix4(Ft), this;
    }
    rotateZ(e) {
      return Ft.makeRotationZ(e), this.applyMatrix4(Ft), this;
    }
    translate(e, t, n) {
      return Ft.makeTranslation(e, t, n), this.applyMatrix4(Ft), this;
    }
    scale(e, t, n) {
      return Ft.makeScale(e, t, n), this.applyMatrix4(Ft), this;
    }
    lookAt(e) {
      return Rr.lookAt(e), Rr.updateMatrix(), this.applyMatrix4(Rr.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(di).negate(), this.translate(di.x, di.y, di.z), this;
    }
    setFromPoints(e) {
      const t = [];
      for (let n = 0, i = e.length; n < i; n++) {
        const r = e[n];
        t.push(r.x, r.y, r.z || 0);
      }
      return this.setAttribute("position", new zt(t, 3)), this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new Mn());
      const e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new C(-1 / 0, -1 / 0, -1 / 0), new C(1 / 0, 1 / 0, 1 / 0));
        return;
      }
      if (e !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, i = t.length; n < i; n++) {
          const r = t[n];
          Ut.setFromBufferAttribute(r), this.morphTargetsRelative ? (ft.addVectors(this.boundingBox.min, Ut.min), this.boundingBox.expandByPoint(ft), ft.addVectors(this.boundingBox.max, Ut.max), this.boundingBox.expandByPoint(ft)) : (this.boundingBox.expandByPoint(Ut.min), this.boundingBox.expandByPoint(Ut.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new nn());
      const e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
        return;
      }
      if (e) {
        const n = this.boundingSphere.center;
        if (Ut.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
          const o = t[r];
          Xi.setFromBufferAttribute(o), this.morphTargetsRelative ? (ft.addVectors(Ut.min, Xi.min), Ut.expandByPoint(ft), ft.addVectors(Ut.max, Xi.max), Ut.expandByPoint(ft)) : (Ut.expandByPoint(Xi.min), Ut.expandByPoint(Xi.max));
        }
        Ut.getCenter(n);
        let i = 0;
        for (let r = 0, a = e.count; r < a; r++) ft.fromBufferAttribute(e, r), i = Math.max(i, n.distanceToSquared(ft));
        if (t) for (let r = 0, a = t.length; r < a; r++) {
          const o = t[r], c = this.morphTargetsRelative;
          for (let l = 0, h = o.count; l < h; l++) ft.fromBufferAttribute(o, l), c && (di.fromBufferAttribute(e, l), ft.add(di)), i = Math.max(i, n.distanceToSquared(ft));
        }
        this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      const e = this.index, t = this.attributes;
      if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
        console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      const n = t.position, i = t.normal, r = t.uv;
      this.hasAttribute("tangent") === false && this.setAttribute("tangent", new yt(new Float32Array(4 * n.count), 4));
      const a = this.getAttribute("tangent"), o = [], c = [];
      for (let F = 0; F < n.count; F++) o[F] = new C(), c[F] = new C();
      const l = new C(), h = new C(), u = new C(), d = new Me(), f = new Me(), g = new Me(), _ = new C(), m = new C();
      function p(F, S, M) {
        l.fromBufferAttribute(n, F), h.fromBufferAttribute(n, S), u.fromBufferAttribute(n, M), d.fromBufferAttribute(r, F), f.fromBufferAttribute(r, S), g.fromBufferAttribute(r, M), h.sub(l), u.sub(l), f.sub(d), g.sub(d);
        const L = 1 / (f.x * g.y - g.x * f.y);
        isFinite(L) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -f.y).multiplyScalar(L), m.copy(u).multiplyScalar(f.x).addScaledVector(h, -g.x).multiplyScalar(L), o[F].add(_), o[S].add(_), o[M].add(_), c[F].add(m), c[S].add(m), c[M].add(m));
      }
      let E = this.groups;
      E.length === 0 && (E = [
        {
          start: 0,
          count: e.count
        }
      ]);
      for (let F = 0, S = E.length; F < S; ++F) {
        const M = E[F], L = M.start, X = M.count;
        for (let k = L, V = L + X; k < V; k += 3) p(e.getX(k + 0), e.getX(k + 1), e.getX(k + 2));
      }
      const y = new C(), T = new C(), U = new C(), A = new C();
      function R(F) {
        U.fromBufferAttribute(i, F), A.copy(U);
        const S = o[F];
        y.copy(S), y.sub(U.multiplyScalar(U.dot(S))).normalize(), T.crossVectors(A, S);
        const L = T.dot(c[F]) < 0 ? -1 : 1;
        a.setXYZW(F, y.x, y.y, y.z, L);
      }
      for (let F = 0, S = E.length; F < S; ++F) {
        const M = E[F], L = M.start, X = M.count;
        for (let k = L, V = L + X; k < V; k += 3) R(e.getX(k + 0)), R(e.getX(k + 1)), R(e.getX(k + 2));
      }
    }
    computeVertexNormals() {
      const e = this.index, t = this.getAttribute("position");
      if (t !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0) n = new yt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
        else for (let d = 0, f = n.count; d < f; d++) n.setXYZ(d, 0, 0, 0);
        const i = new C(), r = new C(), a = new C(), o = new C(), c = new C(), l = new C(), h = new C(), u = new C();
        if (e) for (let d = 0, f = e.count; d < f; d += 3) {
          const g = e.getX(d + 0), _ = e.getX(d + 1), m = e.getX(d + 2);
          i.fromBufferAttribute(t, g), r.fromBufferAttribute(t, _), a.fromBufferAttribute(t, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, g), c.fromBufferAttribute(n, _), l.fromBufferAttribute(n, m), o.add(h), c.add(h), l.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(_, c.x, c.y, c.z), n.setXYZ(m, l.x, l.y, l.z);
        }
        else for (let d = 0, f = t.count; d < f; d += 3) i.fromBufferAttribute(t, d + 0), r.fromBufferAttribute(t, d + 1), a.fromBufferAttribute(t, d + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
        this.normalizeNormals(), n.needsUpdate = true;
      }
    }
    normalizeNormals() {
      const e = this.attributes.normal;
      for (let t = 0, n = e.count; t < n; t++) ft.fromBufferAttribute(e, t), ft.normalize(), e.setXYZ(t, ft.x, ft.y, ft.z);
    }
    toNonIndexed() {
      function e(o, c) {
        const l = o.array, h = o.itemSize, u = o.normalized, d = new l.constructor(c.length * h);
        let f = 0, g = 0;
        for (let _ = 0, m = c.length; _ < m; _++) {
          o.isInterleavedBufferAttribute ? f = c[_] * o.data.stride + o.offset : f = c[_] * h;
          for (let p = 0; p < h; p++) d[g++] = l[f++];
        }
        return new yt(d, h, u);
      }
      if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      const t = new Ht(), n = this.index.array, i = this.attributes;
      for (const o in i) {
        const c = i[o], l = e(c, n);
        t.setAttribute(o, l);
      }
      const r = this.morphAttributes;
      for (const o in r) {
        const c = [], l = r[o];
        for (let h = 0, u = l.length; h < u; h++) {
          const d = l[h], f = e(d, n);
          c.push(f);
        }
        t.morphAttributes[o] = c;
      }
      t.morphTargetsRelative = this.morphTargetsRelative;
      const a = this.groups;
      for (let o = 0, c = a.length; o < c; o++) {
        const l = a[o];
        t.addGroup(l.start, l.count, l.materialIndex);
      }
      return t;
    }
    toJSON() {
      const e = {
        metadata: {
          version: 4.6,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON"
        }
      };
      if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
        const c = this.parameters;
        for (const l in c) c[l] !== void 0 && (e[l] = c[l]);
        return e;
      }
      e.data = {
        attributes: {}
      };
      const t = this.index;
      t !== null && (e.data.index = {
        type: t.array.constructor.name,
        array: Array.prototype.slice.call(t.array)
      });
      const n = this.attributes;
      for (const c in n) {
        const l = n[c];
        e.data.attributes[c] = l.toJSON(e.data);
      }
      const i = {};
      let r = false;
      for (const c in this.morphAttributes) {
        const l = this.morphAttributes[c], h = [];
        for (let u = 0, d = l.length; u < d; u++) {
          const f = l[u];
          h.push(f.toJSON(e.data));
        }
        h.length > 0 && (i[c] = h, r = true);
      }
      r && (e.data.morphAttributes = i, e.data.morphTargetsRelative = this.morphTargetsRelative);
      const a = this.groups;
      a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
      const o = this.boundingSphere;
      return o !== null && (e.data.boundingSphere = {
        center: o.center.toArray(),
        radius: o.radius
      }), e;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      const t = {};
      this.name = e.name;
      const n = e.index;
      n !== null && this.setIndex(n.clone(t));
      const i = e.attributes;
      for (const l in i) {
        const h = i[l];
        this.setAttribute(l, h.clone(t));
      }
      const r = e.morphAttributes;
      for (const l in r) {
        const h = [], u = r[l];
        for (let d = 0, f = u.length; d < f; d++) h.push(u[d].clone(t));
        this.morphAttributes[l] = h;
      }
      this.morphTargetsRelative = e.morphTargetsRelative;
      const a = e.groups;
      for (let l = 0, h = a.length; l < h; l++) {
        const u = a[l];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      const o = e.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      const c = e.boundingSphere;
      return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  }
  const Lo = new Le(), Hn = new os(), Ms = new nn(), Do = new C(), fi = new C(), pi = new C(), mi = new C(), Cr = new C(), ys = new C(), Ss = new Me(), Es = new Me(), Ts = new Me(), Io = new C(), Uo = new C(), No = new C(), bs = new C(), As = new C();
  class pt extends tt {
    constructor(e = new Ht(), t = new jn()) {
      super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes, n = Object.keys(t);
      if (n.length > 0) {
        const i = t[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = i.length; r < a; r++) {
            const o = i[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
          }
        }
      }
    }
    getVertexPosition(e, t) {
      const n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
      t.fromBufferAttribute(i, e);
      const o = this.morphTargetInfluences;
      if (r && o) {
        ys.set(0, 0, 0);
        for (let c = 0, l = r.length; c < l; c++) {
          const h = o[c], u = r[c];
          h !== 0 && (Cr.fromBufferAttribute(u, e), a ? ys.addScaledVector(Cr, h) : ys.addScaledVector(Cr.sub(t), h));
        }
        t.add(ys);
      }
      return t;
    }
    raycast(e, t) {
      const n = this.geometry, i = this.material, r = this.matrixWorld;
      i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Ms.copy(n.boundingSphere), Ms.applyMatrix4(r), Hn.copy(e.ray).recast(e.near), !(Ms.containsPoint(Hn.origin) === false && (Hn.intersectSphere(Ms, Do) === null || Hn.origin.distanceToSquared(Do) > (e.far - e.near) ** 2)) && (Lo.copy(r).invert(), Hn.copy(e.ray).applyMatrix4(Lo), !(n.boundingBox !== null && Hn.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t, Hn)));
    }
    _computeIntersections(e, t, n) {
      let i;
      const r = this.geometry, a = this.material, o = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
      if (o !== null) if (Array.isArray(a)) for (let g = 0, _ = d.length; g < _; g++) {
        const m = d[g], p = a[m.materialIndex], E = Math.max(m.start, f.start), y = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
        for (let T = E, U = y; T < U; T += 3) {
          const A = o.getX(T), R = o.getX(T + 1), F = o.getX(T + 2);
          i = ws(this, p, e, n, l, h, u, A, R, F), i && (i.faceIndex = Math.floor(T / 3), i.face.materialIndex = m.materialIndex, t.push(i));
        }
      }
      else {
        const g = Math.max(0, f.start), _ = Math.min(o.count, f.start + f.count);
        for (let m = g, p = _; m < p; m += 3) {
          const E = o.getX(m), y = o.getX(m + 1), T = o.getX(m + 2);
          i = ws(this, a, e, n, l, h, u, E, y, T), i && (i.faceIndex = Math.floor(m / 3), t.push(i));
        }
      }
      else if (c !== void 0) if (Array.isArray(a)) for (let g = 0, _ = d.length; g < _; g++) {
        const m = d[g], p = a[m.materialIndex], E = Math.max(m.start, f.start), y = Math.min(c.count, Math.min(m.start + m.count, f.start + f.count));
        for (let T = E, U = y; T < U; T += 3) {
          const A = T, R = T + 1, F = T + 2;
          i = ws(this, p, e, n, l, h, u, A, R, F), i && (i.faceIndex = Math.floor(T / 3), i.face.materialIndex = m.materialIndex, t.push(i));
        }
      }
      else {
        const g = Math.max(0, f.start), _ = Math.min(c.count, f.start + f.count);
        for (let m = g, p = _; m < p; m += 3) {
          const E = m, y = m + 1, T = m + 2;
          i = ws(this, a, e, n, l, h, u, E, y, T), i && (i.faceIndex = Math.floor(m / 3), t.push(i));
        }
      }
    }
  }
  function cu(s, e, t, n, i, r, a, o) {
    let c;
    if (e.side === Ct ? c = n.intersectTriangle(a, r, i, true, o) : c = n.intersectTriangle(i, r, a, e.side === xn, o), c === null) return null;
    As.copy(o), As.applyMatrix4(s.matrixWorld);
    const l = t.ray.origin.distanceTo(As);
    return l < t.near || l > t.far ? null : {
      distance: l,
      point: As.clone(),
      object: s
    };
  }
  function ws(s, e, t, n, i, r, a, o, c, l) {
    s.getVertexPosition(o, fi), s.getVertexPosition(c, pi), s.getVertexPosition(l, mi);
    const h = cu(s, e, t, n, fi, pi, mi, bs);
    if (h) {
      i && (Ss.fromBufferAttribute(i, o), Es.fromBufferAttribute(i, c), Ts.fromBufferAttribute(i, l), h.uv = Qt.getInterpolation(bs, fi, pi, mi, Ss, Es, Ts, new Me())), r && (Ss.fromBufferAttribute(r, o), Es.fromBufferAttribute(r, c), Ts.fromBufferAttribute(r, l), h.uv1 = Qt.getInterpolation(bs, fi, pi, mi, Ss, Es, Ts, new Me())), a && (Io.fromBufferAttribute(a, o), Uo.fromBufferAttribute(a, c), No.fromBufferAttribute(a, l), h.normal = Qt.getInterpolation(bs, fi, pi, mi, Io, Uo, No, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
      const u = {
        a: o,
        b: c,
        c: l,
        normal: new C(),
        materialIndex: 0
      };
      Qt.getNormal(fi, pi, mi, u.normal), h.face = u;
    }
    return h;
  }
  class _n extends Ht {
    constructor(e = 1, t = 1, n = 1, i = 1, r = 1, a = 1) {
      super(), this.type = "BoxGeometry", this.parameters = {
        width: e,
        height: t,
        depth: n,
        widthSegments: i,
        heightSegments: r,
        depthSegments: a
      };
      const o = this;
      i = Math.floor(i), r = Math.floor(r), a = Math.floor(a);
      const c = [], l = [], h = [], u = [];
      let d = 0, f = 0;
      g("z", "y", "x", -1, -1, n, t, e, a, r, 0), g("z", "y", "x", 1, -1, n, t, -e, a, r, 1), g("x", "z", "y", 1, 1, e, n, t, i, a, 2), g("x", "z", "y", 1, -1, e, n, -t, i, a, 3), g("x", "y", "z", 1, -1, e, t, n, i, r, 4), g("x", "y", "z", -1, -1, e, t, -n, i, r, 5), this.setIndex(c), this.setAttribute("position", new zt(l, 3)), this.setAttribute("normal", new zt(h, 3)), this.setAttribute("uv", new zt(u, 2));
      function g(_, m, p, E, y, T, U, A, R, F, S) {
        const M = T / R, L = U / F, X = T / 2, k = U / 2, V = A / 2, Z = R + 1, H = F + 1;
        let $ = 0, z = 0;
        const ae = new C();
        for (let he = 0; he < H; he++) {
          const me = he * L - k;
          for (let Be = 0; Be < Z; Be++) {
            const je = Be * M - X;
            ae[_] = je * E, ae[m] = me * y, ae[p] = V, l.push(ae.x, ae.y, ae.z), ae[_] = 0, ae[m] = 0, ae[p] = A > 0 ? 1 : -1, h.push(ae.x, ae.y, ae.z), u.push(Be / R), u.push(1 - he / F), $ += 1;
          }
        }
        for (let he = 0; he < F; he++) for (let me = 0; me < R; me++) {
          const Be = d + me + Z * he, je = d + me + Z * (he + 1), G = d + (me + 1) + Z * (he + 1), J = d + (me + 1) + Z * he;
          c.push(Be, je, J), c.push(je, G, J), z += 6;
        }
        o.addGroup(f, z, S), f += z, d += $;
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new _n(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
    }
  }
  function Ui(s) {
    const e = {};
    for (const t in s) {
      e[t] = {};
      for (const n in s[t]) {
        const i = s[t][n];
        i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = i.clone() : Array.isArray(i) ? e[t][n] = i.slice() : e[t][n] = i;
      }
    }
    return e;
  }
  function bt(s) {
    const e = {};
    for (let t = 0; t < s.length; t++) {
      const n = Ui(s[t]);
      for (const i in n) e[i] = n[i];
    }
    return e;
  }
  function lu(s) {
    const e = [];
    for (let t = 0; t < s.length; t++) e.push(s[t].clone());
    return e;
  }
  function ol(s) {
    const e = s.getRenderTarget();
    return e === null ? s.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : He.workingColorSpace;
  }
  const hu = {
    clone: Ui,
    merge: bt
  };
  var uu = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, du = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
  class On extends en {
    constructor(e) {
      super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = uu, this.fragmentShader = du, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = {
        clipCullDistance: false,
        multiDraw: false
      }, this.defaultAttributeValues = {
        color: [
          1,
          1,
          1
        ],
        uv: [
          0,
          0
        ],
        uv1: [
          0,
          0
        ]
      }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Ui(e.uniforms), this.uniformsGroups = lu(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
    }
    toJSON(e) {
      const t = super.toJSON(e);
      t.glslVersion = this.glslVersion, t.uniforms = {};
      for (const i in this.uniforms) {
        const a = this.uniforms[i].value;
        a && a.isTexture ? t.uniforms[i] = {
          type: "t",
          value: a.toJSON(e).uuid
        } : a && a.isColor ? t.uniforms[i] = {
          type: "c",
          value: a.getHex()
        } : a && a.isVector2 ? t.uniforms[i] = {
          type: "v2",
          value: a.toArray()
        } : a && a.isVector3 ? t.uniforms[i] = {
          type: "v3",
          value: a.toArray()
        } : a && a.isVector4 ? t.uniforms[i] = {
          type: "v4",
          value: a.toArray()
        } : a && a.isMatrix3 ? t.uniforms[i] = {
          type: "m3",
          value: a.toArray()
        } : a && a.isMatrix4 ? t.uniforms[i] = {
          type: "m4",
          value: a.toArray()
        } : t.uniforms[i] = {
          value: a
        };
      }
      Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
      const n = {};
      for (const i in this.extensions) this.extensions[i] === true && (n[i] = true);
      return Object.keys(n).length > 0 && (t.extensions = n), t;
    }
  }
  let cl = class extends tt {
    constructor() {
      super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new Le(), this.projectionMatrix = new Le(), this.projectionMatrixInverse = new Le(), this.coordinateSystem = gn;
    }
    copy(e, t) {
      return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(e, t) {
      super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  const wn = new C(), Oo = new Me(), Fo = new Me();
  class At extends cl {
    constructor(e = 50, t = 1, n = 0.1, i = 2e3) {
      super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
    }
    setFocalLength(e) {
      const t = 0.5 * this.getFilmHeight() / e;
      this.fov = Ii * 2 * Math.atan(t), this.updateProjectionMatrix();
    }
    getFocalLength() {
      const e = Math.tan(Qi * 0.5 * this.fov);
      return 0.5 * this.getFilmHeight() / e;
    }
    getEffectiveFOV() {
      return Ii * 2 * Math.atan(Math.tan(Qi * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(e, t, n) {
      wn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(wn.x, wn.y).multiplyScalar(-e / wn.z), wn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(wn.x, wn.y).multiplyScalar(-e / wn.z);
    }
    getViewSize(e, t) {
      return this.getViewBounds(e, Oo, Fo), t.subVectors(Fo, Oo);
    }
    setViewOffset(e, t, n, i, r, a) {
      this.aspect = e / t, this.view === null && (this.view = {
        enabled: true,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      const e = this.near;
      let t = e * Math.tan(Qi * 0.5 * this.fov) / this.zoom, n = 2 * t, i = this.aspect * n, r = -0.5 * i;
      const a = this.view;
      if (this.view !== null && this.view.enabled) {
        const c = a.fullWidth, l = a.fullHeight;
        r += a.offsetX * i / c, t -= a.offsetY * n / l, i *= a.width / c, n *= a.height / l;
      }
      const o = this.filmOffset;
      o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, t, t - n, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
    }
  }
  const gi = -90, _i = 1;
  class fu extends tt {
    constructor(e, t, n) {
      super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      const i = new At(gi, _i, e, t);
      i.layers = this.layers, this.add(i);
      const r = new At(gi, _i, e, t);
      r.layers = this.layers, this.add(r);
      const a = new At(gi, _i, e, t);
      a.layers = this.layers, this.add(a);
      const o = new At(gi, _i, e, t);
      o.layers = this.layers, this.add(o);
      const c = new At(gi, _i, e, t);
      c.layers = this.layers, this.add(c);
      const l = new At(gi, _i, e, t);
      l.layers = this.layers, this.add(l);
    }
    updateCoordinateSystem() {
      const e = this.coordinateSystem, t = this.children.concat(), [n, i, r, a, o, c] = t;
      for (const l of t) this.remove(l);
      if (e === gn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
      else if (e === Js) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
      else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
      for (const l of t) this.add(l), l.updateMatrixWorld();
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      const { renderTarget: n, activeMipmapLevel: i } = this;
      this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
      const [r, a, o, c, l, h] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), g = e.xr.enabled;
      e.xr.enabled = false;
      const _ = n.texture.generateMipmaps;
      n.texture.generateMipmaps = false, e.setRenderTarget(n, 0, i), e.render(t, r), e.setRenderTarget(n, 1, i), e.render(t, a), e.setRenderTarget(n, 2, i), e.render(t, o), e.setRenderTarget(n, 3, i), e.render(t, c), e.setRenderTarget(n, 4, i), e.render(t, l), n.texture.generateMipmaps = _, e.setRenderTarget(n, 5, i), e.render(t, h), e.setRenderTarget(u, d, f), e.xr.enabled = g, n.texture.needsPMREMUpdate = true;
    }
  }
  class ll extends mt {
    constructor(e, t, n, i, r, a, o, c, l, h) {
      e = e !== void 0 ? e : [], t = t !== void 0 ? t : Ri, super(e, t, n, i, r, a, o, c, l, h), this.isCubeTexture = true, this.flipY = false;
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  }
  class pu extends Jn {
    constructor(e = 1, t = {}) {
      super(e, e, t), this.isWebGLCubeRenderTarget = true;
      const n = {
        width: e,
        height: e,
        depth: 1
      }, i = [
        n,
        n,
        n,
        n,
        n,
        n
      ];
      this.texture = new ll(i, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = t.generateMipmaps !== void 0 ? t.generateMipmaps : false, this.texture.minFilter = t.minFilter !== void 0 ? t.minFilter : Nt;
    }
    fromEquirectangularTexture(e, t) {
      this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
      const n = {
        uniforms: {
          tEquirect: {
            value: null
          }
        },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      }, i = new _n(5, 5, 5), r = new On({
        name: "CubemapFromEquirect",
        uniforms: Ui(n.uniforms),
        vertexShader: n.vertexShader,
        fragmentShader: n.fragmentShader,
        side: Ct,
        blending: Un
      });
      r.uniforms.tEquirect.value = t;
      const a = new pt(i, r), o = t.minFilter;
      return t.minFilter === mn && (t.minFilter = Nt), new fu(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
    }
    clear(e, t, n, i) {
      const r = e.getRenderTarget();
      for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, n, i);
      e.setRenderTarget(r);
    }
  }
  const Pr = new C(), mu = new C(), gu = new Ue();
  class Cn {
    constructor(e = new C(1, 0, 0), t = 0) {
      this.isPlane = true, this.normal = e, this.constant = t;
    }
    set(e, t) {
      return this.normal.copy(e), this.constant = t, this;
    }
    setComponents(e, t, n, i) {
      return this.normal.set(e, t, n), this.constant = i, this;
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
    }
    setFromCoplanarPoints(e, t, n) {
      const i = Pr.subVectors(n, t).cross(mu.subVectors(e, t)).normalize();
      return this.setFromNormalAndCoplanarPoint(i, e), this;
    }
    copy(e) {
      return this.normal.copy(e.normal), this.constant = e.constant, this;
    }
    normalize() {
      const e = 1 / this.normal.length();
      return this.normal.multiplyScalar(e), this.constant *= e, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
    }
    intersectLine(e, t) {
      const n = e.delta(Pr), i = this.normal.dot(n);
      if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      const r = -(e.start.dot(this.normal) + this.constant) / i;
      return r < 0 || r > 1 ? null : t.copy(e.start).addScaledVector(n, r);
    }
    intersectsLine(e) {
      const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
      return t < 0 && n > 0 || n < 0 && t > 0;
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      const n = t || gu.getNormalMatrix(e), i = this.coplanarPoint(Pr).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
      return this.constant = -i.dot(r), this;
    }
    translate(e) {
      return this.constant -= e.dot(this.normal), this;
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }
  const Vn = new nn(), Rs = new C();
  class Va {
    constructor(e = new Cn(), t = new Cn(), n = new Cn(), i = new Cn(), r = new Cn(), a = new Cn()) {
      this.planes = [
        e,
        t,
        n,
        i,
        r,
        a
      ];
    }
    set(e, t, n, i, r, a) {
      const o = this.planes;
      return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(i), o[4].copy(r), o[5].copy(a), this;
    }
    copy(e) {
      const t = this.planes;
      for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
      return this;
    }
    setFromProjectionMatrix(e, t = gn) {
      const n = this.planes, i = e.elements, r = i[0], a = i[1], o = i[2], c = i[3], l = i[4], h = i[5], u = i[6], d = i[7], f = i[8], g = i[9], _ = i[10], m = i[11], p = i[12], E = i[13], y = i[14], T = i[15];
      if (n[0].setComponents(c - r, d - l, m - f, T - p).normalize(), n[1].setComponents(c + r, d + l, m + f, T + p).normalize(), n[2].setComponents(c + a, d + h, m + g, T + E).normalize(), n[3].setComponents(c - a, d - h, m - g, T - E).normalize(), n[4].setComponents(c - o, d - u, m - _, T - y).normalize(), t === gn) n[5].setComponents(c + o, d + u, m + _, T + y).normalize();
      else if (t === Js) n[5].setComponents(o, u, _, y).normalize();
      else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
      return this;
    }
    intersectsObject(e) {
      if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
      else {
        const t = e.geometry;
        t.boundingSphere === null && t.computeBoundingSphere(), Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
      }
      return this.intersectsSphere(Vn);
    }
    intersectsSprite(e) {
      return Vn.center.set(0, 0, 0), Vn.radius = 0.7071067811865476, Vn.applyMatrix4(e.matrixWorld), this.intersectsSphere(Vn);
    }
    intersectsSphere(e) {
      const t = this.planes, n = e.center, i = -e.radius;
      for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < i) return false;
      return true;
    }
    intersectsBox(e) {
      const t = this.planes;
      for (let n = 0; n < 6; n++) {
        const i = t[n];
        if (Rs.x = i.normal.x > 0 ? e.max.x : e.min.x, Rs.y = i.normal.y > 0 ? e.max.y : e.min.y, Rs.z = i.normal.z > 0 ? e.max.z : e.min.z, i.distanceToPoint(Rs) < 0) return false;
      }
      return true;
    }
    containsPoint(e) {
      const t = this.planes;
      for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
      return true;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }
  function hl() {
    let s = null, e = false, t = null, n = null;
    function i(r, a) {
      t(r, a), n = s.requestAnimationFrame(i);
    }
    return {
      start: function() {
        e !== true && t !== null && (n = s.requestAnimationFrame(i), e = true);
      },
      stop: function() {
        s.cancelAnimationFrame(n), e = false;
      },
      setAnimationLoop: function(r) {
        t = r;
      },
      setContext: function(r) {
        s = r;
      }
    };
  }
  function _u(s) {
    const e = /* @__PURE__ */ new WeakMap();
    function t(o, c) {
      const l = o.array, h = o.usage, u = l.byteLength, d = s.createBuffer();
      s.bindBuffer(c, d), s.bufferData(c, l, h), o.onUploadCallback();
      let f;
      if (l instanceof Float32Array) f = s.FLOAT;
      else if (l instanceof Uint16Array) o.isFloat16BufferAttribute ? f = s.HALF_FLOAT : f = s.UNSIGNED_SHORT;
      else if (l instanceof Int16Array) f = s.SHORT;
      else if (l instanceof Uint32Array) f = s.UNSIGNED_INT;
      else if (l instanceof Int32Array) f = s.INT;
      else if (l instanceof Int8Array) f = s.BYTE;
      else if (l instanceof Uint8Array) f = s.UNSIGNED_BYTE;
      else if (l instanceof Uint8ClampedArray) f = s.UNSIGNED_BYTE;
      else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
      return {
        buffer: d,
        type: f,
        bytesPerElement: l.BYTES_PER_ELEMENT,
        version: o.version,
        size: u
      };
    }
    function n(o, c, l) {
      const h = c.array, u = c._updateRange, d = c.updateRanges;
      if (s.bindBuffer(l, o), u.count === -1 && d.length === 0 && s.bufferSubData(l, 0, h), d.length !== 0) {
        for (let f = 0, g = d.length; f < g; f++) {
          const _ = d[f];
          s.bufferSubData(l, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
        }
        c.clearUpdateRanges();
      }
      u.count !== -1 && (s.bufferSubData(l, u.offset * h.BYTES_PER_ELEMENT, h, u.offset, u.count), u.count = -1), c.onUploadCallback();
    }
    function i(o) {
      return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
    }
    function r(o) {
      o.isInterleavedBufferAttribute && (o = o.data);
      const c = e.get(o);
      c && (s.deleteBuffer(c.buffer), e.delete(o));
    }
    function a(o, c) {
      if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
        const h = e.get(o);
        (!h || h.version < o.version) && e.set(o, {
          buffer: o.buffer,
          type: o.type,
          bytesPerElement: o.elementSize,
          version: o.version
        });
        return;
      }
      const l = e.get(o);
      if (l === void 0) e.set(o, t(o, c));
      else if (l.version < o.version) {
        if (l.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        n(l.buffer, o, c), l.version = o.version;
      }
    }
    return {
      get: i,
      remove: r,
      update: a
    };
  }
  class sr extends Ht {
    constructor(e = 1, t = 1, n = 1, i = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = {
        width: e,
        height: t,
        widthSegments: n,
        heightSegments: i
      };
      const r = e / 2, a = t / 2, o = Math.floor(n), c = Math.floor(i), l = o + 1, h = c + 1, u = e / o, d = t / c, f = [], g = [], _ = [], m = [];
      for (let p = 0; p < h; p++) {
        const E = p * d - a;
        for (let y = 0; y < l; y++) {
          const T = y * u - r;
          g.push(T, -E, 0), _.push(0, 0, 1), m.push(y / o), m.push(1 - p / c);
        }
      }
      for (let p = 0; p < c; p++) for (let E = 0; E < o; E++) {
        const y = E + l * p, T = E + l * (p + 1), U = E + 1 + l * (p + 1), A = E + 1 + l * p;
        f.push(y, T, A), f.push(T, U, A);
      }
      this.setIndex(f), this.setAttribute("position", new zt(g, 3)), this.setAttribute("normal", new zt(_, 3)), this.setAttribute("uv", new zt(m, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new sr(e.width, e.height, e.widthSegments, e.heightSegments);
    }
  }
  var xu = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, vu = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Mu = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, yu = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Su = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Eu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Tu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, bu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Au = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, wu = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ru = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Cu = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Pu = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Lu = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Du = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Iu = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Uu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Nu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Ou = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Fu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Bu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, ku = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, zu = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Hu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Vu = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Gu = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Wu = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Xu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, qu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Yu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Ku = "gl_FragColor = linearToOutputTexel( gl_FragColor );", ju = `
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Zu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, $u = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Ju = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Qu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, ed = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, td = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, nd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, id = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, sd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, rd = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, ad = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, od = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, cd = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, ld = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, hd = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, ud = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, dd = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, fd = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, pd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, md = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, gd = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, _d = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, xd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, vd = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Md = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, yd = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Sd = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Ed = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Td = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, bd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Ad = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, wd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Rd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Cd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Pd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Ld = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Dd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Id = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Ud = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Nd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Od = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Fd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Bd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, kd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, zd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Hd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Vd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Gd = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Wd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Xd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, qd = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Yd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Kd = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, jd = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Zd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, $d = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Jd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Qd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, ef = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, tf = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, nf = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, sf = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, rf = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, af = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, of = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, cf = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, lf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, hf = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, uf = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, df = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, ff = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, pf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, mf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, gf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, _f = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
  const xf = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, vf = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Mf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, yf = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Sf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Ef = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Tf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, bf = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Af = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, wf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Rf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Cf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Pf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Lf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Df = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, If = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Uf = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Nf = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Of = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Ff = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Bf = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, kf = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, zf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Hf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Vf = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Gf = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Wf = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Xf = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, qf = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Yf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Kf = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, jf = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Zf = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, $f = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ie = {
    alphahash_fragment: xu,
    alphahash_pars_fragment: vu,
    alphamap_fragment: Mu,
    alphamap_pars_fragment: yu,
    alphatest_fragment: Su,
    alphatest_pars_fragment: Eu,
    aomap_fragment: Tu,
    aomap_pars_fragment: bu,
    batching_pars_vertex: Au,
    batching_vertex: wu,
    begin_vertex: Ru,
    beginnormal_vertex: Cu,
    bsdfs: Pu,
    iridescence_fragment: Lu,
    bumpmap_pars_fragment: Du,
    clipping_planes_fragment: Iu,
    clipping_planes_pars_fragment: Uu,
    clipping_planes_pars_vertex: Nu,
    clipping_planes_vertex: Ou,
    color_fragment: Fu,
    color_pars_fragment: Bu,
    color_pars_vertex: ku,
    color_vertex: zu,
    common: Hu,
    cube_uv_reflection_fragment: Vu,
    defaultnormal_vertex: Gu,
    displacementmap_pars_vertex: Wu,
    displacementmap_vertex: Xu,
    emissivemap_fragment: qu,
    emissivemap_pars_fragment: Yu,
    colorspace_fragment: Ku,
    colorspace_pars_fragment: ju,
    envmap_fragment: Zu,
    envmap_common_pars_fragment: $u,
    envmap_pars_fragment: Ju,
    envmap_pars_vertex: Qu,
    envmap_physical_pars_fragment: hd,
    envmap_vertex: ed,
    fog_vertex: td,
    fog_pars_vertex: nd,
    fog_fragment: id,
    fog_pars_fragment: sd,
    gradientmap_pars_fragment: rd,
    lightmap_pars_fragment: ad,
    lights_lambert_fragment: od,
    lights_lambert_pars_fragment: cd,
    lights_pars_begin: ld,
    lights_toon_fragment: ud,
    lights_toon_pars_fragment: dd,
    lights_phong_fragment: fd,
    lights_phong_pars_fragment: pd,
    lights_physical_fragment: md,
    lights_physical_pars_fragment: gd,
    lights_fragment_begin: _d,
    lights_fragment_maps: xd,
    lights_fragment_end: vd,
    logdepthbuf_fragment: Md,
    logdepthbuf_pars_fragment: yd,
    logdepthbuf_pars_vertex: Sd,
    logdepthbuf_vertex: Ed,
    map_fragment: Td,
    map_pars_fragment: bd,
    map_particle_fragment: Ad,
    map_particle_pars_fragment: wd,
    metalnessmap_fragment: Rd,
    metalnessmap_pars_fragment: Cd,
    morphinstance_vertex: Pd,
    morphcolor_vertex: Ld,
    morphnormal_vertex: Dd,
    morphtarget_pars_vertex: Id,
    morphtarget_vertex: Ud,
    normal_fragment_begin: Nd,
    normal_fragment_maps: Od,
    normal_pars_fragment: Fd,
    normal_pars_vertex: Bd,
    normal_vertex: kd,
    normalmap_pars_fragment: zd,
    clearcoat_normal_fragment_begin: Hd,
    clearcoat_normal_fragment_maps: Vd,
    clearcoat_pars_fragment: Gd,
    iridescence_pars_fragment: Wd,
    opaque_fragment: Xd,
    packing: qd,
    premultiplied_alpha_fragment: Yd,
    project_vertex: Kd,
    dithering_fragment: jd,
    dithering_pars_fragment: Zd,
    roughnessmap_fragment: $d,
    roughnessmap_pars_fragment: Jd,
    shadowmap_pars_fragment: Qd,
    shadowmap_pars_vertex: ef,
    shadowmap_vertex: tf,
    shadowmask_pars_fragment: nf,
    skinbase_vertex: sf,
    skinning_pars_vertex: rf,
    skinning_vertex: af,
    skinnormal_vertex: of,
    specularmap_fragment: cf,
    specularmap_pars_fragment: lf,
    tonemapping_fragment: hf,
    tonemapping_pars_fragment: uf,
    transmission_fragment: df,
    transmission_pars_fragment: ff,
    uv_pars_fragment: pf,
    uv_pars_vertex: mf,
    uv_vertex: gf,
    worldpos_vertex: _f,
    background_vert: xf,
    background_frag: vf,
    backgroundCube_vert: Mf,
    backgroundCube_frag: yf,
    cube_vert: Sf,
    cube_frag: Ef,
    depth_vert: Tf,
    depth_frag: bf,
    distanceRGBA_vert: Af,
    distanceRGBA_frag: wf,
    equirect_vert: Rf,
    equirect_frag: Cf,
    linedashed_vert: Pf,
    linedashed_frag: Lf,
    meshbasic_vert: Df,
    meshbasic_frag: If,
    meshlambert_vert: Uf,
    meshlambert_frag: Nf,
    meshmatcap_vert: Of,
    meshmatcap_frag: Ff,
    meshnormal_vert: Bf,
    meshnormal_frag: kf,
    meshphong_vert: zf,
    meshphong_frag: Hf,
    meshphysical_vert: Vf,
    meshphysical_frag: Gf,
    meshtoon_vert: Wf,
    meshtoon_frag: Xf,
    points_vert: qf,
    points_frag: Yf,
    shadow_vert: Kf,
    shadow_frag: jf,
    sprite_vert: Zf,
    sprite_frag: $f
  }, ie = {
    common: {
      diffuse: {
        value: new we(16777215)
      },
      opacity: {
        value: 1
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new Ue()
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new Ue()
      },
      alphaTest: {
        value: 0
      }
    },
    specularmap: {
      specularMap: {
        value: null
      },
      specularMapTransform: {
        value: new Ue()
      }
    },
    envmap: {
      envMap: {
        value: null
      },
      envMapRotation: {
        value: new Ue()
      },
      flipEnvMap: {
        value: -1
      },
      reflectivity: {
        value: 1
      },
      ior: {
        value: 1.5
      },
      refractionRatio: {
        value: 0.98
      }
    },
    aomap: {
      aoMap: {
        value: null
      },
      aoMapIntensity: {
        value: 1
      },
      aoMapTransform: {
        value: new Ue()
      }
    },
    lightmap: {
      lightMap: {
        value: null
      },
      lightMapIntensity: {
        value: 1
      },
      lightMapTransform: {
        value: new Ue()
      }
    },
    bumpmap: {
      bumpMap: {
        value: null
      },
      bumpMapTransform: {
        value: new Ue()
      },
      bumpScale: {
        value: 1
      }
    },
    normalmap: {
      normalMap: {
        value: null
      },
      normalMapTransform: {
        value: new Ue()
      },
      normalScale: {
        value: new Me(1, 1)
      }
    },
    displacementmap: {
      displacementMap: {
        value: null
      },
      displacementMapTransform: {
        value: new Ue()
      },
      displacementScale: {
        value: 1
      },
      displacementBias: {
        value: 0
      }
    },
    emissivemap: {
      emissiveMap: {
        value: null
      },
      emissiveMapTransform: {
        value: new Ue()
      }
    },
    metalnessmap: {
      metalnessMap: {
        value: null
      },
      metalnessMapTransform: {
        value: new Ue()
      }
    },
    roughnessmap: {
      roughnessMap: {
        value: null
      },
      roughnessMapTransform: {
        value: new Ue()
      }
    },
    gradientmap: {
      gradientMap: {
        value: null
      }
    },
    fog: {
      fogDensity: {
        value: 25e-5
      },
      fogNear: {
        value: 1
      },
      fogFar: {
        value: 2e3
      },
      fogColor: {
        value: new we(16777215)
      }
    },
    lights: {
      ambientLightColor: {
        value: []
      },
      lightProbe: {
        value: []
      },
      directionalLights: {
        value: [],
        properties: {
          direction: {},
          color: {}
        }
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      directionalShadowMap: {
        value: []
      },
      directionalShadowMatrix: {
        value: []
      },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {}
        }
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      spotLightMap: {
        value: []
      },
      spotShadowMap: {
        value: []
      },
      spotLightMatrix: {
        value: []
      },
      pointLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          decay: {},
          distance: {}
        }
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {}
        }
      },
      pointShadowMap: {
        value: []
      },
      pointShadowMatrix: {
        value: []
      },
      hemisphereLights: {
        value: [],
        properties: {
          direction: {},
          skyColor: {},
          groundColor: {}
        }
      },
      rectAreaLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          width: {},
          height: {}
        }
      },
      ltc_1: {
        value: null
      },
      ltc_2: {
        value: null
      }
    },
    points: {
      diffuse: {
        value: new we(16777215)
      },
      opacity: {
        value: 1
      },
      size: {
        value: 1
      },
      scale: {
        value: 1
      },
      map: {
        value: null
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new Ue()
      },
      alphaTest: {
        value: 0
      },
      uvTransform: {
        value: new Ue()
      }
    },
    sprite: {
      diffuse: {
        value: new we(16777215)
      },
      opacity: {
        value: 1
      },
      center: {
        value: new Me(0.5, 0.5)
      },
      rotation: {
        value: 0
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new Ue()
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new Ue()
      },
      alphaTest: {
        value: 0
      }
    }
  }, $t = {
    basic: {
      uniforms: bt([
        ie.common,
        ie.specularmap,
        ie.envmap,
        ie.aomap,
        ie.lightmap,
        ie.fog
      ]),
      vertexShader: Ie.meshbasic_vert,
      fragmentShader: Ie.meshbasic_frag
    },
    lambert: {
      uniforms: bt([
        ie.common,
        ie.specularmap,
        ie.envmap,
        ie.aomap,
        ie.lightmap,
        ie.emissivemap,
        ie.bumpmap,
        ie.normalmap,
        ie.displacementmap,
        ie.fog,
        ie.lights,
        {
          emissive: {
            value: new we(0)
          }
        }
      ]),
      vertexShader: Ie.meshlambert_vert,
      fragmentShader: Ie.meshlambert_frag
    },
    phong: {
      uniforms: bt([
        ie.common,
        ie.specularmap,
        ie.envmap,
        ie.aomap,
        ie.lightmap,
        ie.emissivemap,
        ie.bumpmap,
        ie.normalmap,
        ie.displacementmap,
        ie.fog,
        ie.lights,
        {
          emissive: {
            value: new we(0)
          },
          specular: {
            value: new we(1118481)
          },
          shininess: {
            value: 30
          }
        }
      ]),
      vertexShader: Ie.meshphong_vert,
      fragmentShader: Ie.meshphong_frag
    },
    standard: {
      uniforms: bt([
        ie.common,
        ie.envmap,
        ie.aomap,
        ie.lightmap,
        ie.emissivemap,
        ie.bumpmap,
        ie.normalmap,
        ie.displacementmap,
        ie.roughnessmap,
        ie.metalnessmap,
        ie.fog,
        ie.lights,
        {
          emissive: {
            value: new we(0)
          },
          roughness: {
            value: 1
          },
          metalness: {
            value: 0
          },
          envMapIntensity: {
            value: 1
          }
        }
      ]),
      vertexShader: Ie.meshphysical_vert,
      fragmentShader: Ie.meshphysical_frag
    },
    toon: {
      uniforms: bt([
        ie.common,
        ie.aomap,
        ie.lightmap,
        ie.emissivemap,
        ie.bumpmap,
        ie.normalmap,
        ie.displacementmap,
        ie.gradientmap,
        ie.fog,
        ie.lights,
        {
          emissive: {
            value: new we(0)
          }
        }
      ]),
      vertexShader: Ie.meshtoon_vert,
      fragmentShader: Ie.meshtoon_frag
    },
    matcap: {
      uniforms: bt([
        ie.common,
        ie.bumpmap,
        ie.normalmap,
        ie.displacementmap,
        ie.fog,
        {
          matcap: {
            value: null
          }
        }
      ]),
      vertexShader: Ie.meshmatcap_vert,
      fragmentShader: Ie.meshmatcap_frag
    },
    points: {
      uniforms: bt([
        ie.points,
        ie.fog
      ]),
      vertexShader: Ie.points_vert,
      fragmentShader: Ie.points_frag
    },
    dashed: {
      uniforms: bt([
        ie.common,
        ie.fog,
        {
          scale: {
            value: 1
          },
          dashSize: {
            value: 1
          },
          totalSize: {
            value: 2
          }
        }
      ]),
      vertexShader: Ie.linedashed_vert,
      fragmentShader: Ie.linedashed_frag
    },
    depth: {
      uniforms: bt([
        ie.common,
        ie.displacementmap
      ]),
      vertexShader: Ie.depth_vert,
      fragmentShader: Ie.depth_frag
    },
    normal: {
      uniforms: bt([
        ie.common,
        ie.bumpmap,
        ie.normalmap,
        ie.displacementmap,
        {
          opacity: {
            value: 1
          }
        }
      ]),
      vertexShader: Ie.meshnormal_vert,
      fragmentShader: Ie.meshnormal_frag
    },
    sprite: {
      uniforms: bt([
        ie.sprite,
        ie.fog
      ]),
      vertexShader: Ie.sprite_vert,
      fragmentShader: Ie.sprite_frag
    },
    background: {
      uniforms: {
        uvTransform: {
          value: new Ue()
        },
        t2D: {
          value: null
        },
        backgroundIntensity: {
          value: 1
        }
      },
      vertexShader: Ie.background_vert,
      fragmentShader: Ie.background_frag
    },
    backgroundCube: {
      uniforms: {
        envMap: {
          value: null
        },
        flipEnvMap: {
          value: -1
        },
        backgroundBlurriness: {
          value: 0
        },
        backgroundIntensity: {
          value: 1
        },
        backgroundRotation: {
          value: new Ue()
        }
      },
      vertexShader: Ie.backgroundCube_vert,
      fragmentShader: Ie.backgroundCube_frag
    },
    cube: {
      uniforms: {
        tCube: {
          value: null
        },
        tFlip: {
          value: -1
        },
        opacity: {
          value: 1
        }
      },
      vertexShader: Ie.cube_vert,
      fragmentShader: Ie.cube_frag
    },
    equirect: {
      uniforms: {
        tEquirect: {
          value: null
        }
      },
      vertexShader: Ie.equirect_vert,
      fragmentShader: Ie.equirect_frag
    },
    distanceRGBA: {
      uniforms: bt([
        ie.common,
        ie.displacementmap,
        {
          referencePosition: {
            value: new C()
          },
          nearDistance: {
            value: 1
          },
          farDistance: {
            value: 1e3
          }
        }
      ]),
      vertexShader: Ie.distanceRGBA_vert,
      fragmentShader: Ie.distanceRGBA_frag
    },
    shadow: {
      uniforms: bt([
        ie.lights,
        ie.fog,
        {
          color: {
            value: new we(0)
          },
          opacity: {
            value: 1
          }
        }
      ]),
      vertexShader: Ie.shadow_vert,
      fragmentShader: Ie.shadow_frag
    }
  };
  $t.physical = {
    uniforms: bt([
      $t.standard.uniforms,
      {
        clearcoat: {
          value: 0
        },
        clearcoatMap: {
          value: null
        },
        clearcoatMapTransform: {
          value: new Ue()
        },
        clearcoatNormalMap: {
          value: null
        },
        clearcoatNormalMapTransform: {
          value: new Ue()
        },
        clearcoatNormalScale: {
          value: new Me(1, 1)
        },
        clearcoatRoughness: {
          value: 0
        },
        clearcoatRoughnessMap: {
          value: null
        },
        clearcoatRoughnessMapTransform: {
          value: new Ue()
        },
        dispersion: {
          value: 0
        },
        iridescence: {
          value: 0
        },
        iridescenceMap: {
          value: null
        },
        iridescenceMapTransform: {
          value: new Ue()
        },
        iridescenceIOR: {
          value: 1.3
        },
        iridescenceThicknessMinimum: {
          value: 100
        },
        iridescenceThicknessMaximum: {
          value: 400
        },
        iridescenceThicknessMap: {
          value: null
        },
        iridescenceThicknessMapTransform: {
          value: new Ue()
        },
        sheen: {
          value: 0
        },
        sheenColor: {
          value: new we(0)
        },
        sheenColorMap: {
          value: null
        },
        sheenColorMapTransform: {
          value: new Ue()
        },
        sheenRoughness: {
          value: 1
        },
        sheenRoughnessMap: {
          value: null
        },
        sheenRoughnessMapTransform: {
          value: new Ue()
        },
        transmission: {
          value: 0
        },
        transmissionMap: {
          value: null
        },
        transmissionMapTransform: {
          value: new Ue()
        },
        transmissionSamplerSize: {
          value: new Me()
        },
        transmissionSamplerMap: {
          value: null
        },
        thickness: {
          value: 0
        },
        thicknessMap: {
          value: null
        },
        thicknessMapTransform: {
          value: new Ue()
        },
        attenuationDistance: {
          value: 0
        },
        attenuationColor: {
          value: new we(0)
        },
        specularColor: {
          value: new we(1, 1, 1)
        },
        specularColorMap: {
          value: null
        },
        specularColorMapTransform: {
          value: new Ue()
        },
        specularIntensity: {
          value: 1
        },
        specularIntensityMap: {
          value: null
        },
        specularIntensityMapTransform: {
          value: new Ue()
        },
        anisotropyVector: {
          value: new Me()
        },
        anisotropyMap: {
          value: null
        },
        anisotropyMapTransform: {
          value: new Ue()
        }
      }
    ]),
    vertexShader: Ie.meshphysical_vert,
    fragmentShader: Ie.meshphysical_frag
  };
  const Cs = {
    r: 0,
    b: 0,
    g: 0
  }, Gn = new tn(), Jf = new Le();
  function Qf(s, e, t, n, i, r, a) {
    const o = new we(0);
    let c = r === true ? 0 : 1, l, h, u = null, d = 0, f = null;
    function g(E) {
      let y = E.isScene === true ? E.background : null;
      return y && y.isTexture && (y = (E.backgroundBlurriness > 0 ? t : e).get(y)), y;
    }
    function _(E) {
      let y = false;
      const T = g(E);
      T === null ? p(o, c) : T && T.isColor && (p(T, 1), y = true);
      const U = s.xr.getEnvironmentBlendMode();
      U === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : U === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || y) && (n.buffers.depth.setTest(true), n.buffers.depth.setMask(true), n.buffers.color.setMask(true), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
    }
    function m(E, y) {
      const T = g(y);
      T && (T.isCubeTexture || T.mapping === nr) ? (h === void 0 && (h = new pt(new _n(1, 1, 1), new On({
        name: "BackgroundCubeMaterial",
        uniforms: Ui($t.backgroundCube.uniforms),
        vertexShader: $t.backgroundCube.vertexShader,
        fragmentShader: $t.backgroundCube.fragmentShader,
        side: Ct,
        depthTest: false,
        depthWrite: false,
        fog: false
      })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(U, A, R) {
        this.matrixWorld.copyPosition(R.matrixWorld);
      }, Object.defineProperty(h.material, "envMap", {
        get: function() {
          return this.uniforms.envMap.value;
        }
      }), i.update(h)), Gn.copy(y.backgroundRotation), Gn.x *= -1, Gn.y *= -1, Gn.z *= -1, T.isCubeTexture && T.isRenderTargetTexture === false && (Gn.y *= -1, Gn.z *= -1), h.material.uniforms.envMap.value = T, h.material.uniforms.flipEnvMap.value = T.isCubeTexture && T.isRenderTargetTexture === false ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(Gn)), h.material.toneMapped = He.getTransfer(T.colorSpace) !== Qe, (u !== T || d !== T.version || f !== s.toneMapping) && (h.material.needsUpdate = true, u = T, d = T.version, f = s.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : T && T.isTexture && (l === void 0 && (l = new pt(new sr(2, 2), new On({
        name: "BackgroundMaterial",
        uniforms: Ui($t.background.uniforms),
        vertexShader: $t.background.vertexShader,
        fragmentShader: $t.background.fragmentShader,
        side: xn,
        depthTest: false,
        depthWrite: false,
        fog: false
      })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
        get: function() {
          return this.uniforms.t2D.value;
        }
      }), i.update(l)), l.material.uniforms.t2D.value = T, l.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, l.material.toneMapped = He.getTransfer(T.colorSpace) !== Qe, T.matrixAutoUpdate === true && T.updateMatrix(), l.material.uniforms.uvTransform.value.copy(T.matrix), (u !== T || d !== T.version || f !== s.toneMapping) && (l.material.needsUpdate = true, u = T, d = T.version, f = s.toneMapping), l.layers.enableAll(), E.unshift(l, l.geometry, l.material, 0, 0, null));
    }
    function p(E, y) {
      E.getRGB(Cs, ol(s)), n.buffers.color.setClear(Cs.r, Cs.g, Cs.b, y, a);
    }
    return {
      getClearColor: function() {
        return o;
      },
      setClearColor: function(E, y = 1) {
        o.set(E), c = y, p(o, c);
      },
      getClearAlpha: function() {
        return c;
      },
      setClearAlpha: function(E) {
        c = E, p(o, c);
      },
      render: _,
      addToRenderList: m
    };
  }
  function ep(s, e) {
    const t = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = d(null);
    let r = i, a = false;
    function o(M, L, X, k, V) {
      let Z = false;
      const H = u(k, X, L);
      r !== H && (r = H, l(r.object)), Z = f(M, k, X, V), Z && g(M, k, X, V), V !== null && e.update(V, s.ELEMENT_ARRAY_BUFFER), (Z || a) && (a = false, T(M, L, X, k), V !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, e.get(V).buffer));
    }
    function c() {
      return s.createVertexArray();
    }
    function l(M) {
      return s.bindVertexArray(M);
    }
    function h(M) {
      return s.deleteVertexArray(M);
    }
    function u(M, L, X) {
      const k = X.wireframe === true;
      let V = n[M.id];
      V === void 0 && (V = {}, n[M.id] = V);
      let Z = V[L.id];
      Z === void 0 && (Z = {}, V[L.id] = Z);
      let H = Z[k];
      return H === void 0 && (H = d(c()), Z[k] = H), H;
    }
    function d(M) {
      const L = [], X = [], k = [];
      for (let V = 0; V < t; V++) L[V] = 0, X[V] = 0, k[V] = 0;
      return {
        geometry: null,
        program: null,
        wireframe: false,
        newAttributes: L,
        enabledAttributes: X,
        attributeDivisors: k,
        object: M,
        attributes: {},
        index: null
      };
    }
    function f(M, L, X, k) {
      const V = r.attributes, Z = L.attributes;
      let H = 0;
      const $ = X.getAttributes();
      for (const z in $) if ($[z].location >= 0) {
        const he = V[z];
        let me = Z[z];
        if (me === void 0 && (z === "instanceMatrix" && M.instanceMatrix && (me = M.instanceMatrix), z === "instanceColor" && M.instanceColor && (me = M.instanceColor)), he === void 0 || he.attribute !== me || me && he.data !== me.data) return true;
        H++;
      }
      return r.attributesNum !== H || r.index !== k;
    }
    function g(M, L, X, k) {
      const V = {}, Z = L.attributes;
      let H = 0;
      const $ = X.getAttributes();
      for (const z in $) if ($[z].location >= 0) {
        let he = Z[z];
        he === void 0 && (z === "instanceMatrix" && M.instanceMatrix && (he = M.instanceMatrix), z === "instanceColor" && M.instanceColor && (he = M.instanceColor));
        const me = {};
        me.attribute = he, he && he.data && (me.data = he.data), V[z] = me, H++;
      }
      r.attributes = V, r.attributesNum = H, r.index = k;
    }
    function _() {
      const M = r.newAttributes;
      for (let L = 0, X = M.length; L < X; L++) M[L] = 0;
    }
    function m(M) {
      p(M, 0);
    }
    function p(M, L) {
      const X = r.newAttributes, k = r.enabledAttributes, V = r.attributeDivisors;
      X[M] = 1, k[M] === 0 && (s.enableVertexAttribArray(M), k[M] = 1), V[M] !== L && (s.vertexAttribDivisor(M, L), V[M] = L);
    }
    function E() {
      const M = r.newAttributes, L = r.enabledAttributes;
      for (let X = 0, k = L.length; X < k; X++) L[X] !== M[X] && (s.disableVertexAttribArray(X), L[X] = 0);
    }
    function y(M, L, X, k, V, Z, H) {
      H === true ? s.vertexAttribIPointer(M, L, X, V, Z) : s.vertexAttribPointer(M, L, X, k, V, Z);
    }
    function T(M, L, X, k) {
      _();
      const V = k.attributes, Z = X.getAttributes(), H = L.defaultAttributeValues;
      for (const $ in Z) {
        const z = Z[$];
        if (z.location >= 0) {
          let ae = V[$];
          if (ae === void 0 && ($ === "instanceMatrix" && M.instanceMatrix && (ae = M.instanceMatrix), $ === "instanceColor" && M.instanceColor && (ae = M.instanceColor)), ae !== void 0) {
            const he = ae.normalized, me = ae.itemSize, Be = e.get(ae);
            if (Be === void 0) continue;
            const je = Be.buffer, G = Be.type, J = Be.bytesPerElement, pe = G === s.INT || G === s.UNSIGNED_INT || ae.gpuType === Ia;
            if (ae.isInterleavedBufferAttribute) {
              const ce = ae.data, Ee = ce.stride, Ce = ae.offset;
              if (ce.isInstancedInterleavedBuffer) {
                for (let Fe = 0; Fe < z.locationSize; Fe++) p(z.location + Fe, ce.meshPerAttribute);
                M.isInstancedMesh !== true && k._maxInstanceCount === void 0 && (k._maxInstanceCount = ce.meshPerAttribute * ce.count);
              } else for (let Fe = 0; Fe < z.locationSize; Fe++) m(z.location + Fe);
              s.bindBuffer(s.ARRAY_BUFFER, je);
              for (let Fe = 0; Fe < z.locationSize; Fe++) y(z.location + Fe, me / z.locationSize, G, he, Ee * J, (Ce + me / z.locationSize * Fe) * J, pe);
            } else {
              if (ae.isInstancedBufferAttribute) {
                for (let ce = 0; ce < z.locationSize; ce++) p(z.location + ce, ae.meshPerAttribute);
                M.isInstancedMesh !== true && k._maxInstanceCount === void 0 && (k._maxInstanceCount = ae.meshPerAttribute * ae.count);
              } else for (let ce = 0; ce < z.locationSize; ce++) m(z.location + ce);
              s.bindBuffer(s.ARRAY_BUFFER, je);
              for (let ce = 0; ce < z.locationSize; ce++) y(z.location + ce, me / z.locationSize, G, he, me * J, me / z.locationSize * ce * J, pe);
            }
          } else if (H !== void 0) {
            const he = H[$];
            if (he !== void 0) switch (he.length) {
              case 2:
                s.vertexAttrib2fv(z.location, he);
                break;
              case 3:
                s.vertexAttrib3fv(z.location, he);
                break;
              case 4:
                s.vertexAttrib4fv(z.location, he);
                break;
              default:
                s.vertexAttrib1fv(z.location, he);
            }
          }
        }
      }
      E();
    }
    function U() {
      F();
      for (const M in n) {
        const L = n[M];
        for (const X in L) {
          const k = L[X];
          for (const V in k) h(k[V].object), delete k[V];
          delete L[X];
        }
        delete n[M];
      }
    }
    function A(M) {
      if (n[M.id] === void 0) return;
      const L = n[M.id];
      for (const X in L) {
        const k = L[X];
        for (const V in k) h(k[V].object), delete k[V];
        delete L[X];
      }
      delete n[M.id];
    }
    function R(M) {
      for (const L in n) {
        const X = n[L];
        if (X[M.id] === void 0) continue;
        const k = X[M.id];
        for (const V in k) h(k[V].object), delete k[V];
        delete X[M.id];
      }
    }
    function F() {
      S(), a = true, r !== i && (r = i, l(r.object));
    }
    function S() {
      i.geometry = null, i.program = null, i.wireframe = false;
    }
    return {
      setup: o,
      reset: F,
      resetDefaultState: S,
      dispose: U,
      releaseStatesOfGeometry: A,
      releaseStatesOfProgram: R,
      initAttributes: _,
      enableAttribute: m,
      disableUnusedAttributes: E
    };
  }
  function tp(s, e, t) {
    let n;
    function i(l) {
      n = l;
    }
    function r(l, h) {
      s.drawArrays(n, l, h), t.update(h, n, 1);
    }
    function a(l, h, u) {
      u !== 0 && (s.drawArraysInstanced(n, l, h, u), t.update(h, n, u));
    }
    function o(l, h, u) {
      if (u === 0) return;
      e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, u);
      let f = 0;
      for (let g = 0; g < u; g++) f += h[g];
      t.update(f, n, 1);
    }
    function c(l, h, u, d) {
      if (u === 0) return;
      const f = e.get("WEBGL_multi_draw");
      if (f === null) for (let g = 0; g < l.length; g++) a(l[g], h[g], d[g]);
      else {
        f.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, d, 0, u);
        let g = 0;
        for (let _ = 0; _ < u; _++) g += h[_];
        for (let _ = 0; _ < d.length; _++) t.update(g, n, d[_]);
      }
    }
    this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = c;
  }
  function np(s, e, t, n) {
    let i;
    function r() {
      if (i !== void 0) return i;
      if (e.has("EXT_texture_filter_anisotropic") === true) {
        const A = e.get("EXT_texture_filter_anisotropic");
        i = s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else i = 0;
      return i;
    }
    function a(A) {
      return !(A !== kt && n.convert(A) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
    }
    function o(A) {
      const R = A === as && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
      return !(A !== vn && n.convert(A) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && A !== Yt && !R);
    }
    function c(A) {
      if (A === "highp") {
        if (s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT).precision > 0) return "highp";
        A = "mediump";
      }
      return A === "mediump" && s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let l = t.precision !== void 0 ? t.precision : "highp";
    const h = c(l);
    h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
    const u = t.logarithmicDepthBuffer === true, d = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), f = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_TEXTURE_SIZE), _ = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), m = s.getParameter(s.MAX_VERTEX_ATTRIBS), p = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), E = s.getParameter(s.MAX_VARYING_VECTORS), y = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), T = f > 0, U = s.getParameter(s.MAX_SAMPLES);
    return {
      isWebGL2: true,
      getMaxAnisotropy: r,
      getMaxPrecision: c,
      textureFormatReadable: a,
      textureTypeReadable: o,
      precision: l,
      logarithmicDepthBuffer: u,
      maxTextures: d,
      maxVertexTextures: f,
      maxTextureSize: g,
      maxCubemapSize: _,
      maxAttributes: m,
      maxVertexUniforms: p,
      maxVaryings: E,
      maxFragmentUniforms: y,
      vertexTextures: T,
      maxSamples: U
    };
  }
  function ip(s) {
    const e = this;
    let t = null, n = 0, i = false, r = false;
    const a = new Cn(), o = new Ue(), c = {
      value: null,
      needsUpdate: false
    };
    this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
      const f = u.length !== 0 || d || n !== 0 || i;
      return i = d, n = u.length, f;
    }, this.beginShadows = function() {
      r = true, h(null);
    }, this.endShadows = function() {
      r = false;
    }, this.setGlobalState = function(u, d) {
      t = h(u, d, 0);
    }, this.setState = function(u, d, f) {
      const g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, p = s.get(u);
      if (!i || g === null || g.length === 0 || r && !m) r ? h(null) : l();
      else {
        const E = r ? 0 : n, y = E * 4;
        let T = p.clippingState || null;
        c.value = T, T = h(g, d, y, f);
        for (let U = 0; U !== y; ++U) T[U] = t[U];
        p.clippingState = T, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += E;
      }
    };
    function l() {
      c.value !== t && (c.value = t, c.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
    }
    function h(u, d, f, g) {
      const _ = u !== null ? u.length : 0;
      let m = null;
      if (_ !== 0) {
        if (m = c.value, g !== true || m === null) {
          const p = f + _ * 4, E = d.matrixWorldInverse;
          o.getNormalMatrix(E), (m === null || m.length < p) && (m = new Float32Array(p));
          for (let y = 0, T = f; y !== _; ++y, T += 4) a.copy(u[y]).applyMatrix4(E, o), a.normal.toArray(m, T), m[T + 3] = a.constant;
        }
        c.value = m, c.needsUpdate = true;
      }
      return e.numPlanes = _, e.numIntersection = 0, m;
    }
  }
  function sp(s) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(a, o) {
      return o === $r ? a.mapping = Ri : o === Jr && (a.mapping = Ci), a;
    }
    function n(a) {
      if (a && a.isTexture) {
        const o = a.mapping;
        if (o === $r || o === Jr) if (e.has(a)) {
          const c = e.get(a).texture;
          return t(c, a.mapping);
        } else {
          const c = a.image;
          if (c && c.height > 0) {
            const l = new pu(c.height);
            return l.fromEquirectangularTexture(s, a), e.set(a, l), a.addEventListener("dispose", i), t(l.texture, a.mapping);
          } else return null;
        }
      }
      return a;
    }
    function i(a) {
      const o = a.target;
      o.removeEventListener("dispose", i);
      const c = e.get(o);
      c !== void 0 && (e.delete(o), c.dispose());
    }
    function r() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: n,
      dispose: r
    };
  }
  class Ga extends cl {
    constructor(e = -1, t = 1, n = 1, i = -1, r = 0.1, a = 2e3) {
      super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = i, this.near = r, this.far = a, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
    }
    setViewOffset(e, t, n, i, r, a) {
      this.view === null && (this.view = {
        enabled: true,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2;
      let r = n - e, a = n + e, o = i + t, c = i - t;
      if (this.view !== null && this.view.enabled) {
        const l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        r += l * this.view.offsetX, a = r + l * this.view.width, o -= h * this.view.offsetY, c = o - h * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
    }
  }
  const yi = 4, Bo = [
    0.125,
    0.215,
    0.35,
    0.446,
    0.526,
    0.582
  ], Kn = 20, Lr = new Ga(), ko = new we();
  let Dr = null, Ir = 0, Ur = 0, Nr = false;
  const qn = (1 + Math.sqrt(5)) / 2, xi = 1 / qn, zo = [
    new C(-qn, xi, 0),
    new C(qn, xi, 0),
    new C(-xi, 0, qn),
    new C(xi, 0, qn),
    new C(0, qn, -xi),
    new C(0, qn, xi),
    new C(-1, 1, -1),
    new C(1, 1, -1),
    new C(-1, 1, 1),
    new C(1, 1, 1)
  ];
  class Ho {
    constructor(e) {
      this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(e, t = 0, n = 0.1, i = 100) {
      Dr = this._renderer.getRenderTarget(), Ir = this._renderer.getActiveCubeFace(), Ur = this._renderer.getActiveMipmapLevel(), Nr = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(256);
      const r = this._allocateTargets();
      return r.depthBuffer = true, this._sceneToCubeUV(e, n, i, r), t > 0 && this._blur(r, 0, 0, t), this._applyPMREM(r), this._cleanup(r), r;
    }
    fromEquirectangular(e, t = null) {
      return this._fromTexture(e, t);
    }
    fromCubemap(e, t = null) {
      return this._fromTexture(e, t);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && (this._cubemapMaterial = Wo(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && (this._equirectMaterial = Go(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
    }
    _setSize(e) {
      this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
      this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
      for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
    }
    _cleanup(e) {
      this._renderer.setRenderTarget(Dr, Ir, Ur), this._renderer.xr.enabled = Nr, e.scissorTest = false, Ps(e, 0, 0, e.width, e.height);
    }
    _fromTexture(e, t) {
      e.mapping === Ri || e.mapping === Ci ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Dr = this._renderer.getRenderTarget(), Ir = this._renderer.getActiveCubeFace(), Ur = this._renderer.getActiveMipmapLevel(), Nr = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
      const n = t || this._allocateTargets();
      return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
    }
    _allocateTargets() {
      const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
        magFilter: Nt,
        minFilter: Nt,
        generateMipmaps: false,
        type: as,
        format: kt,
        colorSpace: gt,
        depthBuffer: false
      }, i = Vo(e, t, n);
      if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
        this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Vo(e, t, n);
        const { _lodMax: r } = this;
        ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = rp(r)), this._blurMaterial = ap(r, e, t);
      }
      return i;
    }
    _compileMaterial(e) {
      const t = new pt(this._lodPlanes[0], e);
      this._renderer.compile(t, Lr);
    }
    _sceneToCubeUV(e, t, n, i) {
      const o = new At(90, 1, t, n), c = [
        1,
        -1,
        1,
        1,
        1,
        1
      ], l = [
        1,
        1,
        1,
        -1,
        -1,
        -1
      ], h = this._renderer, u = h.autoClear, d = h.toneMapping;
      h.getClearColor(ko), h.toneMapping = Nn, h.autoClear = false;
      const f = new jn({
        name: "PMREM.Background",
        side: Ct,
        depthWrite: false,
        depthTest: false
      }), g = new pt(new _n(), f);
      let _ = false;
      const m = e.background;
      m ? m.isColor && (f.color.copy(m), e.background = null, _ = true) : (f.color.copy(ko), _ = true);
      for (let p = 0; p < 6; p++) {
        const E = p % 3;
        E === 0 ? (o.up.set(0, c[p], 0), o.lookAt(l[p], 0, 0)) : E === 1 ? (o.up.set(0, 0, c[p]), o.lookAt(0, l[p], 0)) : (o.up.set(0, c[p], 0), o.lookAt(0, 0, l[p]));
        const y = this._cubeSize;
        Ps(i, E * y, p > 2 ? y : 0, y, y), h.setRenderTarget(i), _ && h.render(g, o), h.render(e, o);
      }
      g.geometry.dispose(), g.material.dispose(), h.toneMapping = d, h.autoClear = u, e.background = m;
    }
    _textureToCubeUV(e, t) {
      const n = this._renderer, i = e.mapping === Ri || e.mapping === Ci;
      i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Wo()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Go());
      const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new pt(this._lodPlanes[0], r), o = r.uniforms;
      o.envMap.value = e;
      const c = this._cubeSize;
      Ps(t, 0, 0, 3 * c, 2 * c), n.setRenderTarget(t), n.render(a, Lr);
    }
    _applyPMREM(e) {
      const t = this._renderer, n = t.autoClear;
      t.autoClear = false;
      const i = this._lodPlanes.length;
      for (let r = 1; r < i; r++) {
        const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = zo[(i - r - 1) % zo.length];
        this._blur(e, r - 1, r, a, o);
      }
      t.autoClear = n;
    }
    _blur(e, t, n, i, r) {
      const a = this._pingPongRenderTarget;
      this._halfBlur(e, a, t, n, i, "latitudinal", r), this._halfBlur(a, e, n, n, i, "longitudinal", r);
    }
    _halfBlur(e, t, n, i, r, a, o) {
      const c = this._renderer, l = this._blurMaterial;
      a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
      const h = 3, u = new pt(this._lodPlanes[i], l), d = l.uniforms, f = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Kn - 1), _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : Kn;
      m > Kn && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);
      const p = [];
      let E = 0;
      for (let R = 0; R < Kn; ++R) {
        const F = R / _, S = Math.exp(-F * F / 2);
        p.push(S), R === 0 ? E += S : R < m && (E += 2 * S);
      }
      for (let R = 0; R < p.length; R++) p[R] = p[R] / E;
      d.envMap.value = e.texture, d.samples.value = m, d.weights.value = p, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
      const { _lodMax: y } = this;
      d.dTheta.value = g, d.mipInt.value = y - n;
      const T = this._sizeLods[i], U = 3 * T * (i > y - yi ? i - y + yi : 0), A = 4 * (this._cubeSize - T);
      Ps(t, U, A, 3 * T, 2 * T), c.setRenderTarget(t), c.render(u, Lr);
    }
  }
  function rp(s) {
    const e = [], t = [], n = [];
    let i = s;
    const r = s - yi + 1 + Bo.length;
    for (let a = 0; a < r; a++) {
      const o = Math.pow(2, i);
      t.push(o);
      let c = 1 / o;
      a > s - yi ? c = Bo[a - s + yi - 1] : a === 0 && (c = 0), n.push(c);
      const l = 1 / (o - 2), h = -l, u = 1 + l, d = [
        h,
        h,
        u,
        h,
        u,
        u,
        h,
        h,
        u,
        u,
        h,
        u
      ], f = 6, g = 6, _ = 3, m = 2, p = 1, E = new Float32Array(_ * g * f), y = new Float32Array(m * g * f), T = new Float32Array(p * g * f);
      for (let A = 0; A < f; A++) {
        const R = A % 3 * 2 / 3 - 1, F = A > 2 ? 0 : -1, S = [
          R,
          F,
          0,
          R + 2 / 3,
          F,
          0,
          R + 2 / 3,
          F + 1,
          0,
          R,
          F,
          0,
          R + 2 / 3,
          F + 1,
          0,
          R,
          F + 1,
          0
        ];
        E.set(S, _ * g * A), y.set(d, m * g * A);
        const M = [
          A,
          A,
          A,
          A,
          A,
          A
        ];
        T.set(M, p * g * A);
      }
      const U = new Ht();
      U.setAttribute("position", new yt(E, _)), U.setAttribute("uv", new yt(y, m)), U.setAttribute("faceIndex", new yt(T, p)), e.push(U), i > yi && i--;
    }
    return {
      lodPlanes: e,
      sizeLods: t,
      sigmas: n
    };
  }
  function Vo(s, e, t) {
    const n = new Jn(s, e, t);
    return n.texture.mapping = nr, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
  }
  function Ps(s, e, t, n, i) {
    s.viewport.set(e, t, n, i), s.scissor.set(e, t, n, i);
  }
  function ap(s, e, t) {
    const n = new Float32Array(Kn), i = new C(0, 1, 0);
    return new On({
      name: "SphericalGaussianBlur",
      defines: {
        n: Kn,
        CUBEUV_TEXEL_WIDTH: 1 / e,
        CUBEUV_TEXEL_HEIGHT: 1 / t,
        CUBEUV_MAX_MIP: `${s}.0`
      },
      uniforms: {
        envMap: {
          value: null
        },
        samples: {
          value: 1
        },
        weights: {
          value: n
        },
        latitudinal: {
          value: false
        },
        dTheta: {
          value: 0
        },
        mipInt: {
          value: 0
        },
        poleAxis: {
          value: i
        }
      },
      vertexShader: Wa(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
      blending: Un,
      depthTest: false,
      depthWrite: false
    });
  }
  function Go() {
    return new On({
      name: "EquirectangularToCubeUV",
      uniforms: {
        envMap: {
          value: null
        }
      },
      vertexShader: Wa(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
      blending: Un,
      depthTest: false,
      depthWrite: false
    });
  }
  function Wo() {
    return new On({
      name: "CubemapToCubeUV",
      uniforms: {
        envMap: {
          value: null
        },
        flipEnvMap: {
          value: -1
        }
      },
      vertexShader: Wa(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
      blending: Un,
      depthTest: false,
      depthWrite: false
    });
  }
  function Wa() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function op(s) {
    let e = /* @__PURE__ */ new WeakMap(), t = null;
    function n(o) {
      if (o && o.isTexture) {
        const c = o.mapping, l = c === $r || c === Jr, h = c === Ri || c === Ci;
        if (l || h) {
          let u = e.get(o);
          const d = u !== void 0 ? u.texture.pmremVersion : 0;
          if (o.isRenderTargetTexture && o.pmremVersion !== d) return t === null && (t = new Ho(s)), u = l ? t.fromEquirectangular(o, u) : t.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), u.texture;
          if (u !== void 0) return u.texture;
          {
            const f = o.image;
            return l && f && f.height > 0 || h && f && i(f) ? (t === null && (t = new Ho(s)), u = l ? t.fromEquirectangular(o) : t.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
          }
        }
      }
      return o;
    }
    function i(o) {
      let c = 0;
      const l = 6;
      for (let h = 0; h < l; h++) o[h] !== void 0 && c++;
      return c === l;
    }
    function r(o) {
      const c = o.target;
      c.removeEventListener("dispose", r);
      const l = e.get(c);
      l !== void 0 && (e.delete(c), l.dispose());
    }
    function a() {
      e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
    }
    return {
      get: n,
      dispose: a
    };
  }
  function cp(s) {
    const e = {};
    function t(n) {
      if (e[n] !== void 0) return e[n];
      let i;
      switch (n) {
        case "WEBGL_depth_texture":
          i = s.getExtension("WEBGL_depth_texture") || s.getExtension("MOZ_WEBGL_depth_texture") || s.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          i = s.getExtension("EXT_texture_filter_anisotropic") || s.getExtension("MOZ_EXT_texture_filter_anisotropic") || s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          i = s.getExtension("WEBGL_compressed_texture_s3tc") || s.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          i = s.getExtension("WEBGL_compressed_texture_pvrtc") || s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          i = s.getExtension(n);
      }
      return e[n] = i, i;
    }
    return {
      has: function(n) {
        return t(n) !== null;
      },
      init: function() {
        t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
      },
      get: function(n) {
        const i = t(n);
        return i === null && bi("THREE.WebGLRenderer: " + n + " extension not supported."), i;
      }
    };
  }
  function lp(s, e, t, n) {
    const i = {}, r = /* @__PURE__ */ new WeakMap();
    function a(u) {
      const d = u.target;
      d.index !== null && e.remove(d.index);
      for (const g in d.attributes) e.remove(d.attributes[g]);
      for (const g in d.morphAttributes) {
        const _ = d.morphAttributes[g];
        for (let m = 0, p = _.length; m < p; m++) e.remove(_[m]);
      }
      d.removeEventListener("dispose", a), delete i[d.id];
      const f = r.get(d);
      f && (e.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === true && delete d._maxInstanceCount, t.memory.geometries--;
    }
    function o(u, d) {
      return i[d.id] === true || (d.addEventListener("dispose", a), i[d.id] = true, t.memory.geometries++), d;
    }
    function c(u) {
      const d = u.attributes;
      for (const g in d) e.update(d[g], s.ARRAY_BUFFER);
      const f = u.morphAttributes;
      for (const g in f) {
        const _ = f[g];
        for (let m = 0, p = _.length; m < p; m++) e.update(_[m], s.ARRAY_BUFFER);
      }
    }
    function l(u) {
      const d = [], f = u.index, g = u.attributes.position;
      let _ = 0;
      if (f !== null) {
        const E = f.array;
        _ = f.version;
        for (let y = 0, T = E.length; y < T; y += 3) {
          const U = E[y + 0], A = E[y + 1], R = E[y + 2];
          d.push(U, A, A, R, R, U);
        }
      } else if (g !== void 0) {
        const E = g.array;
        _ = g.version;
        for (let y = 0, T = E.length / 3 - 1; y < T; y += 3) {
          const U = y + 0, A = y + 1, R = y + 2;
          d.push(U, A, A, R, R, U);
        }
      } else return;
      const m = new (el(d) ? al : rl)(d, 1);
      m.version = _;
      const p = r.get(u);
      p && e.remove(p), r.set(u, m);
    }
    function h(u) {
      const d = r.get(u);
      if (d) {
        const f = u.index;
        f !== null && d.version < f.version && l(u);
      } else l(u);
      return r.get(u);
    }
    return {
      get: o,
      update: c,
      getWireframeAttribute: h
    };
  }
  function hp(s, e, t) {
    let n;
    function i(d) {
      n = d;
    }
    let r, a;
    function o(d) {
      r = d.type, a = d.bytesPerElement;
    }
    function c(d, f) {
      s.drawElements(n, f, r, d * a), t.update(f, n, 1);
    }
    function l(d, f, g) {
      g !== 0 && (s.drawElementsInstanced(n, f, r, d * a, g), t.update(f, n, g));
    }
    function h(d, f, g) {
      if (g === 0) return;
      e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, g);
      let m = 0;
      for (let p = 0; p < g; p++) m += f[p];
      t.update(m, n, 1);
    }
    function u(d, f, g, _) {
      if (g === 0) return;
      const m = e.get("WEBGL_multi_draw");
      if (m === null) for (let p = 0; p < d.length; p++) l(d[p] / a, f[p], _[p]);
      else {
        m.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, _, 0, g);
        let p = 0;
        for (let E = 0; E < g; E++) p += f[E];
        for (let E = 0; E < _.length; E++) t.update(p, n, _[E]);
      }
    }
    this.setMode = i, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
  }
  function up(s) {
    const e = {
      geometries: 0,
      textures: 0
    }, t = {
      frame: 0,
      calls: 0,
      triangles: 0,
      points: 0,
      lines: 0
    };
    function n(r, a, o) {
      switch (t.calls++, a) {
        case s.TRIANGLES:
          t.triangles += o * (r / 3);
          break;
        case s.LINES:
          t.lines += o * (r / 2);
          break;
        case s.LINE_STRIP:
          t.lines += o * (r - 1);
          break;
        case s.LINE_LOOP:
          t.lines += o * r;
          break;
        case s.POINTS:
          t.points += o * r;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", a);
          break;
      }
    }
    function i() {
      t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
    }
    return {
      memory: e,
      render: t,
      programs: null,
      autoReset: true,
      reset: i,
      update: n
    };
  }
  function dp(s, e, t) {
    const n = /* @__PURE__ */ new WeakMap(), i = new Je();
    function r(a, o, c) {
      const l = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
      let d = n.get(o);
      if (d === void 0 || d.count !== u) {
        let S = function() {
          R.dispose(), n.delete(o), o.removeEventListener("dispose", S);
        };
        d !== void 0 && d.texture.dispose();
        const f = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], p = o.morphAttributes.normal || [], E = o.morphAttributes.color || [];
        let y = 0;
        f === true && (y = 1), g === true && (y = 2), _ === true && (y = 3);
        let T = o.attributes.position.count * y, U = 1;
        T > e.maxTextureSize && (U = Math.ceil(T / e.maxTextureSize), T = e.maxTextureSize);
        const A = new Float32Array(T * U * 4 * u), R = new nl(A, T, U, u);
        R.type = Yt, R.needsUpdate = true;
        const F = y * 4;
        for (let M = 0; M < u; M++) {
          const L = m[M], X = p[M], k = E[M], V = T * U * 4 * M;
          for (let Z = 0; Z < L.count; Z++) {
            const H = Z * F;
            f === true && (i.fromBufferAttribute(L, Z), A[V + H + 0] = i.x, A[V + H + 1] = i.y, A[V + H + 2] = i.z, A[V + H + 3] = 0), g === true && (i.fromBufferAttribute(X, Z), A[V + H + 4] = i.x, A[V + H + 5] = i.y, A[V + H + 6] = i.z, A[V + H + 7] = 0), _ === true && (i.fromBufferAttribute(k, Z), A[V + H + 8] = i.x, A[V + H + 9] = i.y, A[V + H + 10] = i.z, A[V + H + 11] = k.itemSize === 4 ? i.w : 1);
          }
        }
        d = {
          count: u,
          texture: R,
          size: new Me(T, U)
        }, n.set(o, d), o.addEventListener("dispose", S);
      }
      if (a.isInstancedMesh === true && a.morphTexture !== null) c.getUniforms().setValue(s, "morphTexture", a.morphTexture, t);
      else {
        let f = 0;
        for (let _ = 0; _ < l.length; _++) f += l[_];
        const g = o.morphTargetsRelative ? 1 : 1 - f;
        c.getUniforms().setValue(s, "morphTargetBaseInfluence", g), c.getUniforms().setValue(s, "morphTargetInfluences", l);
      }
      c.getUniforms().setValue(s, "morphTargetsTexture", d.texture, t), c.getUniforms().setValue(s, "morphTargetsTextureSize", d.size);
    }
    return {
      update: r
    };
  }
  function fp(s, e, t, n) {
    let i = /* @__PURE__ */ new WeakMap();
    function r(c) {
      const l = n.render.frame, h = c.geometry, u = e.get(c, h);
      if (i.get(u) !== l && (e.update(u), i.set(u, l)), c.isInstancedMesh && (c.hasEventListener("dispose", o) === false && c.addEventListener("dispose", o), i.get(c) !== l && (t.update(c.instanceMatrix, s.ARRAY_BUFFER), c.instanceColor !== null && t.update(c.instanceColor, s.ARRAY_BUFFER), i.set(c, l))), c.isSkinnedMesh) {
        const d = c.skeleton;
        i.get(d) !== l && (d.update(), i.set(d, l));
      }
      return u;
    }
    function a() {
      i = /* @__PURE__ */ new WeakMap();
    }
    function o(c) {
      const l = c.target;
      l.removeEventListener("dispose", o), t.remove(l.instanceMatrix), l.instanceColor !== null && t.remove(l.instanceColor);
    }
    return {
      update: r,
      dispose: a
    };
  }
  class ul extends mt {
    constructor(e, t, n, i, r, a, o, c, l, h = Ti) {
      if (h !== Ti && h !== Di) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      n === void 0 && h === Ti && (n = $n), n === void 0 && h === Di && (n = Li), super(null, i, r, a, o, c, h, n, l), this.isDepthTexture = true, this.image = {
        width: e,
        height: t
      }, this.magFilter = o !== void 0 ? o : wt, this.minFilter = c !== void 0 ? c : wt, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
    }
    copy(e) {
      return super.copy(e), this.compareFunction = e.compareFunction, this;
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
    }
  }
  const dl = new mt(), Xo = new ul(1, 1), fl = new nl(), pl = new Jh(), ml = new ll(), qo = [], Yo = [], Ko = new Float32Array(16), jo = new Float32Array(9), Zo = new Float32Array(4);
  function Bi(s, e, t) {
    const n = s[0];
    if (n <= 0 || n > 0) return s;
    const i = e * t;
    let r = qo[i];
    if (r === void 0 && (r = new Float32Array(i), qo[i] = r), e !== 0) {
      n.toArray(r, 0);
      for (let a = 1, o = 0; a !== e; ++a) o += t, s[a].toArray(r, o);
    }
    return r;
  }
  function ut(s, e) {
    if (s.length !== e.length) return false;
    for (let t = 0, n = s.length; t < n; t++) if (s[t] !== e[t]) return false;
    return true;
  }
  function dt(s, e) {
    for (let t = 0, n = e.length; t < n; t++) s[t] = e[t];
  }
  function rr(s, e) {
    let t = Yo[e];
    t === void 0 && (t = new Int32Array(e), Yo[e] = t);
    for (let n = 0; n !== e; ++n) t[n] = s.allocateTextureUnit();
    return t;
  }
  function pp(s, e) {
    const t = this.cache;
    t[0] !== e && (s.uniform1f(this.addr, e), t[0] = e);
  }
  function mp(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (ut(t, e)) return;
      s.uniform2fv(this.addr, e), dt(t, e);
    }
  }
  function gp(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (s.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
    else {
      if (ut(t, e)) return;
      s.uniform3fv(this.addr, e), dt(t, e);
    }
  }
  function _p(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (ut(t, e)) return;
      s.uniform4fv(this.addr, e), dt(t, e);
    }
  }
  function xp(s, e) {
    const t = this.cache, n = e.elements;
    if (n === void 0) {
      if (ut(t, e)) return;
      s.uniformMatrix2fv(this.addr, false, e), dt(t, e);
    } else {
      if (ut(t, n)) return;
      Zo.set(n), s.uniformMatrix2fv(this.addr, false, Zo), dt(t, n);
    }
  }
  function vp(s, e) {
    const t = this.cache, n = e.elements;
    if (n === void 0) {
      if (ut(t, e)) return;
      s.uniformMatrix3fv(this.addr, false, e), dt(t, e);
    } else {
      if (ut(t, n)) return;
      jo.set(n), s.uniformMatrix3fv(this.addr, false, jo), dt(t, n);
    }
  }
  function Mp(s, e) {
    const t = this.cache, n = e.elements;
    if (n === void 0) {
      if (ut(t, e)) return;
      s.uniformMatrix4fv(this.addr, false, e), dt(t, e);
    } else {
      if (ut(t, n)) return;
      Ko.set(n), s.uniformMatrix4fv(this.addr, false, Ko), dt(t, n);
    }
  }
  function yp(s, e) {
    const t = this.cache;
    t[0] !== e && (s.uniform1i(this.addr, e), t[0] = e);
  }
  function Sp(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (ut(t, e)) return;
      s.uniform2iv(this.addr, e), dt(t, e);
    }
  }
  function Ep(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else {
      if (ut(t, e)) return;
      s.uniform3iv(this.addr, e), dt(t, e);
    }
  }
  function Tp(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (ut(t, e)) return;
      s.uniform4iv(this.addr, e), dt(t, e);
    }
  }
  function bp(s, e) {
    const t = this.cache;
    t[0] !== e && (s.uniform1ui(this.addr, e), t[0] = e);
  }
  function Ap(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (ut(t, e)) return;
      s.uniform2uiv(this.addr, e), dt(t, e);
    }
  }
  function wp(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else {
      if (ut(t, e)) return;
      s.uniform3uiv(this.addr, e), dt(t, e);
    }
  }
  function Rp(s, e) {
    const t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (ut(t, e)) return;
      s.uniform4uiv(this.addr, e), dt(t, e);
    }
  }
  function Cp(s, e, t) {
    const n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
    let r;
    this.type === s.SAMPLER_2D_SHADOW ? (Xo.compareFunction = Jc, r = Xo) : r = dl, t.setTexture2D(e || r, i);
  }
  function Pp(s, e, t) {
    const n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), t.setTexture3D(e || pl, i);
  }
  function Lp(s, e, t) {
    const n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), t.setTextureCube(e || ml, i);
  }
  function Dp(s, e, t) {
    const n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), t.setTexture2DArray(e || fl, i);
  }
  function Ip(s) {
    switch (s) {
      case 5126:
        return pp;
      case 35664:
        return mp;
      case 35665:
        return gp;
      case 35666:
        return _p;
      case 35674:
        return xp;
      case 35675:
        return vp;
      case 35676:
        return Mp;
      case 5124:
      case 35670:
        return yp;
      case 35667:
      case 35671:
        return Sp;
      case 35668:
      case 35672:
        return Ep;
      case 35669:
      case 35673:
        return Tp;
      case 5125:
        return bp;
      case 36294:
        return Ap;
      case 36295:
        return wp;
      case 36296:
        return Rp;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return Cp;
      case 35679:
      case 36299:
      case 36307:
        return Pp;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return Lp;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return Dp;
    }
  }
  function Up(s, e) {
    s.uniform1fv(this.addr, e);
  }
  function Np(s, e) {
    const t = Bi(e, this.size, 2);
    s.uniform2fv(this.addr, t);
  }
  function Op(s, e) {
    const t = Bi(e, this.size, 3);
    s.uniform3fv(this.addr, t);
  }
  function Fp(s, e) {
    const t = Bi(e, this.size, 4);
    s.uniform4fv(this.addr, t);
  }
  function Bp(s, e) {
    const t = Bi(e, this.size, 4);
    s.uniformMatrix2fv(this.addr, false, t);
  }
  function kp(s, e) {
    const t = Bi(e, this.size, 9);
    s.uniformMatrix3fv(this.addr, false, t);
  }
  function zp(s, e) {
    const t = Bi(e, this.size, 16);
    s.uniformMatrix4fv(this.addr, false, t);
  }
  function Hp(s, e) {
    s.uniform1iv(this.addr, e);
  }
  function Vp(s, e) {
    s.uniform2iv(this.addr, e);
  }
  function Gp(s, e) {
    s.uniform3iv(this.addr, e);
  }
  function Wp(s, e) {
    s.uniform4iv(this.addr, e);
  }
  function Xp(s, e) {
    s.uniform1uiv(this.addr, e);
  }
  function qp(s, e) {
    s.uniform2uiv(this.addr, e);
  }
  function Yp(s, e) {
    s.uniform3uiv(this.addr, e);
  }
  function Kp(s, e) {
    s.uniform4uiv(this.addr, e);
  }
  function jp(s, e, t) {
    const n = this.cache, i = e.length, r = rr(t, i);
    ut(n, r) || (s.uniform1iv(this.addr, r), dt(n, r));
    for (let a = 0; a !== i; ++a) t.setTexture2D(e[a] || dl, r[a]);
  }
  function Zp(s, e, t) {
    const n = this.cache, i = e.length, r = rr(t, i);
    ut(n, r) || (s.uniform1iv(this.addr, r), dt(n, r));
    for (let a = 0; a !== i; ++a) t.setTexture3D(e[a] || pl, r[a]);
  }
  function $p(s, e, t) {
    const n = this.cache, i = e.length, r = rr(t, i);
    ut(n, r) || (s.uniform1iv(this.addr, r), dt(n, r));
    for (let a = 0; a !== i; ++a) t.setTextureCube(e[a] || ml, r[a]);
  }
  function Jp(s, e, t) {
    const n = this.cache, i = e.length, r = rr(t, i);
    ut(n, r) || (s.uniform1iv(this.addr, r), dt(n, r));
    for (let a = 0; a !== i; ++a) t.setTexture2DArray(e[a] || fl, r[a]);
  }
  function Qp(s) {
    switch (s) {
      case 5126:
        return Up;
      case 35664:
        return Np;
      case 35665:
        return Op;
      case 35666:
        return Fp;
      case 35674:
        return Bp;
      case 35675:
        return kp;
      case 35676:
        return zp;
      case 5124:
      case 35670:
        return Hp;
      case 35667:
      case 35671:
        return Vp;
      case 35668:
      case 35672:
        return Gp;
      case 35669:
      case 35673:
        return Wp;
      case 5125:
        return Xp;
      case 36294:
        return qp;
      case 36295:
        return Yp;
      case 36296:
        return Kp;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return jp;
      case 35679:
      case 36299:
      case 36307:
        return Zp;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return $p;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return Jp;
    }
  }
  class em {
    constructor(e, t, n) {
      this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Ip(t.type);
    }
  }
  class tm {
    constructor(e, t, n) {
      this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Qp(t.type);
    }
  }
  class nm {
    constructor(e) {
      this.id = e, this.seq = [], this.map = {};
    }
    setValue(e, t, n) {
      const i = this.seq;
      for (let r = 0, a = i.length; r !== a; ++r) {
        const o = i[r];
        o.setValue(e, t[o.id], n);
      }
    }
  }
  const Or = /(\w+)(\])?(\[|\.)?/g;
  function $o(s, e) {
    s.seq.push(e), s.map[e.id] = e;
  }
  function im(s, e, t) {
    const n = s.name, i = n.length;
    for (Or.lastIndex = 0; ; ) {
      const r = Or.exec(n), a = Or.lastIndex;
      let o = r[1];
      const c = r[2] === "]", l = r[3];
      if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === i) {
        $o(t, l === void 0 ? new em(o, s, e) : new tm(o, s, e));
        break;
      } else {
        let u = t.map[o];
        u === void 0 && (u = new nm(o), $o(t, u)), t = u;
      }
    }
  }
  class qs {
    constructor(e, t) {
      this.seq = [], this.map = {};
      const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; ++i) {
        const r = e.getActiveUniform(t, i), a = e.getUniformLocation(t, r.name);
        im(r, a, this);
      }
    }
    setValue(e, t, n, i) {
      const r = this.map[t];
      r !== void 0 && r.setValue(e, n, i);
    }
    setOptional(e, t, n) {
      const i = t[n];
      i !== void 0 && this.setValue(e, n, i);
    }
    static upload(e, t, n, i) {
      for (let r = 0, a = t.length; r !== a; ++r) {
        const o = t[r], c = n[o.id];
        c.needsUpdate !== false && o.setValue(e, c.value, i);
      }
    }
    static seqWithValue(e, t) {
      const n = [];
      for (let i = 0, r = e.length; i !== r; ++i) {
        const a = e[i];
        a.id in t && n.push(a);
      }
      return n;
    }
  }
  function Jo(s, e, t) {
    const n = s.createShader(e);
    return s.shaderSource(n, t), s.compileShader(n), n;
  }
  const sm = 37297;
  let rm = 0;
  function am(s, e) {
    const t = s.split(`
`), n = [], i = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
    for (let a = i; a < r; a++) {
      const o = a + 1;
      n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
    }
    return n.join(`
`);
  }
  function om(s) {
    const e = He.getPrimaries(He.workingColorSpace), t = He.getPrimaries(s);
    let n;
    switch (e === t ? n = "" : e === $s && t === Zs ? n = "LinearDisplayP3ToLinearSRGB" : e === Zs && t === $s && (n = "LinearSRGBToLinearDisplayP3"), s) {
      case gt:
      case ir:
        return [
          n,
          "LinearTransferOETF"
        ];
      case vt:
      case za:
        return [
          n,
          "sRGBTransferOETF"
        ];
      default:
        return console.warn("THREE.WebGLProgram: Unsupported color space:", s), [
          n,
          "LinearTransferOETF"
        ];
    }
  }
  function Qo(s, e, t) {
    const n = s.getShaderParameter(e, s.COMPILE_STATUS), i = s.getShaderInfoLog(e).trim();
    if (n && i === "") return "";
    const r = /ERROR: 0:(\d+)/.exec(i);
    if (r) {
      const a = parseInt(r[1]);
      return t.toUpperCase() + `

` + i + `

` + am(s.getShaderSource(e), a);
    } else return i;
  }
  function cm(s, e) {
    const t = om(e);
    return `vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`;
  }
  function lm(s, e) {
    let t;
    switch (e) {
      case lh:
        t = "Linear";
        break;
      case hh:
        t = "Reinhard";
        break;
      case uh:
        t = "Cineon";
        break;
      case dh:
        t = "ACESFilmic";
        break;
      case ph:
        t = "AgX";
        break;
      case mh:
        t = "Neutral";
        break;
      case fh:
        t = "Custom";
        break;
      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
    }
    return "vec3 " + s + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
  }
  const Ls = new C();
  function hm() {
    He.getLuminanceCoefficients(Ls);
    const s = Ls.x.toFixed(4), e = Ls.y.toFixed(4), t = Ls.z.toFixed(4);
    return [
      "float luminance( const in vec3 rgb ) {",
      `	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,
      "	return dot( weights, rgb );",
      "}"
    ].join(`
`);
  }
  function um(s) {
    return [
      s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
      s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
    ].filter(Ji).join(`
`);
  }
  function dm(s) {
    const e = [];
    for (const t in s) {
      const n = s[t];
      n !== false && e.push("#define " + t + " " + n);
    }
    return e.join(`
`);
  }
  function fm(s, e) {
    const t = {}, n = s.getProgramParameter(e, s.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < n; i++) {
      const r = s.getActiveAttrib(e, i), a = r.name;
      let o = 1;
      r.type === s.FLOAT_MAT2 && (o = 2), r.type === s.FLOAT_MAT3 && (o = 3), r.type === s.FLOAT_MAT4 && (o = 4), t[a] = {
        type: r.type,
        location: s.getAttribLocation(e, a),
        locationSize: o
      };
    }
    return t;
  }
  function Ji(s) {
    return s !== "";
  }
  function ec(s, e) {
    const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
    return s.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
  }
  function tc(s, e) {
    return s.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
  }
  const pm = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function wa(s) {
    return s.replace(pm, gm);
  }
  const mm = /* @__PURE__ */ new Map();
  function gm(s, e) {
    let t = Ie[e];
    if (t === void 0) {
      const n = mm.get(e);
      if (n !== void 0) t = Ie[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
      else throw new Error("Can not resolve #include <" + e + ">");
    }
    return wa(t);
  }
  const _m = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function nc(s) {
    return s.replace(_m, xm);
  }
  function xm(s, e, t, n) {
    let i = "";
    for (let r = parseInt(e); r < parseInt(t); r++) i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
    return i;
  }
  function ic(s) {
    let e = `precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;
    return s.precision === "highp" ? e += `
#define HIGH_PRECISION` : s.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : s.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
  }
  function vm(s) {
    let e = "SHADOWMAP_TYPE_BASIC";
    return s.shadowMapType === Fc ? e = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === Nl ? e = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === fn && (e = "SHADOWMAP_TYPE_VSM"), e;
  }
  function Mm(s) {
    let e = "ENVMAP_TYPE_CUBE";
    if (s.envMap) switch (s.envMapMode) {
      case Ri:
      case Ci:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case nr:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
    return e;
  }
  function ym(s) {
    let e = "ENVMAP_MODE_REFLECTION";
    if (s.envMap) switch (s.envMapMode) {
      case Ci:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
    return e;
  }
  function Sm(s) {
    let e = "ENVMAP_BLENDING_NONE";
    if (s.envMap) switch (s.combine) {
      case Bc:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case oh:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case ch:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
    return e;
  }
  function Em(s) {
    const e = s.envMapCubeUVHeight;
    if (e === null) return null;
    const t = Math.log2(e) - 2, n = 1 / e;
    return {
      texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 7 * 16)),
      texelHeight: n,
      maxMip: t
    };
  }
  function Tm(s, e, t, n) {
    const i = s.getContext(), r = t.defines;
    let a = t.vertexShader, o = t.fragmentShader;
    const c = vm(t), l = Mm(t), h = ym(t), u = Sm(t), d = Em(t), f = um(t), g = dm(r), _ = i.createProgram();
    let m, p, E = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
    t.isRawShaderMaterial ? (m = [
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      g
    ].filter(Ji).join(`
`), m.length > 0 && (m += `
`), p = [
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      g
    ].filter(Ji).join(`
`), p.length > 0 && (p += `
`)) : (m = [
      ic(t),
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      g,
      t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
      t.batching ? "#define USE_BATCHING" : "",
      t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
      t.instancing ? "#define USE_INSTANCING" : "",
      t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
      t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
      t.useFog && t.fog ? "#define USE_FOG" : "",
      t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
      t.map ? "#define USE_MAP" : "",
      t.envMap ? "#define USE_ENVMAP" : "",
      t.envMap ? "#define " + h : "",
      t.lightMap ? "#define USE_LIGHTMAP" : "",
      t.aoMap ? "#define USE_AOMAP" : "",
      t.bumpMap ? "#define USE_BUMPMAP" : "",
      t.normalMap ? "#define USE_NORMALMAP" : "",
      t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
      t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
      t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
      t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
      t.anisotropy ? "#define USE_ANISOTROPY" : "",
      t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
      t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
      t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
      t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
      t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
      t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
      t.specularMap ? "#define USE_SPECULARMAP" : "",
      t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
      t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
      t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
      t.metalnessMap ? "#define USE_METALNESSMAP" : "",
      t.alphaMap ? "#define USE_ALPHAMAP" : "",
      t.alphaHash ? "#define USE_ALPHAHASH" : "",
      t.transmission ? "#define USE_TRANSMISSION" : "",
      t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
      t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
      t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
      t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
      t.mapUv ? "#define MAP_UV " + t.mapUv : "",
      t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
      t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
      t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
      t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
      t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
      t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
      t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
      t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
      t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
      t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
      t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
      t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
      t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
      t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
      t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
      t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
      t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
      t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
      t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
      t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
      t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
      t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
      t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "",
      t.vertexColors ? "#define USE_COLOR" : "",
      t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
      t.vertexUv1s ? "#define USE_UV1" : "",
      t.vertexUv2s ? "#define USE_UV2" : "",
      t.vertexUv3s ? "#define USE_UV3" : "",
      t.pointsUvs ? "#define USE_POINTS_UV" : "",
      t.flatShading ? "#define FLAT_SHADED" : "",
      t.skinning ? "#define USE_SKINNING" : "",
      t.morphTargets ? "#define USE_MORPHTARGETS" : "",
      t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "",
      t.morphColors ? "#define USE_MORPHCOLORS" : "",
      t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
      t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
      t.doubleSided ? "#define DOUBLE_SIDED" : "",
      t.flipSided ? "#define FLIP_SIDED" : "",
      t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
      t.shadowMapEnabled ? "#define " + c : "",
      t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
      t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
      t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
      "uniform mat4 modelMatrix;",
      "uniform mat4 modelViewMatrix;",
      "uniform mat4 projectionMatrix;",
      "uniform mat4 viewMatrix;",
      "uniform mat3 normalMatrix;",
      "uniform vec3 cameraPosition;",
      "uniform bool isOrthographic;",
      "#ifdef USE_INSTANCING",
      "	attribute mat4 instanceMatrix;",
      "#endif",
      "#ifdef USE_INSTANCING_COLOR",
      "	attribute vec3 instanceColor;",
      "#endif",
      "#ifdef USE_INSTANCING_MORPH",
      "	uniform sampler2D morphTexture;",
      "#endif",
      "attribute vec3 position;",
      "attribute vec3 normal;",
      "attribute vec2 uv;",
      "#ifdef USE_UV1",
      "	attribute vec2 uv1;",
      "#endif",
      "#ifdef USE_UV2",
      "	attribute vec2 uv2;",
      "#endif",
      "#ifdef USE_UV3",
      "	attribute vec2 uv3;",
      "#endif",
      "#ifdef USE_TANGENT",
      "	attribute vec4 tangent;",
      "#endif",
      "#if defined( USE_COLOR_ALPHA )",
      "	attribute vec4 color;",
      "#elif defined( USE_COLOR )",
      "	attribute vec3 color;",
      "#endif",
      "#ifdef USE_SKINNING",
      "	attribute vec4 skinIndex;",
      "	attribute vec4 skinWeight;",
      "#endif",
      `
`
    ].filter(Ji).join(`
`), p = [
      ic(t),
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      g,
      t.useFog && t.fog ? "#define USE_FOG" : "",
      t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
      t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
      t.map ? "#define USE_MAP" : "",
      t.matcap ? "#define USE_MATCAP" : "",
      t.envMap ? "#define USE_ENVMAP" : "",
      t.envMap ? "#define " + l : "",
      t.envMap ? "#define " + h : "",
      t.envMap ? "#define " + u : "",
      d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
      d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
      d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
      t.lightMap ? "#define USE_LIGHTMAP" : "",
      t.aoMap ? "#define USE_AOMAP" : "",
      t.bumpMap ? "#define USE_BUMPMAP" : "",
      t.normalMap ? "#define USE_NORMALMAP" : "",
      t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
      t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
      t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
      t.anisotropy ? "#define USE_ANISOTROPY" : "",
      t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
      t.clearcoat ? "#define USE_CLEARCOAT" : "",
      t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
      t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
      t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
      t.dispersion ? "#define USE_DISPERSION" : "",
      t.iridescence ? "#define USE_IRIDESCENCE" : "",
      t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
      t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
      t.specularMap ? "#define USE_SPECULARMAP" : "",
      t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
      t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
      t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
      t.metalnessMap ? "#define USE_METALNESSMAP" : "",
      t.alphaMap ? "#define USE_ALPHAMAP" : "",
      t.alphaTest ? "#define USE_ALPHATEST" : "",
      t.alphaHash ? "#define USE_ALPHAHASH" : "",
      t.sheen ? "#define USE_SHEEN" : "",
      t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
      t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
      t.transmission ? "#define USE_TRANSMISSION" : "",
      t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
      t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
      t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "",
      t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
      t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
      t.vertexUv1s ? "#define USE_UV1" : "",
      t.vertexUv2s ? "#define USE_UV2" : "",
      t.vertexUv3s ? "#define USE_UV3" : "",
      t.pointsUvs ? "#define USE_POINTS_UV" : "",
      t.gradientMap ? "#define USE_GRADIENTMAP" : "",
      t.flatShading ? "#define FLAT_SHADED" : "",
      t.doubleSided ? "#define DOUBLE_SIDED" : "",
      t.flipSided ? "#define FLIP_SIDED" : "",
      t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
      t.shadowMapEnabled ? "#define " + c : "",
      t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
      t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
      t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
      t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
      "uniform mat4 viewMatrix;",
      "uniform vec3 cameraPosition;",
      "uniform bool isOrthographic;",
      t.toneMapping !== Nn ? "#define TONE_MAPPING" : "",
      t.toneMapping !== Nn ? Ie.tonemapping_pars_fragment : "",
      t.toneMapping !== Nn ? lm("toneMapping", t.toneMapping) : "",
      t.dithering ? "#define DITHERING" : "",
      t.opaque ? "#define OPAQUE" : "",
      Ie.colorspace_pars_fragment,
      cm("linearToOutputTexel", t.outputColorSpace),
      hm(),
      t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
      `
`
    ].filter(Ji).join(`
`)), a = wa(a), a = ec(a, t), a = tc(a, t), o = wa(o), o = ec(o, t), o = tc(o, t), a = nc(a), o = nc(o), t.isRawShaderMaterial !== true && (E = `#version 300 es
`, m = [
      f,
      "#define attribute in",
      "#define varying out",
      "#define texture2D texture"
    ].join(`
`) + `
` + m, p = [
      "#define varying in",
      t.glslVersion === _o ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
      t.glslVersion === _o ? "" : "#define gl_FragColor pc_fragColor",
      "#define gl_FragDepthEXT gl_FragDepth",
      "#define texture2D texture",
      "#define textureCube texture",
      "#define texture2DProj textureProj",
      "#define texture2DLodEXT textureLod",
      "#define texture2DProjLodEXT textureProjLod",
      "#define textureCubeLodEXT textureLod",
      "#define texture2DGradEXT textureGrad",
      "#define texture2DProjGradEXT textureProjGrad",
      "#define textureCubeGradEXT textureGrad"
    ].join(`
`) + `
` + p);
    const y = E + m + a, T = E + p + o, U = Jo(i, i.VERTEX_SHADER, y), A = Jo(i, i.FRAGMENT_SHADER, T);
    i.attachShader(_, U), i.attachShader(_, A), t.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, t.index0AttributeName) : t.morphTargets === true && i.bindAttribLocation(_, 0, "position"), i.linkProgram(_);
    function R(L) {
      if (s.debug.checkShaderErrors) {
        const X = i.getProgramInfoLog(_).trim(), k = i.getShaderInfoLog(U).trim(), V = i.getShaderInfoLog(A).trim();
        let Z = true, H = true;
        if (i.getProgramParameter(_, i.LINK_STATUS) === false) if (Z = false, typeof s.debug.onShaderError == "function") s.debug.onShaderError(i, _, U, A);
        else {
          const $ = Qo(i, U, "vertex"), z = Qo(i, A, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + X + `
` + $ + `
` + z);
        }
        else X !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", X) : (k === "" || V === "") && (H = false);
        H && (L.diagnostics = {
          runnable: Z,
          programLog: X,
          vertexShader: {
            log: k,
            prefix: m
          },
          fragmentShader: {
            log: V,
            prefix: p
          }
        });
      }
      i.deleteShader(U), i.deleteShader(A), F = new qs(i, _), S = fm(i, _);
    }
    let F;
    this.getUniforms = function() {
      return F === void 0 && R(this), F;
    };
    let S;
    this.getAttributes = function() {
      return S === void 0 && R(this), S;
    };
    let M = t.rendererExtensionParallelShaderCompile === false;
    return this.isReady = function() {
      return M === false && (M = i.getProgramParameter(_, sm)), M;
    }, this.destroy = function() {
      n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
    }, this.type = t.shaderType, this.name = t.shaderName, this.id = rm++, this.cacheKey = e, this.usedTimes = 1, this.program = _, this.vertexShader = U, this.fragmentShader = A, this;
  }
  let bm = 0;
  class Am {
    constructor() {
      this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
    }
    update(e) {
      const t = e.vertexShader, n = e.fragmentShader, i = this._getShaderStage(t), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
      return a.has(i) === false && (a.add(i), i.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
    }
    remove(e) {
      const t = this.materialCache.get(e);
      for (const n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
      return this.materialCache.delete(e), this;
    }
    getVertexShaderID(e) {
      return this._getShaderStage(e.vertexShader).id;
    }
    getFragmentShaderID(e) {
      return this._getShaderStage(e.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(e) {
      const t = this.materialCache;
      let n = t.get(e);
      return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
    }
    _getShaderStage(e) {
      const t = this.shaderCache;
      let n = t.get(e);
      return n === void 0 && (n = new wm(e), t.set(e, n)), n;
    }
  }
  class wm {
    constructor(e) {
      this.id = bm++, this.code = e, this.usedTimes = 0;
    }
  }
  function Rm(s, e, t, n, i, r, a) {
    const o = new il(), c = new Am(), l = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, d = i.vertexTextures;
    let f = i.precision;
    const g = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distanceRGBA",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite"
    };
    function _(S) {
      return l.add(S), S === 0 ? "uv" : `uv${S}`;
    }
    function m(S, M, L, X, k) {
      const V = X.fog, Z = k.geometry, H = S.isMeshStandardMaterial ? X.environment : null, $ = (S.isMeshStandardMaterial ? t : e).get(S.envMap || H), z = $ && $.mapping === nr ? $.image.height : null, ae = g[S.type];
      S.precision !== null && (f = i.getMaxPrecision(S.precision), f !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision, "not supported, using", f, "instead."));
      const he = Z.morphAttributes.position || Z.morphAttributes.normal || Z.morphAttributes.color, me = he !== void 0 ? he.length : 0;
      let Be = 0;
      Z.morphAttributes.position !== void 0 && (Be = 1), Z.morphAttributes.normal !== void 0 && (Be = 2), Z.morphAttributes.color !== void 0 && (Be = 3);
      let je, G, J, pe;
      if (ae) {
        const Ve = $t[ae];
        je = Ve.vertexShader, G = Ve.fragmentShader;
      } else je = S.vertexShader, G = S.fragmentShader, c.update(S), J = c.getVertexShaderID(S), pe = c.getFragmentShaderID(S);
      const ce = s.getRenderTarget(), Ee = k.isInstancedMesh === true, Ce = k.isBatchedMesh === true, Fe = !!S.map, nt = !!S.matcap, w = !!$, rt = !!S.aoMap, qe = !!S.lightMap, Ze = !!S.bumpMap, xe = !!S.normalMap, at = !!S.displacementMap, Ae = !!S.emissiveMap, Pe = !!S.metalnessMap, b = !!S.roughnessMap, x = S.anisotropy > 0, B = S.clearcoat > 0, Y = S.dispersion > 0, j = S.iridescence > 0, K = S.sheen > 0, ve = S.transmission > 0, se = x && !!S.anisotropyMap, le = B && !!S.clearcoatMap, De = B && !!S.clearcoatNormalMap, Q = B && !!S.clearcoatRoughnessMap, oe = j && !!S.iridescenceMap, ke = j && !!S.iridescenceThicknessMap, be = K && !!S.sheenColorMap, ue = K && !!S.sheenRoughnessMap, Re = !!S.specularMap, Ne = !!S.specularColorMap, et = !!S.specularIntensityMap, P = ve && !!S.transmissionMap, ee = ve && !!S.thicknessMap, W = !!S.gradientMap, q = !!S.alphaMap, ne = S.alphaTest > 0, ye = !!S.alphaHash, ze = !!S.extensions;
      let ot = Nn;
      S.toneMapped && (ce === null || ce.isXRRenderTarget === true) && (ot = s.toneMapping);
      const _t = {
        shaderID: ae,
        shaderType: S.type,
        shaderName: S.name,
        vertexShader: je,
        fragmentShader: G,
        defines: S.defines,
        customVertexShaderID: J,
        customFragmentShaderID: pe,
        isRawShaderMaterial: S.isRawShaderMaterial === true,
        glslVersion: S.glslVersion,
        precision: f,
        batching: Ce,
        batchingColor: Ce && k._colorsTexture !== null,
        instancing: Ee,
        instancingColor: Ee && k.instanceColor !== null,
        instancingMorph: Ee && k.morphTexture !== null,
        supportsVertexTextures: d,
        outputColorSpace: ce === null ? s.outputColorSpace : ce.isXRRenderTarget === true ? ce.texture.colorSpace : gt,
        alphaToCoverage: !!S.alphaToCoverage,
        map: Fe,
        matcap: nt,
        envMap: w,
        envMapMode: w && $.mapping,
        envMapCubeUVHeight: z,
        aoMap: rt,
        lightMap: qe,
        bumpMap: Ze,
        normalMap: xe,
        displacementMap: d && at,
        emissiveMap: Ae,
        normalMapObjectSpace: xe && S.normalMapType === yh,
        normalMapTangentSpace: xe && S.normalMapType === $c,
        metalnessMap: Pe,
        roughnessMap: b,
        anisotropy: x,
        anisotropyMap: se,
        clearcoat: B,
        clearcoatMap: le,
        clearcoatNormalMap: De,
        clearcoatRoughnessMap: Q,
        dispersion: Y,
        iridescence: j,
        iridescenceMap: oe,
        iridescenceThicknessMap: ke,
        sheen: K,
        sheenColorMap: be,
        sheenRoughnessMap: ue,
        specularMap: Re,
        specularColorMap: Ne,
        specularIntensityMap: et,
        transmission: ve,
        transmissionMap: P,
        thicknessMap: ee,
        gradientMap: W,
        opaque: S.transparent === false && S.blending === Ei && S.alphaToCoverage === false,
        alphaMap: q,
        alphaTest: ne,
        alphaHash: ye,
        combine: S.combine,
        mapUv: Fe && _(S.map.channel),
        aoMapUv: rt && _(S.aoMap.channel),
        lightMapUv: qe && _(S.lightMap.channel),
        bumpMapUv: Ze && _(S.bumpMap.channel),
        normalMapUv: xe && _(S.normalMap.channel),
        displacementMapUv: at && _(S.displacementMap.channel),
        emissiveMapUv: Ae && _(S.emissiveMap.channel),
        metalnessMapUv: Pe && _(S.metalnessMap.channel),
        roughnessMapUv: b && _(S.roughnessMap.channel),
        anisotropyMapUv: se && _(S.anisotropyMap.channel),
        clearcoatMapUv: le && _(S.clearcoatMap.channel),
        clearcoatNormalMapUv: De && _(S.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: Q && _(S.clearcoatRoughnessMap.channel),
        iridescenceMapUv: oe && _(S.iridescenceMap.channel),
        iridescenceThicknessMapUv: ke && _(S.iridescenceThicknessMap.channel),
        sheenColorMapUv: be && _(S.sheenColorMap.channel),
        sheenRoughnessMapUv: ue && _(S.sheenRoughnessMap.channel),
        specularMapUv: Re && _(S.specularMap.channel),
        specularColorMapUv: Ne && _(S.specularColorMap.channel),
        specularIntensityMapUv: et && _(S.specularIntensityMap.channel),
        transmissionMapUv: P && _(S.transmissionMap.channel),
        thicknessMapUv: ee && _(S.thicknessMap.channel),
        alphaMapUv: q && _(S.alphaMap.channel),
        vertexTangents: !!Z.attributes.tangent && (xe || x),
        vertexColors: S.vertexColors,
        vertexAlphas: S.vertexColors === true && !!Z.attributes.color && Z.attributes.color.itemSize === 4,
        pointsUvs: k.isPoints === true && !!Z.attributes.uv && (Fe || q),
        fog: !!V,
        useFog: S.fog === true,
        fogExp2: !!V && V.isFogExp2,
        flatShading: S.flatShading === true,
        sizeAttenuation: S.sizeAttenuation === true,
        logarithmicDepthBuffer: u,
        skinning: k.isSkinnedMesh === true,
        morphTargets: Z.morphAttributes.position !== void 0,
        morphNormals: Z.morphAttributes.normal !== void 0,
        morphColors: Z.morphAttributes.color !== void 0,
        morphTargetsCount: me,
        morphTextureStride: Be,
        numDirLights: M.directional.length,
        numPointLights: M.point.length,
        numSpotLights: M.spot.length,
        numSpotLightMaps: M.spotLightMap.length,
        numRectAreaLights: M.rectArea.length,
        numHemiLights: M.hemi.length,
        numDirLightShadows: M.directionalShadowMap.length,
        numPointLightShadows: M.pointShadowMap.length,
        numSpotLightShadows: M.spotShadowMap.length,
        numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps,
        numLightProbes: M.numLightProbes,
        numClippingPlanes: a.numPlanes,
        numClipIntersection: a.numIntersection,
        dithering: S.dithering,
        shadowMapEnabled: s.shadowMap.enabled && L.length > 0,
        shadowMapType: s.shadowMap.type,
        toneMapping: ot,
        decodeVideoTexture: Fe && S.map.isVideoTexture === true && He.getTransfer(S.map.colorSpace) === Qe,
        premultipliedAlpha: S.premultipliedAlpha,
        doubleSided: S.side === Jt,
        flipSided: S.side === Ct,
        useDepthPacking: S.depthPacking >= 0,
        depthPacking: S.depthPacking || 0,
        index0AttributeName: S.index0AttributeName,
        extensionClipCullDistance: ze && S.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw: (ze && S.extensions.multiDraw === true || Ce) && n.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
        customProgramCacheKey: S.customProgramCacheKey()
      };
      return _t.vertexUv1s = l.has(1), _t.vertexUv2s = l.has(2), _t.vertexUv3s = l.has(3), l.clear(), _t;
    }
    function p(S) {
      const M = [];
      if (S.shaderID ? M.push(S.shaderID) : (M.push(S.customVertexShaderID), M.push(S.customFragmentShaderID)), S.defines !== void 0) for (const L in S.defines) M.push(L), M.push(S.defines[L]);
      return S.isRawShaderMaterial === false && (E(M, S), y(M, S), M.push(s.outputColorSpace)), M.push(S.customProgramCacheKey), M.join();
    }
    function E(S, M) {
      S.push(M.precision), S.push(M.outputColorSpace), S.push(M.envMapMode), S.push(M.envMapCubeUVHeight), S.push(M.mapUv), S.push(M.alphaMapUv), S.push(M.lightMapUv), S.push(M.aoMapUv), S.push(M.bumpMapUv), S.push(M.normalMapUv), S.push(M.displacementMapUv), S.push(M.emissiveMapUv), S.push(M.metalnessMapUv), S.push(M.roughnessMapUv), S.push(M.anisotropyMapUv), S.push(M.clearcoatMapUv), S.push(M.clearcoatNormalMapUv), S.push(M.clearcoatRoughnessMapUv), S.push(M.iridescenceMapUv), S.push(M.iridescenceThicknessMapUv), S.push(M.sheenColorMapUv), S.push(M.sheenRoughnessMapUv), S.push(M.specularMapUv), S.push(M.specularColorMapUv), S.push(M.specularIntensityMapUv), S.push(M.transmissionMapUv), S.push(M.thicknessMapUv), S.push(M.combine), S.push(M.fogExp2), S.push(M.sizeAttenuation), S.push(M.morphTargetsCount), S.push(M.morphAttributeCount), S.push(M.numDirLights), S.push(M.numPointLights), S.push(M.numSpotLights), S.push(M.numSpotLightMaps), S.push(M.numHemiLights), S.push(M.numRectAreaLights), S.push(M.numDirLightShadows), S.push(M.numPointLightShadows), S.push(M.numSpotLightShadows), S.push(M.numSpotLightShadowsWithMaps), S.push(M.numLightProbes), S.push(M.shadowMapType), S.push(M.toneMapping), S.push(M.numClippingPlanes), S.push(M.numClipIntersection), S.push(M.depthPacking);
    }
    function y(S, M) {
      o.disableAll(), M.supportsVertexTextures && o.enable(0), M.instancing && o.enable(1), M.instancingColor && o.enable(2), M.instancingMorph && o.enable(3), M.matcap && o.enable(4), M.envMap && o.enable(5), M.normalMapObjectSpace && o.enable(6), M.normalMapTangentSpace && o.enable(7), M.clearcoat && o.enable(8), M.iridescence && o.enable(9), M.alphaTest && o.enable(10), M.vertexColors && o.enable(11), M.vertexAlphas && o.enable(12), M.vertexUv1s && o.enable(13), M.vertexUv2s && o.enable(14), M.vertexUv3s && o.enable(15), M.vertexTangents && o.enable(16), M.anisotropy && o.enable(17), M.alphaHash && o.enable(18), M.batching && o.enable(19), M.dispersion && o.enable(20), M.batchingColor && o.enable(21), S.push(o.mask), o.disableAll(), M.fog && o.enable(0), M.useFog && o.enable(1), M.flatShading && o.enable(2), M.logarithmicDepthBuffer && o.enable(3), M.skinning && o.enable(4), M.morphTargets && o.enable(5), M.morphNormals && o.enable(6), M.morphColors && o.enable(7), M.premultipliedAlpha && o.enable(8), M.shadowMapEnabled && o.enable(9), M.doubleSided && o.enable(10), M.flipSided && o.enable(11), M.useDepthPacking && o.enable(12), M.dithering && o.enable(13), M.transmission && o.enable(14), M.sheen && o.enable(15), M.opaque && o.enable(16), M.pointsUvs && o.enable(17), M.decodeVideoTexture && o.enable(18), M.alphaToCoverage && o.enable(19), S.push(o.mask);
    }
    function T(S) {
      const M = g[S.type];
      let L;
      if (M) {
        const X = $t[M];
        L = hu.clone(X.uniforms);
      } else L = S.uniforms;
      return L;
    }
    function U(S, M) {
      let L;
      for (let X = 0, k = h.length; X < k; X++) {
        const V = h[X];
        if (V.cacheKey === M) {
          L = V, ++L.usedTimes;
          break;
        }
      }
      return L === void 0 && (L = new Tm(s, M, S, r), h.push(L)), L;
    }
    function A(S) {
      if (--S.usedTimes === 0) {
        const M = h.indexOf(S);
        h[M] = h[h.length - 1], h.pop(), S.destroy();
      }
    }
    function R(S) {
      c.remove(S);
    }
    function F() {
      c.dispose();
    }
    return {
      getParameters: m,
      getProgramCacheKey: p,
      getUniforms: T,
      acquireProgram: U,
      releaseProgram: A,
      releaseShaderCache: R,
      programs: h,
      dispose: F
    };
  }
  function Cm() {
    let s = /* @__PURE__ */ new WeakMap();
    function e(a) {
      return s.has(a);
    }
    function t(a) {
      let o = s.get(a);
      return o === void 0 && (o = {}, s.set(a, o)), o;
    }
    function n(a) {
      s.delete(a);
    }
    function i(a, o, c) {
      s.get(a)[o] = c;
    }
    function r() {
      s = /* @__PURE__ */ new WeakMap();
    }
    return {
      has: e,
      get: t,
      remove: n,
      update: i,
      dispose: r
    };
  }
  function Pm(s, e) {
    return s.groupOrder !== e.groupOrder ? s.groupOrder - e.groupOrder : s.renderOrder !== e.renderOrder ? s.renderOrder - e.renderOrder : s.material.id !== e.material.id ? s.material.id - e.material.id : s.z !== e.z ? s.z - e.z : s.id - e.id;
  }
  function sc(s, e) {
    return s.groupOrder !== e.groupOrder ? s.groupOrder - e.groupOrder : s.renderOrder !== e.renderOrder ? s.renderOrder - e.renderOrder : s.z !== e.z ? e.z - s.z : s.id - e.id;
  }
  function rc() {
    const s = [];
    let e = 0;
    const t = [], n = [], i = [];
    function r() {
      e = 0, t.length = 0, n.length = 0, i.length = 0;
    }
    function a(u, d, f, g, _, m) {
      let p = s[e];
      return p === void 0 ? (p = {
        id: u.id,
        object: u,
        geometry: d,
        material: f,
        groupOrder: g,
        renderOrder: u.renderOrder,
        z: _,
        group: m
      }, s[e] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = g, p.renderOrder = u.renderOrder, p.z = _, p.group = m), e++, p;
    }
    function o(u, d, f, g, _, m) {
      const p = a(u, d, f, g, _, m);
      f.transmission > 0 ? n.push(p) : f.transparent === true ? i.push(p) : t.push(p);
    }
    function c(u, d, f, g, _, m) {
      const p = a(u, d, f, g, _, m);
      f.transmission > 0 ? n.unshift(p) : f.transparent === true ? i.unshift(p) : t.unshift(p);
    }
    function l(u, d) {
      t.length > 1 && t.sort(u || Pm), n.length > 1 && n.sort(d || sc), i.length > 1 && i.sort(d || sc);
    }
    function h() {
      for (let u = e, d = s.length; u < d; u++) {
        const f = s[u];
        if (f.id === null) break;
        f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
      }
    }
    return {
      opaque: t,
      transmissive: n,
      transparent: i,
      init: r,
      push: o,
      unshift: c,
      finish: h,
      sort: l
    };
  }
  function Lm() {
    let s = /* @__PURE__ */ new WeakMap();
    function e(n, i) {
      const r = s.get(n);
      let a;
      return r === void 0 ? (a = new rc(), s.set(n, [
        a
      ])) : i >= r.length ? (a = new rc(), r.push(a)) : a = r[i], a;
    }
    function t() {
      s = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: e,
      dispose: t
    };
  }
  function Dm() {
    const s = {};
    return {
      get: function(e) {
        if (s[e.id] !== void 0) return s[e.id];
        let t;
        switch (e.type) {
          case "DirectionalLight":
            t = {
              direction: new C(),
              color: new we()
            };
            break;
          case "SpotLight":
            t = {
              position: new C(),
              direction: new C(),
              color: new we(),
              distance: 0,
              coneCos: 0,
              penumbraCos: 0,
              decay: 0
            };
            break;
          case "PointLight":
            t = {
              position: new C(),
              color: new we(),
              distance: 0,
              decay: 0
            };
            break;
          case "HemisphereLight":
            t = {
              direction: new C(),
              skyColor: new we(),
              groundColor: new we()
            };
            break;
          case "RectAreaLight":
            t = {
              color: new we(),
              position: new C(),
              halfWidth: new C(),
              halfHeight: new C()
            };
            break;
        }
        return s[e.id] = t, t;
      }
    };
  }
  function Im() {
    const s = {};
    return {
      get: function(e) {
        if (s[e.id] !== void 0) return s[e.id];
        let t;
        switch (e.type) {
          case "DirectionalLight":
            t = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new Me()
            };
            break;
          case "SpotLight":
            t = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new Me()
            };
            break;
          case "PointLight":
            t = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new Me(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3
            };
            break;
        }
        return s[e.id] = t, t;
      }
    };
  }
  let Um = 0;
  function Nm(s, e) {
    return (e.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (s.map ? 1 : 0);
  }
  function Om(s) {
    const e = new Dm(), t = Im(), n = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1
      },
      ambient: [
        0,
        0,
        0
      ],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0
    };
    for (let l = 0; l < 9; l++) n.probe.push(new C());
    const i = new C(), r = new Le(), a = new Le();
    function o(l) {
      let h = 0, u = 0, d = 0;
      for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
      let f = 0, g = 0, _ = 0, m = 0, p = 0, E = 0, y = 0, T = 0, U = 0, A = 0, R = 0;
      l.sort(Nm);
      for (let S = 0, M = l.length; S < M; S++) {
        const L = l[S], X = L.color, k = L.intensity, V = L.distance, Z = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
        if (L.isAmbientLight) h += X.r * k, u += X.g * k, d += X.b * k;
        else if (L.isLightProbe) {
          for (let H = 0; H < 9; H++) n.probe[H].addScaledVector(L.sh.coefficients[H], k);
          R++;
        } else if (L.isDirectionalLight) {
          const H = e.get(L);
          if (H.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
            const $ = L.shadow, z = t.get(L);
            z.shadowIntensity = $.intensity, z.shadowBias = $.bias, z.shadowNormalBias = $.normalBias, z.shadowRadius = $.radius, z.shadowMapSize = $.mapSize, n.directionalShadow[f] = z, n.directionalShadowMap[f] = Z, n.directionalShadowMatrix[f] = L.shadow.matrix, E++;
          }
          n.directional[f] = H, f++;
        } else if (L.isSpotLight) {
          const H = e.get(L);
          H.position.setFromMatrixPosition(L.matrixWorld), H.color.copy(X).multiplyScalar(k), H.distance = V, H.coneCos = Math.cos(L.angle), H.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), H.decay = L.decay, n.spot[_] = H;
          const $ = L.shadow;
          if (L.map && (n.spotLightMap[U] = L.map, U++, $.updateMatrices(L), L.castShadow && A++), n.spotLightMatrix[_] = $.matrix, L.castShadow) {
            const z = t.get(L);
            z.shadowIntensity = $.intensity, z.shadowBias = $.bias, z.shadowNormalBias = $.normalBias, z.shadowRadius = $.radius, z.shadowMapSize = $.mapSize, n.spotShadow[_] = z, n.spotShadowMap[_] = Z, T++;
          }
          _++;
        } else if (L.isRectAreaLight) {
          const H = e.get(L);
          H.color.copy(X).multiplyScalar(k), H.halfWidth.set(L.width * 0.5, 0, 0), H.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[m] = H, m++;
        } else if (L.isPointLight) {
          const H = e.get(L);
          if (H.color.copy(L.color).multiplyScalar(L.intensity), H.distance = L.distance, H.decay = L.decay, L.castShadow) {
            const $ = L.shadow, z = t.get(L);
            z.shadowIntensity = $.intensity, z.shadowBias = $.bias, z.shadowNormalBias = $.normalBias, z.shadowRadius = $.radius, z.shadowMapSize = $.mapSize, z.shadowCameraNear = $.camera.near, z.shadowCameraFar = $.camera.far, n.pointShadow[g] = z, n.pointShadowMap[g] = Z, n.pointShadowMatrix[g] = L.shadow.matrix, y++;
          }
          n.point[g] = H, g++;
        } else if (L.isHemisphereLight) {
          const H = e.get(L);
          H.skyColor.copy(L.color).multiplyScalar(k), H.groundColor.copy(L.groundColor).multiplyScalar(k), n.hemi[p] = H, p++;
        }
      }
      m > 0 && (s.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = ie.LTC_FLOAT_1, n.rectAreaLTC2 = ie.LTC_FLOAT_2) : (n.rectAreaLTC1 = ie.LTC_HALF_1, n.rectAreaLTC2 = ie.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
      const F = n.hash;
      (F.directionalLength !== f || F.pointLength !== g || F.spotLength !== _ || F.rectAreaLength !== m || F.hemiLength !== p || F.numDirectionalShadows !== E || F.numPointShadows !== y || F.numSpotShadows !== T || F.numSpotMaps !== U || F.numLightProbes !== R) && (n.directional.length = f, n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = E, n.directionalShadowMap.length = E, n.pointShadow.length = y, n.pointShadowMap.length = y, n.spotShadow.length = T, n.spotShadowMap.length = T, n.directionalShadowMatrix.length = E, n.pointShadowMatrix.length = y, n.spotLightMatrix.length = T + U - A, n.spotLightMap.length = U, n.numSpotLightShadowsWithMaps = A, n.numLightProbes = R, F.directionalLength = f, F.pointLength = g, F.spotLength = _, F.rectAreaLength = m, F.hemiLength = p, F.numDirectionalShadows = E, F.numPointShadows = y, F.numSpotShadows = T, F.numSpotMaps = U, F.numLightProbes = R, n.version = Um++);
    }
    function c(l, h) {
      let u = 0, d = 0, f = 0, g = 0, _ = 0;
      const m = h.matrixWorldInverse;
      for (let p = 0, E = l.length; p < E; p++) {
        const y = l[p];
        if (y.isDirectionalLight) {
          const T = n.directional[u];
          T.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), T.direction.sub(i), T.direction.transformDirection(m), u++;
        } else if (y.isSpotLight) {
          const T = n.spot[f];
          T.position.setFromMatrixPosition(y.matrixWorld), T.position.applyMatrix4(m), T.direction.setFromMatrixPosition(y.matrixWorld), i.setFromMatrixPosition(y.target.matrixWorld), T.direction.sub(i), T.direction.transformDirection(m), f++;
        } else if (y.isRectAreaLight) {
          const T = n.rectArea[g];
          T.position.setFromMatrixPosition(y.matrixWorld), T.position.applyMatrix4(m), a.identity(), r.copy(y.matrixWorld), r.premultiply(m), a.extractRotation(r), T.halfWidth.set(y.width * 0.5, 0, 0), T.halfHeight.set(0, y.height * 0.5, 0), T.halfWidth.applyMatrix4(a), T.halfHeight.applyMatrix4(a), g++;
        } else if (y.isPointLight) {
          const T = n.point[d];
          T.position.setFromMatrixPosition(y.matrixWorld), T.position.applyMatrix4(m), d++;
        } else if (y.isHemisphereLight) {
          const T = n.hemi[_];
          T.direction.setFromMatrixPosition(y.matrixWorld), T.direction.transformDirection(m), _++;
        }
      }
    }
    return {
      setup: o,
      setupView: c,
      state: n
    };
  }
  function ac(s) {
    const e = new Om(s), t = [], n = [];
    function i(h) {
      l.camera = h, t.length = 0, n.length = 0;
    }
    function r(h) {
      t.push(h);
    }
    function a(h) {
      n.push(h);
    }
    function o() {
      e.setup(t);
    }
    function c(h) {
      e.setupView(t, h);
    }
    const l = {
      lightsArray: t,
      shadowsArray: n,
      camera: null,
      lights: e,
      transmissionRenderTarget: {}
    };
    return {
      init: i,
      state: l,
      setupLights: o,
      setupLightsView: c,
      pushLight: r,
      pushShadow: a
    };
  }
  function Fm(s) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(i, r = 0) {
      const a = e.get(i);
      let o;
      return a === void 0 ? (o = new ac(s), e.set(i, [
        o
      ])) : r >= a.length ? (o = new ac(s), a.push(o)) : o = a[r], o;
    }
    function n() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: t,
      dispose: n
    };
  }
  class Bm extends en {
    constructor(e) {
      super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = vh, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
    }
  }
  class km extends en {
    constructor(e) {
      super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
    }
  }
  const zm = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Hm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
  function Vm(s, e, t) {
    let n = new Va();
    const i = new Me(), r = new Me(), a = new Je(), o = new Bm({
      depthPacking: Mh
    }), c = new km(), l = {}, h = t.maxTextureSize, u = {
      [xn]: Ct,
      [Ct]: xn,
      [Jt]: Jt
    }, d = new On({
      defines: {
        VSM_SAMPLES: 8
      },
      uniforms: {
        shadow_pass: {
          value: null
        },
        resolution: {
          value: new Me()
        },
        radius: {
          value: 4
        }
      },
      vertexShader: zm,
      fragmentShader: Hm
    }), f = d.clone();
    f.defines.HORIZONTAL_PASS = 1;
    const g = new Ht();
    g.setAttribute("position", new yt(new Float32Array([
      -1,
      -1,
      0.5,
      3,
      -1,
      0.5,
      -1,
      3,
      0.5
    ]), 3));
    const _ = new pt(g, d), m = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Fc;
    let p = this.type;
    this.render = function(A, R, F) {
      if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || A.length === 0) return;
      const S = s.getRenderTarget(), M = s.getActiveCubeFace(), L = s.getActiveMipmapLevel(), X = s.state;
      X.setBlending(Un), X.buffers.color.setClear(1, 1, 1, 1), X.buffers.depth.setTest(true), X.setScissorTest(false);
      const k = p !== fn && this.type === fn, V = p === fn && this.type !== fn;
      for (let Z = 0, H = A.length; Z < H; Z++) {
        const $ = A[Z], z = $.shadow;
        if (z === void 0) {
          console.warn("THREE.WebGLShadowMap:", $, "has no shadow.");
          continue;
        }
        if (z.autoUpdate === false && z.needsUpdate === false) continue;
        i.copy(z.mapSize);
        const ae = z.getFrameExtents();
        if (i.multiply(ae), r.copy(z.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / ae.x), i.x = r.x * ae.x, z.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / ae.y), i.y = r.y * ae.y, z.mapSize.y = r.y)), z.map === null || k === true || V === true) {
          const me = this.type !== fn ? {
            minFilter: wt,
            magFilter: wt
          } : {};
          z.map !== null && z.map.dispose(), z.map = new Jn(i.x, i.y, me), z.map.texture.name = $.name + ".shadowMap", z.camera.updateProjectionMatrix();
        }
        s.setRenderTarget(z.map), s.clear();
        const he = z.getViewportCount();
        for (let me = 0; me < he; me++) {
          const Be = z.getViewport(me);
          a.set(r.x * Be.x, r.y * Be.y, r.x * Be.z, r.y * Be.w), X.viewport(a), z.updateMatrices($, me), n = z.getFrustum(), T(R, F, z.camera, $, this.type);
        }
        z.isPointLightShadow !== true && this.type === fn && E(z, F), z.needsUpdate = false;
      }
      p = this.type, m.needsUpdate = false, s.setRenderTarget(S, M, L);
    };
    function E(A, R) {
      const F = e.update(_);
      d.defines.VSM_SAMPLES !== A.blurSamples && (d.defines.VSM_SAMPLES = A.blurSamples, f.defines.VSM_SAMPLES = A.blurSamples, d.needsUpdate = true, f.needsUpdate = true), A.mapPass === null && (A.mapPass = new Jn(i.x, i.y)), d.uniforms.shadow_pass.value = A.map.texture, d.uniforms.resolution.value = A.mapSize, d.uniforms.radius.value = A.radius, s.setRenderTarget(A.mapPass), s.clear(), s.renderBufferDirect(R, null, F, d, _, null), f.uniforms.shadow_pass.value = A.mapPass.texture, f.uniforms.resolution.value = A.mapSize, f.uniforms.radius.value = A.radius, s.setRenderTarget(A.map), s.clear(), s.renderBufferDirect(R, null, F, f, _, null);
    }
    function y(A, R, F, S) {
      let M = null;
      const L = F.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
      if (L !== void 0) M = L;
      else if (M = F.isPointLight === true ? c : o, s.localClippingEnabled && R.clipShadows === true && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
        const X = M.uuid, k = R.uuid;
        let V = l[X];
        V === void 0 && (V = {}, l[X] = V);
        let Z = V[k];
        Z === void 0 && (Z = M.clone(), V[k] = Z, R.addEventListener("dispose", U)), M = Z;
      }
      if (M.visible = R.visible, M.wireframe = R.wireframe, S === fn ? M.side = R.shadowSide !== null ? R.shadowSide : R.side : M.side = R.shadowSide !== null ? R.shadowSide : u[R.side], M.alphaMap = R.alphaMap, M.alphaTest = R.alphaTest, M.map = R.map, M.clipShadows = R.clipShadows, M.clippingPlanes = R.clippingPlanes, M.clipIntersection = R.clipIntersection, M.displacementMap = R.displacementMap, M.displacementScale = R.displacementScale, M.displacementBias = R.displacementBias, M.wireframeLinewidth = R.wireframeLinewidth, M.linewidth = R.linewidth, F.isPointLight === true && M.isMeshDistanceMaterial === true) {
        const X = s.properties.get(M);
        X.light = F;
      }
      return M;
    }
    function T(A, R, F, S, M) {
      if (A.visible === false) return;
      if (A.layers.test(R.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && M === fn) && (!A.frustumCulled || n.intersectsObject(A))) {
        A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse, A.matrixWorld);
        const k = e.update(A), V = A.material;
        if (Array.isArray(V)) {
          const Z = k.groups;
          for (let H = 0, $ = Z.length; H < $; H++) {
            const z = Z[H], ae = V[z.materialIndex];
            if (ae && ae.visible) {
              const he = y(A, ae, S, M);
              A.onBeforeShadow(s, A, R, F, k, he, z), s.renderBufferDirect(F, null, k, he, A, z), A.onAfterShadow(s, A, R, F, k, he, z);
            }
          }
        } else if (V.visible) {
          const Z = y(A, V, S, M);
          A.onBeforeShadow(s, A, R, F, k, Z, null), s.renderBufferDirect(F, null, k, Z, A, null), A.onAfterShadow(s, A, R, F, k, Z, null);
        }
      }
      const X = A.children;
      for (let k = 0, V = X.length; k < V; k++) T(X[k], R, F, S, M);
    }
    function U(A) {
      A.target.removeEventListener("dispose", U);
      for (const F in l) {
        const S = l[F], M = A.target.uuid;
        M in S && (S[M].dispose(), delete S[M]);
      }
    }
  }
  function Gm(s) {
    function e() {
      let P = false;
      const ee = new Je();
      let W = null;
      const q = new Je(0, 0, 0, 0);
      return {
        setMask: function(ne) {
          W !== ne && !P && (s.colorMask(ne, ne, ne, ne), W = ne);
        },
        setLocked: function(ne) {
          P = ne;
        },
        setClear: function(ne, ye, ze, ot, _t) {
          _t === true && (ne *= ot, ye *= ot, ze *= ot), ee.set(ne, ye, ze, ot), q.equals(ee) === false && (s.clearColor(ne, ye, ze, ot), q.copy(ee));
        },
        reset: function() {
          P = false, W = null, q.set(-1, 0, 0, 0);
        }
      };
    }
    function t() {
      let P = false, ee = null, W = null, q = null;
      return {
        setTest: function(ne) {
          ne ? pe(s.DEPTH_TEST) : ce(s.DEPTH_TEST);
        },
        setMask: function(ne) {
          ee !== ne && !P && (s.depthMask(ne), ee = ne);
        },
        setFunc: function(ne) {
          if (W !== ne) {
            switch (ne) {
              case eh:
                s.depthFunc(s.NEVER);
                break;
              case th:
                s.depthFunc(s.ALWAYS);
                break;
              case nh:
                s.depthFunc(s.LESS);
                break;
              case Ys:
                s.depthFunc(s.LEQUAL);
                break;
              case ih:
                s.depthFunc(s.EQUAL);
                break;
              case sh:
                s.depthFunc(s.GEQUAL);
                break;
              case rh:
                s.depthFunc(s.GREATER);
                break;
              case ah:
                s.depthFunc(s.NOTEQUAL);
                break;
              default:
                s.depthFunc(s.LEQUAL);
            }
            W = ne;
          }
        },
        setLocked: function(ne) {
          P = ne;
        },
        setClear: function(ne) {
          q !== ne && (s.clearDepth(ne), q = ne);
        },
        reset: function() {
          P = false, ee = null, W = null, q = null;
        }
      };
    }
    function n() {
      let P = false, ee = null, W = null, q = null, ne = null, ye = null, ze = null, ot = null, _t = null;
      return {
        setTest: function(Ve) {
          P || (Ve ? pe(s.STENCIL_TEST) : ce(s.STENCIL_TEST));
        },
        setMask: function(Ve) {
          ee !== Ve && !P && (s.stencilMask(Ve), ee = Ve);
        },
        setFunc: function(Ve, an, jt) {
          (W !== Ve || q !== an || ne !== jt) && (s.stencilFunc(Ve, an, jt), W = Ve, q = an, ne = jt);
        },
        setOp: function(Ve, an, jt) {
          (ye !== Ve || ze !== an || ot !== jt) && (s.stencilOp(Ve, an, jt), ye = Ve, ze = an, ot = jt);
        },
        setLocked: function(Ve) {
          P = Ve;
        },
        setClear: function(Ve) {
          _t !== Ve && (s.clearStencil(Ve), _t = Ve);
        },
        reset: function() {
          P = false, ee = null, W = null, q = null, ne = null, ye = null, ze = null, ot = null, _t = null;
        }
      };
    }
    const i = new e(), r = new t(), a = new n(), o = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
    let l = {}, h = {}, u = /* @__PURE__ */ new WeakMap(), d = [], f = null, g = false, _ = null, m = null, p = null, E = null, y = null, T = null, U = null, A = new we(0, 0, 0), R = 0, F = false, S = null, M = null, L = null, X = null, k = null;
    const V = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
    let Z = false, H = 0;
    const $ = s.getParameter(s.VERSION);
    $.indexOf("WebGL") !== -1 ? (H = parseFloat(/^WebGL (\d)/.exec($)[1]), Z = H >= 1) : $.indexOf("OpenGL ES") !== -1 && (H = parseFloat(/^OpenGL ES (\d)/.exec($)[1]), Z = H >= 2);
    let z = null, ae = {};
    const he = s.getParameter(s.SCISSOR_BOX), me = s.getParameter(s.VIEWPORT), Be = new Je().fromArray(he), je = new Je().fromArray(me);
    function G(P, ee, W, q) {
      const ne = new Uint8Array(4), ye = s.createTexture();
      s.bindTexture(P, ye), s.texParameteri(P, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(P, s.TEXTURE_MAG_FILTER, s.NEAREST);
      for (let ze = 0; ze < W; ze++) P === s.TEXTURE_3D || P === s.TEXTURE_2D_ARRAY ? s.texImage3D(ee, 0, s.RGBA, 1, 1, q, 0, s.RGBA, s.UNSIGNED_BYTE, ne) : s.texImage2D(ee + ze, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, ne);
      return ye;
    }
    const J = {};
    J[s.TEXTURE_2D] = G(s.TEXTURE_2D, s.TEXTURE_2D, 1), J[s.TEXTURE_CUBE_MAP] = G(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), J[s.TEXTURE_2D_ARRAY] = G(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), J[s.TEXTURE_3D] = G(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), i.setClear(0, 0, 0, 1), r.setClear(1), a.setClear(0), pe(s.DEPTH_TEST), r.setFunc(Ys), Ze(false), xe(oo), pe(s.CULL_FACE), rt(Un);
    function pe(P) {
      l[P] !== true && (s.enable(P), l[P] = true);
    }
    function ce(P) {
      l[P] !== false && (s.disable(P), l[P] = false);
    }
    function Ee(P, ee) {
      return h[P] !== ee ? (s.bindFramebuffer(P, ee), h[P] = ee, P === s.DRAW_FRAMEBUFFER && (h[s.FRAMEBUFFER] = ee), P === s.FRAMEBUFFER && (h[s.DRAW_FRAMEBUFFER] = ee), true) : false;
    }
    function Ce(P, ee) {
      let W = d, q = false;
      if (P) {
        W = u.get(ee), W === void 0 && (W = [], u.set(ee, W));
        const ne = P.textures;
        if (W.length !== ne.length || W[0] !== s.COLOR_ATTACHMENT0) {
          for (let ye = 0, ze = ne.length; ye < ze; ye++) W[ye] = s.COLOR_ATTACHMENT0 + ye;
          W.length = ne.length, q = true;
        }
      } else W[0] !== s.BACK && (W[0] = s.BACK, q = true);
      q && s.drawBuffers(W);
    }
    function Fe(P) {
      return f !== P ? (s.useProgram(P), f = P, true) : false;
    }
    const nt = {
      [Yn]: s.FUNC_ADD,
      [Fl]: s.FUNC_SUBTRACT,
      [Bl]: s.FUNC_REVERSE_SUBTRACT
    };
    nt[kl] = s.MIN, nt[zl] = s.MAX;
    const w = {
      [Hl]: s.ZERO,
      [Vl]: s.ONE,
      [Gl]: s.SRC_COLOR,
      [jr]: s.SRC_ALPHA,
      [jl]: s.SRC_ALPHA_SATURATE,
      [Yl]: s.DST_COLOR,
      [Xl]: s.DST_ALPHA,
      [Wl]: s.ONE_MINUS_SRC_COLOR,
      [Zr]: s.ONE_MINUS_SRC_ALPHA,
      [Kl]: s.ONE_MINUS_DST_COLOR,
      [ql]: s.ONE_MINUS_DST_ALPHA,
      [Zl]: s.CONSTANT_COLOR,
      [$l]: s.ONE_MINUS_CONSTANT_COLOR,
      [Jl]: s.CONSTANT_ALPHA,
      [Ql]: s.ONE_MINUS_CONSTANT_ALPHA
    };
    function rt(P, ee, W, q, ne, ye, ze, ot, _t, Ve) {
      if (P === Un) {
        g === true && (ce(s.BLEND), g = false);
        return;
      }
      if (g === false && (pe(s.BLEND), g = true), P !== Ol) {
        if (P !== _ || Ve !== F) {
          if ((m !== Yn || y !== Yn) && (s.blendEquation(s.FUNC_ADD), m = Yn, y = Yn), Ve) switch (P) {
            case Ei:
              s.blendFuncSeparate(s.ONE, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case co:
              s.blendFunc(s.ONE, s.ONE);
              break;
            case lo:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case ho:
              s.blendFuncSeparate(s.ZERO, s.SRC_COLOR, s.ZERO, s.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", P);
              break;
          }
          else switch (P) {
            case Ei:
              s.blendFuncSeparate(s.SRC_ALPHA, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case co:
              s.blendFunc(s.SRC_ALPHA, s.ONE);
              break;
            case lo:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case ho:
              s.blendFunc(s.ZERO, s.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", P);
              break;
          }
          p = null, E = null, T = null, U = null, A.set(0, 0, 0), R = 0, _ = P, F = Ve;
        }
        return;
      }
      ne = ne || ee, ye = ye || W, ze = ze || q, (ee !== m || ne !== y) && (s.blendEquationSeparate(nt[ee], nt[ne]), m = ee, y = ne), (W !== p || q !== E || ye !== T || ze !== U) && (s.blendFuncSeparate(w[W], w[q], w[ye], w[ze]), p = W, E = q, T = ye, U = ze), (ot.equals(A) === false || _t !== R) && (s.blendColor(ot.r, ot.g, ot.b, _t), A.copy(ot), R = _t), _ = P, F = false;
    }
    function qe(P, ee) {
      P.side === Jt ? ce(s.CULL_FACE) : pe(s.CULL_FACE);
      let W = P.side === Ct;
      ee && (W = !W), Ze(W), P.blending === Ei && P.transparent === false ? rt(Un) : rt(P.blending, P.blendEquation, P.blendSrc, P.blendDst, P.blendEquationAlpha, P.blendSrcAlpha, P.blendDstAlpha, P.blendColor, P.blendAlpha, P.premultipliedAlpha), r.setFunc(P.depthFunc), r.setTest(P.depthTest), r.setMask(P.depthWrite), i.setMask(P.colorWrite);
      const q = P.stencilWrite;
      a.setTest(q), q && (a.setMask(P.stencilWriteMask), a.setFunc(P.stencilFunc, P.stencilRef, P.stencilFuncMask), a.setOp(P.stencilFail, P.stencilZFail, P.stencilZPass)), Ae(P.polygonOffset, P.polygonOffsetFactor, P.polygonOffsetUnits), P.alphaToCoverage === true ? pe(s.SAMPLE_ALPHA_TO_COVERAGE) : ce(s.SAMPLE_ALPHA_TO_COVERAGE);
    }
    function Ze(P) {
      S !== P && (P ? s.frontFace(s.CW) : s.frontFace(s.CCW), S = P);
    }
    function xe(P) {
      P !== Il ? (pe(s.CULL_FACE), P !== M && (P === oo ? s.cullFace(s.BACK) : P === Ul ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : ce(s.CULL_FACE), M = P;
    }
    function at(P) {
      P !== L && (Z && s.lineWidth(P), L = P);
    }
    function Ae(P, ee, W) {
      P ? (pe(s.POLYGON_OFFSET_FILL), (X !== ee || k !== W) && (s.polygonOffset(ee, W), X = ee, k = W)) : ce(s.POLYGON_OFFSET_FILL);
    }
    function Pe(P) {
      P ? pe(s.SCISSOR_TEST) : ce(s.SCISSOR_TEST);
    }
    function b(P) {
      P === void 0 && (P = s.TEXTURE0 + V - 1), z !== P && (s.activeTexture(P), z = P);
    }
    function x(P, ee, W) {
      W === void 0 && (z === null ? W = s.TEXTURE0 + V - 1 : W = z);
      let q = ae[W];
      q === void 0 && (q = {
        type: void 0,
        texture: void 0
      }, ae[W] = q), (q.type !== P || q.texture !== ee) && (z !== W && (s.activeTexture(W), z = W), s.bindTexture(P, ee || J[P]), q.type = P, q.texture = ee);
    }
    function B() {
      const P = ae[z];
      P !== void 0 && P.type !== void 0 && (s.bindTexture(P.type, null), P.type = void 0, P.texture = void 0);
    }
    function Y() {
      try {
        s.compressedTexImage2D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function j() {
      try {
        s.compressedTexImage3D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function K() {
      try {
        s.texSubImage2D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function ve() {
      try {
        s.texSubImage3D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function se() {
      try {
        s.compressedTexSubImage2D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function le() {
      try {
        s.compressedTexSubImage3D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function De() {
      try {
        s.texStorage2D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function Q() {
      try {
        s.texStorage3D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function oe() {
      try {
        s.texImage2D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function ke() {
      try {
        s.texImage3D.apply(s, arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function be(P) {
      Be.equals(P) === false && (s.scissor(P.x, P.y, P.z, P.w), Be.copy(P));
    }
    function ue(P) {
      je.equals(P) === false && (s.viewport(P.x, P.y, P.z, P.w), je.copy(P));
    }
    function Re(P, ee) {
      let W = c.get(ee);
      W === void 0 && (W = /* @__PURE__ */ new WeakMap(), c.set(ee, W));
      let q = W.get(P);
      q === void 0 && (q = s.getUniformBlockIndex(ee, P.name), W.set(P, q));
    }
    function Ne(P, ee) {
      const q = c.get(ee).get(P);
      o.get(ee) !== q && (s.uniformBlockBinding(ee, q, P.__bindingPointIndex), o.set(ee, q));
    }
    function et() {
      s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(true, true, true, true), s.clearColor(0, 0, 0, 0), s.depthMask(true), s.depthFunc(s.LESS), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), l = {}, z = null, ae = {}, h = {}, u = /* @__PURE__ */ new WeakMap(), d = [], f = null, g = false, _ = null, m = null, p = null, E = null, y = null, T = null, U = null, A = new we(0, 0, 0), R = 0, F = false, S = null, M = null, L = null, X = null, k = null, Be.set(0, 0, s.canvas.width, s.canvas.height), je.set(0, 0, s.canvas.width, s.canvas.height), i.reset(), r.reset(), a.reset();
    }
    return {
      buffers: {
        color: i,
        depth: r,
        stencil: a
      },
      enable: pe,
      disable: ce,
      bindFramebuffer: Ee,
      drawBuffers: Ce,
      useProgram: Fe,
      setBlending: rt,
      setMaterial: qe,
      setFlipSided: Ze,
      setCullFace: xe,
      setLineWidth: at,
      setPolygonOffset: Ae,
      setScissorTest: Pe,
      activeTexture: b,
      bindTexture: x,
      unbindTexture: B,
      compressedTexImage2D: Y,
      compressedTexImage3D: j,
      texImage2D: oe,
      texImage3D: ke,
      updateUBOMapping: Re,
      uniformBlockBinding: Ne,
      texStorage2D: De,
      texStorage3D: Q,
      texSubImage2D: K,
      texSubImage3D: ve,
      compressedTexSubImage2D: se,
      compressedTexSubImage3D: le,
      scissor: be,
      viewport: ue,
      reset: et
    };
  }
  function oc(s, e, t, n) {
    const i = Wm(n);
    switch (t) {
      case Wc:
        return s * e;
      case qc:
        return s * e;
      case Yc:
        return s * e * 2;
      case Oa:
        return s * e / i.components * i.byteLength;
      case Fa:
        return s * e / i.components * i.byteLength;
      case Kc:
        return s * e * 2 / i.components * i.byteLength;
      case Ba:
        return s * e * 2 / i.components * i.byteLength;
      case Xc:
        return s * e * 3 / i.components * i.byteLength;
      case kt:
        return s * e * 4 / i.components * i.byteLength;
      case ka:
        return s * e * 4 / i.components * i.byteLength;
      case Hs:
      case Vs:
        return Math.floor((s + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case Gs:
      case Ws:
        return Math.floor((s + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case ea:
      case na:
        return Math.max(s, 16) * Math.max(e, 8) / 4;
      case Qr:
      case ta:
        return Math.max(s, 8) * Math.max(e, 8) / 2;
      case ia:
      case sa:
        return Math.floor((s + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case ra:
        return Math.floor((s + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case aa:
        return Math.floor((s + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case oa:
        return Math.floor((s + 4) / 5) * Math.floor((e + 3) / 4) * 16;
      case ca:
        return Math.floor((s + 4) / 5) * Math.floor((e + 4) / 5) * 16;
      case la:
        return Math.floor((s + 5) / 6) * Math.floor((e + 4) / 5) * 16;
      case ha:
        return Math.floor((s + 5) / 6) * Math.floor((e + 5) / 6) * 16;
      case ua:
        return Math.floor((s + 7) / 8) * Math.floor((e + 4) / 5) * 16;
      case da:
        return Math.floor((s + 7) / 8) * Math.floor((e + 5) / 6) * 16;
      case fa:
        return Math.floor((s + 7) / 8) * Math.floor((e + 7) / 8) * 16;
      case pa:
        return Math.floor((s + 9) / 10) * Math.floor((e + 4) / 5) * 16;
      case ma:
        return Math.floor((s + 9) / 10) * Math.floor((e + 5) / 6) * 16;
      case ga:
        return Math.floor((s + 9) / 10) * Math.floor((e + 7) / 8) * 16;
      case _a:
        return Math.floor((s + 9) / 10) * Math.floor((e + 9) / 10) * 16;
      case xa:
        return Math.floor((s + 11) / 12) * Math.floor((e + 9) / 10) * 16;
      case va:
        return Math.floor((s + 11) / 12) * Math.floor((e + 11) / 12) * 16;
      case Xs:
      case Ma:
      case ya:
        return Math.ceil(s / 4) * Math.ceil(e / 4) * 16;
      case jc:
      case Sa:
        return Math.ceil(s / 4) * Math.ceil(e / 4) * 8;
      case Ea:
      case Ta:
        return Math.ceil(s / 4) * Math.ceil(e / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${t} format.`);
  }
  function Wm(s) {
    switch (s) {
      case vn:
      case Hc:
        return {
          byteLength: 1,
          components: 1
        };
      case ns:
      case Vc:
      case as:
        return {
          byteLength: 2,
          components: 1
        };
      case Ua:
      case Na:
        return {
          byteLength: 2,
          components: 4
        };
      case $n:
      case Ia:
      case Yt:
        return {
          byteLength: 4,
          components: 1
        };
      case Gc:
        return {
          byteLength: 4,
          components: 3
        };
    }
    throw new Error(`Unknown texture type ${s}.`);
  }
  function Xm(s, e, t, n, i, r, a) {
    const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), l = new Me(), h = /* @__PURE__ */ new WeakMap();
    let u;
    const d = /* @__PURE__ */ new WeakMap();
    let f = false;
    try {
      f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {
    }
    function g(b, x) {
      return f ? new OffscreenCanvas(b, x) : rs("canvas");
    }
    function _(b, x, B) {
      let Y = 1;
      const j = Pe(b);
      if ((j.width > B || j.height > B) && (Y = B / Math.max(j.width, j.height)), Y < 1) if (typeof HTMLImageElement < "u" && b instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && b instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && b instanceof ImageBitmap || typeof VideoFrame < "u" && b instanceof VideoFrame) {
        const K = Math.floor(Y * j.width), ve = Math.floor(Y * j.height);
        u === void 0 && (u = g(K, ve));
        const se = x ? g(K, ve) : u;
        return se.width = K, se.height = ve, se.getContext("2d").drawImage(b, 0, 0, K, ve), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + j.width + "x" + j.height + ") to (" + K + "x" + ve + ")."), se;
      } else return "data" in b && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + j.width + "x" + j.height + ")."), b;
      return b;
    }
    function m(b) {
      return b.generateMipmaps && b.minFilter !== wt && b.minFilter !== Nt;
    }
    function p(b) {
      s.generateMipmap(b);
    }
    function E(b, x, B, Y, j = false) {
      if (b !== null) {
        if (s[b] !== void 0) return s[b];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + b + "'");
      }
      let K = x;
      if (x === s.RED && (B === s.FLOAT && (K = s.R32F), B === s.HALF_FLOAT && (K = s.R16F), B === s.UNSIGNED_BYTE && (K = s.R8)), x === s.RED_INTEGER && (B === s.UNSIGNED_BYTE && (K = s.R8UI), B === s.UNSIGNED_SHORT && (K = s.R16UI), B === s.UNSIGNED_INT && (K = s.R32UI), B === s.BYTE && (K = s.R8I), B === s.SHORT && (K = s.R16I), B === s.INT && (K = s.R32I)), x === s.RG && (B === s.FLOAT && (K = s.RG32F), B === s.HALF_FLOAT && (K = s.RG16F), B === s.UNSIGNED_BYTE && (K = s.RG8)), x === s.RG_INTEGER && (B === s.UNSIGNED_BYTE && (K = s.RG8UI), B === s.UNSIGNED_SHORT && (K = s.RG16UI), B === s.UNSIGNED_INT && (K = s.RG32UI), B === s.BYTE && (K = s.RG8I), B === s.SHORT && (K = s.RG16I), B === s.INT && (K = s.RG32I)), x === s.RGB && B === s.UNSIGNED_INT_5_9_9_9_REV && (K = s.RGB9_E5), x === s.RGBA) {
        const ve = j ? js : He.getTransfer(Y);
        B === s.FLOAT && (K = s.RGBA32F), B === s.HALF_FLOAT && (K = s.RGBA16F), B === s.UNSIGNED_BYTE && (K = ve === Qe ? s.SRGB8_ALPHA8 : s.RGBA8), B === s.UNSIGNED_SHORT_4_4_4_4 && (K = s.RGBA4), B === s.UNSIGNED_SHORT_5_5_5_1 && (K = s.RGB5_A1);
      }
      return (K === s.R16F || K === s.R32F || K === s.RG16F || K === s.RG32F || K === s.RGBA16F || K === s.RGBA32F) && e.get("EXT_color_buffer_float"), K;
    }
    function y(b, x) {
      let B;
      return b ? x === null || x === $n || x === Li ? B = s.DEPTH24_STENCIL8 : x === Yt ? B = s.DEPTH32F_STENCIL8 : x === ns && (B = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === $n || x === Li ? B = s.DEPTH_COMPONENT24 : x === Yt ? B = s.DEPTH_COMPONENT32F : x === ns && (B = s.DEPTH_COMPONENT16), B;
    }
    function T(b, x) {
      return m(b) === true || b.isFramebufferTexture && b.minFilter !== wt && b.minFilter !== Nt ? Math.log2(Math.max(x.width, x.height)) + 1 : b.mipmaps !== void 0 && b.mipmaps.length > 0 ? b.mipmaps.length : b.isCompressedTexture && Array.isArray(b.image) ? x.mipmaps.length : 1;
    }
    function U(b) {
      const x = b.target;
      x.removeEventListener("dispose", U), R(x), x.isVideoTexture && h.delete(x);
    }
    function A(b) {
      const x = b.target;
      x.removeEventListener("dispose", A), S(x);
    }
    function R(b) {
      const x = n.get(b);
      if (x.__webglInit === void 0) return;
      const B = b.source, Y = d.get(B);
      if (Y) {
        const j = Y[x.__cacheKey];
        j.usedTimes--, j.usedTimes === 0 && F(b), Object.keys(Y).length === 0 && d.delete(B);
      }
      n.remove(b);
    }
    function F(b) {
      const x = n.get(b);
      s.deleteTexture(x.__webglTexture);
      const B = b.source, Y = d.get(B);
      delete Y[x.__cacheKey], a.memory.textures--;
    }
    function S(b) {
      const x = n.get(b);
      if (b.depthTexture && b.depthTexture.dispose(), b.isWebGLCubeRenderTarget) for (let Y = 0; Y < 6; Y++) {
        if (Array.isArray(x.__webglFramebuffer[Y])) for (let j = 0; j < x.__webglFramebuffer[Y].length; j++) s.deleteFramebuffer(x.__webglFramebuffer[Y][j]);
        else s.deleteFramebuffer(x.__webglFramebuffer[Y]);
        x.__webglDepthbuffer && s.deleteRenderbuffer(x.__webglDepthbuffer[Y]);
      }
      else {
        if (Array.isArray(x.__webglFramebuffer)) for (let Y = 0; Y < x.__webglFramebuffer.length; Y++) s.deleteFramebuffer(x.__webglFramebuffer[Y]);
        else s.deleteFramebuffer(x.__webglFramebuffer);
        if (x.__webglDepthbuffer && s.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && s.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer) for (let Y = 0; Y < x.__webglColorRenderbuffer.length; Y++) x.__webglColorRenderbuffer[Y] && s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);
        x.__webglDepthRenderbuffer && s.deleteRenderbuffer(x.__webglDepthRenderbuffer);
      }
      const B = b.textures;
      for (let Y = 0, j = B.length; Y < j; Y++) {
        const K = n.get(B[Y]);
        K.__webglTexture && (s.deleteTexture(K.__webglTexture), a.memory.textures--), n.remove(B[Y]);
      }
      n.remove(b);
    }
    let M = 0;
    function L() {
      M = 0;
    }
    function X() {
      const b = M;
      return b >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + b + " texture units while this GPU supports only " + i.maxTextures), M += 1, b;
    }
    function k(b) {
      const x = [];
      return x.push(b.wrapS), x.push(b.wrapT), x.push(b.wrapR || 0), x.push(b.magFilter), x.push(b.minFilter), x.push(b.anisotropy), x.push(b.internalFormat), x.push(b.format), x.push(b.type), x.push(b.generateMipmaps), x.push(b.premultiplyAlpha), x.push(b.flipY), x.push(b.unpackAlignment), x.push(b.colorSpace), x.join();
    }
    function V(b, x) {
      const B = n.get(b);
      if (b.isVideoTexture && at(b), b.isRenderTargetTexture === false && b.version > 0 && B.__version !== b.version) {
        const Y = b.image;
        if (Y === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else if (Y.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        else {
          je(B, b, x);
          return;
        }
      }
      t.bindTexture(s.TEXTURE_2D, B.__webglTexture, s.TEXTURE0 + x);
    }
    function Z(b, x) {
      const B = n.get(b);
      if (b.version > 0 && B.__version !== b.version) {
        je(B, b, x);
        return;
      }
      t.bindTexture(s.TEXTURE_2D_ARRAY, B.__webglTexture, s.TEXTURE0 + x);
    }
    function H(b, x) {
      const B = n.get(b);
      if (b.version > 0 && B.__version !== b.version) {
        je(B, b, x);
        return;
      }
      t.bindTexture(s.TEXTURE_3D, B.__webglTexture, s.TEXTURE0 + x);
    }
    function $(b, x) {
      const B = n.get(b);
      if (b.version > 0 && B.__version !== b.version) {
        G(B, b, x);
        return;
      }
      t.bindTexture(s.TEXTURE_CUBE_MAP, B.__webglTexture, s.TEXTURE0 + x);
    }
    const z = {
      [Pi]: s.REPEAT,
      [Ln]: s.CLAMP_TO_EDGE,
      [Ks]: s.MIRRORED_REPEAT
    }, ae = {
      [wt]: s.NEAREST,
      [zc]: s.NEAREST_MIPMAP_NEAREST,
      [$i]: s.NEAREST_MIPMAP_LINEAR,
      [Nt]: s.LINEAR,
      [zs]: s.LINEAR_MIPMAP_NEAREST,
      [mn]: s.LINEAR_MIPMAP_LINEAR
    }, he = {
      [Sh]: s.NEVER,
      [Rh]: s.ALWAYS,
      [Eh]: s.LESS,
      [Jc]: s.LEQUAL,
      [Th]: s.EQUAL,
      [wh]: s.GEQUAL,
      [bh]: s.GREATER,
      [Ah]: s.NOTEQUAL
    };
    function me(b, x) {
      if (x.type === Yt && e.has("OES_texture_float_linear") === false && (x.magFilter === Nt || x.magFilter === zs || x.magFilter === $i || x.magFilter === mn || x.minFilter === Nt || x.minFilter === zs || x.minFilter === $i || x.minFilter === mn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(b, s.TEXTURE_WRAP_S, z[x.wrapS]), s.texParameteri(b, s.TEXTURE_WRAP_T, z[x.wrapT]), (b === s.TEXTURE_3D || b === s.TEXTURE_2D_ARRAY) && s.texParameteri(b, s.TEXTURE_WRAP_R, z[x.wrapR]), s.texParameteri(b, s.TEXTURE_MAG_FILTER, ae[x.magFilter]), s.texParameteri(b, s.TEXTURE_MIN_FILTER, ae[x.minFilter]), x.compareFunction && (s.texParameteri(b, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(b, s.TEXTURE_COMPARE_FUNC, he[x.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
        if (x.magFilter === wt || x.minFilter !== $i && x.minFilter !== mn || x.type === Yt && e.has("OES_texture_float_linear") === false) return;
        if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
          const B = e.get("EXT_texture_filter_anisotropic");
          s.texParameterf(b, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, i.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
        }
      }
    }
    function Be(b, x) {
      let B = false;
      b.__webglInit === void 0 && (b.__webglInit = true, x.addEventListener("dispose", U));
      const Y = x.source;
      let j = d.get(Y);
      j === void 0 && (j = {}, d.set(Y, j));
      const K = k(x);
      if (K !== b.__cacheKey) {
        j[K] === void 0 && (j[K] = {
          texture: s.createTexture(),
          usedTimes: 0
        }, a.memory.textures++, B = true), j[K].usedTimes++;
        const ve = j[b.__cacheKey];
        ve !== void 0 && (j[b.__cacheKey].usedTimes--, ve.usedTimes === 0 && F(x)), b.__cacheKey = K, b.__webglTexture = j[K].texture;
      }
      return B;
    }
    function je(b, x, B) {
      let Y = s.TEXTURE_2D;
      (x.isDataArrayTexture || x.isCompressedArrayTexture) && (Y = s.TEXTURE_2D_ARRAY), x.isData3DTexture && (Y = s.TEXTURE_3D);
      const j = Be(b, x), K = x.source;
      t.bindTexture(Y, b.__webglTexture, s.TEXTURE0 + B);
      const ve = n.get(K);
      if (K.version !== ve.__version || j === true) {
        t.activeTexture(s.TEXTURE0 + B);
        const se = He.getPrimaries(He.workingColorSpace), le = x.colorSpace === Pn ? null : He.getPrimaries(x.colorSpace), De = x.colorSpace === Pn || se === le ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
        s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, x.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, x.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, De);
        let Q = _(x.image, false, i.maxTextureSize);
        Q = Ae(x, Q);
        const oe = r.convert(x.format, x.colorSpace), ke = r.convert(x.type);
        let be = E(x.internalFormat, oe, ke, x.colorSpace, x.isVideoTexture);
        me(Y, x);
        let ue;
        const Re = x.mipmaps, Ne = x.isVideoTexture !== true, et = ve.__version === void 0 || j === true, P = K.dataReady, ee = T(x, Q);
        if (x.isDepthTexture) be = y(x.format === Di, x.type), et && (Ne ? t.texStorage2D(s.TEXTURE_2D, 1, be, Q.width, Q.height) : t.texImage2D(s.TEXTURE_2D, 0, be, Q.width, Q.height, 0, oe, ke, null));
        else if (x.isDataTexture) if (Re.length > 0) {
          Ne && et && t.texStorage2D(s.TEXTURE_2D, ee, be, Re[0].width, Re[0].height);
          for (let W = 0, q = Re.length; W < q; W++) ue = Re[W], Ne ? P && t.texSubImage2D(s.TEXTURE_2D, W, 0, 0, ue.width, ue.height, oe, ke, ue.data) : t.texImage2D(s.TEXTURE_2D, W, be, ue.width, ue.height, 0, oe, ke, ue.data);
          x.generateMipmaps = false;
        } else Ne ? (et && t.texStorage2D(s.TEXTURE_2D, ee, be, Q.width, Q.height), P && t.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, Q.width, Q.height, oe, ke, Q.data)) : t.texImage2D(s.TEXTURE_2D, 0, be, Q.width, Q.height, 0, oe, ke, Q.data);
        else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
          Ne && et && t.texStorage3D(s.TEXTURE_2D_ARRAY, ee, be, Re[0].width, Re[0].height, Q.depth);
          for (let W = 0, q = Re.length; W < q; W++) if (ue = Re[W], x.format !== kt) if (oe !== null) if (Ne) {
            if (P) if (x.layerUpdates.size > 0) {
              const ne = oc(ue.width, ue.height, x.format, x.type);
              for (const ye of x.layerUpdates) {
                const ze = ue.data.subarray(ye * ne / ue.data.BYTES_PER_ELEMENT, (ye + 1) * ne / ue.data.BYTES_PER_ELEMENT);
                t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, W, 0, 0, ye, ue.width, ue.height, 1, oe, ze, 0, 0);
              }
              x.clearLayerUpdates();
            } else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, W, 0, 0, 0, ue.width, ue.height, Q.depth, oe, ue.data, 0, 0);
          } else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY, W, be, ue.width, ue.height, Q.depth, 0, ue.data, 0, 0);
          else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          else Ne ? P && t.texSubImage3D(s.TEXTURE_2D_ARRAY, W, 0, 0, 0, ue.width, ue.height, Q.depth, oe, ke, ue.data) : t.texImage3D(s.TEXTURE_2D_ARRAY, W, be, ue.width, ue.height, Q.depth, 0, oe, ke, ue.data);
        } else {
          Ne && et && t.texStorage2D(s.TEXTURE_2D, ee, be, Re[0].width, Re[0].height);
          for (let W = 0, q = Re.length; W < q; W++) ue = Re[W], x.format !== kt ? oe !== null ? Ne ? P && t.compressedTexSubImage2D(s.TEXTURE_2D, W, 0, 0, ue.width, ue.height, oe, ue.data) : t.compressedTexImage2D(s.TEXTURE_2D, W, be, ue.width, ue.height, 0, ue.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ne ? P && t.texSubImage2D(s.TEXTURE_2D, W, 0, 0, ue.width, ue.height, oe, ke, ue.data) : t.texImage2D(s.TEXTURE_2D, W, be, ue.width, ue.height, 0, oe, ke, ue.data);
        }
        else if (x.isDataArrayTexture) if (Ne) {
          if (et && t.texStorage3D(s.TEXTURE_2D_ARRAY, ee, be, Q.width, Q.height, Q.depth), P) if (x.layerUpdates.size > 0) {
            const W = oc(Q.width, Q.height, x.format, x.type);
            for (const q of x.layerUpdates) {
              const ne = Q.data.subarray(q * W / Q.data.BYTES_PER_ELEMENT, (q + 1) * W / Q.data.BYTES_PER_ELEMENT);
              t.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, q, Q.width, Q.height, 1, oe, ke, ne);
            }
            x.clearLayerUpdates();
          } else t.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Q.width, Q.height, Q.depth, oe, ke, Q.data);
        } else t.texImage3D(s.TEXTURE_2D_ARRAY, 0, be, Q.width, Q.height, Q.depth, 0, oe, ke, Q.data);
        else if (x.isData3DTexture) Ne ? (et && t.texStorage3D(s.TEXTURE_3D, ee, be, Q.width, Q.height, Q.depth), P && t.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, Q.width, Q.height, Q.depth, oe, ke, Q.data)) : t.texImage3D(s.TEXTURE_3D, 0, be, Q.width, Q.height, Q.depth, 0, oe, ke, Q.data);
        else if (x.isFramebufferTexture) {
          if (et) if (Ne) t.texStorage2D(s.TEXTURE_2D, ee, be, Q.width, Q.height);
          else {
            let W = Q.width, q = Q.height;
            for (let ne = 0; ne < ee; ne++) t.texImage2D(s.TEXTURE_2D, ne, be, W, q, 0, oe, ke, null), W >>= 1, q >>= 1;
          }
        } else if (Re.length > 0) {
          if (Ne && et) {
            const W = Pe(Re[0]);
            t.texStorage2D(s.TEXTURE_2D, ee, be, W.width, W.height);
          }
          for (let W = 0, q = Re.length; W < q; W++) ue = Re[W], Ne ? P && t.texSubImage2D(s.TEXTURE_2D, W, 0, 0, oe, ke, ue) : t.texImage2D(s.TEXTURE_2D, W, be, oe, ke, ue);
          x.generateMipmaps = false;
        } else if (Ne) {
          if (et) {
            const W = Pe(Q);
            t.texStorage2D(s.TEXTURE_2D, ee, be, W.width, W.height);
          }
          P && t.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, oe, ke, Q);
        } else t.texImage2D(s.TEXTURE_2D, 0, be, oe, ke, Q);
        m(x) && p(Y), ve.__version = K.version, x.onUpdate && x.onUpdate(x);
      }
      b.__version = x.version;
    }
    function G(b, x, B) {
      if (x.image.length !== 6) return;
      const Y = Be(b, x), j = x.source;
      t.bindTexture(s.TEXTURE_CUBE_MAP, b.__webglTexture, s.TEXTURE0 + B);
      const K = n.get(j);
      if (j.version !== K.__version || Y === true) {
        t.activeTexture(s.TEXTURE0 + B);
        const ve = He.getPrimaries(He.workingColorSpace), se = x.colorSpace === Pn ? null : He.getPrimaries(x.colorSpace), le = x.colorSpace === Pn || ve === se ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
        s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, x.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, x.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, le);
        const De = x.isCompressedTexture || x.image[0].isCompressedTexture, Q = x.image[0] && x.image[0].isDataTexture, oe = [];
        for (let q = 0; q < 6; q++) !De && !Q ? oe[q] = _(x.image[q], true, i.maxCubemapSize) : oe[q] = Q ? x.image[q].image : x.image[q], oe[q] = Ae(x, oe[q]);
        const ke = oe[0], be = r.convert(x.format, x.colorSpace), ue = r.convert(x.type), Re = E(x.internalFormat, be, ue, x.colorSpace), Ne = x.isVideoTexture !== true, et = K.__version === void 0 || Y === true, P = j.dataReady;
        let ee = T(x, ke);
        me(s.TEXTURE_CUBE_MAP, x);
        let W;
        if (De) {
          Ne && et && t.texStorage2D(s.TEXTURE_CUBE_MAP, ee, Re, ke.width, ke.height);
          for (let q = 0; q < 6; q++) {
            W = oe[q].mipmaps;
            for (let ne = 0; ne < W.length; ne++) {
              const ye = W[ne];
              x.format !== kt ? be !== null ? Ne ? P && t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne, 0, 0, ye.width, ye.height, be, ye.data) : t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne, Re, ye.width, ye.height, 0, ye.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ne ? P && t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne, 0, 0, ye.width, ye.height, be, ue, ye.data) : t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne, Re, ye.width, ye.height, 0, be, ue, ye.data);
            }
          }
        } else {
          if (W = x.mipmaps, Ne && et) {
            W.length > 0 && ee++;
            const q = Pe(oe[0]);
            t.texStorage2D(s.TEXTURE_CUBE_MAP, ee, Re, q.width, q.height);
          }
          for (let q = 0; q < 6; q++) if (Q) {
            Ne ? P && t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, 0, 0, oe[q].width, oe[q].height, be, ue, oe[q].data) : t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, Re, oe[q].width, oe[q].height, 0, be, ue, oe[q].data);
            for (let ne = 0; ne < W.length; ne++) {
              const ze = W[ne].image[q].image;
              Ne ? P && t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne + 1, 0, 0, ze.width, ze.height, be, ue, ze.data) : t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne + 1, Re, ze.width, ze.height, 0, be, ue, ze.data);
            }
          } else {
            Ne ? P && t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, 0, 0, be, ue, oe[q]) : t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, Re, be, ue, oe[q]);
            for (let ne = 0; ne < W.length; ne++) {
              const ye = W[ne];
              Ne ? P && t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne + 1, 0, 0, be, ue, ye.image[q]) : t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + q, ne + 1, Re, be, ue, ye.image[q]);
            }
          }
        }
        m(x) && p(s.TEXTURE_CUBE_MAP), K.__version = j.version, x.onUpdate && x.onUpdate(x);
      }
      b.__version = x.version;
    }
    function J(b, x, B, Y, j, K) {
      const ve = r.convert(B.format, B.colorSpace), se = r.convert(B.type), le = E(B.internalFormat, ve, se, B.colorSpace);
      if (!n.get(x).__hasExternalTextures) {
        const Q = Math.max(1, x.width >> K), oe = Math.max(1, x.height >> K);
        j === s.TEXTURE_3D || j === s.TEXTURE_2D_ARRAY ? t.texImage3D(j, K, le, Q, oe, x.depth, 0, ve, se, null) : t.texImage2D(j, K, le, Q, oe, 0, ve, se, null);
      }
      t.bindFramebuffer(s.FRAMEBUFFER, b), xe(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, Y, j, n.get(B).__webglTexture, 0, Ze(x)) : (j === s.TEXTURE_2D || j >= s.TEXTURE_CUBE_MAP_POSITIVE_X && j <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, Y, j, n.get(B).__webglTexture, K), t.bindFramebuffer(s.FRAMEBUFFER, null);
    }
    function pe(b, x, B) {
      if (s.bindRenderbuffer(s.RENDERBUFFER, b), x.depthBuffer) {
        const Y = x.depthTexture, j = Y && Y.isDepthTexture ? Y.type : null, K = y(x.stencilBuffer, j), ve = x.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, se = Ze(x);
        xe(x) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, se, K, x.width, x.height) : B ? s.renderbufferStorageMultisample(s.RENDERBUFFER, se, K, x.width, x.height) : s.renderbufferStorage(s.RENDERBUFFER, K, x.width, x.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, ve, s.RENDERBUFFER, b);
      } else {
        const Y = x.textures;
        for (let j = 0; j < Y.length; j++) {
          const K = Y[j], ve = r.convert(K.format, K.colorSpace), se = r.convert(K.type), le = E(K.internalFormat, ve, se, K.colorSpace), De = Ze(x);
          B && xe(x) === false ? s.renderbufferStorageMultisample(s.RENDERBUFFER, De, le, x.width, x.height) : xe(x) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, De, le, x.width, x.height) : s.renderbufferStorage(s.RENDERBUFFER, le, x.width, x.height);
        }
      }
      s.bindRenderbuffer(s.RENDERBUFFER, null);
    }
    function ce(b, x) {
      if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
      if (t.bindFramebuffer(s.FRAMEBUFFER, b), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
      (!n.get(x.depthTexture).__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width, x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = true), V(x.depthTexture, 0);
      const Y = n.get(x.depthTexture).__webglTexture, j = Ze(x);
      if (x.depthTexture.format === Ti) xe(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, Y, 0, j) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, Y, 0);
      else if (x.depthTexture.format === Di) xe(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, Y, 0, j) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, Y, 0);
      else throw new Error("Unknown depthTexture format");
    }
    function Ee(b) {
      const x = n.get(b), B = b.isWebGLCubeRenderTarget === true;
      if (x.__boundDepthTexture !== b.depthTexture) {
        const Y = b.depthTexture;
        if (x.__depthDisposeCallback && x.__depthDisposeCallback(), Y) {
          const j = () => {
            delete x.__boundDepthTexture, delete x.__depthDisposeCallback, Y.removeEventListener("dispose", j);
          };
          Y.addEventListener("dispose", j), x.__depthDisposeCallback = j;
        }
        x.__boundDepthTexture = Y;
      }
      if (b.depthTexture && !x.__autoAllocateDepthBuffer) {
        if (B) throw new Error("target.depthTexture not supported in Cube render targets");
        ce(x.__webglFramebuffer, b);
      } else if (B) {
        x.__webglDepthbuffer = [];
        for (let Y = 0; Y < 6; Y++) if (t.bindFramebuffer(s.FRAMEBUFFER, x.__webglFramebuffer[Y]), x.__webglDepthbuffer[Y] === void 0) x.__webglDepthbuffer[Y] = s.createRenderbuffer(), pe(x.__webglDepthbuffer[Y], b, false);
        else {
          const j = b.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, K = x.__webglDepthbuffer[Y];
          s.bindRenderbuffer(s.RENDERBUFFER, K), s.framebufferRenderbuffer(s.FRAMEBUFFER, j, s.RENDERBUFFER, K);
        }
      } else if (t.bindFramebuffer(s.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = s.createRenderbuffer(), pe(x.__webglDepthbuffer, b, false);
      else {
        const Y = b.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, j = x.__webglDepthbuffer;
        s.bindRenderbuffer(s.RENDERBUFFER, j), s.framebufferRenderbuffer(s.FRAMEBUFFER, Y, s.RENDERBUFFER, j);
      }
      t.bindFramebuffer(s.FRAMEBUFFER, null);
    }
    function Ce(b, x, B) {
      const Y = n.get(b);
      x !== void 0 && J(Y.__webglFramebuffer, b, b.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), B !== void 0 && Ee(b);
    }
    function Fe(b) {
      const x = b.texture, B = n.get(b), Y = n.get(x);
      b.addEventListener("dispose", A);
      const j = b.textures, K = b.isWebGLCubeRenderTarget === true, ve = j.length > 1;
      if (ve || (Y.__webglTexture === void 0 && (Y.__webglTexture = s.createTexture()), Y.__version = x.version, a.memory.textures++), K) {
        B.__webglFramebuffer = [];
        for (let se = 0; se < 6; se++) if (x.mipmaps && x.mipmaps.length > 0) {
          B.__webglFramebuffer[se] = [];
          for (let le = 0; le < x.mipmaps.length; le++) B.__webglFramebuffer[se][le] = s.createFramebuffer();
        } else B.__webglFramebuffer[se] = s.createFramebuffer();
      } else {
        if (x.mipmaps && x.mipmaps.length > 0) {
          B.__webglFramebuffer = [];
          for (let se = 0; se < x.mipmaps.length; se++) B.__webglFramebuffer[se] = s.createFramebuffer();
        } else B.__webglFramebuffer = s.createFramebuffer();
        if (ve) for (let se = 0, le = j.length; se < le; se++) {
          const De = n.get(j[se]);
          De.__webglTexture === void 0 && (De.__webglTexture = s.createTexture(), a.memory.textures++);
        }
        if (b.samples > 0 && xe(b) === false) {
          B.__webglMultisampledFramebuffer = s.createFramebuffer(), B.__webglColorRenderbuffer = [], t.bindFramebuffer(s.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
          for (let se = 0; se < j.length; se++) {
            const le = j[se];
            B.__webglColorRenderbuffer[se] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, B.__webglColorRenderbuffer[se]);
            const De = r.convert(le.format, le.colorSpace), Q = r.convert(le.type), oe = E(le.internalFormat, De, Q, le.colorSpace, b.isXRRenderTarget === true), ke = Ze(b);
            s.renderbufferStorageMultisample(s.RENDERBUFFER, ke, oe, b.width, b.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + se, s.RENDERBUFFER, B.__webglColorRenderbuffer[se]);
          }
          s.bindRenderbuffer(s.RENDERBUFFER, null), b.depthBuffer && (B.__webglDepthRenderbuffer = s.createRenderbuffer(), pe(B.__webglDepthRenderbuffer, b, true)), t.bindFramebuffer(s.FRAMEBUFFER, null);
        }
      }
      if (K) {
        t.bindTexture(s.TEXTURE_CUBE_MAP, Y.__webglTexture), me(s.TEXTURE_CUBE_MAP, x);
        for (let se = 0; se < 6; se++) if (x.mipmaps && x.mipmaps.length > 0) for (let le = 0; le < x.mipmaps.length; le++) J(B.__webglFramebuffer[se][le], b, x, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + se, le);
        else J(B.__webglFramebuffer[se], b, x, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0);
        m(x) && p(s.TEXTURE_CUBE_MAP), t.unbindTexture();
      } else if (ve) {
        for (let se = 0, le = j.length; se < le; se++) {
          const De = j[se], Q = n.get(De);
          t.bindTexture(s.TEXTURE_2D, Q.__webglTexture), me(s.TEXTURE_2D, De), J(B.__webglFramebuffer, b, De, s.COLOR_ATTACHMENT0 + se, s.TEXTURE_2D, 0), m(De) && p(s.TEXTURE_2D);
        }
        t.unbindTexture();
      } else {
        let se = s.TEXTURE_2D;
        if ((b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (se = b.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), t.bindTexture(se, Y.__webglTexture), me(se, x), x.mipmaps && x.mipmaps.length > 0) for (let le = 0; le < x.mipmaps.length; le++) J(B.__webglFramebuffer[le], b, x, s.COLOR_ATTACHMENT0, se, le);
        else J(B.__webglFramebuffer, b, x, s.COLOR_ATTACHMENT0, se, 0);
        m(x) && p(se), t.unbindTexture();
      }
      b.depthBuffer && Ee(b);
    }
    function nt(b) {
      const x = b.textures;
      for (let B = 0, Y = x.length; B < Y; B++) {
        const j = x[B];
        if (m(j)) {
          const K = b.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : s.TEXTURE_2D, ve = n.get(j).__webglTexture;
          t.bindTexture(K, ve), p(K), t.unbindTexture();
        }
      }
    }
    const w = [], rt = [];
    function qe(b) {
      if (b.samples > 0) {
        if (xe(b) === false) {
          const x = b.textures, B = b.width, Y = b.height;
          let j = s.COLOR_BUFFER_BIT;
          const K = b.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, ve = n.get(b), se = x.length > 1;
          if (se) for (let le = 0; le < x.length; le++) t.bindFramebuffer(s.FRAMEBUFFER, ve.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + le, s.RENDERBUFFER, null), t.bindFramebuffer(s.FRAMEBUFFER, ve.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + le, s.TEXTURE_2D, null, 0);
          t.bindFramebuffer(s.READ_FRAMEBUFFER, ve.__webglMultisampledFramebuffer), t.bindFramebuffer(s.DRAW_FRAMEBUFFER, ve.__webglFramebuffer);
          for (let le = 0; le < x.length; le++) {
            if (b.resolveDepthBuffer && (b.depthBuffer && (j |= s.DEPTH_BUFFER_BIT), b.stencilBuffer && b.resolveStencilBuffer && (j |= s.STENCIL_BUFFER_BIT)), se) {
              s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, ve.__webglColorRenderbuffer[le]);
              const De = n.get(x[le]).__webglTexture;
              s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, De, 0);
            }
            s.blitFramebuffer(0, 0, B, Y, 0, 0, B, Y, j, s.NEAREST), c === true && (w.length = 0, rt.length = 0, w.push(s.COLOR_ATTACHMENT0 + le), b.depthBuffer && b.resolveDepthBuffer === false && (w.push(K), rt.push(K), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, rt)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, w));
          }
          if (t.bindFramebuffer(s.READ_FRAMEBUFFER, null), t.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), se) for (let le = 0; le < x.length; le++) {
            t.bindFramebuffer(s.FRAMEBUFFER, ve.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + le, s.RENDERBUFFER, ve.__webglColorRenderbuffer[le]);
            const De = n.get(x[le]).__webglTexture;
            t.bindFramebuffer(s.FRAMEBUFFER, ve.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + le, s.TEXTURE_2D, De, 0);
          }
          t.bindFramebuffer(s.DRAW_FRAMEBUFFER, ve.__webglMultisampledFramebuffer);
        } else if (b.depthBuffer && b.resolveDepthBuffer === false && c) {
          const x = b.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
          s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [
            x
          ]);
        }
      }
    }
    function Ze(b) {
      return Math.min(i.maxSamples, b.samples);
    }
    function xe(b) {
      const x = n.get(b);
      return b.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && x.__useRenderToTexture !== false;
    }
    function at(b) {
      const x = a.render.frame;
      h.get(b) !== x && (h.set(b, x), b.update());
    }
    function Ae(b, x) {
      const B = b.colorSpace, Y = b.format, j = b.type;
      return b.isCompressedTexture === true || b.isVideoTexture === true || B !== gt && B !== Pn && (He.getTransfer(B) === Qe ? (Y !== kt || j !== vn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", B)), x;
    }
    function Pe(b) {
      return typeof HTMLImageElement < "u" && b instanceof HTMLImageElement ? (l.width = b.naturalWidth || b.width, l.height = b.naturalHeight || b.height) : typeof VideoFrame < "u" && b instanceof VideoFrame ? (l.width = b.displayWidth, l.height = b.displayHeight) : (l.width = b.width, l.height = b.height), l;
    }
    this.allocateTextureUnit = X, this.resetTextureUnits = L, this.setTexture2D = V, this.setTexture2DArray = Z, this.setTexture3D = H, this.setTextureCube = $, this.rebindTextures = Ce, this.setupRenderTarget = Fe, this.updateRenderTargetMipmap = nt, this.updateMultisampleRenderTarget = qe, this.setupDepthRenderbuffer = Ee, this.setupFrameBufferTexture = J, this.useMultisampledRTT = xe;
  }
  function qm(s, e) {
    function t(n, i = Pn) {
      let r;
      const a = He.getTransfer(i);
      if (n === vn) return s.UNSIGNED_BYTE;
      if (n === Ua) return s.UNSIGNED_SHORT_4_4_4_4;
      if (n === Na) return s.UNSIGNED_SHORT_5_5_5_1;
      if (n === Gc) return s.UNSIGNED_INT_5_9_9_9_REV;
      if (n === Hc) return s.BYTE;
      if (n === Vc) return s.SHORT;
      if (n === ns) return s.UNSIGNED_SHORT;
      if (n === Ia) return s.INT;
      if (n === $n) return s.UNSIGNED_INT;
      if (n === Yt) return s.FLOAT;
      if (n === as) return s.HALF_FLOAT;
      if (n === Wc) return s.ALPHA;
      if (n === Xc) return s.RGB;
      if (n === kt) return s.RGBA;
      if (n === qc) return s.LUMINANCE;
      if (n === Yc) return s.LUMINANCE_ALPHA;
      if (n === Ti) return s.DEPTH_COMPONENT;
      if (n === Di) return s.DEPTH_STENCIL;
      if (n === Oa) return s.RED;
      if (n === Fa) return s.RED_INTEGER;
      if (n === Kc) return s.RG;
      if (n === Ba) return s.RG_INTEGER;
      if (n === ka) return s.RGBA_INTEGER;
      if (n === Hs || n === Vs || n === Gs || n === Ws) if (a === Qe) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
        if (n === Hs) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (n === Vs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (n === Gs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (n === Ws) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else return null;
      else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === Hs) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Vs) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Gs) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Ws) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
      if (n === Qr || n === ea || n === ta || n === na) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === Qr) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === ea) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === ta) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === na) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
      if (n === ia || n === sa || n === ra) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === ia || n === sa) return a === Qe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === ra) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
      if (n === aa || n === oa || n === ca || n === la || n === ha || n === ua || n === da || n === fa || n === pa || n === ma || n === ga || n === _a || n === xa || n === va) if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === aa) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === oa) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === ca) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === la) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === ha) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === ua) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === da) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === fa) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === pa) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === ma) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === ga) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === _a) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === xa) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === va) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
      if (n === Xs || n === Ma || n === ya) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === Xs) return a === Qe ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Ma) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === ya) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
      if (n === jc || n === Sa || n === Ea || n === Ta) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === Xs) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Sa) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === Ea) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Ta) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
      return n === Li ? s.UNSIGNED_INT_24_8 : s[n] !== void 0 ? s[n] : null;
    }
    return {
      convert: t
    };
  }
  class Ym extends At {
    constructor(e = []) {
      super(), this.isArrayCamera = true, this.cameras = e;
    }
  }
  class Zn extends tt {
    constructor() {
      super(), this.isGroup = true, this.type = "Group";
    }
  }
  const Km = {
    type: "move"
  };
  class Fr {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return this._hand === null && (this._hand = new Zn(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = {
        pinching: false
      }), this._hand;
    }
    getTargetRaySpace() {
      return this._targetRay === null && (this._targetRay = new Zn(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new C()), this._targetRay;
    }
    getGripSpace() {
      return this._grip === null && (this._grip = new Zn(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new C()), this._grip;
    }
    dispatchEvent(e) {
      return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
    }
    connect(e) {
      if (e && e.hand) {
        const t = this._hand;
        if (t) for (const n of e.hand.values()) this._getHandJoint(t, n);
      }
      return this.dispatchEvent({
        type: "connected",
        data: e
      }), this;
    }
    disconnect(e) {
      return this.dispatchEvent({
        type: "disconnected",
        data: e
      }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
    }
    update(e, t, n) {
      let i = null, r = null, a = null;
      const o = this._targetRay, c = this._grip, l = this._hand;
      if (e && t.session.visibilityState !== "visible-blurred") {
        if (l && e.hand) {
          a = true;
          for (const _ of e.hand.values()) {
            const m = t.getJointPose(_, n), p = this._getHandJoint(l, _);
            m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = true, p.jointRadius = m.radius), p.visible = m !== null;
          }
          const h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, g = 5e-3;
          l.inputState.pinching && d > f + g ? (l.inputState.pinching = false, this.dispatchEvent({
            type: "pinchend",
            handedness: e.handedness,
            target: this
          })) : !l.inputState.pinching && d <= f - g && (l.inputState.pinching = true, this.dispatchEvent({
            type: "pinchstart",
            handedness: e.handedness,
            target: this
          }));
        } else c !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = true, r.linearVelocity ? (c.hasLinearVelocity = true, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = false, r.angularVelocity ? (c.hasAngularVelocity = true, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = false));
        o !== null && (i = t.getPose(e.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, i.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = false, i.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(Km)));
      }
      return o !== null && (o.visible = i !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = a !== null), this;
    }
    _getHandJoint(e, t) {
      if (e.joints[t.jointName] === void 0) {
        const n = new Zn();
        n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
      }
      return e.joints[t.jointName];
    }
  }
  const jm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Zm = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
  class $m {
    constructor() {
      this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(e, t, n) {
      if (this.texture === null) {
        const i = new mt(), r = e.properties.get(i);
        r.__webglTexture = t.texture, (t.depthNear != n.depthNear || t.depthFar != n.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = i;
      }
    }
    getMesh(e) {
      if (this.texture !== null && this.mesh === null) {
        const t = e.cameras[0].viewport, n = new On({
          vertexShader: jm,
          fragmentShader: Zm,
          uniforms: {
            depthColor: {
              value: this.texture
            },
            depthWidth: {
              value: t.z
            },
            depthHeight: {
              value: t.w
            }
          }
        });
        this.mesh = new pt(new sr(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      this.texture = null, this.mesh = null;
    }
    getDepthTexture() {
      return this.texture;
    }
  }
  class Jm extends Qn {
    constructor(e, t) {
      super();
      const n = this;
      let i = null, r = 1, a = null, o = "local-floor", c = 1, l = null, h = null, u = null, d = null, f = null, g = null;
      const _ = new $m(), m = t.getContextAttributes();
      let p = null, E = null;
      const y = [], T = [], U = new Me();
      let A = null;
      const R = new At();
      R.layers.enable(1), R.viewport = new Je();
      const F = new At();
      F.layers.enable(2), F.viewport = new Je();
      const S = [
        R,
        F
      ], M = new Ym();
      M.layers.enable(1), M.layers.enable(2);
      let L = null, X = null;
      this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(G) {
        let J = y[G];
        return J === void 0 && (J = new Fr(), y[G] = J), J.getTargetRaySpace();
      }, this.getControllerGrip = function(G) {
        let J = y[G];
        return J === void 0 && (J = new Fr(), y[G] = J), J.getGripSpace();
      }, this.getHand = function(G) {
        let J = y[G];
        return J === void 0 && (J = new Fr(), y[G] = J), J.getHandSpace();
      };
      function k(G) {
        const J = T.indexOf(G.inputSource);
        if (J === -1) return;
        const pe = y[J];
        pe !== void 0 && (pe.update(G.inputSource, G.frame, l || a), pe.dispatchEvent({
          type: G.type,
          data: G.inputSource
        }));
      }
      function V() {
        i.removeEventListener("select", k), i.removeEventListener("selectstart", k), i.removeEventListener("selectend", k), i.removeEventListener("squeeze", k), i.removeEventListener("squeezestart", k), i.removeEventListener("squeezeend", k), i.removeEventListener("end", V), i.removeEventListener("inputsourceschange", Z);
        for (let G = 0; G < y.length; G++) {
          const J = T[G];
          J !== null && (T[G] = null, y[G].disconnect(J));
        }
        L = null, X = null, _.reset(), e.setRenderTarget(p), f = null, d = null, u = null, i = null, E = null, je.stop(), n.isPresenting = false, e.setPixelRatio(A), e.setSize(U.width, U.height, false), n.dispatchEvent({
          type: "sessionend"
        });
      }
      this.setFramebufferScaleFactor = function(G) {
        r = G, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(G) {
        o = G, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return l || a;
      }, this.setReferenceSpace = function(G) {
        l = G;
      }, this.getBaseLayer = function() {
        return d !== null ? d : f;
      }, this.getBinding = function() {
        return u;
      }, this.getFrame = function() {
        return g;
      }, this.getSession = function() {
        return i;
      }, this.setSession = async function(G) {
        if (i = G, i !== null) {
          if (p = e.getRenderTarget(), i.addEventListener("select", k), i.addEventListener("selectstart", k), i.addEventListener("selectend", k), i.addEventListener("squeeze", k), i.addEventListener("squeezestart", k), i.addEventListener("squeezeend", k), i.addEventListener("end", V), i.addEventListener("inputsourceschange", Z), m.xrCompatible !== true && await t.makeXRCompatible(), A = e.getPixelRatio(), e.getSize(U), i.renderState.layers === void 0) {
            const J = {
              antialias: m.antialias,
              alpha: true,
              depth: m.depth,
              stencil: m.stencil,
              framebufferScaleFactor: r
            };
            f = new XRWebGLLayer(i, t, J), i.updateRenderState({
              baseLayer: f
            }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, false), E = new Jn(f.framebufferWidth, f.framebufferHeight, {
              format: kt,
              type: vn,
              colorSpace: e.outputColorSpace,
              stencilBuffer: m.stencil
            });
          } else {
            let J = null, pe = null, ce = null;
            m.depth && (ce = m.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, J = m.stencil ? Di : Ti, pe = m.stencil ? Li : $n);
            const Ee = {
              colorFormat: t.RGBA8,
              depthFormat: ce,
              scaleFactor: r
            };
            u = new XRWebGLBinding(i, t), d = u.createProjectionLayer(Ee), i.updateRenderState({
              layers: [
                d
              ]
            }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, false), E = new Jn(d.textureWidth, d.textureHeight, {
              format: kt,
              type: vn,
              depthTexture: new ul(d.textureWidth, d.textureHeight, pe, void 0, void 0, void 0, void 0, void 0, void 0, J),
              stencilBuffer: m.stencil,
              colorSpace: e.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === false
            });
          }
          E.isXRRenderTarget = true, this.setFoveation(c), l = null, a = await i.requestReferenceSpace(o), je.setContext(i), je.start(), n.isPresenting = true, n.dispatchEvent({
            type: "sessionstart"
          });
        }
      }, this.getEnvironmentBlendMode = function() {
        if (i !== null) return i.environmentBlendMode;
      }, this.getDepthTexture = function() {
        return _.getDepthTexture();
      };
      function Z(G) {
        for (let J = 0; J < G.removed.length; J++) {
          const pe = G.removed[J], ce = T.indexOf(pe);
          ce >= 0 && (T[ce] = null, y[ce].disconnect(pe));
        }
        for (let J = 0; J < G.added.length; J++) {
          const pe = G.added[J];
          let ce = T.indexOf(pe);
          if (ce === -1) {
            for (let Ce = 0; Ce < y.length; Ce++) if (Ce >= T.length) {
              T.push(pe), ce = Ce;
              break;
            } else if (T[Ce] === null) {
              T[Ce] = pe, ce = Ce;
              break;
            }
            if (ce === -1) break;
          }
          const Ee = y[ce];
          Ee && Ee.connect(pe);
        }
      }
      const H = new C(), $ = new C();
      function z(G, J, pe) {
        H.setFromMatrixPosition(J.matrixWorld), $.setFromMatrixPosition(pe.matrixWorld);
        const ce = H.distanceTo($), Ee = J.projectionMatrix.elements, Ce = pe.projectionMatrix.elements, Fe = Ee[14] / (Ee[10] - 1), nt = Ee[14] / (Ee[10] + 1), w = (Ee[9] + 1) / Ee[5], rt = (Ee[9] - 1) / Ee[5], qe = (Ee[8] - 1) / Ee[0], Ze = (Ce[8] + 1) / Ce[0], xe = Fe * qe, at = Fe * Ze, Ae = ce / (-qe + Ze), Pe = Ae * -qe;
        if (J.matrixWorld.decompose(G.position, G.quaternion, G.scale), G.translateX(Pe), G.translateZ(Ae), G.matrixWorld.compose(G.position, G.quaternion, G.scale), G.matrixWorldInverse.copy(G.matrixWorld).invert(), Ee[10] === -1) G.projectionMatrix.copy(J.projectionMatrix), G.projectionMatrixInverse.copy(J.projectionMatrixInverse);
        else {
          const b = Fe + Ae, x = nt + Ae, B = xe - Pe, Y = at + (ce - Pe), j = w * nt / x * b, K = rt * nt / x * b;
          G.projectionMatrix.makePerspective(B, Y, j, K, b, x), G.projectionMatrixInverse.copy(G.projectionMatrix).invert();
        }
      }
      function ae(G, J) {
        J === null ? G.matrixWorld.copy(G.matrix) : G.matrixWorld.multiplyMatrices(J.matrixWorld, G.matrix), G.matrixWorldInverse.copy(G.matrixWorld).invert();
      }
      this.updateCamera = function(G) {
        if (i === null) return;
        let J = G.near, pe = G.far;
        _.texture !== null && (_.depthNear > 0 && (J = _.depthNear), _.depthFar > 0 && (pe = _.depthFar)), M.near = F.near = R.near = J, M.far = F.far = R.far = pe, (L !== M.near || X !== M.far) && (i.updateRenderState({
          depthNear: M.near,
          depthFar: M.far
        }), L = M.near, X = M.far);
        const ce = G.parent, Ee = M.cameras;
        ae(M, ce);
        for (let Ce = 0; Ce < Ee.length; Ce++) ae(Ee[Ce], ce);
        Ee.length === 2 ? z(M, R, F) : M.projectionMatrix.copy(R.projectionMatrix), he(G, M, ce);
      };
      function he(G, J, pe) {
        pe === null ? G.matrix.copy(J.matrixWorld) : (G.matrix.copy(pe.matrixWorld), G.matrix.invert(), G.matrix.multiply(J.matrixWorld)), G.matrix.decompose(G.position, G.quaternion, G.scale), G.updateMatrixWorld(true), G.projectionMatrix.copy(J.projectionMatrix), G.projectionMatrixInverse.copy(J.projectionMatrixInverse), G.isPerspectiveCamera && (G.fov = Ii * 2 * Math.atan(1 / G.projectionMatrix.elements[5]), G.zoom = 1);
      }
      this.getCamera = function() {
        return M;
      }, this.getFoveation = function() {
        if (!(d === null && f === null)) return c;
      }, this.setFoveation = function(G) {
        c = G, d !== null && (d.fixedFoveation = G), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = G);
      }, this.hasDepthSensing = function() {
        return _.texture !== null;
      }, this.getDepthSensingMesh = function() {
        return _.getMesh(M);
      };
      let me = null;
      function Be(G, J) {
        if (h = J.getViewerPose(l || a), g = J, h !== null) {
          const pe = h.views;
          f !== null && (e.setRenderTargetFramebuffer(E, f.framebuffer), e.setRenderTarget(E));
          let ce = false;
          pe.length !== M.cameras.length && (M.cameras.length = 0, ce = true);
          for (let Ce = 0; Ce < pe.length; Ce++) {
            const Fe = pe[Ce];
            let nt = null;
            if (f !== null) nt = f.getViewport(Fe);
            else {
              const rt = u.getViewSubImage(d, Fe);
              nt = rt.viewport, Ce === 0 && (e.setRenderTargetTextures(E, rt.colorTexture, d.ignoreDepthValues ? void 0 : rt.depthStencilTexture), e.setRenderTarget(E));
            }
            let w = S[Ce];
            w === void 0 && (w = new At(), w.layers.enable(Ce), w.viewport = new Je(), S[Ce] = w), w.matrix.fromArray(Fe.transform.matrix), w.matrix.decompose(w.position, w.quaternion, w.scale), w.projectionMatrix.fromArray(Fe.projectionMatrix), w.projectionMatrixInverse.copy(w.projectionMatrix).invert(), w.viewport.set(nt.x, nt.y, nt.width, nt.height), Ce === 0 && (M.matrix.copy(w.matrix), M.matrix.decompose(M.position, M.quaternion, M.scale)), ce === true && M.cameras.push(w);
          }
          const Ee = i.enabledFeatures;
          if (Ee && Ee.includes("depth-sensing")) {
            const Ce = u.getDepthInformation(pe[0]);
            Ce && Ce.isValid && Ce.texture && _.init(e, Ce, i.renderState);
          }
        }
        for (let pe = 0; pe < y.length; pe++) {
          const ce = T[pe], Ee = y[pe];
          ce !== null && Ee !== void 0 && Ee.update(ce, J, l || a);
        }
        me && me(G, J), J.detectedPlanes && n.dispatchEvent({
          type: "planesdetected",
          data: J
        }), g = null;
      }
      const je = new hl();
      je.setAnimationLoop(Be), this.setAnimationLoop = function(G) {
        me = G;
      }, this.dispose = function() {
      };
    }
  }
  const Wn = new tn(), Qm = new Le();
  function eg(s, e) {
    function t(m, p) {
      m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
    }
    function n(m, p) {
      p.color.getRGB(m.fogColor.value, ol(s)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
    }
    function i(m, p, E, y, T) {
      p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(m, p) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p), h(m, p)) : p.isMeshStandardMaterial ? (r(m, p), d(m, p), p.isMeshPhysicalMaterial && f(m, p, T)) : p.isMeshMatcapMaterial ? (r(m, p), g(m, p)) : p.isMeshDepthMaterial ? r(m, p) : p.isMeshDistanceMaterial ? (r(m, p), _(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m, p)) : p.isPointsMaterial ? c(m, p, E, y) : p.isSpriteMaterial ? l(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
    }
    function r(m, p) {
      m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Ct && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Ct && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
      const E = e.get(p), y = E.envMap, T = E.envMapRotation;
      y && (m.envMap.value = y, Wn.copy(T), Wn.x *= -1, Wn.y *= -1, Wn.z *= -1, y.isCubeTexture && y.isRenderTargetTexture === false && (Wn.y *= -1, Wn.z *= -1), m.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(Wn)), m.flipEnvMap.value = y.isCubeTexture && y.isRenderTargetTexture === false ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, m.aoMapTransform));
    }
    function a(m, p) {
      m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
    }
    function o(m, p) {
      m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
    }
    function c(m, p, E, y) {
      m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * E, m.scale.value = y * 0.5, p.map && (m.map.value = p.map, t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    }
    function l(m, p) {
      m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    }
    function h(m, p) {
      m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
    }
    function u(m, p) {
      p.gradientMap && (m.gradientMap.value = p.gradientMap);
    }
    function d(m, p) {
      m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
    }
    function f(m, p, E) {
      m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ct && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = E.texture, m.transmissionSamplerSize.value.set(E.width, E.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, m.specularIntensityMapTransform));
    }
    function g(m, p) {
      p.matcap && (m.matcap.value = p.matcap);
    }
    function _(m, p) {
      const E = e.get(p).light;
      m.referencePosition.value.setFromMatrixPosition(E.matrixWorld), m.nearDistance.value = E.shadow.camera.near, m.farDistance.value = E.shadow.camera.far;
    }
    return {
      refreshFogUniforms: n,
      refreshMaterialUniforms: i
    };
  }
  function tg(s, e, t, n) {
    let i = {}, r = {}, a = [];
    const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
    function c(E, y) {
      const T = y.program;
      n.uniformBlockBinding(E, T);
    }
    function l(E, y) {
      let T = i[E.id];
      T === void 0 && (g(E), T = h(E), i[E.id] = T, E.addEventListener("dispose", m));
      const U = y.program;
      n.updateUBOMapping(E, U);
      const A = e.render.frame;
      r[E.id] !== A && (d(E), r[E.id] = A);
    }
    function h(E) {
      const y = u();
      E.__bindingPointIndex = y;
      const T = s.createBuffer(), U = E.__size, A = E.usage;
      return s.bindBuffer(s.UNIFORM_BUFFER, T), s.bufferData(s.UNIFORM_BUFFER, U, A), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, y, T), T;
    }
    function u() {
      for (let E = 0; E < o; E++) if (a.indexOf(E) === -1) return a.push(E), E;
      return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
    }
    function d(E) {
      const y = i[E.id], T = E.uniforms, U = E.__cache;
      s.bindBuffer(s.UNIFORM_BUFFER, y);
      for (let A = 0, R = T.length; A < R; A++) {
        const F = Array.isArray(T[A]) ? T[A] : [
          T[A]
        ];
        for (let S = 0, M = F.length; S < M; S++) {
          const L = F[S];
          if (f(L, A, S, U) === true) {
            const X = L.__offset, k = Array.isArray(L.value) ? L.value : [
              L.value
            ];
            let V = 0;
            for (let Z = 0; Z < k.length; Z++) {
              const H = k[Z], $ = _(H);
              typeof H == "number" || typeof H == "boolean" ? (L.__data[0] = H, s.bufferSubData(s.UNIFORM_BUFFER, X + V, L.__data)) : H.isMatrix3 ? (L.__data[0] = H.elements[0], L.__data[1] = H.elements[1], L.__data[2] = H.elements[2], L.__data[3] = 0, L.__data[4] = H.elements[3], L.__data[5] = H.elements[4], L.__data[6] = H.elements[5], L.__data[7] = 0, L.__data[8] = H.elements[6], L.__data[9] = H.elements[7], L.__data[10] = H.elements[8], L.__data[11] = 0) : (H.toArray(L.__data, V), V += $.storage / Float32Array.BYTES_PER_ELEMENT);
            }
            s.bufferSubData(s.UNIFORM_BUFFER, X, L.__data);
          }
        }
      }
      s.bindBuffer(s.UNIFORM_BUFFER, null);
    }
    function f(E, y, T, U) {
      const A = E.value, R = y + "_" + T;
      if (U[R] === void 0) return typeof A == "number" || typeof A == "boolean" ? U[R] = A : U[R] = A.clone(), true;
      {
        const F = U[R];
        if (typeof A == "number" || typeof A == "boolean") {
          if (F !== A) return U[R] = A, true;
        } else if (F.equals(A) === false) return F.copy(A), true;
      }
      return false;
    }
    function g(E) {
      const y = E.uniforms;
      let T = 0;
      const U = 16;
      for (let R = 0, F = y.length; R < F; R++) {
        const S = Array.isArray(y[R]) ? y[R] : [
          y[R]
        ];
        for (let M = 0, L = S.length; M < L; M++) {
          const X = S[M], k = Array.isArray(X.value) ? X.value : [
            X.value
          ];
          for (let V = 0, Z = k.length; V < Z; V++) {
            const H = k[V], $ = _(H), z = T % U, ae = z % $.boundary, he = z + ae;
            T += ae, he !== 0 && U - he < $.storage && (T += U - he), X.__data = new Float32Array($.storage / Float32Array.BYTES_PER_ELEMENT), X.__offset = T, T += $.storage;
          }
        }
      }
      const A = T % U;
      return A > 0 && (T += U - A), E.__size = T, E.__cache = {}, this;
    }
    function _(E) {
      const y = {
        boundary: 0,
        storage: 0
      };
      return typeof E == "number" || typeof E == "boolean" ? (y.boundary = 4, y.storage = 4) : E.isVector2 ? (y.boundary = 8, y.storage = 8) : E.isVector3 || E.isColor ? (y.boundary = 16, y.storage = 12) : E.isVector4 ? (y.boundary = 16, y.storage = 16) : E.isMatrix3 ? (y.boundary = 48, y.storage = 48) : E.isMatrix4 ? (y.boundary = 64, y.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", E), y;
    }
    function m(E) {
      const y = E.target;
      y.removeEventListener("dispose", m);
      const T = a.indexOf(y.__bindingPointIndex);
      a.splice(T, 1), s.deleteBuffer(i[y.id]), delete i[y.id], delete r[y.id];
    }
    function p() {
      for (const E in i) s.deleteBuffer(i[E]);
      a = [], i = {}, r = {};
    }
    return {
      bind: c,
      update: l,
      dispose: p
    };
  }
  class ng {
    constructor(e = {}) {
      const { canvas: t = Xh(), context: n = null, depth: i = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: c = true, preserveDrawingBuffer: l = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false } = e;
      this.isWebGLRenderer = true;
      let d;
      if (n !== null) {
        if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        d = n.getContextAttributes().alpha;
      } else d = a;
      const f = new Uint32Array(4), g = new Int32Array(4);
      let _ = null, m = null;
      const p = [], E = [];
      this.domElement = t, this.debug = {
        checkShaderErrors: true,
        onShaderError: null
      }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = vt, this.toneMapping = Nn, this.toneMappingExposure = 1;
      const y = this;
      let T = false, U = 0, A = 0, R = null, F = -1, S = null;
      const M = new Je(), L = new Je();
      let X = null;
      const k = new we(0);
      let V = 0, Z = t.width, H = t.height, $ = 1, z = null, ae = null;
      const he = new Je(0, 0, Z, H), me = new Je(0, 0, Z, H);
      let Be = false;
      const je = new Va();
      let G = false, J = false;
      const pe = new Le(), ce = new C(), Ee = new Je(), Ce = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: true
      };
      let Fe = false;
      function nt() {
        return R === null ? $ : 1;
      }
      let w = n;
      function rt(v, D) {
        return t.getContext(v, D);
      }
      try {
        const v = {
          alpha: true,
          depth: i,
          stencil: r,
          antialias: o,
          premultipliedAlpha: c,
          preserveDrawingBuffer: l,
          powerPreference: h,
          failIfMajorPerformanceCaveat: u
        };
        if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${Da}`), t.addEventListener("webglcontextlost", W, false), t.addEventListener("webglcontextrestored", q, false), t.addEventListener("webglcontextcreationerror", ne, false), w === null) {
          const D = "webgl2";
          if (w = rt(D, v), w === null) throw rt(D) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
        }
      } catch (v) {
        throw console.error("THREE.WebGLRenderer: " + v.message), v;
      }
      let qe, Ze, xe, at, Ae, Pe, b, x, B, Y, j, K, ve, se, le, De, Q, oe, ke, be, ue, Re, Ne, et;
      function P() {
        qe = new cp(w), qe.init(), Re = new qm(w, qe), Ze = new np(w, qe, e, Re), xe = new Gm(w), at = new up(w), Ae = new Cm(), Pe = new Xm(w, qe, xe, Ae, Ze, Re, at), b = new sp(y), x = new op(y), B = new _u(w), Ne = new ep(w, B), Y = new lp(w, B, at, Ne), j = new fp(w, Y, B, at), ke = new dp(w, Ze, Pe), De = new ip(Ae), K = new Rm(y, b, x, qe, Ze, Ne, De), ve = new eg(y, Ae), se = new Lm(), le = new Fm(qe), oe = new Qf(y, b, x, xe, j, d, c), Q = new Vm(y, j, Ze), et = new tg(w, at, Ze, xe), be = new tp(w, qe, at), ue = new hp(w, qe, at), at.programs = K.programs, y.capabilities = Ze, y.extensions = qe, y.properties = Ae, y.renderLists = se, y.shadowMap = Q, y.state = xe, y.info = at;
      }
      P();
      const ee = new Jm(y, w);
      this.xr = ee, this.getContext = function() {
        return w;
      }, this.getContextAttributes = function() {
        return w.getContextAttributes();
      }, this.forceContextLoss = function() {
        const v = qe.get("WEBGL_lose_context");
        v && v.loseContext();
      }, this.forceContextRestore = function() {
        const v = qe.get("WEBGL_lose_context");
        v && v.restoreContext();
      }, this.getPixelRatio = function() {
        return $;
      }, this.setPixelRatio = function(v) {
        v !== void 0 && ($ = v, this.setSize(Z, H, false));
      }, this.getSize = function(v) {
        return v.set(Z, H);
      }, this.setSize = function(v, D, N = true) {
        if (ee.isPresenting) {
          console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        Z = v, H = D, t.width = Math.floor(v * $), t.height = Math.floor(D * $), N === true && (t.style.width = v + "px", t.style.height = D + "px"), this.setViewport(0, 0, v, D);
      }, this.getDrawingBufferSize = function(v) {
        return v.set(Z * $, H * $).floor();
      }, this.setDrawingBufferSize = function(v, D, N) {
        Z = v, H = D, $ = N, t.width = Math.floor(v * N), t.height = Math.floor(D * N), this.setViewport(0, 0, v, D);
      }, this.getCurrentViewport = function(v) {
        return v.copy(M);
      }, this.getViewport = function(v) {
        return v.copy(he);
      }, this.setViewport = function(v, D, N, O) {
        v.isVector4 ? he.set(v.x, v.y, v.z, v.w) : he.set(v, D, N, O), xe.viewport(M.copy(he).multiplyScalar($).round());
      }, this.getScissor = function(v) {
        return v.copy(me);
      }, this.setScissor = function(v, D, N, O) {
        v.isVector4 ? me.set(v.x, v.y, v.z, v.w) : me.set(v, D, N, O), xe.scissor(L.copy(me).multiplyScalar($).round());
      }, this.getScissorTest = function() {
        return Be;
      }, this.setScissorTest = function(v) {
        xe.setScissorTest(Be = v);
      }, this.setOpaqueSort = function(v) {
        z = v;
      }, this.setTransparentSort = function(v) {
        ae = v;
      }, this.getClearColor = function(v) {
        return v.copy(oe.getClearColor());
      }, this.setClearColor = function() {
        oe.setClearColor.apply(oe, arguments);
      }, this.getClearAlpha = function() {
        return oe.getClearAlpha();
      }, this.setClearAlpha = function() {
        oe.setClearAlpha.apply(oe, arguments);
      }, this.clear = function(v = true, D = true, N = true) {
        let O = 0;
        if (v) {
          let I = false;
          if (R !== null) {
            const te = R.texture.format;
            I = te === ka || te === Ba || te === Fa;
          }
          if (I) {
            const te = R.texture.type, re = te === vn || te === $n || te === ns || te === Li || te === Ua || te === Na, de = oe.getClearColor(), fe = oe.getClearAlpha(), Se = de.r, Te = de.g, ge = de.b;
            re ? (f[0] = Se, f[1] = Te, f[2] = ge, f[3] = fe, w.clearBufferuiv(w.COLOR, 0, f)) : (g[0] = Se, g[1] = Te, g[2] = ge, g[3] = fe, w.clearBufferiv(w.COLOR, 0, g));
          } else O |= w.COLOR_BUFFER_BIT;
        }
        D && (O |= w.DEPTH_BUFFER_BIT), N && (O |= w.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), w.clear(O);
      }, this.clearColor = function() {
        this.clear(true, false, false);
      }, this.clearDepth = function() {
        this.clear(false, true, false);
      }, this.clearStencil = function() {
        this.clear(false, false, true);
      }, this.dispose = function() {
        t.removeEventListener("webglcontextlost", W, false), t.removeEventListener("webglcontextrestored", q, false), t.removeEventListener("webglcontextcreationerror", ne, false), se.dispose(), le.dispose(), Ae.dispose(), b.dispose(), x.dispose(), j.dispose(), Ne.dispose(), et.dispose(), K.dispose(), ee.dispose(), ee.removeEventListener("sessionstart", jt), ee.removeEventListener("sessionend", eo), Bn.stop();
      };
      function W(v) {
        v.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), T = true;
      }
      function q() {
        console.log("THREE.WebGLRenderer: Context Restored."), T = false;
        const v = at.autoReset, D = Q.enabled, N = Q.autoUpdate, O = Q.needsUpdate, I = Q.type;
        P(), at.autoReset = v, Q.enabled = D, Q.autoUpdate = N, Q.needsUpdate = O, Q.type = I;
      }
      function ne(v) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", v.statusMessage);
      }
      function ye(v) {
        const D = v.target;
        D.removeEventListener("dispose", ye), ze(D);
      }
      function ze(v) {
        ot(v), Ae.remove(v);
      }
      function ot(v) {
        const D = Ae.get(v).programs;
        D !== void 0 && (D.forEach(function(N) {
          K.releaseProgram(N);
        }), v.isShaderMaterial && K.releaseShaderCache(v));
      }
      this.renderBufferDirect = function(v, D, N, O, I, te) {
        D === null && (D = Ce);
        const re = I.isMesh && I.matrixWorld.determinant() < 0, de = Cl(v, D, N, O, I);
        xe.setMaterial(O, re);
        let fe = N.index, Se = 1;
        if (O.wireframe === true) {
          if (fe = Y.getWireframeAttribute(N), fe === void 0) return;
          Se = 2;
        }
        const Te = N.drawRange, ge = N.attributes.position;
        let Ge = Te.start * Se, it = (Te.start + Te.count) * Se;
        te !== null && (Ge = Math.max(Ge, te.start * Se), it = Math.min(it, (te.start + te.count) * Se)), fe !== null ? (Ge = Math.max(Ge, 0), it = Math.min(it, fe.count)) : ge != null && (Ge = Math.max(Ge, 0), it = Math.min(it, ge.count));
        const st = it - Ge;
        if (st < 0 || st === 1 / 0) return;
        Ne.setup(I, O, de, N, fe);
        let Lt, We = be;
        if (fe !== null && (Lt = B.get(fe), We = ue, We.setIndex(Lt)), I.isMesh) O.wireframe === true ? (xe.setLineWidth(O.wireframeLinewidth * nt()), We.setMode(w.LINES)) : We.setMode(w.TRIANGLES);
        else if (I.isLine) {
          let _e = O.linewidth;
          _e === void 0 && (_e = 1), xe.setLineWidth(_e * nt()), I.isLineSegments ? We.setMode(w.LINES) : I.isLineLoop ? We.setMode(w.LINE_LOOP) : We.setMode(w.LINE_STRIP);
        } else I.isPoints ? We.setMode(w.POINTS) : I.isSprite && We.setMode(w.TRIANGLES);
        if (I.isBatchedMesh) if (I._multiDrawInstances !== null) We.renderMultiDrawInstances(I._multiDrawStarts, I._multiDrawCounts, I._multiDrawCount, I._multiDrawInstances);
        else if (qe.get("WEBGL_multi_draw")) We.renderMultiDraw(I._multiDrawStarts, I._multiDrawCounts, I._multiDrawCount);
        else {
          const _e = I._multiDrawStarts, xt = I._multiDrawCounts, Xe = I._multiDrawCount, Vt = fe ? B.get(fe).bytesPerElement : 1, ti = Ae.get(O).currentProgram.getUniforms();
          for (let Dt = 0; Dt < Xe; Dt++) ti.setValue(w, "_gl_DrawID", Dt), We.render(_e[Dt] / Vt, xt[Dt]);
        }
        else if (I.isInstancedMesh) We.renderInstances(Ge, st, I.count);
        else if (N.isInstancedBufferGeometry) {
          const _e = N._maxInstanceCount !== void 0 ? N._maxInstanceCount : 1 / 0, xt = Math.min(N.instanceCount, _e);
          We.renderInstances(Ge, st, xt);
        } else We.render(Ge, st);
      };
      function _t(v, D, N) {
        v.transparent === true && v.side === Jt && v.forceSinglePass === false ? (v.side = Ct, v.needsUpdate = true, hs(v, D, N), v.side = xn, v.needsUpdate = true, hs(v, D, N), v.side = Jt) : hs(v, D, N);
      }
      this.compile = function(v, D, N = null) {
        N === null && (N = v), m = le.get(N), m.init(D), E.push(m), N.traverseVisible(function(I) {
          I.isLight && I.layers.test(D.layers) && (m.pushLight(I), I.castShadow && m.pushShadow(I));
        }), v !== N && v.traverseVisible(function(I) {
          I.isLight && I.layers.test(D.layers) && (m.pushLight(I), I.castShadow && m.pushShadow(I));
        }), m.setupLights();
        const O = /* @__PURE__ */ new Set();
        return v.traverse(function(I) {
          const te = I.material;
          if (te) if (Array.isArray(te)) for (let re = 0; re < te.length; re++) {
            const de = te[re];
            _t(de, N, I), O.add(de);
          }
          else _t(te, N, I), O.add(te);
        }), E.pop(), m = null, O;
      }, this.compileAsync = function(v, D, N = null) {
        const O = this.compile(v, D, N);
        return new Promise((I) => {
          function te() {
            if (O.forEach(function(re) {
              Ae.get(re).currentProgram.isReady() && O.delete(re);
            }), O.size === 0) {
              I(v);
              return;
            }
            setTimeout(te, 10);
          }
          qe.get("KHR_parallel_shader_compile") !== null ? te() : setTimeout(te, 10);
        });
      };
      let Ve = null;
      function an(v) {
        Ve && Ve(v);
      }
      function jt() {
        Bn.stop();
      }
      function eo() {
        Bn.start();
      }
      const Bn = new hl();
      Bn.setAnimationLoop(an), typeof self < "u" && Bn.setContext(self), this.setAnimationLoop = function(v) {
        Ve = v, ee.setAnimationLoop(v), v === null ? Bn.stop() : Bn.start();
      }, ee.addEventListener("sessionstart", jt), ee.addEventListener("sessionend", eo), this.render = function(v, D) {
        if (D !== void 0 && D.isCamera !== true) {
          console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (T === true) return;
        if (v.matrixWorldAutoUpdate === true && v.updateMatrixWorld(), D.parent === null && D.matrixWorldAutoUpdate === true && D.updateMatrixWorld(), ee.enabled === true && ee.isPresenting === true && (ee.cameraAutoUpdate === true && ee.updateCamera(D), D = ee.getCamera()), v.isScene === true && v.onBeforeRender(y, v, D, R), m = le.get(v, E.length), m.init(D), E.push(m), pe.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse), je.setFromProjectionMatrix(pe), J = this.localClippingEnabled, G = De.init(this.clippingPlanes, J), _ = se.get(v, p.length), _.init(), p.push(_), ee.enabled === true && ee.isPresenting === true) {
          const te = y.xr.getDepthSensingMesh();
          te !== null && cr(te, D, -1 / 0, y.sortObjects);
        }
        cr(v, D, 0, y.sortObjects), _.finish(), y.sortObjects === true && _.sort(z, ae), Fe = ee.enabled === false || ee.isPresenting === false || ee.hasDepthSensing() === false, Fe && oe.addToRenderList(_, v), this.info.render.frame++, G === true && De.beginShadows();
        const N = m.state.shadowsArray;
        Q.render(N, v, D), G === true && De.endShadows(), this.info.autoReset === true && this.info.reset();
        const O = _.opaque, I = _.transmissive;
        if (m.setupLights(), D.isArrayCamera) {
          const te = D.cameras;
          if (I.length > 0) for (let re = 0, de = te.length; re < de; re++) {
            const fe = te[re];
            no(O, I, v, fe);
          }
          Fe && oe.render(v);
          for (let re = 0, de = te.length; re < de; re++) {
            const fe = te[re];
            to(_, v, fe, fe.viewport);
          }
        } else I.length > 0 && no(O, I, v, D), Fe && oe.render(v), to(_, v, D);
        R !== null && (Pe.updateMultisampleRenderTarget(R), Pe.updateRenderTargetMipmap(R)), v.isScene === true && v.onAfterRender(y, v, D), Ne.resetDefaultState(), F = -1, S = null, E.pop(), E.length > 0 ? (m = E[E.length - 1], G === true && De.setGlobalState(y.clippingPlanes, m.state.camera)) : m = null, p.pop(), p.length > 0 ? _ = p[p.length - 1] : _ = null;
      };
      function cr(v, D, N, O) {
        if (v.visible === false) return;
        if (v.layers.test(D.layers)) {
          if (v.isGroup) N = v.renderOrder;
          else if (v.isLOD) v.autoUpdate === true && v.update(D);
          else if (v.isLight) m.pushLight(v), v.castShadow && m.pushShadow(v);
          else if (v.isSprite) {
            if (!v.frustumCulled || je.intersectsSprite(v)) {
              O && Ee.setFromMatrixPosition(v.matrixWorld).applyMatrix4(pe);
              const re = j.update(v), de = v.material;
              de.visible && _.push(v, re, de, N, Ee.z, null);
            }
          } else if ((v.isMesh || v.isLine || v.isPoints) && (!v.frustumCulled || je.intersectsObject(v))) {
            const re = j.update(v), de = v.material;
            if (O && (v.boundingSphere !== void 0 ? (v.boundingSphere === null && v.computeBoundingSphere(), Ee.copy(v.boundingSphere.center)) : (re.boundingSphere === null && re.computeBoundingSphere(), Ee.copy(re.boundingSphere.center)), Ee.applyMatrix4(v.matrixWorld).applyMatrix4(pe)), Array.isArray(de)) {
              const fe = re.groups;
              for (let Se = 0, Te = fe.length; Se < Te; Se++) {
                const ge = fe[Se], Ge = de[ge.materialIndex];
                Ge && Ge.visible && _.push(v, re, Ge, N, Ee.z, ge);
              }
            } else de.visible && _.push(v, re, de, N, Ee.z, null);
          }
        }
        const te = v.children;
        for (let re = 0, de = te.length; re < de; re++) cr(te[re], D, N, O);
      }
      function to(v, D, N, O) {
        const I = v.opaque, te = v.transmissive, re = v.transparent;
        m.setupLightsView(N), G === true && De.setGlobalState(y.clippingPlanes, N), O && xe.viewport(M.copy(O)), I.length > 0 && ls(I, D, N), te.length > 0 && ls(te, D, N), re.length > 0 && ls(re, D, N), xe.buffers.depth.setTest(true), xe.buffers.depth.setMask(true), xe.buffers.color.setMask(true), xe.setPolygonOffset(false);
      }
      function no(v, D, N, O) {
        if ((N.isScene === true ? N.overrideMaterial : null) !== null) return;
        m.state.transmissionRenderTarget[O.id] === void 0 && (m.state.transmissionRenderTarget[O.id] = new Jn(1, 1, {
          generateMipmaps: true,
          type: qe.has("EXT_color_buffer_half_float") || qe.has("EXT_color_buffer_float") ? as : vn,
          minFilter: mn,
          samples: 4,
          stencilBuffer: r,
          resolveDepthBuffer: false,
          resolveStencilBuffer: false,
          colorSpace: He.workingColorSpace
        }));
        const te = m.state.transmissionRenderTarget[O.id], re = O.viewport || M;
        te.setSize(re.z, re.w);
        const de = y.getRenderTarget();
        y.setRenderTarget(te), y.getClearColor(k), V = y.getClearAlpha(), V < 1 && y.setClearColor(16777215, 0.5), y.clear(), Fe && oe.render(N);
        const fe = y.toneMapping;
        y.toneMapping = Nn;
        const Se = O.viewport;
        if (O.viewport !== void 0 && (O.viewport = void 0), m.setupLightsView(O), G === true && De.setGlobalState(y.clippingPlanes, O), ls(v, N, O), Pe.updateMultisampleRenderTarget(te), Pe.updateRenderTargetMipmap(te), qe.has("WEBGL_multisampled_render_to_texture") === false) {
          let Te = false;
          for (let ge = 0, Ge = D.length; ge < Ge; ge++) {
            const it = D[ge], st = it.object, Lt = it.geometry, We = it.material, _e = it.group;
            if (We.side === Jt && st.layers.test(O.layers)) {
              const xt = We.side;
              We.side = Ct, We.needsUpdate = true, io(st, N, O, Lt, We, _e), We.side = xt, We.needsUpdate = true, Te = true;
            }
          }
          Te === true && (Pe.updateMultisampleRenderTarget(te), Pe.updateRenderTargetMipmap(te));
        }
        y.setRenderTarget(de), y.setClearColor(k, V), Se !== void 0 && (O.viewport = Se), y.toneMapping = fe;
      }
      function ls(v, D, N) {
        const O = D.isScene === true ? D.overrideMaterial : null;
        for (let I = 0, te = v.length; I < te; I++) {
          const re = v[I], de = re.object, fe = re.geometry, Se = O === null ? re.material : O, Te = re.group;
          de.layers.test(N.layers) && io(de, D, N, fe, Se, Te);
        }
      }
      function io(v, D, N, O, I, te) {
        v.onBeforeRender(y, D, N, O, I, te), v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse, v.matrixWorld), v.normalMatrix.getNormalMatrix(v.modelViewMatrix), I.onBeforeRender(y, D, N, O, v, te), I.transparent === true && I.side === Jt && I.forceSinglePass === false ? (I.side = Ct, I.needsUpdate = true, y.renderBufferDirect(N, D, O, I, v, te), I.side = xn, I.needsUpdate = true, y.renderBufferDirect(N, D, O, I, v, te), I.side = Jt) : y.renderBufferDirect(N, D, O, I, v, te), v.onAfterRender(y, D, N, O, I, te);
      }
      function hs(v, D, N) {
        D.isScene !== true && (D = Ce);
        const O = Ae.get(v), I = m.state.lights, te = m.state.shadowsArray, re = I.state.version, de = K.getParameters(v, I.state, te, D, N), fe = K.getProgramCacheKey(de);
        let Se = O.programs;
        O.environment = v.isMeshStandardMaterial ? D.environment : null, O.fog = D.fog, O.envMap = (v.isMeshStandardMaterial ? x : b).get(v.envMap || O.environment), O.envMapRotation = O.environment !== null && v.envMap === null ? D.environmentRotation : v.envMapRotation, Se === void 0 && (v.addEventListener("dispose", ye), Se = /* @__PURE__ */ new Map(), O.programs = Se);
        let Te = Se.get(fe);
        if (Te !== void 0) {
          if (O.currentProgram === Te && O.lightsStateVersion === re) return ro(v, de), Te;
        } else de.uniforms = K.getUniforms(v), v.onBeforeCompile(de, y), Te = K.acquireProgram(de, fe), Se.set(fe, Te), O.uniforms = de.uniforms;
        const ge = O.uniforms;
        return (!v.isShaderMaterial && !v.isRawShaderMaterial || v.clipping === true) && (ge.clippingPlanes = De.uniform), ro(v, de), O.needsLights = Ll(v), O.lightsStateVersion = re, O.needsLights && (ge.ambientLightColor.value = I.state.ambient, ge.lightProbe.value = I.state.probe, ge.directionalLights.value = I.state.directional, ge.directionalLightShadows.value = I.state.directionalShadow, ge.spotLights.value = I.state.spot, ge.spotLightShadows.value = I.state.spotShadow, ge.rectAreaLights.value = I.state.rectArea, ge.ltc_1.value = I.state.rectAreaLTC1, ge.ltc_2.value = I.state.rectAreaLTC2, ge.pointLights.value = I.state.point, ge.pointLightShadows.value = I.state.pointShadow, ge.hemisphereLights.value = I.state.hemi, ge.directionalShadowMap.value = I.state.directionalShadowMap, ge.directionalShadowMatrix.value = I.state.directionalShadowMatrix, ge.spotShadowMap.value = I.state.spotShadowMap, ge.spotLightMatrix.value = I.state.spotLightMatrix, ge.spotLightMap.value = I.state.spotLightMap, ge.pointShadowMap.value = I.state.pointShadowMap, ge.pointShadowMatrix.value = I.state.pointShadowMatrix), O.currentProgram = Te, O.uniformsList = null, Te;
      }
      function so(v) {
        if (v.uniformsList === null) {
          const D = v.currentProgram.getUniforms();
          v.uniformsList = qs.seqWithValue(D.seq, v.uniforms);
        }
        return v.uniformsList;
      }
      function ro(v, D) {
        const N = Ae.get(v);
        N.outputColorSpace = D.outputColorSpace, N.batching = D.batching, N.batchingColor = D.batchingColor, N.instancing = D.instancing, N.instancingColor = D.instancingColor, N.instancingMorph = D.instancingMorph, N.skinning = D.skinning, N.morphTargets = D.morphTargets, N.morphNormals = D.morphNormals, N.morphColors = D.morphColors, N.morphTargetsCount = D.morphTargetsCount, N.numClippingPlanes = D.numClippingPlanes, N.numIntersection = D.numClipIntersection, N.vertexAlphas = D.vertexAlphas, N.vertexTangents = D.vertexTangents, N.toneMapping = D.toneMapping;
      }
      function Cl(v, D, N, O, I) {
        D.isScene !== true && (D = Ce), Pe.resetTextureUnits();
        const te = D.fog, re = O.isMeshStandardMaterial ? D.environment : null, de = R === null ? y.outputColorSpace : R.isXRRenderTarget === true ? R.texture.colorSpace : gt, fe = (O.isMeshStandardMaterial ? x : b).get(O.envMap || re), Se = O.vertexColors === true && !!N.attributes.color && N.attributes.color.itemSize === 4, Te = !!N.attributes.tangent && (!!O.normalMap || O.anisotropy > 0), ge = !!N.morphAttributes.position, Ge = !!N.morphAttributes.normal, it = !!N.morphAttributes.color;
        let st = Nn;
        O.toneMapped && (R === null || R.isXRRenderTarget === true) && (st = y.toneMapping);
        const Lt = N.morphAttributes.position || N.morphAttributes.normal || N.morphAttributes.color, We = Lt !== void 0 ? Lt.length : 0, _e = Ae.get(O), xt = m.state.lights;
        if (G === true && (J === true || v !== S)) {
          const Ot = v === S && O.id === F;
          De.setState(O, v, Ot);
        }
        let Xe = false;
        O.version === _e.__version ? (_e.needsLights && _e.lightsStateVersion !== xt.state.version || _e.outputColorSpace !== de || I.isBatchedMesh && _e.batching === false || !I.isBatchedMesh && _e.batching === true || I.isBatchedMesh && _e.batchingColor === true && I.colorTexture === null || I.isBatchedMesh && _e.batchingColor === false && I.colorTexture !== null || I.isInstancedMesh && _e.instancing === false || !I.isInstancedMesh && _e.instancing === true || I.isSkinnedMesh && _e.skinning === false || !I.isSkinnedMesh && _e.skinning === true || I.isInstancedMesh && _e.instancingColor === true && I.instanceColor === null || I.isInstancedMesh && _e.instancingColor === false && I.instanceColor !== null || I.isInstancedMesh && _e.instancingMorph === true && I.morphTexture === null || I.isInstancedMesh && _e.instancingMorph === false && I.morphTexture !== null || _e.envMap !== fe || O.fog === true && _e.fog !== te || _e.numClippingPlanes !== void 0 && (_e.numClippingPlanes !== De.numPlanes || _e.numIntersection !== De.numIntersection) || _e.vertexAlphas !== Se || _e.vertexTangents !== Te || _e.morphTargets !== ge || _e.morphNormals !== Ge || _e.morphColors !== it || _e.toneMapping !== st || _e.morphTargetsCount !== We) && (Xe = true) : (Xe = true, _e.__version = O.version);
        let Vt = _e.currentProgram;
        Xe === true && (Vt = hs(O, D, I));
        let ti = false, Dt = false, lr = false;
        const ct = Vt.getUniforms(), yn = _e.uniforms;
        if (xe.useProgram(Vt.program) && (ti = true, Dt = true, lr = true), O.id !== F && (F = O.id, Dt = true), ti || S !== v) {
          ct.setValue(w, "projectionMatrix", v.projectionMatrix), ct.setValue(w, "viewMatrix", v.matrixWorldInverse);
          const Ot = ct.map.cameraPosition;
          Ot !== void 0 && Ot.setValue(w, ce.setFromMatrixPosition(v.matrixWorld)), Ze.logarithmicDepthBuffer && ct.setValue(w, "logDepthBufFC", 2 / (Math.log(v.far + 1) / Math.LN2)), (O.isMeshPhongMaterial || O.isMeshToonMaterial || O.isMeshLambertMaterial || O.isMeshBasicMaterial || O.isMeshStandardMaterial || O.isShaderMaterial) && ct.setValue(w, "isOrthographic", v.isOrthographicCamera === true), S !== v && (S = v, Dt = true, lr = true);
        }
        if (I.isSkinnedMesh) {
          ct.setOptional(w, I, "bindMatrix"), ct.setOptional(w, I, "bindMatrixInverse");
          const Ot = I.skeleton;
          Ot && (Ot.boneTexture === null && Ot.computeBoneTexture(), ct.setValue(w, "boneTexture", Ot.boneTexture, Pe));
        }
        I.isBatchedMesh && (ct.setOptional(w, I, "batchingTexture"), ct.setValue(w, "batchingTexture", I._matricesTexture, Pe), ct.setOptional(w, I, "batchingIdTexture"), ct.setValue(w, "batchingIdTexture", I._indirectTexture, Pe), ct.setOptional(w, I, "batchingColorTexture"), I._colorsTexture !== null && ct.setValue(w, "batchingColorTexture", I._colorsTexture, Pe));
        const hr = N.morphAttributes;
        if ((hr.position !== void 0 || hr.normal !== void 0 || hr.color !== void 0) && ke.update(I, N, Vt), (Dt || _e.receiveShadow !== I.receiveShadow) && (_e.receiveShadow = I.receiveShadow, ct.setValue(w, "receiveShadow", I.receiveShadow)), O.isMeshGouraudMaterial && O.envMap !== null && (yn.envMap.value = fe, yn.flipEnvMap.value = fe.isCubeTexture && fe.isRenderTargetTexture === false ? -1 : 1), O.isMeshStandardMaterial && O.envMap === null && D.environment !== null && (yn.envMapIntensity.value = D.environmentIntensity), Dt && (ct.setValue(w, "toneMappingExposure", y.toneMappingExposure), _e.needsLights && Pl(yn, lr), te && O.fog === true && ve.refreshFogUniforms(yn, te), ve.refreshMaterialUniforms(yn, O, $, H, m.state.transmissionRenderTarget[v.id]), qs.upload(w, so(_e), yn, Pe)), O.isShaderMaterial && O.uniformsNeedUpdate === true && (qs.upload(w, so(_e), yn, Pe), O.uniformsNeedUpdate = false), O.isSpriteMaterial && ct.setValue(w, "center", I.center), ct.setValue(w, "modelViewMatrix", I.modelViewMatrix), ct.setValue(w, "normalMatrix", I.normalMatrix), ct.setValue(w, "modelMatrix", I.matrixWorld), O.isShaderMaterial || O.isRawShaderMaterial) {
          const Ot = O.uniformsGroups;
          for (let ur = 0, Dl = Ot.length; ur < Dl; ur++) {
            const ao = Ot[ur];
            et.update(ao, Vt), et.bind(ao, Vt);
          }
        }
        return Vt;
      }
      function Pl(v, D) {
        v.ambientLightColor.needsUpdate = D, v.lightProbe.needsUpdate = D, v.directionalLights.needsUpdate = D, v.directionalLightShadows.needsUpdate = D, v.pointLights.needsUpdate = D, v.pointLightShadows.needsUpdate = D, v.spotLights.needsUpdate = D, v.spotLightShadows.needsUpdate = D, v.rectAreaLights.needsUpdate = D, v.hemisphereLights.needsUpdate = D;
      }
      function Ll(v) {
        return v.isMeshLambertMaterial || v.isMeshToonMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isShadowMaterial || v.isShaderMaterial && v.lights === true;
      }
      this.getActiveCubeFace = function() {
        return U;
      }, this.getActiveMipmapLevel = function() {
        return A;
      }, this.getRenderTarget = function() {
        return R;
      }, this.setRenderTargetTextures = function(v, D, N) {
        Ae.get(v.texture).__webglTexture = D, Ae.get(v.depthTexture).__webglTexture = N;
        const O = Ae.get(v);
        O.__hasExternalTextures = true, O.__autoAllocateDepthBuffer = N === void 0, O.__autoAllocateDepthBuffer || qe.has("WEBGL_multisampled_render_to_texture") === true && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), O.__useRenderToTexture = false);
      }, this.setRenderTargetFramebuffer = function(v, D) {
        const N = Ae.get(v);
        N.__webglFramebuffer = D, N.__useDefaultFramebuffer = D === void 0;
      }, this.setRenderTarget = function(v, D = 0, N = 0) {
        R = v, U = D, A = N;
        let O = true, I = null, te = false, re = false;
        if (v) {
          const fe = Ae.get(v);
          if (fe.__useDefaultFramebuffer !== void 0) xe.bindFramebuffer(w.FRAMEBUFFER, null), O = false;
          else if (fe.__webglFramebuffer === void 0) Pe.setupRenderTarget(v);
          else if (fe.__hasExternalTextures) Pe.rebindTextures(v, Ae.get(v.texture).__webglTexture, Ae.get(v.depthTexture).__webglTexture);
          else if (v.depthBuffer) {
            const ge = v.depthTexture;
            if (fe.__boundDepthTexture !== ge) {
              if (ge !== null && Ae.has(ge) && (v.width !== ge.image.width || v.height !== ge.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              Pe.setupDepthRenderbuffer(v);
            }
          }
          const Se = v.texture;
          (Se.isData3DTexture || Se.isDataArrayTexture || Se.isCompressedArrayTexture) && (re = true);
          const Te = Ae.get(v).__webglFramebuffer;
          v.isWebGLCubeRenderTarget ? (Array.isArray(Te[D]) ? I = Te[D][N] : I = Te[D], te = true) : v.samples > 0 && Pe.useMultisampledRTT(v) === false ? I = Ae.get(v).__webglMultisampledFramebuffer : Array.isArray(Te) ? I = Te[N] : I = Te, M.copy(v.viewport), L.copy(v.scissor), X = v.scissorTest;
        } else M.copy(he).multiplyScalar($).floor(), L.copy(me).multiplyScalar($).floor(), X = Be;
        if (xe.bindFramebuffer(w.FRAMEBUFFER, I) && O && xe.drawBuffers(v, I), xe.viewport(M), xe.scissor(L), xe.setScissorTest(X), te) {
          const fe = Ae.get(v.texture);
          w.framebufferTexture2D(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_CUBE_MAP_POSITIVE_X + D, fe.__webglTexture, N);
        } else if (re) {
          const fe = Ae.get(v.texture), Se = D || 0;
          w.framebufferTextureLayer(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0, fe.__webglTexture, N || 0, Se);
        }
        F = -1;
      }, this.readRenderTargetPixels = function(v, D, N, O, I, te, re) {
        if (!(v && v.isWebGLRenderTarget)) {
          console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let de = Ae.get(v).__webglFramebuffer;
        if (v.isWebGLCubeRenderTarget && re !== void 0 && (de = de[re]), de) {
          xe.bindFramebuffer(w.FRAMEBUFFER, de);
          try {
            const fe = v.texture, Se = fe.format, Te = fe.type;
            if (!Ze.textureFormatReadable(Se)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
              return;
            }
            if (!Ze.textureTypeReadable(Te)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
              return;
            }
            D >= 0 && D <= v.width - O && N >= 0 && N <= v.height - I && w.readPixels(D, N, O, I, Re.convert(Se), Re.convert(Te), te);
          } finally {
            const fe = R !== null ? Ae.get(R).__webglFramebuffer : null;
            xe.bindFramebuffer(w.FRAMEBUFFER, fe);
          }
        }
      }, this.readRenderTargetPixelsAsync = async function(v, D, N, O, I, te, re) {
        if (!(v && v.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let de = Ae.get(v).__webglFramebuffer;
        if (v.isWebGLCubeRenderTarget && re !== void 0 && (de = de[re]), de) {
          xe.bindFramebuffer(w.FRAMEBUFFER, de);
          try {
            const fe = v.texture, Se = fe.format, Te = fe.type;
            if (!Ze.textureFormatReadable(Se)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
            if (!Ze.textureTypeReadable(Te)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
            if (D >= 0 && D <= v.width - O && N >= 0 && N <= v.height - I) {
              const ge = w.createBuffer();
              w.bindBuffer(w.PIXEL_PACK_BUFFER, ge), w.bufferData(w.PIXEL_PACK_BUFFER, te.byteLength, w.STREAM_READ), w.readPixels(D, N, O, I, Re.convert(Se), Re.convert(Te), 0), w.flush();
              const Ge = w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE, 0);
              await qh(w, Ge, 4);
              try {
                w.bindBuffer(w.PIXEL_PACK_BUFFER, ge), w.getBufferSubData(w.PIXEL_PACK_BUFFER, 0, te);
              } finally {
                w.deleteBuffer(ge), w.deleteSync(Ge);
              }
              return te;
            }
          } finally {
            const fe = R !== null ? Ae.get(R).__webglFramebuffer : null;
            xe.bindFramebuffer(w.FRAMEBUFFER, fe);
          }
        }
      }, this.copyFramebufferToTexture = function(v, D = null, N = 0) {
        v.isTexture !== true && (bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."), D = arguments[0] || null, v = arguments[1]);
        const O = Math.pow(2, -N), I = Math.floor(v.image.width * O), te = Math.floor(v.image.height * O), re = D !== null ? D.x : 0, de = D !== null ? D.y : 0;
        Pe.setTexture2D(v, 0), w.copyTexSubImage2D(w.TEXTURE_2D, N, 0, 0, re, de, I, te), xe.unbindTexture();
      }, this.copyTextureToTexture = function(v, D, N = null, O = null, I = 0) {
        v.isTexture !== true && (bi("WebGLRenderer: copyTextureToTexture function signature has changed."), O = arguments[0] || null, v = arguments[1], D = arguments[2], I = arguments[3] || 0, N = null);
        let te, re, de, fe, Se, Te;
        N !== null ? (te = N.max.x - N.min.x, re = N.max.y - N.min.y, de = N.min.x, fe = N.min.y) : (te = v.image.width, re = v.image.height, de = 0, fe = 0), O !== null ? (Se = O.x, Te = O.y) : (Se = 0, Te = 0);
        const ge = Re.convert(D.format), Ge = Re.convert(D.type);
        Pe.setTexture2D(D, 0), w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL, D.flipY), w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha), w.pixelStorei(w.UNPACK_ALIGNMENT, D.unpackAlignment);
        const it = w.getParameter(w.UNPACK_ROW_LENGTH), st = w.getParameter(w.UNPACK_IMAGE_HEIGHT), Lt = w.getParameter(w.UNPACK_SKIP_PIXELS), We = w.getParameter(w.UNPACK_SKIP_ROWS), _e = w.getParameter(w.UNPACK_SKIP_IMAGES), xt = v.isCompressedTexture ? v.mipmaps[I] : v.image;
        w.pixelStorei(w.UNPACK_ROW_LENGTH, xt.width), w.pixelStorei(w.UNPACK_IMAGE_HEIGHT, xt.height), w.pixelStorei(w.UNPACK_SKIP_PIXELS, de), w.pixelStorei(w.UNPACK_SKIP_ROWS, fe), v.isDataTexture ? w.texSubImage2D(w.TEXTURE_2D, I, Se, Te, te, re, ge, Ge, xt.data) : v.isCompressedTexture ? w.compressedTexSubImage2D(w.TEXTURE_2D, I, Se, Te, xt.width, xt.height, ge, xt.data) : w.texSubImage2D(w.TEXTURE_2D, I, Se, Te, te, re, ge, Ge, xt), w.pixelStorei(w.UNPACK_ROW_LENGTH, it), w.pixelStorei(w.UNPACK_IMAGE_HEIGHT, st), w.pixelStorei(w.UNPACK_SKIP_PIXELS, Lt), w.pixelStorei(w.UNPACK_SKIP_ROWS, We), w.pixelStorei(w.UNPACK_SKIP_IMAGES, _e), I === 0 && D.generateMipmaps && w.generateMipmap(w.TEXTURE_2D), xe.unbindTexture();
      }, this.copyTextureToTexture3D = function(v, D, N = null, O = null, I = 0) {
        v.isTexture !== true && (bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."), N = arguments[0] || null, O = arguments[1] || null, v = arguments[2], D = arguments[3], I = arguments[4] || 0);
        let te, re, de, fe, Se, Te, ge, Ge, it;
        const st = v.isCompressedTexture ? v.mipmaps[I] : v.image;
        N !== null ? (te = N.max.x - N.min.x, re = N.max.y - N.min.y, de = N.max.z - N.min.z, fe = N.min.x, Se = N.min.y, Te = N.min.z) : (te = st.width, re = st.height, de = st.depth, fe = 0, Se = 0, Te = 0), O !== null ? (ge = O.x, Ge = O.y, it = O.z) : (ge = 0, Ge = 0, it = 0);
        const Lt = Re.convert(D.format), We = Re.convert(D.type);
        let _e;
        if (D.isData3DTexture) Pe.setTexture3D(D, 0), _e = w.TEXTURE_3D;
        else if (D.isDataArrayTexture || D.isCompressedArrayTexture) Pe.setTexture2DArray(D, 0), _e = w.TEXTURE_2D_ARRAY;
        else {
          console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
          return;
        }
        w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL, D.flipY), w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha), w.pixelStorei(w.UNPACK_ALIGNMENT, D.unpackAlignment);
        const xt = w.getParameter(w.UNPACK_ROW_LENGTH), Xe = w.getParameter(w.UNPACK_IMAGE_HEIGHT), Vt = w.getParameter(w.UNPACK_SKIP_PIXELS), ti = w.getParameter(w.UNPACK_SKIP_ROWS), Dt = w.getParameter(w.UNPACK_SKIP_IMAGES);
        w.pixelStorei(w.UNPACK_ROW_LENGTH, st.width), w.pixelStorei(w.UNPACK_IMAGE_HEIGHT, st.height), w.pixelStorei(w.UNPACK_SKIP_PIXELS, fe), w.pixelStorei(w.UNPACK_SKIP_ROWS, Se), w.pixelStorei(w.UNPACK_SKIP_IMAGES, Te), v.isDataTexture || v.isData3DTexture ? w.texSubImage3D(_e, I, ge, Ge, it, te, re, de, Lt, We, st.data) : D.isCompressedArrayTexture ? w.compressedTexSubImage3D(_e, I, ge, Ge, it, te, re, de, Lt, st.data) : w.texSubImage3D(_e, I, ge, Ge, it, te, re, de, Lt, We, st), w.pixelStorei(w.UNPACK_ROW_LENGTH, xt), w.pixelStorei(w.UNPACK_IMAGE_HEIGHT, Xe), w.pixelStorei(w.UNPACK_SKIP_PIXELS, Vt), w.pixelStorei(w.UNPACK_SKIP_ROWS, ti), w.pixelStorei(w.UNPACK_SKIP_IMAGES, Dt), I === 0 && D.generateMipmaps && w.generateMipmap(_e), xe.unbindTexture();
      }, this.initRenderTarget = function(v) {
        Ae.get(v).__webglFramebuffer === void 0 && Pe.setupRenderTarget(v);
      }, this.initTexture = function(v) {
        v.isCubeTexture ? Pe.setTextureCube(v, 0) : v.isData3DTexture ? Pe.setTexture3D(v, 0) : v.isDataArrayTexture || v.isCompressedArrayTexture ? Pe.setTexture2DArray(v, 0) : Pe.setTexture2D(v, 0), xe.unbindTexture();
      }, this.resetState = function() {
        U = 0, A = 0, R = null, xe.reset(), Ne.reset();
      }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }));
    }
    get coordinateSystem() {
      return gn;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(e) {
      this._outputColorSpace = e;
      const t = this.getContext();
      t.drawingBufferColorSpace = e === za ? "display-p3" : "srgb", t.unpackColorSpace = He.workingColorSpace === ir ? "display-p3" : "srgb";
    }
  }
  class ig extends tt {
    constructor() {
      super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new tn(), this.environmentIntensity = 1, this.environmentRotation = new tn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }));
    }
    copy(e, t) {
      return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
    }
  }
  class sg {
    constructor(e, t) {
      this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = Aa, this._updateRange = {
        offset: 0,
        count: -1
      }, this.updateRanges = [], this.version = 0, this.uuid = Kt();
    }
    onUploadCallback() {
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    get updateRange() {
      return bi("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), this._updateRange;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({
        start: e,
        count: t
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
    }
    copyAt(e, t, n) {
      e *= this.stride, n *= t.stride;
      for (let i = 0, r = this.stride; i < r; i++) this.array[e + i] = t.array[n + i];
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    clone(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Kt()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      const t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(t, this.stride);
      return n.setUsage(this.usage), n;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    toJSON(e) {
      return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Kt()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride
      };
    }
  }
  const Tt = new C();
  class Xa {
    constructor(e, t, n, i = false) {
      this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = i;
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(e) {
      this.data.needsUpdate = e;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.data.count; t < n; t++) Tt.fromBufferAttribute(this, t), Tt.applyMatrix4(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++) Tt.fromBufferAttribute(this, t), Tt.applyNormalMatrix(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++) Tt.fromBufferAttribute(this, t), Tt.transformDirection(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
      return this;
    }
    getComponent(e, t) {
      let n = this.array[e * this.data.stride + this.offset + t];
      return this.normalized && (n = qt(n, this.array)), n;
    }
    setComponent(e, t, n) {
      return this.normalized && (n = Ye(n, this.array)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
    }
    setX(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
    }
    setY(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
    }
    setZ(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
    }
    setW(e, t) {
      return this.normalized && (t = Ye(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
    }
    getX(e) {
      let t = this.data.array[e * this.data.stride + this.offset];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    getY(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 1];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    getZ(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 2];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    getW(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 3];
      return this.normalized && (t = qt(t, this.array)), t;
    }
    setXY(e, t, n) {
      return e = e * this.data.stride + this.offset, this.normalized && (t = Ye(t, this.array), n = Ye(n, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
    }
    setXYZ(e, t, n, i) {
      return e = e * this.data.stride + this.offset, this.normalized && (t = Ye(t, this.array), n = Ye(n, this.array), i = Ye(i, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this;
    }
    setXYZW(e, t, n, i, r) {
      return e = e * this.data.stride + this.offset, this.normalized && (t = Ye(t, this.array), n = Ye(n, this.array), i = Ye(i, this.array), r = Ye(r, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this.data.array[e + 3] = r, this;
    }
    clone(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        const t = [];
        for (let n = 0; n < this.count; n++) {
          const i = n * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[i + r]);
        }
        return new yt(new this.array.constructor(t), this.itemSize, this.normalized);
      } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new Xa(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
    }
    toJSON(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        const t = [];
        for (let n = 0; n < this.count; n++) {
          const i = n * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[i + r]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: t,
          normalized: this.normalized
        };
      } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
        isInterleavedBufferAttribute: true,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
    }
  }
  const cc = new C(), lc = new Je(), hc = new Je(), rg = new C(), uc = new Le(), Ds = new C(), Br = new nn(), dc = new Le(), kr = new os();
  class ag extends pt {
    constructor(e, t) {
      super(e, t), this.isSkinnedMesh = true, this.type = "SkinnedMesh", this.bindMode = uo, this.bindMatrix = new Le(), this.bindMatrixInverse = new Le(), this.boundingBox = null, this.boundingSphere = null;
    }
    computeBoundingBox() {
      const e = this.geometry;
      this.boundingBox === null && (this.boundingBox = new Mn()), this.boundingBox.makeEmpty();
      const t = e.getAttribute("position");
      for (let n = 0; n < t.count; n++) this.getVertexPosition(n, Ds), this.boundingBox.expandByPoint(Ds);
    }
    computeBoundingSphere() {
      const e = this.geometry;
      this.boundingSphere === null && (this.boundingSphere = new nn()), this.boundingSphere.makeEmpty();
      const t = e.getAttribute("position");
      for (let n = 0; n < t.count; n++) this.getVertexPosition(n, Ds), this.boundingSphere.expandByPoint(Ds);
    }
    copy(e, t) {
      return super.copy(e, t), this.bindMode = e.bindMode, this.bindMatrix.copy(e.bindMatrix), this.bindMatrixInverse.copy(e.bindMatrixInverse), this.skeleton = e.skeleton, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
    }
    raycast(e, t) {
      const n = this.material, i = this.matrixWorld;
      n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Br.copy(this.boundingSphere), Br.applyMatrix4(i), e.ray.intersectsSphere(Br) !== false && (dc.copy(i).invert(), kr.copy(e.ray).applyMatrix4(dc), !(this.boundingBox !== null && kr.intersectsBox(this.boundingBox) === false) && this._computeIntersections(e, t, kr)));
    }
    getVertexPosition(e, t) {
      return super.getVertexPosition(e, t), this.applyBoneTransform(e, t), t;
    }
    bind(e, t) {
      this.skeleton = e, t === void 0 && (this.updateMatrixWorld(true), this.skeleton.calculateInverses(), t = this.matrixWorld), this.bindMatrix.copy(t), this.bindMatrixInverse.copy(t).invert();
    }
    pose() {
      this.skeleton.pose();
    }
    normalizeSkinWeights() {
      const e = new Je(), t = this.geometry.attributes.skinWeight;
      for (let n = 0, i = t.count; n < i; n++) {
        e.fromBufferAttribute(t, n);
        const r = 1 / e.manhattanLength();
        r !== 1 / 0 ? e.multiplyScalar(r) : e.set(1, 0, 0, 0), t.setXYZW(n, e.x, e.y, e.z, e.w);
      }
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e), this.bindMode === uo ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === gh ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
    }
    applyBoneTransform(e, t) {
      const n = this.skeleton, i = this.geometry;
      lc.fromBufferAttribute(i.attributes.skinIndex, e), hc.fromBufferAttribute(i.attributes.skinWeight, e), cc.copy(t).applyMatrix4(this.bindMatrix), t.set(0, 0, 0);
      for (let r = 0; r < 4; r++) {
        const a = hc.getComponent(r);
        if (a !== 0) {
          const o = lc.getComponent(r);
          uc.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), t.addScaledVector(rg.copy(cc).applyMatrix4(uc), a);
        }
      }
      return t.applyMatrix4(this.bindMatrixInverse);
    }
  }
  class gl extends tt {
    constructor() {
      super(), this.isBone = true, this.type = "Bone";
    }
  }
  class _l extends mt {
    constructor(e = null, t = 1, n = 1, i, r, a, o, c, l = wt, h = wt, u, d) {
      super(null, a, o, c, l, h, i, r, u, d), this.isDataTexture = true, this.image = {
        data: e,
        width: t,
        height: n
      }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
  }
  const fc = new Le(), og = new Le();
  class qa {
    constructor(e = [], t = []) {
      this.uuid = Kt(), this.bones = e.slice(0), this.boneInverses = t, this.boneMatrices = null, this.boneTexture = null, this.init();
    }
    init() {
      const e = this.bones, t = this.boneInverses;
      if (this.boneMatrices = new Float32Array(e.length * 16), t.length === 0) this.calculateInverses();
      else if (e.length !== t.length) {
        console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
        for (let n = 0, i = this.bones.length; n < i; n++) this.boneInverses.push(new Le());
      }
    }
    calculateInverses() {
      this.boneInverses.length = 0;
      for (let e = 0, t = this.bones.length; e < t; e++) {
        const n = new Le();
        this.bones[e] && n.copy(this.bones[e].matrixWorld).invert(), this.boneInverses.push(n);
      }
    }
    pose() {
      for (let e = 0, t = this.bones.length; e < t; e++) {
        const n = this.bones[e];
        n && n.matrixWorld.copy(this.boneInverses[e]).invert();
      }
      for (let e = 0, t = this.bones.length; e < t; e++) {
        const n = this.bones[e];
        n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale));
      }
    }
    update() {
      const e = this.bones, t = this.boneInverses, n = this.boneMatrices, i = this.boneTexture;
      for (let r = 0, a = e.length; r < a; r++) {
        const o = e[r] ? e[r].matrixWorld : og;
        fc.multiplyMatrices(o, t[r]), fc.toArray(n, r * 16);
      }
      i !== null && (i.needsUpdate = true);
    }
    clone() {
      return new qa(this.bones, this.boneInverses);
    }
    computeBoneTexture() {
      let e = Math.sqrt(this.bones.length * 4);
      e = Math.ceil(e / 4) * 4, e = Math.max(e, 4);
      const t = new Float32Array(e * e * 4);
      t.set(this.boneMatrices);
      const n = new _l(t, e, e, kt, Yt);
      return n.needsUpdate = true, this.boneMatrices = t, this.boneTexture = n, this;
    }
    getBoneByName(e) {
      for (let t = 0, n = this.bones.length; t < n; t++) {
        const i = this.bones[t];
        if (i.name === e) return i;
      }
    }
    dispose() {
      this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
    }
    fromJSON(e, t) {
      this.uuid = e.uuid;
      for (let n = 0, i = e.bones.length; n < i; n++) {
        const r = e.bones[n];
        let a = t[r];
        a === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), a = new gl()), this.bones.push(a), this.boneInverses.push(new Le().fromArray(e.boneInverses[n]));
      }
      return this.init(), this;
    }
    toJSON() {
      const e = {
        metadata: {
          version: 4.6,
          type: "Skeleton",
          generator: "Skeleton.toJSON"
        },
        bones: [],
        boneInverses: []
      };
      e.uuid = this.uuid;
      const t = this.bones, n = this.boneInverses;
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        e.bones.push(a.uuid);
        const o = n[i];
        e.boneInverses.push(o.toArray());
      }
      return e;
    }
  }
  class Ra extends yt {
    constructor(e, t, n, i = 1) {
      super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = i;
    }
    copy(e) {
      return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
    }
    toJSON() {
      const e = super.toJSON();
      return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
    }
  }
  const vi = new Le(), pc = new Le(), Is = [], mc = new Mn(), cg = new Le(), qi = new pt(), Yi = new nn();
  class lg extends pt {
    constructor(e, t, n) {
      super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new Ra(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
      for (let i = 0; i < n; i++) this.setMatrixAt(i, cg);
    }
    computeBoundingBox() {
      const e = this.geometry, t = this.count;
      this.boundingBox === null && (this.boundingBox = new Mn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
      for (let n = 0; n < t; n++) this.getMatrixAt(n, vi), mc.copy(e.boundingBox).applyMatrix4(vi), this.boundingBox.union(mc);
    }
    computeBoundingSphere() {
      const e = this.geometry, t = this.count;
      this.boundingSphere === null && (this.boundingSphere = new nn()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
      for (let n = 0; n < t; n++) this.getMatrixAt(n, vi), Yi.copy(e.boundingSphere).applyMatrix4(vi), this.boundingSphere.union(Yi);
    }
    copy(e, t) {
      return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
    }
    getColorAt(e, t) {
      t.fromArray(this.instanceColor.array, e * 3);
    }
    getMatrixAt(e, t) {
      t.fromArray(this.instanceMatrix.array, e * 16);
    }
    getMorphAt(e, t) {
      const n = t.morphTargetInfluences, i = this.morphTexture.source.data.data, r = n.length + 1, a = e * r + 1;
      for (let o = 0; o < n.length; o++) n[o] = i[a + o];
    }
    raycast(e, t) {
      const n = this.matrixWorld, i = this.count;
      if (qi.geometry = this.geometry, qi.material = this.material, qi.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Yi.copy(this.boundingSphere), Yi.applyMatrix4(n), e.ray.intersectsSphere(Yi) !== false)) for (let r = 0; r < i; r++) {
        this.getMatrixAt(r, vi), pc.multiplyMatrices(n, vi), qi.matrixWorld = pc, qi.raycast(e, Is);
        for (let a = 0, o = Is.length; a < o; a++) {
          const c = Is[a];
          c.instanceId = r, c.object = this, t.push(c);
        }
        Is.length = 0;
      }
    }
    setColorAt(e, t) {
      this.instanceColor === null && (this.instanceColor = new Ra(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3);
    }
    setMatrixAt(e, t) {
      t.toArray(this.instanceMatrix.array, e * 16);
    }
    setMorphAt(e, t) {
      const n = t.morphTargetInfluences, i = n.length + 1;
      this.morphTexture === null && (this.morphTexture = new _l(new Float32Array(i * this.count), i, this.count, Oa, Yt));
      const r = this.morphTexture.source.data.data;
      let a = 0;
      for (let l = 0; l < n.length; l++) a += n[l];
      const o = this.geometry.morphTargetsRelative ? 1 : 1 - a, c = i * e;
      r[c] = o, r.set(n, c + 1);
    }
    updateMorphTargets() {
    }
    dispose() {
      return this.dispatchEvent({
        type: "dispose"
      }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
    }
  }
  class xl extends en {
    constructor(e) {
      super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new we(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
    }
  }
  const Qs = new C(), er = new C(), gc = new Le(), Ki = new os(), Us = new nn(), zr = new C(), _c = new C();
  class Ya extends tt {
    constructor(e = new Ht(), t = new xl()) {
      super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    computeLineDistances() {
      const e = this.geometry;
      if (e.index === null) {
        const t = e.attributes.position, n = [
          0
        ];
        for (let i = 1, r = t.count; i < r; i++) Qs.fromBufferAttribute(t, i - 1), er.fromBufferAttribute(t, i), n[i] = n[i - 1], n[i] += Qs.distanceTo(er);
        e.setAttribute("lineDistance", new zt(n, 1));
      } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
    raycast(e, t) {
      const n = this.geometry, i = this.matrixWorld, r = e.params.Line.threshold, a = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), Us.copy(n.boundingSphere), Us.applyMatrix4(i), Us.radius += r, e.ray.intersectsSphere(Us) === false) return;
      gc.copy(i).invert(), Ki.copy(e.ray).applyMatrix4(gc);
      const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
      if (h !== null) {
        const f = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
        for (let _ = f, m = g - 1; _ < m; _ += l) {
          const p = h.getX(_), E = h.getX(_ + 1), y = Ns(this, e, Ki, c, p, E);
          y && t.push(y);
        }
        if (this.isLineLoop) {
          const _ = h.getX(g - 1), m = h.getX(f), p = Ns(this, e, Ki, c, _, m);
          p && t.push(p);
        }
      } else {
        const f = Math.max(0, a.start), g = Math.min(d.count, a.start + a.count);
        for (let _ = f, m = g - 1; _ < m; _ += l) {
          const p = Ns(this, e, Ki, c, _, _ + 1);
          p && t.push(p);
        }
        if (this.isLineLoop) {
          const _ = Ns(this, e, Ki, c, g - 1, f);
          _ && t.push(_);
        }
      }
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes, n = Object.keys(t);
      if (n.length > 0) {
        const i = t[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = i.length; r < a; r++) {
            const o = i[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
          }
        }
      }
    }
  }
  function Ns(s, e, t, n, i, r) {
    const a = s.geometry.attributes.position;
    if (Qs.fromBufferAttribute(a, i), er.fromBufferAttribute(a, r), t.distanceSqToSegment(Qs, er, zr, _c) > n) return;
    zr.applyMatrix4(s.matrixWorld);
    const c = e.ray.origin.distanceTo(zr);
    if (!(c < e.near || c > e.far)) return {
      distance: c,
      point: _c.clone().applyMatrix4(s.matrixWorld),
      index: i,
      face: null,
      faceIndex: null,
      object: s
    };
  }
  const xc = new C(), vc = new C();
  class hg extends Ya {
    constructor(e, t) {
      super(e, t), this.isLineSegments = true, this.type = "LineSegments";
    }
    computeLineDistances() {
      const e = this.geometry;
      if (e.index === null) {
        const t = e.attributes.position, n = [];
        for (let i = 0, r = t.count; i < r; i += 2) xc.fromBufferAttribute(t, i), vc.fromBufferAttribute(t, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + xc.distanceTo(vc);
        e.setAttribute("lineDistance", new zt(n, 1));
      } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
  }
  class ug extends Ya {
    constructor(e, t) {
      super(e, t), this.isLineLoop = true, this.type = "LineLoop";
    }
  }
  class vl extends en {
    constructor(e) {
      super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new we(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
    }
  }
  const Mc = new Le(), Ca = new os(), Os = new nn(), Fs = new C();
  class dg extends tt {
    constructor(e = new Ht(), t = new vl()) {
      super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    raycast(e, t) {
      const n = this.geometry, i = this.matrixWorld, r = e.params.Points.threshold, a = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), Os.copy(n.boundingSphere), Os.applyMatrix4(i), Os.radius += r, e.ray.intersectsSphere(Os) === false) return;
      Mc.copy(i).invert(), Ca.copy(e.ray).applyMatrix4(Mc);
      const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = n.index, u = n.attributes.position;
      if (l !== null) {
        const d = Math.max(0, a.start), f = Math.min(l.count, a.start + a.count);
        for (let g = d, _ = f; g < _; g++) {
          const m = l.getX(g);
          Fs.fromBufferAttribute(u, m), yc(Fs, m, c, i, e, t, this);
        }
      } else {
        const d = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
        for (let g = d, _ = f; g < _; g++) Fs.fromBufferAttribute(u, g), yc(Fs, g, c, i, e, t, this);
      }
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes, n = Object.keys(t);
      if (n.length > 0) {
        const i = t[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = i.length; r < a; r++) {
            const o = i[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
          }
        }
      }
    }
  }
  function yc(s, e, t, n, i, r, a) {
    const o = Ca.distanceSqToPoint(s);
    if (o < t) {
      const c = new C();
      Ca.closestPointToPoint(s, c), c.applyMatrix4(n);
      const l = i.ray.origin.distanceTo(c);
      if (l < i.near || l > i.far) return;
      r.push({
        distance: l,
        distanceToRay: Math.sqrt(o),
        point: c,
        index: e,
        face: null,
        object: a
      });
    }
  }
  class Ka extends Ht {
    constructor(e = 1, t = 32, n = 16, i = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = {
        radius: e,
        widthSegments: t,
        heightSegments: n,
        phiStart: i,
        phiLength: r,
        thetaStart: a,
        thetaLength: o
      }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
      const c = Math.min(a + o, Math.PI);
      let l = 0;
      const h = [], u = new C(), d = new C(), f = [], g = [], _ = [], m = [];
      for (let p = 0; p <= n; p++) {
        const E = [], y = p / n;
        let T = 0;
        p === 0 && a === 0 ? T = 0.5 / t : p === n && c === Math.PI && (T = -0.5 / t);
        for (let U = 0; U <= t; U++) {
          const A = U / t;
          u.x = -e * Math.cos(i + A * r) * Math.sin(a + y * o), u.y = e * Math.cos(a + y * o), u.z = e * Math.sin(i + A * r) * Math.sin(a + y * o), g.push(u.x, u.y, u.z), d.copy(u).normalize(), _.push(d.x, d.y, d.z), m.push(A + T, 1 - y), E.push(l++);
        }
        h.push(E);
      }
      for (let p = 0; p < n; p++) for (let E = 0; E < t; E++) {
        const y = h[p][E + 1], T = h[p][E], U = h[p + 1][E], A = h[p + 1][E + 1];
        (p !== 0 || a > 0) && f.push(y, T, A), (p !== n - 1 || c < Math.PI) && f.push(T, U, A);
      }
      this.setIndex(f), this.setAttribute("position", new zt(g, 3)), this.setAttribute("normal", new zt(_, 3)), this.setAttribute("uv", new zt(m, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new Ka(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
    }
  }
  class Dn extends en {
    constructor(e) {
      super(), this.isMeshStandardMaterial = true, this.defines = {
        STANDARD: ""
      }, this.type = "MeshStandardMaterial", this.color = new we(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new we(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = $c, this.normalScale = new Me(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new tn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.defines = {
        STANDARD: ""
      }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
    }
  }
  class sn extends Dn {
    constructor(e) {
      super(), this.isMeshPhysicalMaterial = true, this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new Me(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
        get: function() {
          return Mt(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
        },
        set: function(t) {
          this.ior = (1 + 0.4 * t) / (1 - 0.4 * t);
        }
      }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [
        100,
        400
      ], this.iridescenceThicknessMap = null, this.sheenColor = new we(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new we(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new we(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
    }
    get anisotropy() {
      return this._anisotropy;
    }
    set anisotropy(e) {
      this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
    }
    get clearcoat() {
      return this._clearcoat;
    }
    set clearcoat(e) {
      this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
    }
    get iridescence() {
      return this._iridescence;
    }
    set iridescence(e) {
      this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
    }
    get dispersion() {
      return this._dispersion;
    }
    set dispersion(e) {
      this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
    }
    get sheen() {
      return this._sheen;
    }
    set sheen(e) {
      this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
    }
    get transmission() {
      return this._transmission;
    }
    set transmission(e) {
      this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
    }
    copy(e) {
      return super.copy(e), this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessRange = [
        ...e.iridescenceThicknessRange
      ], this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
    }
  }
  function Bs(s, e, t) {
    return !s || !t && s.constructor === e ? s : typeof e.BYTES_PER_ELEMENT == "number" ? new e(s) : Array.prototype.slice.call(s);
  }
  function fg(s) {
    return ArrayBuffer.isView(s) && !(s instanceof DataView);
  }
  function pg(s) {
    function e(i, r) {
      return s[i] - s[r];
    }
    const t = s.length, n = new Array(t);
    for (let i = 0; i !== t; ++i) n[i] = i;
    return n.sort(e), n;
  }
  function Sc(s, e, t) {
    const n = s.length, i = new s.constructor(n);
    for (let r = 0, a = 0; a !== n; ++r) {
      const o = t[r] * e;
      for (let c = 0; c !== e; ++c) i[a++] = s[o + c];
    }
    return i;
  }
  function Ml(s, e, t, n) {
    let i = 1, r = s[0];
    for (; r !== void 0 && r[n] === void 0; ) r = s[i++];
    if (r === void 0) return;
    let a = r[n];
    if (a !== void 0) if (Array.isArray(a)) do
      a = r[n], a !== void 0 && (e.push(r.time), t.push.apply(t, a)), r = s[i++];
    while (r !== void 0);
    else if (a.toArray !== void 0) do
      a = r[n], a !== void 0 && (e.push(r.time), a.toArray(t, t.length)), r = s[i++];
    while (r !== void 0);
    else do
      a = r[n], a !== void 0 && (e.push(r.time), t.push(a)), r = s[i++];
    while (r !== void 0);
  }
  class cs {
    constructor(e, t, n, i) {
      this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(e) {
      const t = this.parameterPositions;
      let n = this._cachedIndex, i = t[n], r = t[n - 1];
      n: {
        e: {
          let a;
          t: {
            i: if (!(e < i)) {
              for (let o = n + 2; ; ) {
                if (i === void 0) {
                  if (e < r) break i;
                  return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
                }
                if (n === o) break;
                if (r = i, i = t[++n], e < i) break e;
              }
              a = t.length;
              break t;
            }
            if (!(e >= r)) {
              const o = t[1];
              e < o && (n = 2, r = o);
              for (let c = n - 2; ; ) {
                if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (n === c) break;
                if (i = r, r = t[--n - 1], e >= r) break e;
              }
              a = n, n = 0;
              break t;
            }
            break n;
          }
          for (; n < a; ) {
            const o = n + a >>> 1;
            e < t[o] ? a = o : n = o + 1;
          }
          if (i = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (i === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
        }
        this._cachedIndex = n, this.intervalChanged_(n, r, i);
      }
      return this.interpolate_(n, r, e, i);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      const t = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = e * i;
      for (let a = 0; a !== i; ++a) t[a] = n[r + a];
      return t;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {
    }
  }
  class mg extends cs {
    constructor(e, t, n, i) {
      super(e, t, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
        endingStart: fo,
        endingEnd: fo
      };
    }
    intervalChanged_(e, t, n) {
      const i = this.parameterPositions;
      let r = e - 2, a = e + 1, o = i[r], c = i[a];
      if (o === void 0) switch (this.getSettings_().endingStart) {
        case po:
          r = e, o = 2 * t - n;
          break;
        case mo:
          r = i.length - 2, o = t + i[r] - i[r + 1];
          break;
        default:
          r = e, o = n;
      }
      if (c === void 0) switch (this.getSettings_().endingEnd) {
        case po:
          a = e, c = 2 * n - t;
          break;
        case mo:
          a = 1, c = n + i[1] - i[0];
          break;
        default:
          a = e - 1, c = t;
      }
      const l = (n - t) * 0.5, h = this.valueSize;
      this._weightPrev = l / (t - o), this._weightNext = l / (c - n), this._offsetPrev = r * h, this._offsetNext = a * h;
    }
    interpolate_(e, t, n, i) {
      const r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = e * o, l = c - o, h = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, g = (n - t) / (i - t), _ = g * g, m = _ * g, p = -d * m + 2 * d * _ - d * g, E = (1 + d) * m + (-1.5 - 2 * d) * _ + (-0.5 + d) * g + 1, y = (-1 - f) * m + (1.5 + f) * _ + 0.5 * g, T = f * m - f * _;
      for (let U = 0; U !== o; ++U) r[U] = p * a[h + U] + E * a[l + U] + y * a[c + U] + T * a[u + U];
      return r;
    }
  }
  class gg extends cs {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    interpolate_(e, t, n, i) {
      const r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = e * o, l = c - o, h = (n - t) / (i - t), u = 1 - h;
      for (let d = 0; d !== o; ++d) r[d] = a[l + d] * u + a[c + d] * h;
      return r;
    }
  }
  class _g extends cs {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  }
  class rn {
    constructor(e, t, n, i) {
      if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
      this.name = e, this.times = Bs(t, this.TimeBufferType), this.values = Bs(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
    }
    static toJSON(e) {
      const t = e.constructor;
      let n;
      if (t.toJSON !== this.toJSON) n = t.toJSON(e);
      else {
        n = {
          name: e.name,
          times: Bs(e.times, Array),
          values: Bs(e.values, Array)
        };
        const i = e.getInterpolation();
        i !== e.DefaultInterpolation && (n.interpolation = i);
      }
      return n.type = e.ValueTypeName, n;
    }
    InterpolantFactoryMethodDiscrete(e) {
      return new _g(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodLinear(e) {
      return new gg(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodSmooth(e) {
      return new mg(this.times, this.values, this.getValueSize(), e);
    }
    setInterpolation(e) {
      let t;
      switch (e) {
        case is:
          t = this.InterpolantFactoryMethodDiscrete;
          break;
        case ss:
          t = this.InterpolantFactoryMethodLinear;
          break;
        case dr:
          t = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (t === void 0) {
        const n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(n);
        return console.warn("THREE.KeyframeTrack:", n), this;
      }
      return this.createInterpolant = t, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return is;
        case this.InterpolantFactoryMethodLinear:
          return ss;
        case this.InterpolantFactoryMethodSmooth:
          return dr;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(e) {
      if (e !== 0) {
        const t = this.times;
        for (let n = 0, i = t.length; n !== i; ++n) t[n] += e;
      }
      return this;
    }
    scale(e) {
      if (e !== 1) {
        const t = this.times;
        for (let n = 0, i = t.length; n !== i; ++n) t[n] *= e;
      }
      return this;
    }
    trim(e, t) {
      const n = this.times, i = n.length;
      let r = 0, a = i - 1;
      for (; r !== i && n[r] < e; ) ++r;
      for (; a !== -1 && n[a] > t; ) --a;
      if (++a, r !== 0 || a !== i) {
        r >= a && (a = Math.max(a, 1), r = a - 1);
        const o = this.getValueSize();
        this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
      }
      return this;
    }
    validate() {
      let e = true;
      const t = this.getValueSize();
      t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
      const n = this.times, i = this.values, r = n.length;
      r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = false);
      let a = null;
      for (let o = 0; o !== r; o++) {
        const c = n[o];
        if (typeof c == "number" && isNaN(c)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, c), e = false;
          break;
        }
        if (a !== null && a > c) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, o, c, a), e = false;
          break;
        }
        a = c;
      }
      if (i !== void 0 && fg(i)) for (let o = 0, c = i.length; o !== c; ++o) {
        const l = i[o];
        if (isNaN(l)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, l), e = false;
          break;
        }
      }
      return e;
    }
    optimize() {
      const e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === dr, r = e.length - 1;
      let a = 1;
      for (let o = 1; o < r; ++o) {
        let c = false;
        const l = e[o], h = e[o + 1];
        if (l !== h && (o !== 1 || l !== e[0])) if (i) c = true;
        else {
          const u = o * n, d = u - n, f = u + n;
          for (let g = 0; g !== n; ++g) {
            const _ = t[u + g];
            if (_ !== t[d + g] || _ !== t[f + g]) {
              c = true;
              break;
            }
          }
        }
        if (c) {
          if (o !== a) {
            e[a] = e[o];
            const u = o * n, d = a * n;
            for (let f = 0; f !== n; ++f) t[d + f] = t[u + f];
          }
          ++a;
        }
      }
      if (r > 0) {
        e[a] = e[r];
        for (let o = r * n, c = a * n, l = 0; l !== n; ++l) t[c + l] = t[o + l];
        ++a;
      }
      return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * n)) : (this.times = e, this.values = t), this;
    }
    clone() {
      const e = this.times.slice(), t = this.values.slice(), n = this.constructor, i = new n(this.name, e, t);
      return i.createInterpolant = this.createInterpolant, i;
    }
  }
  rn.prototype.TimeBufferType = Float32Array;
  rn.prototype.ValueBufferType = Float32Array;
  rn.prototype.DefaultInterpolation = ss;
  class ki extends rn {
    constructor(e, t, n) {
      super(e, t, n);
    }
  }
  ki.prototype.ValueTypeName = "bool";
  ki.prototype.ValueBufferType = Array;
  ki.prototype.DefaultInterpolation = is;
  ki.prototype.InterpolantFactoryMethodLinear = void 0;
  ki.prototype.InterpolantFactoryMethodSmooth = void 0;
  class yl extends rn {
  }
  yl.prototype.ValueTypeName = "color";
  class Ni extends rn {
  }
  Ni.prototype.ValueTypeName = "number";
  class xg extends cs {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    interpolate_(e, t, n, i) {
      const r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = (n - t) / (i - t);
      let l = e * o;
      for (let h = l + o; l !== h; l += 4) Pt.slerpFlat(r, 0, a, l - o, a, l, c);
      return r;
    }
  }
  class Oi extends rn {
    InterpolantFactoryMethodLinear(e) {
      return new xg(this.times, this.values, this.getValueSize(), e);
    }
  }
  Oi.prototype.ValueTypeName = "quaternion";
  Oi.prototype.InterpolantFactoryMethodSmooth = void 0;
  class zi extends rn {
    constructor(e, t, n) {
      super(e, t, n);
    }
  }
  zi.prototype.ValueTypeName = "string";
  zi.prototype.ValueBufferType = Array;
  zi.prototype.DefaultInterpolation = is;
  zi.prototype.InterpolantFactoryMethodLinear = void 0;
  zi.prototype.InterpolantFactoryMethodSmooth = void 0;
  class Fi extends rn {
  }
  Fi.prototype.ValueTypeName = "vector";
  class vg {
    constructor(e = "", t = -1, n = [], i = _h) {
      this.name = e, this.tracks = n, this.duration = t, this.blendMode = i, this.uuid = Kt(), this.duration < 0 && this.resetDuration();
    }
    static parse(e) {
      const t = [], n = e.tracks, i = 1 / (e.fps || 1);
      for (let a = 0, o = n.length; a !== o; ++a) t.push(yg(n[a]).scale(i));
      const r = new this(e.name, e.duration, t, e.blendMode);
      return r.uuid = e.uuid, r;
    }
    static toJSON(e) {
      const t = [], n = e.tracks, i = {
        name: e.name,
        duration: e.duration,
        tracks: t,
        uuid: e.uuid,
        blendMode: e.blendMode
      };
      for (let r = 0, a = n.length; r !== a; ++r) t.push(rn.toJSON(n[r]));
      return i;
    }
    static CreateFromMorphTargetSequence(e, t, n, i) {
      const r = t.length, a = [];
      for (let o = 0; o < r; o++) {
        let c = [], l = [];
        c.push((o + r - 1) % r, o, (o + 1) % r), l.push(0, 1, 0);
        const h = pg(c);
        c = Sc(c, 1, h), l = Sc(l, 1, h), !i && c[0] === 0 && (c.push(r), l.push(l[0])), a.push(new Ni(".morphTargetInfluences[" + t[o].name + "]", c, l).scale(1 / n));
      }
      return new this(e, -1, a);
    }
    static findByName(e, t) {
      let n = e;
      if (!Array.isArray(e)) {
        const i = e;
        n = i.geometry && i.geometry.animations || i.animations;
      }
      for (let i = 0; i < n.length; i++) if (n[i].name === t) return n[i];
      return null;
    }
    static CreateClipsFromMorphTargetSequences(e, t, n) {
      const i = {}, r = /^([\w-]*?)([\d]+)$/;
      for (let o = 0, c = e.length; o < c; o++) {
        const l = e[o], h = l.name.match(r);
        if (h && h.length > 1) {
          const u = h[1];
          let d = i[u];
          d || (i[u] = d = []), d.push(l);
        }
      }
      const a = [];
      for (const o in i) a.push(this.CreateFromMorphTargetSequence(o, i[o], t, n));
      return a;
    }
    static parseAnimation(e, t) {
      if (!e) return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
      const n = function(u, d, f, g, _) {
        if (f.length !== 0) {
          const m = [], p = [];
          Ml(f, m, p, g), m.length !== 0 && _.push(new u(d, m, p));
        }
      }, i = [], r = e.name || "default", a = e.fps || 30, o = e.blendMode;
      let c = e.length || -1;
      const l = e.hierarchy || [];
      for (let u = 0; u < l.length; u++) {
        const d = l[u].keys;
        if (!(!d || d.length === 0)) if (d[0].morphTargets) {
          const f = {};
          let g;
          for (g = 0; g < d.length; g++) if (d[g].morphTargets) for (let _ = 0; _ < d[g].morphTargets.length; _++) f[d[g].morphTargets[_]] = -1;
          for (const _ in f) {
            const m = [], p = [];
            for (let E = 0; E !== d[g].morphTargets.length; ++E) {
              const y = d[g];
              m.push(y.time), p.push(y.morphTarget === _ ? 1 : 0);
            }
            i.push(new Ni(".morphTargetInfluence[" + _ + "]", m, p));
          }
          c = f.length * a;
        } else {
          const f = ".bones[" + t[u].name + "]";
          n(Fi, f + ".position", d, "pos", i), n(Oi, f + ".quaternion", d, "rot", i), n(Fi, f + ".scale", d, "scl", i);
        }
      }
      return i.length === 0 ? null : new this(r, c, i, o);
    }
    resetDuration() {
      const e = this.tracks;
      let t = 0;
      for (let n = 0, i = e.length; n !== i; ++n) {
        const r = this.tracks[n];
        t = Math.max(t, r.times[r.times.length - 1]);
      }
      return this.duration = t, this;
    }
    trim() {
      for (let e = 0; e < this.tracks.length; e++) this.tracks[e].trim(0, this.duration);
      return this;
    }
    validate() {
      let e = true;
      for (let t = 0; t < this.tracks.length; t++) e = e && this.tracks[t].validate();
      return e;
    }
    optimize() {
      for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
      return this;
    }
    clone() {
      const e = [];
      for (let t = 0; t < this.tracks.length; t++) e.push(this.tracks[t].clone());
      return new this.constructor(this.name, this.duration, e, this.blendMode);
    }
    toJSON() {
      return this.constructor.toJSON(this);
    }
  }
  function Mg(s) {
    switch (s.toLowerCase()) {
      case "scalar":
      case "double":
      case "float":
      case "number":
      case "integer":
        return Ni;
      case "vector":
      case "vector2":
      case "vector3":
      case "vector4":
        return Fi;
      case "color":
        return yl;
      case "quaternion":
        return Oi;
      case "bool":
      case "boolean":
        return ki;
      case "string":
        return zi;
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + s);
  }
  function yg(s) {
    if (s.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
    const e = Mg(s.type);
    if (s.times === void 0) {
      const t = [], n = [];
      Ml(s.keys, t, n, "value"), s.times = t, s.values = n;
    }
    return e.parse !== void 0 ? e.parse(s) : new e(s.name, s.times, s.values, s.interpolation);
  }
  const In = {
    enabled: false,
    files: {},
    add: function(s, e) {
      this.enabled !== false && (this.files[s] = e);
    },
    get: function(s) {
      if (this.enabled !== false) return this.files[s];
    },
    remove: function(s) {
      delete this.files[s];
    },
    clear: function() {
      this.files = {};
    }
  };
  class Sg {
    constructor(e, t, n) {
      const i = this;
      let r = false, a = 0, o = 0, c;
      const l = [];
      this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.itemStart = function(h) {
        o++, r === false && i.onStart !== void 0 && i.onStart(h, a, o), r = true;
      }, this.itemEnd = function(h) {
        a++, i.onProgress !== void 0 && i.onProgress(h, a, o), a === o && (r = false, i.onLoad !== void 0 && i.onLoad());
      }, this.itemError = function(h) {
        i.onError !== void 0 && i.onError(h);
      }, this.resolveURL = function(h) {
        return c ? c(h) : h;
      }, this.setURLModifier = function(h) {
        return c = h, this;
      }, this.addHandler = function(h, u) {
        return l.push(h, u), this;
      }, this.removeHandler = function(h) {
        const u = l.indexOf(h);
        return u !== -1 && l.splice(u, 2), this;
      }, this.getHandler = function(h) {
        for (let u = 0, d = l.length; u < d; u += 2) {
          const f = l[u], g = l[u + 1];
          if (f.global && (f.lastIndex = 0), f.test(h)) return g;
        }
        return null;
      };
    }
  }
  const Eg = new Sg();
  class ei {
    constructor(e) {
      this.manager = e !== void 0 ? e : Eg, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {
    }
    loadAsync(e, t) {
      const n = this;
      return new Promise(function(i, r) {
        n.load(e, i, t, r);
      });
    }
    parse() {
    }
    setCrossOrigin(e) {
      return this.crossOrigin = e, this;
    }
    setWithCredentials(e) {
      return this.withCredentials = e, this;
    }
    setPath(e) {
      return this.path = e, this;
    }
    setResourcePath(e) {
      return this.resourcePath = e, this;
    }
    setRequestHeader(e) {
      return this.requestHeader = e, this;
    }
  }
  ei.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  const dn = {};
  class Tg extends Error {
    constructor(e, t) {
      super(e), this.response = t;
    }
  }
  class tr extends ei {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
      const r = In.get(e);
      if (r !== void 0) return this.manager.itemStart(e), setTimeout(() => {
        t && t(r), this.manager.itemEnd(e);
      }, 0), r;
      if (dn[e] !== void 0) {
        dn[e].push({
          onLoad: t,
          onProgress: n,
          onError: i
        });
        return;
      }
      dn[e] = [], dn[e].push({
        onLoad: t,
        onProgress: n,
        onError: i
      });
      const a = new Request(e, {
        headers: new Headers(this.requestHeader),
        credentials: this.withCredentials ? "include" : "same-origin"
      }), o = this.mimeType, c = this.responseType;
      fetch(a).then((l) => {
        if (l.status === 200 || l.status === 0) {
          if (l.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || l.body === void 0 || l.body.getReader === void 0) return l;
          const h = dn[e], u = l.body.getReader(), d = l.headers.get("X-File-Size") || l.headers.get("Content-Length"), f = d ? parseInt(d) : 0, g = f !== 0;
          let _ = 0;
          const m = new ReadableStream({
            start(p) {
              E();
              function E() {
                u.read().then(({ done: y, value: T }) => {
                  if (y) p.close();
                  else {
                    _ += T.byteLength;
                    const U = new ProgressEvent("progress", {
                      lengthComputable: g,
                      loaded: _,
                      total: f
                    });
                    for (let A = 0, R = h.length; A < R; A++) {
                      const F = h[A];
                      F.onProgress && F.onProgress(U);
                    }
                    p.enqueue(T), E();
                  }
                }, (y) => {
                  p.error(y);
                });
              }
            }
          });
          return new Response(m);
        } else throw new Tg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`, l);
      }).then((l) => {
        switch (c) {
          case "arraybuffer":
            return l.arrayBuffer();
          case "blob":
            return l.blob();
          case "document":
            return l.text().then((h) => new DOMParser().parseFromString(h, o));
          case "json":
            return l.json();
          default:
            if (o === void 0) return l.text();
            {
              const u = /charset="?([^;"\s]*)"?/i.exec(o), d = u && u[1] ? u[1].toLowerCase() : void 0, f = new TextDecoder(d);
              return l.arrayBuffer().then((g) => f.decode(g));
            }
        }
      }).then((l) => {
        In.add(e, l);
        const h = dn[e];
        delete dn[e];
        for (let u = 0, d = h.length; u < d; u++) {
          const f = h[u];
          f.onLoad && f.onLoad(l);
        }
      }).catch((l) => {
        const h = dn[e];
        if (h === void 0) throw this.manager.itemError(e), l;
        delete dn[e];
        for (let u = 0, d = h.length; u < d; u++) {
          const f = h[u];
          f.onError && f.onError(l);
        }
        this.manager.itemError(e);
      }).finally(() => {
        this.manager.itemEnd(e);
      }), this.manager.itemStart(e);
    }
    setResponseType(e) {
      return this.responseType = e, this;
    }
    setMimeType(e) {
      return this.mimeType = e, this;
    }
  }
  class bg extends ei {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
      const r = this, a = In.get(e);
      if (a !== void 0) return r.manager.itemStart(e), setTimeout(function() {
        t && t(a), r.manager.itemEnd(e);
      }, 0), a;
      const o = rs("img");
      function c() {
        h(), In.add(e, this), t && t(this), r.manager.itemEnd(e);
      }
      function l(u) {
        h(), i && i(u), r.manager.itemError(e), r.manager.itemEnd(e);
      }
      function h() {
        o.removeEventListener("load", c, false), o.removeEventListener("error", l, false);
      }
      return o.addEventListener("load", c, false), o.addEventListener("error", l, false), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), r.manager.itemStart(e), o.src = e, o;
    }
  }
  class Sl extends ei {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      const r = new mt(), a = new bg(this.manager);
      return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(e, function(o) {
        r.image = o, r.needsUpdate = true, t !== void 0 && t(r);
      }, n, i), r;
    }
  }
  class ar extends tt {
    constructor(e, t = 1) {
      super(), this.isLight = true, this.type = "Light", this.color = new we(e), this.intensity = t;
    }
    dispose() {
    }
    copy(e, t) {
      return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid), t;
    }
  }
  const Hr = new Le(), Ec = new C(), Tc = new C();
  class ja {
    constructor(e) {
      this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Me(512, 512), this.map = null, this.mapPass = null, this.matrix = new Le(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Va(), this._frameExtents = new Me(1, 1), this._viewportCount = 1, this._viewports = [
        new Je(0, 0, 1, 1)
      ];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      const t = this.camera, n = this.matrix;
      Ec.setFromMatrixPosition(e.matrixWorld), t.position.copy(Ec), Tc.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Tc), t.updateMatrixWorld(), Hr.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Hr), n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), n.multiply(Hr);
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(e) {
      return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.mapSize.copy(e.mapSize), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      const e = {};
      return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
    }
  }
  class Ag extends ja {
    constructor() {
      super(new At(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1;
    }
    updateMatrices(e) {
      const t = this.camera, n = Ii * 2 * e.angle * this.focus, i = this.mapSize.width / this.mapSize.height, r = e.distance || t.far;
      (n !== t.fov || i !== t.aspect || r !== t.far) && (t.fov = n, t.aspect = i, t.far = r, t.updateProjectionMatrix()), super.updateMatrices(e);
    }
    copy(e) {
      return super.copy(e), this.focus = e.focus, this;
    }
  }
  class wg extends ar {
    constructor(e, t, n = 0, i = Math.PI / 3, r = 0, a = 2) {
      super(e, t), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(tt.DEFAULT_UP), this.updateMatrix(), this.target = new tt(), this.distance = n, this.angle = i, this.penumbra = r, this.decay = a, this.map = null, this.shadow = new Ag();
    }
    get power() {
      return this.intensity * Math.PI;
    }
    set power(e) {
      this.intensity = e / Math.PI;
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e, t) {
      return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
    }
  }
  const bc = new Le(), ji = new C(), Vr = new C();
  class Rg extends ja {
    constructor() {
      super(new At(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new Me(4, 2), this._viewportCount = 6, this._viewports = [
        new Je(2, 1, 1, 1),
        new Je(0, 1, 1, 1),
        new Je(3, 1, 1, 1),
        new Je(1, 1, 1, 1),
        new Je(3, 0, 1, 1),
        new Je(1, 0, 1, 1)
      ], this._cubeDirections = [
        new C(1, 0, 0),
        new C(-1, 0, 0),
        new C(0, 0, 1),
        new C(0, 0, -1),
        new C(0, 1, 0),
        new C(0, -1, 0)
      ], this._cubeUps = [
        new C(0, 1, 0),
        new C(0, 1, 0),
        new C(0, 1, 0),
        new C(0, 1, 0),
        new C(0, 0, 1),
        new C(0, 0, -1)
      ];
    }
    updateMatrices(e, t = 0) {
      const n = this.camera, i = this.matrix, r = e.distance || n.far;
      r !== n.far && (n.far = r, n.updateProjectionMatrix()), ji.setFromMatrixPosition(e.matrixWorld), n.position.copy(ji), Vr.copy(n.position), Vr.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(Vr), n.updateMatrixWorld(), i.makeTranslation(-ji.x, -ji.y, -ji.z), bc.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(bc);
    }
  }
  class Cg extends ar {
    constructor(e, t, n = 0, i = 2) {
      super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Rg();
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(e) {
      this.intensity = e / (4 * Math.PI);
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e, t) {
      return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
    }
  }
  class Pg extends ja {
    constructor() {
      super(new Ga(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
    }
  }
  class El extends ar {
    constructor(e, t) {
      super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(tt.DEFAULT_UP), this.updateMatrix(), this.target = new tt(), this.shadow = new Pg();
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e) {
      return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
    }
  }
  class Lg extends ar {
    constructor(e, t) {
      super(e, t), this.isAmbientLight = true, this.type = "AmbientLight";
    }
  }
  class ts {
    static decodeText(e) {
      if (console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."), typeof TextDecoder < "u") return new TextDecoder().decode(e);
      let t = "";
      for (let n = 0, i = e.length; n < i; n++) t += String.fromCharCode(e[n]);
      try {
        return decodeURIComponent(escape(t));
      } catch {
        return t;
      }
    }
    static extractUrlBase(e) {
      const t = e.lastIndexOf("/");
      return t === -1 ? "./" : e.slice(0, t + 1);
    }
    static resolveURL(e, t) {
      return typeof e != "string" || e === "" ? "" : (/^https?:\/\//i.test(t) && /^\//.test(e) && (t = t.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(e) || /^data:.*,.*$/i.test(e) || /^blob:.*$/i.test(e) ? e : t + e);
    }
  }
  class Dg extends ei {
    constructor(e) {
      super(e), this.isImageBitmapLoader = true, typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), this.options = {
        premultiplyAlpha: "none"
      };
    }
    setOptions(e) {
      return this.options = e, this;
    }
    load(e, t, n, i) {
      e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
      const r = this, a = In.get(e);
      if (a !== void 0) {
        if (r.manager.itemStart(e), a.then) {
          a.then((l) => {
            t && t(l), r.manager.itemEnd(e);
          }).catch((l) => {
            i && i(l);
          });
          return;
        }
        return setTimeout(function() {
          t && t(a), r.manager.itemEnd(e);
        }, 0), a;
      }
      const o = {};
      o.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", o.headers = this.requestHeader;
      const c = fetch(e, o).then(function(l) {
        return l.blob();
      }).then(function(l) {
        return createImageBitmap(l, Object.assign(r.options, {
          colorSpaceConversion: "none"
        }));
      }).then(function(l) {
        return In.add(e, l), t && t(l), r.manager.itemEnd(e), l;
      }).catch(function(l) {
        i && i(l), In.remove(e), r.manager.itemError(e), r.manager.itemEnd(e);
      });
      In.add(e, c), r.manager.itemStart(e);
    }
  }
  class Ig {
    constructor(e = true) {
      this.autoStart = e, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
    }
    start() {
      this.startTime = Ac(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = true;
    }
    stop() {
      this.getElapsedTime(), this.running = false, this.autoStart = false;
    }
    getElapsedTime() {
      return this.getDelta(), this.elapsedTime;
    }
    getDelta() {
      let e = 0;
      if (this.autoStart && !this.running) return this.start(), 0;
      if (this.running) {
        const t = Ac();
        e = (t - this.oldTime) / 1e3, this.oldTime = t, this.elapsedTime += e;
      }
      return e;
    }
  }
  function Ac() {
    return (typeof performance > "u" ? Date : performance).now();
  }
  const Za = "\\[\\]\\.:\\/", Ug = new RegExp("[" + Za + "]", "g"), $a = "[^" + Za + "]", Ng = "[^" + Za.replace("\\.", "") + "]", Og = /((?:WC+[\/:])*)/.source.replace("WC", $a), Fg = /(WCOD+)?/.source.replace("WCOD", Ng), Bg = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", $a), kg = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", $a), zg = new RegExp("^" + Og + Fg + Bg + kg + "$"), Hg = [
    "material",
    "materials",
    "bones",
    "map"
  ];
  class Vg {
    constructor(e, t, n) {
      const i = n || Ke.parseTrackName(t);
      this._targetGroup = e, this._bindings = e.subscribe_(t, i);
    }
    getValue(e, t) {
      this.bind();
      const n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
      i !== void 0 && i.getValue(e, t);
    }
    setValue(e, t) {
      const n = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(e, t);
    }
    bind() {
      const e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
    }
    unbind() {
      const e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
    }
  }
  class Ke {
    constructor(e, t, n) {
      this.path = t, this.parsedPath = n || Ke.parseTrackName(t), this.node = Ke.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(e, t, n) {
      return e && e.isAnimationObjectGroup ? new Ke.Composite(e, t, n) : new Ke(e, t, n);
    }
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, "_").replace(Ug, "");
    }
    static parseTrackName(e) {
      const t = zg.exec(e);
      if (t === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
      const n = {
        nodeName: t[2],
        objectName: t[3],
        objectIndex: t[4],
        propertyName: t[5],
        propertyIndex: t[6]
      }, i = n.nodeName && n.nodeName.lastIndexOf(".");
      if (i !== void 0 && i !== -1) {
        const r = n.nodeName.substring(i + 1);
        Hg.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = r);
      }
      if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
      return n;
    }
    static findNode(e, t) {
      if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
      if (e.skeleton) {
        const n = e.skeleton.getBoneByName(t);
        if (n !== void 0) return n;
      }
      if (e.children) {
        const n = function(r) {
          for (let a = 0; a < r.length; a++) {
            const o = r[a];
            if (o.name === t || o.uuid === t) return o;
            const c = n(o.children);
            if (c) return c;
          }
          return null;
        }, i = n(e.children);
        if (i) return i;
      }
      return null;
    }
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    _getValue_direct(e, t) {
      e[t] = this.targetObject[this.propertyName];
    }
    _getValue_array(e, t) {
      const n = this.resolvedProperty;
      for (let i = 0, r = n.length; i !== r; ++i) e[t++] = n[i];
    }
    _getValue_arrayElement(e, t) {
      e[t] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, t) {
      this.resolvedProperty.toArray(e, t);
    }
    _setValue_direct(e, t) {
      this.targetObject[this.propertyName] = e[t];
    }
    _setValue_direct_setNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_array(e, t) {
      const n = this.resolvedProperty;
      for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
    }
    _setValue_array_setNeedsUpdate(e, t) {
      const n = this.resolvedProperty;
      for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
      const n = this.resolvedProperty;
      for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_arrayElement(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t];
    }
    _setValue_arrayElement_setNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_fromArray(e, t) {
      this.resolvedProperty.fromArray(e, t);
    }
    _setValue_fromArray_setNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(e, t) {
      this.bind(), this.getValue(e, t);
    }
    _setValue_unbound(e, t) {
      this.bind(), this.setValue(e, t);
    }
    bind() {
      let e = this.node;
      const t = this.parsedPath, n = t.objectName, i = t.propertyName;
      let r = t.propertyIndex;
      if (e || (e = Ke.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
        console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (n) {
        let l = t.objectIndex;
        switch (n) {
          case "materials":
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.materials) {
              console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) {
              console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            e = e.skeleton.bones;
            for (let h = 0; h < e.length; h++) if (e[h].name === l) {
              l = h;
              break;
            }
            break;
          case "map":
            if ("map" in e) {
              e = e.map;
              break;
            }
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.map) {
              console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            e = e.material.map;
            break;
          default:
            if (e[n] === void 0) {
              console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            e = e[n];
        }
        if (l !== void 0) {
          if (e[l] === void 0) {
            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
            return;
          }
          e = e[l];
        }
      }
      const a = e[i];
      if (a === void 0) {
        const l = t.nodeName;
        console.error("THREE.PropertyBinding: Trying to update property for track: " + l + "." + i + " but it wasn't found.", e);
        return;
      }
      let o = this.Versioning.None;
      this.targetObject = e, e.needsUpdate !== void 0 ? o = this.Versioning.NeedsUpdate : e.matrixWorldNeedsUpdate !== void 0 && (o = this.Versioning.MatrixWorldNeedsUpdate);
      let c = this.BindingType.Direct;
      if (r !== void 0) {
        if (i === "morphTargetInfluences") {
          if (!e.geometry) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!e.geometry.morphAttributes) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
        }
        c = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
      } else a.fromArray !== void 0 && a.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (c = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = i;
      this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][o];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  }
  Ke.Composite = Vg;
  Ke.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3
  };
  Ke.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2
  };
  Ke.prototype.GetterByBindingType = [
    Ke.prototype._getValue_direct,
    Ke.prototype._getValue_array,
    Ke.prototype._getValue_arrayElement,
    Ke.prototype._getValue_toArray
  ];
  Ke.prototype.SetterByBindingTypeAndVersioning = [
    [
      Ke.prototype._setValue_direct,
      Ke.prototype._setValue_direct_setNeedsUpdate,
      Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate
    ],
    [
      Ke.prototype._setValue_array,
      Ke.prototype._setValue_array_setNeedsUpdate,
      Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate
    ],
    [
      Ke.prototype._setValue_arrayElement,
      Ke.prototype._setValue_arrayElement_setNeedsUpdate,
      Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
    ],
    [
      Ke.prototype._setValue_fromArray,
      Ke.prototype._setValue_fromArray_setNeedsUpdate,
      Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
    ]
  ];
  class wc {
    constructor(e = 1, t = 0, n = 0) {
      return this.radius = e, this.phi = t, this.theta = n, this;
    }
    set(e, t, n) {
      return this.radius = e, this.phi = t, this.theta = n, this;
    }
    copy(e) {
      return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
    }
    makeSafe() {
      return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
    }
    setFromVector3(e) {
      return this.setFromCartesianCoords(e.x, e.y, e.z);
    }
    setFromCartesianCoords(e, t, n) {
      return this.radius = Math.sqrt(e * e + t * t + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, n), this.phi = Math.acos(Mt(t / this.radius, -1, 1))), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }
  class Gg extends Qn {
    constructor(e, t) {
      super(), this.object = e, this.domElement = t, this.enabled = true, this.state = -1, this.keys = {}, this.mouseButtons = {
        LEFT: null,
        MIDDLE: null,
        RIGHT: null
      }, this.touches = {
        ONE: null,
        TWO: null
      };
    }
    connect() {
    }
    disconnect() {
    }
    dispose() {
    }
    update() {
    }
  }
  typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
    detail: {
      revision: Da
    }
  }));
  typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Da);
  const Rc = {
    type: "change"
  }, Ja = {
    type: "start"
  }, Tl = {
    type: "end"
  }, ks = new os(), Cc = new Cn(), Wg = Math.cos(70 * Qc.DEG2RAD), ht = new C(), Rt = 2 * Math.PI, $e = {
    NONE: -1,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2,
    TOUCH_ROTATE: 3,
    TOUCH_PAN: 4,
    TOUCH_DOLLY_PAN: 5,
    TOUCH_DOLLY_ROTATE: 6
  }, Gr = 1e-6;
  class Xg extends Gg {
    constructor(e, t = null) {
      super(e, t), this.state = $e.NONE, this.enabled = true, this.target = new C(), this.cursor = new C(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = false, this.dampingFactor = 0.05, this.enableZoom = true, this.zoomSpeed = 1, this.enableRotate = true, this.rotateSpeed = 1, this.enablePan = true, this.panSpeed = 1, this.screenSpacePanning = true, this.keyPanSpeed = 7, this.zoomToCursor = false, this.autoRotate = false, this.autoRotateSpeed = 2, this.keys = {
        LEFT: "ArrowLeft",
        UP: "ArrowUp",
        RIGHT: "ArrowRight",
        BOTTOM: "ArrowDown"
      }, this.mouseButtons = {
        LEFT: Si.ROTATE,
        MIDDLE: Si.DOLLY,
        RIGHT: Si.PAN
      }, this.touches = {
        ONE: Mi.ROTATE,
        TWO: Mi.DOLLY_PAN
      }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new C(), this._lastQuaternion = new Pt(), this._lastTargetPosition = new C(), this._quat = new Pt().setFromUnitVectors(e.up, new C(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new wc(), this._sphericalDelta = new wc(), this._scale = 1, this._panOffset = new C(), this._rotateStart = new Me(), this._rotateEnd = new Me(), this._rotateDelta = new Me(), this._panStart = new Me(), this._panEnd = new Me(), this._panDelta = new Me(), this._dollyStart = new Me(), this._dollyEnd = new Me(), this._dollyDelta = new Me(), this._dollyDirection = new C(), this._mouse = new Me(), this._performCursorZoom = false, this._pointers = [], this._pointerPositions = {}, this._controlActive = false, this._onPointerMove = Yg.bind(this), this._onPointerDown = qg.bind(this), this._onPointerUp = Kg.bind(this), this._onContextMenu = t_.bind(this), this._onMouseWheel = $g.bind(this), this._onKeyDown = Jg.bind(this), this._onTouchStart = Qg.bind(this), this._onTouchMove = e_.bind(this), this._onMouseDown = jg.bind(this), this._onMouseMove = Zg.bind(this), this._interceptControlDown = n_.bind(this), this._interceptControlUp = i_.bind(this), this.domElement !== null && this.connect(), this.update();
    }
    connect() {
      this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, {
        passive: false
      }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, {
        passive: true,
        capture: true
      }), this.domElement.style.touchAction = "none";
    }
    disconnect() {
      this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, {
        capture: true
      }), this.domElement.style.touchAction = "auto";
    }
    dispose() {
      this.disconnect();
    }
    getPolarAngle() {
      return this._spherical.phi;
    }
    getAzimuthalAngle() {
      return this._spherical.theta;
    }
    getDistance() {
      return this.object.position.distanceTo(this.target);
    }
    listenToKeyEvents(e) {
      e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
    }
    stopListenToKeyEvents() {
      this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
    }
    saveState() {
      this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
    }
    reset() {
      this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(Rc), this.update(), this.state = $e.NONE;
    }
    update(e = null) {
      const t = this.object.position;
      ht.copy(t).sub(this.target), ht.applyQuaternion(this._quat), this._spherical.setFromVector3(ht), this.autoRotate && this.state === $e.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
      let n = this.minAzimuthAngle, i = this.maxAzimuthAngle;
      isFinite(n) && isFinite(i) && (n < -Math.PI ? n += Rt : n > Math.PI && (n -= Rt), i < -Math.PI ? i += Rt : i > Math.PI && (i -= Rt), n <= i ? this._spherical.theta = Math.max(n, Math.min(i, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + i) / 2 ? Math.max(n, this._spherical.theta) : Math.min(i, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === true ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
      let r = false;
      if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
      else {
        const a = this._spherical.radius;
        this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = a != this._spherical.radius;
      }
      if (ht.setFromSpherical(this._spherical), ht.applyQuaternion(this._quatInverse), t.copy(this.target).add(ht), this.object.lookAt(this.target), this.enableDamping === true ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
        let a = null;
        if (this.object.isPerspectiveCamera) {
          const o = ht.length();
          a = this._clampDistance(o * this._scale);
          const c = o - a;
          this.object.position.addScaledVector(this._dollyDirection, c), this.object.updateMatrixWorld(), r = !!c;
        } else if (this.object.isOrthographicCamera) {
          const o = new C(this._mouse.x, this._mouse.y, 0);
          o.unproject(this.object);
          const c = this.object.zoom;
          this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = c !== this.object.zoom;
          const l = new C(this._mouse.x, this._mouse.y, 0);
          l.unproject(this.object), this.object.position.sub(l).add(o), this.object.updateMatrixWorld(), a = ht.length();
        } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = false;
        a !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position) : (ks.origin.copy(this.object.position), ks.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(ks.direction)) < Wg ? this.object.lookAt(this.target) : (Cc.setFromNormalAndCoplanarPoint(this.object.up, this.target), ks.intersectPlane(Cc, this.target))));
      } else if (this.object.isOrthographicCamera) {
        const a = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), a !== this.object.zoom && (this.object.updateProjectionMatrix(), r = true);
      }
      return this._scale = 1, this._performCursorZoom = false, r || this._lastPosition.distanceToSquared(this.object.position) > Gr || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Gr || this._lastTargetPosition.distanceToSquared(this.target) > Gr ? (this.dispatchEvent(Rc), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), true) : false;
    }
    _getAutoRotationAngle(e) {
      return e !== null ? Rt / 60 * this.autoRotateSpeed * e : Rt / 60 / 60 * this.autoRotateSpeed;
    }
    _getZoomScale(e) {
      const t = Math.abs(e * 0.01);
      return Math.pow(0.95, this.zoomSpeed * t);
    }
    _rotateLeft(e) {
      this._sphericalDelta.theta -= e;
    }
    _rotateUp(e) {
      this._sphericalDelta.phi -= e;
    }
    _panLeft(e, t) {
      ht.setFromMatrixColumn(t, 0), ht.multiplyScalar(-e), this._panOffset.add(ht);
    }
    _panUp(e, t) {
      this.screenSpacePanning === true ? ht.setFromMatrixColumn(t, 1) : (ht.setFromMatrixColumn(t, 0), ht.crossVectors(this.object.up, ht)), ht.multiplyScalar(e), this._panOffset.add(ht);
    }
    _pan(e, t) {
      const n = this.domElement;
      if (this.object.isPerspectiveCamera) {
        const i = this.object.position;
        ht.copy(i).sub(this.target);
        let r = ht.length();
        r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * r / n.clientHeight, this.object.matrix), this._panUp(2 * t * r / n.clientHeight, this.object.matrix);
      } else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = false);
    }
    _dollyOut(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
    }
    _dollyIn(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
    }
    _updateZoomParameters(e, t) {
      if (!this.zoomToCursor) return;
      this._performCursorZoom = true;
      const n = this.domElement.getBoundingClientRect(), i = e - n.left, r = t - n.top, a = n.width, o = n.height;
      this._mouse.x = i / a * 2 - 1, this._mouse.y = -(r / o) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
    }
    _clampDistance(e) {
      return Math.max(this.minDistance, Math.min(this.maxDistance, e));
    }
    _handleMouseDownRotate(e) {
      this._rotateStart.set(e.clientX, e.clientY);
    }
    _handleMouseDownDolly(e) {
      this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY);
    }
    _handleMouseDownPan(e) {
      this._panStart.set(e.clientX, e.clientY);
    }
    _handleMouseMoveRotate(e) {
      this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      const t = this.domElement;
      this._rotateLeft(Rt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Rt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
    }
    _handleMouseMoveDolly(e) {
      this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
    }
    _handleMouseMovePan(e) {
      this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
    }
    _handleMouseWheel(e) {
      this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
    }
    _handleKeyDown(e) {
      let t = false;
      switch (e.code) {
        case this.keys.UP:
          e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateUp(Rt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, this.keyPanSpeed), t = true;
          break;
        case this.keys.BOTTOM:
          e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateUp(-Rt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, -this.keyPanSpeed), t = true;
          break;
        case this.keys.LEFT:
          e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateLeft(Rt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(this.keyPanSpeed, 0), t = true;
          break;
        case this.keys.RIGHT:
          e.ctrlKey || e.metaKey || e.shiftKey ? this._rotateLeft(-Rt * this.rotateSpeed / this.domElement.clientHeight) : this._pan(-this.keyPanSpeed, 0), t = true;
          break;
      }
      t && (e.preventDefault(), this.update());
    }
    _handleTouchStartRotate(e) {
      if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), i = 0.5 * (e.pageY + t.y);
        this._rotateStart.set(n, i);
      }
    }
    _handleTouchStartPan(e) {
      if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), i = 0.5 * (e.pageY + t.y);
        this._panStart.set(n, i);
      }
    }
    _handleTouchStartDolly(e) {
      const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, i = e.pageY - t.y, r = Math.sqrt(n * n + i * i);
      this._dollyStart.set(0, r);
    }
    _handleTouchStartDollyPan(e) {
      this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
    }
    _handleTouchStartDollyRotate(e) {
      this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
    }
    _handleTouchMoveRotate(e) {
      if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
      else {
        const n = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + n.x), r = 0.5 * (e.pageY + n.y);
        this._rotateEnd.set(i, r);
      }
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      const t = this.domElement;
      this._rotateLeft(Rt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Rt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
    }
    _handleTouchMovePan(e) {
      if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), i = 0.5 * (e.pageY + t.y);
        this._panEnd.set(n, i);
      }
      this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
    }
    _handleTouchMoveDolly(e) {
      const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, i = e.pageY - t.y, r = Math.sqrt(n * n + i * i);
      this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
      const a = (e.pageX + t.x) * 0.5, o = (e.pageY + t.y) * 0.5;
      this._updateZoomParameters(a, o);
    }
    _handleTouchMoveDollyPan(e) {
      this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
    }
    _handleTouchMoveDollyRotate(e) {
      this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
    }
    _addPointer(e) {
      this._pointers.push(e.pointerId);
    }
    _removePointer(e) {
      delete this._pointerPositions[e.pointerId];
      for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) {
        this._pointers.splice(t, 1);
        return;
      }
    }
    _isTrackingPointer(e) {
      for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return true;
      return false;
    }
    _trackPointer(e) {
      let t = this._pointerPositions[e.pointerId];
      t === void 0 && (t = new Me(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
    }
    _getSecondPointerPosition(e) {
      const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
      return this._pointerPositions[t];
    }
    _customWheelEvent(e) {
      const t = e.deltaMode, n = {
        clientX: e.clientX,
        clientY: e.clientY,
        deltaY: e.deltaY
      };
      switch (t) {
        case 1:
          n.deltaY *= 16;
          break;
        case 2:
          n.deltaY *= 100;
          break;
      }
      return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
    }
  }
  function qg(s) {
    this.enabled !== false && (this._pointers.length === 0 && (this.domElement.setPointerCapture(s.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(s) && (this._addPointer(s), s.pointerType === "touch" ? this._onTouchStart(s) : this._onMouseDown(s)));
  }
  function Yg(s) {
    this.enabled !== false && (s.pointerType === "touch" ? this._onTouchMove(s) : this._onMouseMove(s));
  }
  function Kg(s) {
    switch (this._removePointer(s), this._pointers.length) {
      case 0:
        this.domElement.releasePointerCapture(s.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Tl), this.state = $e.NONE;
        break;
      case 1:
        const e = this._pointers[0], t = this._pointerPositions[e];
        this._onTouchStart({
          pointerId: e,
          pageX: t.x,
          pageY: t.y
        });
        break;
    }
  }
  function jg(s) {
    let e;
    switch (s.button) {
      case 0:
        e = this.mouseButtons.LEFT;
        break;
      case 1:
        e = this.mouseButtons.MIDDLE;
        break;
      case 2:
        e = this.mouseButtons.RIGHT;
        break;
      default:
        e = -1;
    }
    switch (e) {
      case Si.DOLLY:
        if (this.enableZoom === false) return;
        this._handleMouseDownDolly(s), this.state = $e.DOLLY;
        break;
      case Si.ROTATE:
        if (s.ctrlKey || s.metaKey || s.shiftKey) {
          if (this.enablePan === false) return;
          this._handleMouseDownPan(s), this.state = $e.PAN;
        } else {
          if (this.enableRotate === false) return;
          this._handleMouseDownRotate(s), this.state = $e.ROTATE;
        }
        break;
      case Si.PAN:
        if (s.ctrlKey || s.metaKey || s.shiftKey) {
          if (this.enableRotate === false) return;
          this._handleMouseDownRotate(s), this.state = $e.ROTATE;
        } else {
          if (this.enablePan === false) return;
          this._handleMouseDownPan(s), this.state = $e.PAN;
        }
        break;
      default:
        this.state = $e.NONE;
    }
    this.state !== $e.NONE && this.dispatchEvent(Ja);
  }
  function Zg(s) {
    switch (this.state) {
      case $e.ROTATE:
        if (this.enableRotate === false) return;
        this._handleMouseMoveRotate(s);
        break;
      case $e.DOLLY:
        if (this.enableZoom === false) return;
        this._handleMouseMoveDolly(s);
        break;
      case $e.PAN:
        if (this.enablePan === false) return;
        this._handleMouseMovePan(s);
        break;
    }
  }
  function $g(s) {
    this.enabled === false || this.enableZoom === false || this.state !== $e.NONE || (s.preventDefault(), this.dispatchEvent(Ja), this._handleMouseWheel(this._customWheelEvent(s)), this.dispatchEvent(Tl));
  }
  function Jg(s) {
    this.enabled === false || this.enablePan === false || this._handleKeyDown(s);
  }
  function Qg(s) {
    switch (this._trackPointer(s), this._pointers.length) {
      case 1:
        switch (this.touches.ONE) {
          case Mi.ROTATE:
            if (this.enableRotate === false) return;
            this._handleTouchStartRotate(s), this.state = $e.TOUCH_ROTATE;
            break;
          case Mi.PAN:
            if (this.enablePan === false) return;
            this._handleTouchStartPan(s), this.state = $e.TOUCH_PAN;
            break;
          default:
            this.state = $e.NONE;
        }
        break;
      case 2:
        switch (this.touches.TWO) {
          case Mi.DOLLY_PAN:
            if (this.enableZoom === false && this.enablePan === false) return;
            this._handleTouchStartDollyPan(s), this.state = $e.TOUCH_DOLLY_PAN;
            break;
          case Mi.DOLLY_ROTATE:
            if (this.enableZoom === false && this.enableRotate === false) return;
            this._handleTouchStartDollyRotate(s), this.state = $e.TOUCH_DOLLY_ROTATE;
            break;
          default:
            this.state = $e.NONE;
        }
        break;
      default:
        this.state = $e.NONE;
    }
    this.state !== $e.NONE && this.dispatchEvent(Ja);
  }
  function e_(s) {
    switch (this._trackPointer(s), this.state) {
      case $e.TOUCH_ROTATE:
        if (this.enableRotate === false) return;
        this._handleTouchMoveRotate(s), this.update();
        break;
      case $e.TOUCH_PAN:
        if (this.enablePan === false) return;
        this._handleTouchMovePan(s), this.update();
        break;
      case $e.TOUCH_DOLLY_PAN:
        if (this.enableZoom === false && this.enablePan === false) return;
        this._handleTouchMoveDollyPan(s), this.update();
        break;
      case $e.TOUCH_DOLLY_ROTATE:
        if (this.enableZoom === false && this.enableRotate === false) return;
        this._handleTouchMoveDollyRotate(s), this.update();
        break;
      default:
        this.state = $e.NONE;
    }
  }
  function t_(s) {
    this.enabled !== false && s.preventDefault();
  }
  function n_(s) {
    s.key === "Control" && (this._controlActive = true, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, {
      passive: true,
      capture: true
    }));
  }
  function i_(s) {
    s.key === "Control" && (this._controlActive = false, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, {
      passive: true,
      capture: true
    }));
  }
  const s_ = {}, Pc = (s) => {
    let e;
    const t = /* @__PURE__ */ new Set(), n = (h, u) => {
      const d = typeof h == "function" ? h(e) : h;
      if (!Object.is(d, e)) {
        const f = e;
        e = u ?? (typeof d != "object" || d === null) ? d : Object.assign({}, e, d), t.forEach((g) => g(e, f));
      }
    }, i = () => e, c = {
      setState: n,
      getState: i,
      getInitialState: () => l,
      subscribe: (h) => (t.add(h), () => t.delete(h)),
      destroy: () => {
        (s_ ? "production" : void 0) !== "production" && console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."), t.clear();
      }
    }, l = e = s(n, i, c);
    return c;
  }, or = (s) => s ? Pc(s) : Pc, Qa = or(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRatio: Math.min(window.devicePixelRatio, 2)
  })), bl = or(() => ({
    physicsReady: false
  })), Zt = or(() => ({
    forward: false,
    backward: false,
    left: false,
    right: false
  }));
  class r_ {
    constructor() {
      this.app = new Fn(), this.canvas = this.app.canvas, this.sizesStore = Qa, this.sizes = this.sizesStore.getState(), this.setInstance(), this.setControls(), this.setResizeLister();
    }
    setInstance() {
      this.instance = new At(35, this.sizes.width / this.sizes.height, 1, 600), this.instance.position.z = 100, this.instance.position.y = 20;
    }
    setControls() {
      this.controls = new Xg(this.instance, this.canvas), this.controls.enableDamping = true;
    }
    setResizeLister() {
      this.sizesStore.subscribe((e) => {
        this.instance.aspect = e.width / e.height, this.instance.updateProjectionMatrix();
      });
    }
    loop() {
      this.controls.update();
    }
  }
  class a_ {
    constructor() {
      this.app = new Fn(), this.canvas = this.app.canvas, this.camera = this.app.camera, this.scene = this.app.scene, this.sizesStore = Qa, this.sizes = this.sizesStore.getState(), this.setInstance(), this.setResizeLister();
    }
    setInstance() {
      this.instance = new ng({
        canvas: this.canvas,
        antialias: true
      }), this.instance.setSize(this.sizes.width, this.sizes.height), this.instance.setPixelRatio(this.sizes.pixelRatio);
    }
    setResizeLister() {
      this.sizesStore.subscribe((e) => {
        this.instance.setSize(e.width, e.height), this.instance.setPixelRatio(e.pixelRatio);
      });
    }
    loop() {
      this.instance.render(this.scene, this.camera.instance);
    }
  }
  class o_ {
    constructor() {
      this.app = new Fn(), this.camera = this.app.camera, this.renderer = this.app.renderer, this.world = this.app.world, this.clock = new Ig(), this.previousElapsedTime = 0, this.loop();
    }
    loop() {
      const e = this.clock.getElapsedTime(), t = e - this.previousElapsedTime;
      this.previousElapsedTime = e, this.world.loop(t, e), this.camera.loop(), this.renderer.loop(), window.requestAnimationFrame(() => this.loop());
    }
  }
  const c_ = "modulepreload", l_ = function(s, e) {
    return new URL(s, e).href;
  }, Lc = {}, h_ = function(e, t, n) {
    let i = Promise.resolve();
    if (t && t.length > 0) {
      const a = document.getElementsByTagName("link"), o = document.querySelector("meta[property=csp-nonce]"), c = (o == null ? void 0 : o.nonce) || (o == null ? void 0 : o.getAttribute("nonce"));
      i = Promise.allSettled(t.map((l) => {
        if (l = l_(l, n), l in Lc) return;
        Lc[l] = true;
        const h = l.endsWith(".css"), u = h ? '[rel="stylesheet"]' : "";
        if (!!n) for (let g = a.length - 1; g >= 0; g--) {
          const _ = a[g];
          if (_.href === l && (!h || _.rel === "stylesheet")) return;
        }
        else if (document.querySelector(`link[href="${l}"]${u}`)) return;
        const f = document.createElement("link");
        if (f.rel = h ? "stylesheet" : c_, h || (f.as = "script"), f.crossOrigin = "", f.href = l, c && f.setAttribute("nonce", c), document.head.appendChild(f), h) return new Promise((g, _) => {
          f.addEventListener("load", g), f.addEventListener("error", () => _(new Error(`Unable to preload CSS for ${l}`)));
        });
      }));
    }
    function r(a) {
      const o = new Event("vite:preloadError", {
        cancelable: true
      });
      if (o.payload = a, window.dispatchEvent(o), !o.defaultPrevented) throw a;
    }
    return i.then((a) => {
      for (const o of a || []) o.status === "rejected" && r(o.reason);
      return e().catch(r);
    });
  };
  class u_ {
    constructor() {
      this.app = new Fn(), this.scene = this.app.scene, this.meshMap = /* @__PURE__ */ new Map(), h_(() => import("./rapier.es-CmnDU9Yz.js"), [], import.meta.url).then(async (e) => {
        await e.init();
        const t = {
          x: 0,
          y: -9.81,
          z: 0
        };
        this.world = new e.World(t), this.rapier = e, this.rapierLoaded = true, bl.setState({
          physicsReady: true
        });
      });
    }
    add(e, t, n) {
      let i;
      switch (t) {
        case "dynamic":
          i = this.rapier.RigidBodyDesc.dynamic();
          break;
        case "fixed":
          i = this.rapier.RigidBodyDesc.fixed();
          break;
        case "kinematic":
          i = this.rapier.RigidBodyDesc.kinematicPositionBased();
          break;
      }
      this.rigidBody = this.world.createRigidBody(i);
      let r;
      switch (n) {
        case "cuboid":
          const c = this.computeCuboidDimensions(e);
          r = this.rapier.ColliderDesc.cuboid(c.x / 2, c.y / 2, c.z / 2), this.world.createCollider(r, this.rigidBody);
          break;
        case "ball":
          const l = this.computeBallDimensions(e);
          r = this.rapier.ColliderDesc.ball(l), this.world.createCollider(r, this.rigidBody);
          break;
        case "trimesh":
          const { scaledVertices: h, indices: u } = this.computeTrimeshDimensions(e);
          r = this.rapier.ColliderDesc.trimesh(h, u), this.world.createCollider(r, this.rigidBody);
          break;
      }
      const a = e.getWorldPosition(new C()), o = e.getWorldQuaternion(new Pt());
      return this.rigidBody.setTranslation(a), this.rigidBody.setRotation(o), this.meshMap.set(e, this.rigidBody), this.rigidBody;
    }
    computeCuboidDimensions(e) {
      e.geometry.computeBoundingBox();
      const t = e.geometry.boundingBox.getSize(new C()), n = e.getWorldScale(new C());
      return t.multiply(n), t;
    }
    computeBallDimensions(e) {
      e.geometry.computeBoundingSphere();
      const t = e.geometry.boundingSphere.radius, n = e.getWorldScale(new C()), i = Math.max(n.x, n.y, n.z);
      return t * i;
    }
    computeTrimeshDimensions(e) {
      const t = e.geometry.attributes.position.array, n = e.geometry.index.array, i = e.getWorldScale(new C());
      return {
        scaledVertices: t.map((a, o) => a * i.getComponent(o % 3)),
        indices: n
      };
    }
    loop() {
      this.rapierLoaded && (this.world.step(), this.meshMap.forEach((e, t) => {
        const n = new C().copy(e.translation()), i = new Pt().copy(e.rotation());
        n.applyMatrix4(new Le().copy(t.parent.matrixWorld).invert());
        const r = new Le().extractRotation(t.parent.matrixWorld).invert(), a = new Pt().setFromRotationMatrix(r);
        i.premultiply(a), t.position.copy(n), t.quaternion.copy(i);
      }));
    }
  }
  class d_ {
    constructor() {
      this.app = new Fn(), this.scene = this.app.scene, this.physics = this.app.world.physics, this.loadEnvironment(), this.addGround(), this.addStairs(), this.addMeshes();
    }
    loadEnvironment() {
      const e = new Lg(16777215, 1);
      this.scene.add(e), this.directionalLight = new El(16777215, 1), this.directionalLight.position.set(1, 1, 1), this.directionalLight.castShadow = true, this.scene.add(this.directionalLight);
    }
    addGround() {
      const e = new _n(100, 1, 100), t = new Dn({
        color: "turquoise"
      });
      this.groundMesh = new pt(e, t), this.scene.add(this.groundMesh), this.physics.add(this.groundMesh, "fixed", "cuboid");
    }
    addWalls() {
      const e = new Dn({
        color: "lightgreen"
      }), t = new _n(100, 10, 1);
      [
        {
          x: 0,
          y: 5,
          z: 50
        },
        {
          x: 0,
          y: 5,
          z: -50
        },
        {
          x: 50,
          y: 5,
          z: 0,
          rotation: {
            y: Math.PI / 2
          }
        },
        {
          x: -50,
          y: 5,
          z: 0,
          rotation: {
            y: Math.PI / 2
          }
        }
      ].forEach((i) => {
        const r = new pt(t, e);
        r.position.set(i.x, i.y, i.z), i.rotation && r.rotation.set(i.rotation.x || 0, i.rotation.y || 0, i.rotation.z || 0), this.scene.add(r), this.physics.add(r, "fixed", "cuboid");
      });
    }
    addStairs() {
      const e = new Dn({
        color: "orange"
      }), t = new _n(10, 1, 100);
      [
        {
          x: 5,
          y: 1,
          z: 0
        },
        {
          x: 15,
          y: 2,
          z: 0
        },
        {
          x: 25,
          y: 3,
          z: 0
        },
        {
          x: 35,
          y: 4,
          z: 0
        },
        {
          x: 45,
          y: 5,
          z: 0
        }
      ].forEach((i) => {
        const r = new pt(t, e);
        r.position.set(i.x, i.y, i.z), this.scene.add(r), this.physics.add(r, "fixed", "cuboid");
      });
    }
    addMeshes() {
      const e = new Ka(1, 32, 32), t = new Dn({
        color: "blue"
      });
      for (let n = 0; n < 100; n++) {
        const i = new pt(e, t);
        i.position.set((Math.random() - 0.5) * 10, (Math.random() + 5) * 10, (Math.random() - 0.5) * 10), i.scale.setScalar(Math.random() + 0.5), i.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI), this.scene.add(i), this.physics.add(i, "dynamic", "ball");
      }
    }
  }
  class f_ {
    constructor() {
      this.app = new Fn(), this.scene = this.app.scene, this.physics = this.app.world.physics, Zt.subscribe((e) => {
        this.forward = e.forward, this.backward = e.backward, this.left = e.left, this.right = e.right;
      }), this.instantiateCharacter();
    }
    instantiateCharacter() {
      const e = new _n(2, 2, 2), t = new Dn({
        color: 65280,
        wireframe: true
      });
      this.character = new pt(e, t), this.character.position.set(0, 2.5, 0), this.scene.add(this.character), this.rigidBodyType = this.physics.rapier.RigidBodyDesc.kinematicPositionBased(), this.rigidBody = this.physics.world.createRigidBody(this.rigidBodyType), this.colliderType = this.physics.rapier.ColliderDesc.cuboid(1, 1, 1), this.collider = this.physics.world.createCollider(this.colliderType, this.rigidBody);
      const n = this.character.getWorldPosition(new C()), i = this.character.getWorldQuaternion(new Pt());
      this.rigidBody.setTranslation(n), this.rigidBody.setRotation(i), this.characterController = this.physics.world.createCharacterController(0.01), this.characterController.setApplyImpulsesToDynamicBodies(true), this.characterController.enableAutostep(3, 0.1, false), this.characterController.enableSnapToGround(1);
    }
    loop(e) {
      const t = new C();
      this.forward && (t.z -= 1), this.backward && (t.z += 1), this.left && (t.x -= 1), this.right && (t.x += 1), t.normalize().multiplyScalar(e * 25), t.y = -1, this.characterController.computeColliderMovement(this.collider, t);
      const n = new C().copy(this.rigidBody.translation()).add(this.characterController.computedMovement());
      this.rigidBody.setNextKinematicTranslation(n), this.character.position.copy(this.rigidBody.translation());
    }
  }
  class p_ {
    constructor() {
      this.app = new Fn(), this.scene = this.app.scene, this.physics = new u_(), bl.subscribe((e) => {
        e.physicsReady && (this.environment = new d_(), this.character = new f_());
      }), this.loop();
    }
    loop(e, t) {
      this.physics.loop(), this.character && this.character.loop(e);
    }
  }
  class m_ {
    constructor() {
      const { setState: e } = Qa;
      window.addEventListener("resize", () => {
        e({
          width: window.innerWidth,
          height: window.innerHeight,
          pixelRatio: Math.min(window.devicePixelRatio, 2)
        });
      });
    }
  }
  function Dc(s, e) {
    if (e === xh) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), s;
    if (e === ba || e === Zc) {
      let t = s.getIndex();
      if (t === null) {
        const a = [], o = s.getAttribute("position");
        if (o !== void 0) {
          for (let c = 0; c < o.count; c++) a.push(c);
          s.setIndex(a), t = s.getIndex();
        } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), s;
      }
      const n = t.count - 2, i = [];
      if (e === ba) for (let a = 1; a <= n; a++) i.push(t.getX(0)), i.push(t.getX(a)), i.push(t.getX(a + 1));
      else for (let a = 0; a < n; a++) a % 2 === 0 ? (i.push(t.getX(a)), i.push(t.getX(a + 1)), i.push(t.getX(a + 2))) : (i.push(t.getX(a + 2)), i.push(t.getX(a + 1)), i.push(t.getX(a)));
      i.length / 3 !== n && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
      const r = s.clone();
      return r.setIndex(i), r.clearGroups(), r;
    } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e), s;
  }
  class g_ extends ei {
    constructor(e) {
      super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(t) {
        return new y_(t);
      }), this.register(function(t) {
        return new S_(t);
      }), this.register(function(t) {
        return new L_(t);
      }), this.register(function(t) {
        return new D_(t);
      }), this.register(function(t) {
        return new I_(t);
      }), this.register(function(t) {
        return new T_(t);
      }), this.register(function(t) {
        return new b_(t);
      }), this.register(function(t) {
        return new A_(t);
      }), this.register(function(t) {
        return new w_(t);
      }), this.register(function(t) {
        return new M_(t);
      }), this.register(function(t) {
        return new R_(t);
      }), this.register(function(t) {
        return new E_(t);
      }), this.register(function(t) {
        return new P_(t);
      }), this.register(function(t) {
        return new C_(t);
      }), this.register(function(t) {
        return new x_(t);
      }), this.register(function(t) {
        return new U_(t);
      }), this.register(function(t) {
        return new N_(t);
      });
    }
    load(e, t, n, i) {
      const r = this;
      let a;
      if (this.resourcePath !== "") a = this.resourcePath;
      else if (this.path !== "") {
        const l = ts.extractUrlBase(e);
        a = ts.resolveURL(l, this.path);
      } else a = ts.extractUrlBase(e);
      this.manager.itemStart(e);
      const o = function(l) {
        i ? i(l) : console.error(l), r.manager.itemError(e), r.manager.itemEnd(e);
      }, c = new tr(this.manager);
      c.setPath(this.path), c.setResponseType("arraybuffer"), c.setRequestHeader(this.requestHeader), c.setWithCredentials(this.withCredentials), c.load(e, function(l) {
        try {
          r.parse(l, a, function(h) {
            t(h), r.manager.itemEnd(e);
          }, o);
        } catch (h) {
          o(h);
        }
      }, n, o);
    }
    setDRACOLoader(e) {
      return this.dracoLoader = e, this;
    }
    setDDSLoader() {
      throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".');
    }
    setKTX2Loader(e) {
      return this.ktx2Loader = e, this;
    }
    setMeshoptDecoder(e) {
      return this.meshoptDecoder = e, this;
    }
    register(e) {
      return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
    }
    unregister(e) {
      return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
    }
    parse(e, t, n, i) {
      let r;
      const a = {}, o = {}, c = new TextDecoder();
      if (typeof e == "string") r = JSON.parse(e);
      else if (e instanceof ArrayBuffer) if (c.decode(new Uint8Array(e, 0, 4)) === Al) {
        try {
          a[Oe.KHR_BINARY_GLTF] = new O_(e);
        } catch (u) {
          i && i(u);
          return;
        }
        r = JSON.parse(a[Oe.KHR_BINARY_GLTF].content);
      } else r = JSON.parse(c.decode(e));
      else r = e;
      if (r.asset === void 0 || r.asset.version[0] < 2) {
        i && i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
        return;
      }
      const l = new j_(r, {
        path: t || this.resourcePath || "",
        crossOrigin: this.crossOrigin,
        requestHeader: this.requestHeader,
        manager: this.manager,
        ktx2Loader: this.ktx2Loader,
        meshoptDecoder: this.meshoptDecoder
      });
      l.fileLoader.setRequestHeader(this.requestHeader);
      for (let h = 0; h < this.pluginCallbacks.length; h++) {
        const u = this.pluginCallbacks[h](l);
        u.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[u.name] = u, a[u.name] = true;
      }
      if (r.extensionsUsed) for (let h = 0; h < r.extensionsUsed.length; ++h) {
        const u = r.extensionsUsed[h], d = r.extensionsRequired || [];
        switch (u) {
          case Oe.KHR_MATERIALS_UNLIT:
            a[u] = new v_();
            break;
          case Oe.KHR_DRACO_MESH_COMPRESSION:
            a[u] = new F_(r, this.dracoLoader);
            break;
          case Oe.KHR_TEXTURE_TRANSFORM:
            a[u] = new B_();
            break;
          case Oe.KHR_MESH_QUANTIZATION:
            a[u] = new k_();
            break;
          default:
            d.indexOf(u) >= 0 && o[u] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + u + '".');
        }
      }
      l.setExtensions(a), l.setPlugins(o), l.parse(n, i);
    }
    parseAsync(e, t) {
      const n = this;
      return new Promise(function(i, r) {
        n.parse(e, t, i, r);
      });
    }
  }
  function __() {
    let s = {};
    return {
      get: function(e) {
        return s[e];
      },
      add: function(e, t) {
        s[e] = t;
      },
      remove: function(e) {
        delete s[e];
      },
      removeAll: function() {
        s = {};
      }
    };
  }
  const Oe = {
    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
    KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
    KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
    KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
    KHR_MATERIALS_IOR: "KHR_materials_ior",
    KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
    KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
    KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
    KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
    KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
    KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
    KHR_MATERIALS_VOLUME: "KHR_materials_volume",
    KHR_TEXTURE_BASISU: "KHR_texture_basisu",
    KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
    KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
    KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
    EXT_MATERIALS_BUMP: "EXT_materials_bump",
    EXT_TEXTURE_WEBP: "EXT_texture_webp",
    EXT_TEXTURE_AVIF: "EXT_texture_avif",
    EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
    EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
  };
  class x_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_LIGHTS_PUNCTUAL, this.cache = {
        refs: {},
        uses: {}
      };
    }
    _markDefs() {
      const e = this.parser, t = this.parser.json.nodes || [];
      for (let n = 0, i = t.length; n < i; n++) {
        const r = t[n];
        r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
      }
    }
    _loadLight(e) {
      const t = this.parser, n = "light:" + e;
      let i = t.cache.get(n);
      if (i) return i;
      const r = t.json, c = ((r.extensions && r.extensions[this.name] || {}).lights || [])[e];
      let l;
      const h = new we(16777215);
      c.color !== void 0 && h.setRGB(c.color[0], c.color[1], c.color[2], gt);
      const u = c.range !== void 0 ? c.range : 0;
      switch (c.type) {
        case "directional":
          l = new El(h), l.target.position.set(0, 0, -1), l.add(l.target);
          break;
        case "point":
          l = new Cg(h), l.distance = u;
          break;
        case "spot":
          l = new wg(h), l.distance = u, c.spot = c.spot || {}, c.spot.innerConeAngle = c.spot.innerConeAngle !== void 0 ? c.spot.innerConeAngle : 0, c.spot.outerConeAngle = c.spot.outerConeAngle !== void 0 ? c.spot.outerConeAngle : Math.PI / 4, l.angle = c.spot.outerConeAngle, l.penumbra = 1 - c.spot.innerConeAngle / c.spot.outerConeAngle, l.target.position.set(0, 0, -1), l.add(l.target);
          break;
        default:
          throw new Error("THREE.GLTFLoader: Unexpected light type: " + c.type);
      }
      return l.position.set(0, 0, 0), l.decay = 2, pn(l, c), c.intensity !== void 0 && (l.intensity = c.intensity), l.name = t.createUniqueName(c.name || "light_" + e), i = Promise.resolve(l), t.cache.add(n, i), i;
    }
    getDependency(e, t) {
      if (e === "light") return this._loadLight(t);
    }
    createNodeAttachment(e) {
      const t = this, n = this.parser, r = n.json.nodes[e], o = (r.extensions && r.extensions[this.name] || {}).light;
      return o === void 0 ? null : this._loadLight(o).then(function(c) {
        return n._getNodeRef(t.cache, o, c);
      });
    }
  }
  class v_ {
    constructor() {
      this.name = Oe.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
      return jn;
    }
    extendParams(e, t, n) {
      const i = [];
      e.color = new we(1, 1, 1), e.opacity = 1;
      const r = t.pbrMetallicRoughness;
      if (r) {
        if (Array.isArray(r.baseColorFactor)) {
          const a = r.baseColorFactor;
          e.color.setRGB(a[0], a[1], a[2], gt), e.opacity = a[3];
        }
        r.baseColorTexture !== void 0 && i.push(n.assignTexture(e, "map", r.baseColorTexture, vt));
      }
      return Promise.all(i);
    }
  }
  class M_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_EMISSIVE_STRENGTH;
    }
    extendMaterialParams(e, t) {
      const i = this.parser.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = i.extensions[this.name].emissiveStrength;
      return r !== void 0 && (t.emissiveIntensity = r), Promise.resolve();
    }
  }
  class y_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_CLEARCOAT;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      if (a.clearcoatFactor !== void 0 && (t.clearcoat = a.clearcoatFactor), a.clearcoatTexture !== void 0 && r.push(n.assignTexture(t, "clearcoatMap", a.clearcoatTexture)), a.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = a.clearcoatRoughnessFactor), a.clearcoatRoughnessTexture !== void 0 && r.push(n.assignTexture(t, "clearcoatRoughnessMap", a.clearcoatRoughnessTexture)), a.clearcoatNormalTexture !== void 0 && (r.push(n.assignTexture(t, "clearcoatNormalMap", a.clearcoatNormalTexture)), a.clearcoatNormalTexture.scale !== void 0)) {
        const o = a.clearcoatNormalTexture.scale;
        t.clearcoatNormalScale = new Me(o, o);
      }
      return Promise.all(r);
    }
  }
  class S_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_DISPERSION;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const i = this.parser.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = i.extensions[this.name];
      return t.dispersion = r.dispersion !== void 0 ? r.dispersion : 0, Promise.resolve();
    }
  }
  class E_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_IRIDESCENCE;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      return a.iridescenceFactor !== void 0 && (t.iridescence = a.iridescenceFactor), a.iridescenceTexture !== void 0 && r.push(n.assignTexture(t, "iridescenceMap", a.iridescenceTexture)), a.iridescenceIor !== void 0 && (t.iridescenceIOR = a.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [
        100,
        400
      ]), a.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum), a.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum), a.iridescenceThicknessTexture !== void 0 && r.push(n.assignTexture(t, "iridescenceThicknessMap", a.iridescenceThicknessTexture)), Promise.all(r);
    }
  }
  class T_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_SHEEN;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [];
      t.sheenColor = new we(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1;
      const a = i.extensions[this.name];
      if (a.sheenColorFactor !== void 0) {
        const o = a.sheenColorFactor;
        t.sheenColor.setRGB(o[0], o[1], o[2], gt);
      }
      return a.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = a.sheenRoughnessFactor), a.sheenColorTexture !== void 0 && r.push(n.assignTexture(t, "sheenColorMap", a.sheenColorTexture, vt)), a.sheenRoughnessTexture !== void 0 && r.push(n.assignTexture(t, "sheenRoughnessMap", a.sheenRoughnessTexture)), Promise.all(r);
    }
  }
  class b_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_TRANSMISSION;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      return a.transmissionFactor !== void 0 && (t.transmission = a.transmissionFactor), a.transmissionTexture !== void 0 && r.push(n.assignTexture(t, "transmissionMap", a.transmissionTexture)), Promise.all(r);
    }
  }
  class A_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_VOLUME;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      t.thickness = a.thicknessFactor !== void 0 ? a.thicknessFactor : 0, a.thicknessTexture !== void 0 && r.push(n.assignTexture(t, "thicknessMap", a.thicknessTexture)), t.attenuationDistance = a.attenuationDistance || 1 / 0;
      const o = a.attenuationColor || [
        1,
        1,
        1
      ];
      return t.attenuationColor = new we().setRGB(o[0], o[1], o[2], gt), Promise.all(r);
    }
  }
  class w_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_IOR;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const i = this.parser.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = i.extensions[this.name];
      return t.ior = r.ior !== void 0 ? r.ior : 1.5, Promise.resolve();
    }
  }
  class R_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_SPECULAR;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      t.specularIntensity = a.specularFactor !== void 0 ? a.specularFactor : 1, a.specularTexture !== void 0 && r.push(n.assignTexture(t, "specularIntensityMap", a.specularTexture));
      const o = a.specularColorFactor || [
        1,
        1,
        1
      ];
      return t.specularColor = new we().setRGB(o[0], o[1], o[2], gt), a.specularColorTexture !== void 0 && r.push(n.assignTexture(t, "specularColorMap", a.specularColorTexture, vt)), Promise.all(r);
    }
  }
  class C_ {
    constructor(e) {
      this.parser = e, this.name = Oe.EXT_MATERIALS_BUMP;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      return t.bumpScale = a.bumpFactor !== void 0 ? a.bumpFactor : 1, a.bumpTexture !== void 0 && r.push(n.assignTexture(t, "bumpMap", a.bumpTexture)), Promise.all(r);
    }
  }
  class P_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_MATERIALS_ANISOTROPY;
    }
    getMaterialType(e) {
      const n = this.parser.json.materials[e];
      return !n.extensions || !n.extensions[this.name] ? null : sn;
    }
    extendMaterialParams(e, t) {
      const n = this.parser, i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [], a = i.extensions[this.name];
      return a.anisotropyStrength !== void 0 && (t.anisotropy = a.anisotropyStrength), a.anisotropyRotation !== void 0 && (t.anisotropyRotation = a.anisotropyRotation), a.anisotropyTexture !== void 0 && r.push(n.assignTexture(t, "anisotropyMap", a.anisotropyTexture)), Promise.all(r);
    }
  }
  class L_ {
    constructor(e) {
      this.parser = e, this.name = Oe.KHR_TEXTURE_BASISU;
    }
    loadTexture(e) {
      const t = this.parser, n = t.json, i = n.textures[e];
      if (!i.extensions || !i.extensions[this.name]) return null;
      const r = i.extensions[this.name], a = t.options.ktx2Loader;
      if (!a) {
        if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
        return null;
      }
      return t.loadTextureImage(e, r.source, a);
    }
  }
  class D_ {
    constructor(e) {
      this.parser = e, this.name = Oe.EXT_TEXTURE_WEBP, this.isSupported = null;
    }
    loadTexture(e) {
      const t = this.name, n = this.parser, i = n.json, r = i.textures[e];
      if (!r.extensions || !r.extensions[t]) return null;
      const a = r.extensions[t], o = i.images[a.source];
      let c = n.textureLoader;
      if (o.uri) {
        const l = n.options.manager.getHandler(o.uri);
        l !== null && (c = l);
      }
      return this.detectSupport().then(function(l) {
        if (l) return n.loadTextureImage(e, a.source, c);
        if (i.extensionsRequired && i.extensionsRequired.indexOf(t) >= 0) throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
        return n.loadTexture(e);
      });
    }
    detectSupport() {
      return this.isSupported || (this.isSupported = new Promise(function(e) {
        const t = new Image();
        t.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", t.onload = t.onerror = function() {
          e(t.height === 1);
        };
      })), this.isSupported;
    }
  }
  class I_ {
    constructor(e) {
      this.parser = e, this.name = Oe.EXT_TEXTURE_AVIF, this.isSupported = null;
    }
    loadTexture(e) {
      const t = this.name, n = this.parser, i = n.json, r = i.textures[e];
      if (!r.extensions || !r.extensions[t]) return null;
      const a = r.extensions[t], o = i.images[a.source];
      let c = n.textureLoader;
      if (o.uri) {
        const l = n.options.manager.getHandler(o.uri);
        l !== null && (c = l);
      }
      return this.detectSupport().then(function(l) {
        if (l) return n.loadTextureImage(e, a.source, c);
        if (i.extensionsRequired && i.extensionsRequired.indexOf(t) >= 0) throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
        return n.loadTexture(e);
      });
    }
    detectSupport() {
      return this.isSupported || (this.isSupported = new Promise(function(e) {
        const t = new Image();
        t.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=", t.onload = t.onerror = function() {
          e(t.height === 1);
        };
      })), this.isSupported;
    }
  }
  class U_ {
    constructor(e) {
      this.name = Oe.EXT_MESHOPT_COMPRESSION, this.parser = e;
    }
    loadBufferView(e) {
      const t = this.parser.json, n = t.bufferViews[e];
      if (n.extensions && n.extensions[this.name]) {
        const i = n.extensions[this.name], r = this.parser.getDependency("buffer", i.buffer), a = this.parser.options.meshoptDecoder;
        if (!a || !a.supported) {
          if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
          return null;
        }
        return r.then(function(o) {
          const c = i.byteOffset || 0, l = i.byteLength || 0, h = i.count, u = i.byteStride, d = new Uint8Array(o, c, l);
          return a.decodeGltfBufferAsync ? a.decodeGltfBufferAsync(h, u, d, i.mode, i.filter).then(function(f) {
            return f.buffer;
          }) : a.ready.then(function() {
            const f = new ArrayBuffer(h * u);
            return a.decodeGltfBuffer(new Uint8Array(f), h, u, d, i.mode, i.filter), f;
          });
        });
      } else return null;
    }
  }
  class N_ {
    constructor(e) {
      this.name = Oe.EXT_MESH_GPU_INSTANCING, this.parser = e;
    }
    createNodeMesh(e) {
      const t = this.parser.json, n = t.nodes[e];
      if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
      const i = t.meshes[n.mesh];
      for (const l of i.primitives) if (l.mode !== Bt.TRIANGLES && l.mode !== Bt.TRIANGLE_STRIP && l.mode !== Bt.TRIANGLE_FAN && l.mode !== void 0) return null;
      const a = n.extensions[this.name].attributes, o = [], c = {};
      for (const l in a) o.push(this.parser.getDependency("accessor", a[l]).then((h) => (c[l] = h, c[l])));
      return o.length < 1 ? null : (o.push(this.parser.createNodeMesh(e)), Promise.all(o).then((l) => {
        const h = l.pop(), u = h.isGroup ? h.children : [
          h
        ], d = l[0].count, f = [];
        for (const g of u) {
          const _ = new Le(), m = new C(), p = new Pt(), E = new C(1, 1, 1), y = new lg(g.geometry, g.material, d);
          for (let T = 0; T < d; T++) c.TRANSLATION && m.fromBufferAttribute(c.TRANSLATION, T), c.ROTATION && p.fromBufferAttribute(c.ROTATION, T), c.SCALE && E.fromBufferAttribute(c.SCALE, T), y.setMatrixAt(T, _.compose(m, p, E));
          for (const T in c) if (T === "_COLOR_0") {
            const U = c[T];
            y.instanceColor = new Ra(U.array, U.itemSize, U.normalized);
          } else T !== "TRANSLATION" && T !== "ROTATION" && T !== "SCALE" && g.geometry.setAttribute(T, c[T]);
          tt.prototype.copy.call(y, g), this.parser.assignFinalMaterial(y), f.push(y);
        }
        return h.isGroup ? (h.clear(), h.add(...f), h) : f[0];
      }));
    }
  }
  const Al = "glTF", Zi = 12, Ic = {
    JSON: 1313821514,
    BIN: 5130562
  };
  class O_ {
    constructor(e) {
      this.name = Oe.KHR_BINARY_GLTF, this.content = null, this.body = null;
      const t = new DataView(e, 0, Zi), n = new TextDecoder();
      if (this.header = {
        magic: n.decode(new Uint8Array(e.slice(0, 4))),
        version: t.getUint32(4, true),
        length: t.getUint32(8, true)
      }, this.header.magic !== Al) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
      if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
      const i = this.header.length - Zi, r = new DataView(e, Zi);
      let a = 0;
      for (; a < i; ) {
        const o = r.getUint32(a, true);
        a += 4;
        const c = r.getUint32(a, true);
        if (a += 4, c === Ic.JSON) {
          const l = new Uint8Array(e, Zi + a, o);
          this.content = n.decode(l);
        } else if (c === Ic.BIN) {
          const l = Zi + a;
          this.body = e.slice(l, l + o);
        }
        a += o;
      }
      if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
  }
  class F_ {
    constructor(e, t) {
      if (!t) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
      this.name = Oe.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
    }
    decodePrimitive(e, t) {
      const n = this.json, i = this.dracoLoader, r = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, c = {}, l = {};
      for (const h in a) {
        const u = Pa[h] || h.toLowerCase();
        o[u] = a[h];
      }
      for (const h in e.attributes) {
        const u = Pa[h] || h.toLowerCase();
        if (a[h] !== void 0) {
          const d = n.accessors[e.attributes[h]], f = wi[d.componentType];
          l[u] = f.name, c[u] = d.normalized === true;
        }
      }
      return t.getDependency("bufferView", r).then(function(h) {
        return new Promise(function(u, d) {
          i.decodeDracoFile(h, function(f) {
            for (const g in f.attributes) {
              const _ = f.attributes[g], m = c[g];
              m !== void 0 && (_.normalized = m);
            }
            u(f);
          }, o, l, gt, d);
        });
      });
    }
  }
  class B_ {
    constructor() {
      this.name = Oe.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(e, t) {
      return (t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0 || (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), e.needsUpdate = true), e;
    }
  }
  class k_ {
    constructor() {
      this.name = Oe.KHR_MESH_QUANTIZATION;
    }
  }
  class wl extends cs {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    copySampleValue_(e) {
      const t = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = e * i * 3 + i;
      for (let a = 0; a !== i; a++) t[a] = n[r + a];
      return t;
    }
    interpolate_(e, t, n, i) {
      const r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = o * 2, l = o * 3, h = i - t, u = (n - t) / h, d = u * u, f = d * u, g = e * l, _ = g - l, m = -2 * f + 3 * d, p = f - d, E = 1 - m, y = p - d + u;
      for (let T = 0; T !== o; T++) {
        const U = a[_ + T + o], A = a[_ + T + c] * h, R = a[g + T + o], F = a[g + T] * h;
        r[T] = E * U + y * A + m * R + p * F;
      }
      return r;
    }
  }
  const z_ = new Pt();
  class H_ extends wl {
    interpolate_(e, t, n, i) {
      const r = super.interpolate_(e, t, n, i);
      return z_.fromArray(r).normalize().toArray(r), r;
    }
  }
  const Bt = {
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6
  }, wi = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array
  }, Uc = {
    9728: wt,
    9729: Nt,
    9984: zc,
    9985: zs,
    9986: $i,
    9987: mn
  }, Nc = {
    33071: Ln,
    33648: Ks,
    10497: Pi
  }, Wr = {
    SCALAR: 1,
    VEC2: 2,
    VEC3: 3,
    VEC4: 4,
    MAT2: 4,
    MAT3: 9,
    MAT4: 16
  }, Pa = {
    POSITION: "position",
    NORMAL: "normal",
    TANGENT: "tangent",
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3",
    COLOR_0: "color",
    WEIGHTS_0: "skinWeight",
    JOINTS_0: "skinIndex"
  }, Rn = {
    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences"
  }, V_ = {
    CUBICSPLINE: void 0,
    LINEAR: ss,
    STEP: is
  }, Xr = {
    OPAQUE: "OPAQUE",
    MASK: "MASK",
    BLEND: "BLEND"
  };
  function G_(s) {
    return s.DefaultMaterial === void 0 && (s.DefaultMaterial = new Dn({
      color: 16777215,
      emissive: 0,
      metalness: 1,
      roughness: 1,
      transparent: false,
      depthTest: true,
      side: xn
    })), s.DefaultMaterial;
  }
  function Xn(s, e, t) {
    for (const n in t.extensions) s[n] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[n] = t.extensions[n]);
  }
  function pn(s, e) {
    e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(s.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
  }
  function W_(s, e, t) {
    let n = false, i = false, r = false;
    for (let l = 0, h = e.length; l < h; l++) {
      const u = e[l];
      if (u.POSITION !== void 0 && (n = true), u.NORMAL !== void 0 && (i = true), u.COLOR_0 !== void 0 && (r = true), n && i && r) break;
    }
    if (!n && !i && !r) return Promise.resolve(s);
    const a = [], o = [], c = [];
    for (let l = 0, h = e.length; l < h; l++) {
      const u = e[l];
      if (n) {
        const d = u.POSITION !== void 0 ? t.getDependency("accessor", u.POSITION) : s.attributes.position;
        a.push(d);
      }
      if (i) {
        const d = u.NORMAL !== void 0 ? t.getDependency("accessor", u.NORMAL) : s.attributes.normal;
        o.push(d);
      }
      if (r) {
        const d = u.COLOR_0 !== void 0 ? t.getDependency("accessor", u.COLOR_0) : s.attributes.color;
        c.push(d);
      }
    }
    return Promise.all([
      Promise.all(a),
      Promise.all(o),
      Promise.all(c)
    ]).then(function(l) {
      const h = l[0], u = l[1], d = l[2];
      return n && (s.morphAttributes.position = h), i && (s.morphAttributes.normal = u), r && (s.morphAttributes.color = d), s.morphTargetsRelative = true, s;
    });
  }
  function X_(s, e) {
    if (s.updateMorphTargets(), e.weights !== void 0) for (let t = 0, n = e.weights.length; t < n; t++) s.morphTargetInfluences[t] = e.weights[t];
    if (e.extras && Array.isArray(e.extras.targetNames)) {
      const t = e.extras.targetNames;
      if (s.morphTargetInfluences.length === t.length) {
        s.morphTargetDictionary = {};
        for (let n = 0, i = t.length; n < i; n++) s.morphTargetDictionary[t[n]] = n;
      } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
  }
  function q_(s) {
    let e;
    const t = s.extensions && s.extensions[Oe.KHR_DRACO_MESH_COMPRESSION];
    if (t ? e = "draco:" + t.bufferView + ":" + t.indices + ":" + qr(t.attributes) : e = s.indices + ":" + qr(s.attributes) + ":" + s.mode, s.targets !== void 0) for (let n = 0, i = s.targets.length; n < i; n++) e += ":" + qr(s.targets[n]);
    return e;
  }
  function qr(s) {
    let e = "";
    const t = Object.keys(s).sort();
    for (let n = 0, i = t.length; n < i; n++) e += t[n] + ":" + s[t[n]] + ";";
    return e;
  }
  function La(s) {
    switch (s) {
      case Int8Array:
        return 1 / 127;
      case Uint8Array:
        return 1 / 255;
      case Int16Array:
        return 1 / 32767;
      case Uint16Array:
        return 1 / 65535;
      default:
        throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
    }
  }
  function Y_(s) {
    return s.search(/\.jpe?g($|\?)/i) > 0 || s.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : s.search(/\.webp($|\?)/i) > 0 || s.search(/^data\:image\/webp/) === 0 ? "image/webp" : "image/png";
  }
  const K_ = new Le();
  class j_ {
    constructor(e = {}, t = {}) {
      this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new __(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
        refs: {},
        uses: {}
      }, this.cameraCache = {
        refs: {},
        uses: {}
      }, this.lightCache = {
        refs: {},
        uses: {}
      }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
      let n = false, i = -1, r = false, a = -1;
      if (typeof navigator < "u") {
        const o = navigator.userAgent;
        n = /^((?!chrome|android).)*safari/i.test(o) === true;
        const c = o.match(/Version\/(\d+)/);
        i = n && c ? parseInt(c[1], 10) : -1, r = o.indexOf("Firefox") > -1, a = r ? o.match(/Firefox\/([0-9]+)\./)[1] : -1;
      }
      typeof createImageBitmap > "u" || n && i < 17 || r && a < 98 ? this.textureLoader = new Sl(this.options.manager) : this.textureLoader = new Dg(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new tr(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(true);
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      const n = this, i = this.json, r = this.extensions;
      this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(a) {
        return a._markDefs && a._markDefs();
      }), Promise.all(this._invokeAll(function(a) {
        return a.beforeRoot && a.beforeRoot();
      })).then(function() {
        return Promise.all([
          n.getDependencies("scene"),
          n.getDependencies("animation"),
          n.getDependencies("camera")
        ]);
      }).then(function(a) {
        const o = {
          scene: a[0][i.scene || 0],
          scenes: a[0],
          animations: a[1],
          cameras: a[2],
          asset: i.asset,
          parser: n,
          userData: {}
        };
        return Xn(r, o, i), pn(o, i), Promise.all(n._invokeAll(function(c) {
          return c.afterRoot && c.afterRoot(o);
        })).then(function() {
          for (const c of o.scenes) c.updateMatrixWorld();
          e(o);
        });
      }).catch(t);
    }
    _markDefs() {
      const e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i].joints;
        for (let o = 0, c = a.length; o < c; o++) e[a[o]].isBone = true;
      }
      for (let i = 0, r = e.length; i < r; i++) {
        const a = e[i];
        a.mesh !== void 0 && (this._addNodeRef(this.meshCache, a.mesh), a.skin !== void 0 && (n[a.mesh].isSkinnedMesh = true)), a.camera !== void 0 && this._addNodeRef(this.cameraCache, a.camera);
      }
    }
    _addNodeRef(e, t) {
      t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, n) {
      if (e.refs[t] <= 1) return n;
      const i = n.clone(), r = (a, o) => {
        const c = this.associations.get(a);
        c != null && this.associations.set(o, c);
        for (const [l, h] of a.children.entries()) r(h, o.children[l]);
      };
      return r(n, i), i.name += "_instance_" + e.uses[t]++, i;
    }
    _invokeOne(e) {
      const t = Object.values(this.plugins);
      t.push(this);
      for (let n = 0; n < t.length; n++) {
        const i = e(t[n]);
        if (i) return i;
      }
      return null;
    }
    _invokeAll(e) {
      const t = Object.values(this.plugins);
      t.unshift(this);
      const n = [];
      for (let i = 0; i < t.length; i++) {
        const r = e(t[i]);
        r && n.push(r);
      }
      return n;
    }
    getDependency(e, t) {
      const n = e + ":" + t;
      let i = this.cache.get(n);
      if (!i) {
        switch (e) {
          case "scene":
            i = this.loadScene(t);
            break;
          case "node":
            i = this._invokeOne(function(r) {
              return r.loadNode && r.loadNode(t);
            });
            break;
          case "mesh":
            i = this._invokeOne(function(r) {
              return r.loadMesh && r.loadMesh(t);
            });
            break;
          case "accessor":
            i = this.loadAccessor(t);
            break;
          case "bufferView":
            i = this._invokeOne(function(r) {
              return r.loadBufferView && r.loadBufferView(t);
            });
            break;
          case "buffer":
            i = this.loadBuffer(t);
            break;
          case "material":
            i = this._invokeOne(function(r) {
              return r.loadMaterial && r.loadMaterial(t);
            });
            break;
          case "texture":
            i = this._invokeOne(function(r) {
              return r.loadTexture && r.loadTexture(t);
            });
            break;
          case "skin":
            i = this.loadSkin(t);
            break;
          case "animation":
            i = this._invokeOne(function(r) {
              return r.loadAnimation && r.loadAnimation(t);
            });
            break;
          case "camera":
            i = this.loadCamera(t);
            break;
          default:
            if (i = this._invokeOne(function(r) {
              return r != this && r.getDependency && r.getDependency(e, t);
            }), !i) throw new Error("Unknown type: " + e);
            break;
        }
        this.cache.add(n, i);
      }
      return i;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        const n = this, i = this.json[e + (e === "mesh" ? "es" : "s")] || [];
        t = Promise.all(i.map(function(r, a) {
          return n.getDependency(e, a);
        })), this.cache.add(e, t);
      }
      return t;
    }
    loadBuffer(e) {
      const t = this.json.buffers[e], n = this.fileLoader;
      if (t.type && t.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
      if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[Oe.KHR_BINARY_GLTF].body);
      const i = this.options;
      return new Promise(function(r, a) {
        n.load(ts.resolveURL(t.uri, i.path), r, void 0, function() {
          a(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
        });
      });
    }
    loadBufferView(e) {
      const t = this.json.bufferViews[e];
      return this.getDependency("buffer", t.buffer).then(function(n) {
        const i = t.byteLength || 0, r = t.byteOffset || 0;
        return n.slice(r, r + i);
      });
    }
    loadAccessor(e) {
      const t = this, n = this.json, i = this.json.accessors[e];
      if (i.bufferView === void 0 && i.sparse === void 0) {
        const a = Wr[i.type], o = wi[i.componentType], c = i.normalized === true, l = new o(i.count * a);
        return Promise.resolve(new yt(l, a, c));
      }
      const r = [];
      return i.bufferView !== void 0 ? r.push(this.getDependency("bufferView", i.bufferView)) : r.push(null), i.sparse !== void 0 && (r.push(this.getDependency("bufferView", i.sparse.indices.bufferView)), r.push(this.getDependency("bufferView", i.sparse.values.bufferView))), Promise.all(r).then(function(a) {
        const o = a[0], c = Wr[i.type], l = wi[i.componentType], h = l.BYTES_PER_ELEMENT, u = h * c, d = i.byteOffset || 0, f = i.bufferView !== void 0 ? n.bufferViews[i.bufferView].byteStride : void 0, g = i.normalized === true;
        let _, m;
        if (f && f !== u) {
          const p = Math.floor(d / f), E = "InterleavedBuffer:" + i.bufferView + ":" + i.componentType + ":" + p + ":" + i.count;
          let y = t.cache.get(E);
          y || (_ = new l(o, p * f, i.count * f / h), y = new sg(_, f / h), t.cache.add(E, y)), m = new Xa(y, c, d % f / h, g);
        } else o === null ? _ = new l(i.count * c) : _ = new l(o, d, i.count * c), m = new yt(_, c, g);
        if (i.sparse !== void 0) {
          const p = Wr.SCALAR, E = wi[i.sparse.indices.componentType], y = i.sparse.indices.byteOffset || 0, T = i.sparse.values.byteOffset || 0, U = new E(a[1], y, i.sparse.count * p), A = new l(a[2], T, i.sparse.count * c);
          o !== null && (m = new yt(m.array.slice(), m.itemSize, m.normalized));
          for (let R = 0, F = U.length; R < F; R++) {
            const S = U[R];
            if (m.setX(S, A[R * c]), c >= 2 && m.setY(S, A[R * c + 1]), c >= 3 && m.setZ(S, A[R * c + 2]), c >= 4 && m.setW(S, A[R * c + 3]), c >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
          }
        }
        return m;
      });
    }
    loadTexture(e) {
      const t = this.json, n = this.options, r = t.textures[e].source, a = t.images[r];
      let o = this.textureLoader;
      if (a.uri) {
        const c = n.manager.getHandler(a.uri);
        c !== null && (o = c);
      }
      return this.loadTextureImage(e, r, o);
    }
    loadTextureImage(e, t, n) {
      const i = this, r = this.json, a = r.textures[e], o = r.images[t], c = (o.uri || o.bufferView) + ":" + a.sampler;
      if (this.textureCache[c]) return this.textureCache[c];
      const l = this.loadImageSource(t, n).then(function(h) {
        h.flipY = false, h.name = a.name || o.name || "", h.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === false && (h.name = o.uri);
        const d = (r.samplers || {})[a.sampler] || {};
        return h.magFilter = Uc[d.magFilter] || Nt, h.minFilter = Uc[d.minFilter] || mn, h.wrapS = Nc[d.wrapS] || Pi, h.wrapT = Nc[d.wrapT] || Pi, i.associations.set(h, {
          textures: e
        }), h;
      }).catch(function() {
        return null;
      });
      return this.textureCache[c] = l, l;
    }
    loadImageSource(e, t) {
      const n = this, i = this.json, r = this.options;
      if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((u) => u.clone());
      const a = i.images[e], o = self.URL || self.webkitURL;
      let c = a.uri || "", l = false;
      if (a.bufferView !== void 0) c = n.getDependency("bufferView", a.bufferView).then(function(u) {
        l = true;
        const d = new Blob([
          u
        ], {
          type: a.mimeType
        });
        return c = o.createObjectURL(d), c;
      });
      else if (a.uri === void 0) throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      const h = Promise.resolve(c).then(function(u) {
        return new Promise(function(d, f) {
          let g = d;
          t.isImageBitmapLoader === true && (g = function(_) {
            const m = new mt(_);
            m.needsUpdate = true, d(m);
          }), t.load(ts.resolveURL(u, r.path), g, void 0, f);
        });
      }).then(function(u) {
        return l === true && o.revokeObjectURL(c), pn(u, a), u.userData.mimeType = a.mimeType || Y_(a.uri), u;
      }).catch(function(u) {
        throw console.error("THREE.GLTFLoader: Couldn't load texture", c), u;
      });
      return this.sourceCache[e] = h, h;
    }
    assignTexture(e, t, n, i) {
      const r = this;
      return this.getDependency("texture", n.index).then(function(a) {
        if (!a) return null;
        if (n.texCoord !== void 0 && n.texCoord > 0 && (a = a.clone(), a.channel = n.texCoord), r.extensions[Oe.KHR_TEXTURE_TRANSFORM]) {
          const o = n.extensions !== void 0 ? n.extensions[Oe.KHR_TEXTURE_TRANSFORM] : void 0;
          if (o) {
            const c = r.associations.get(a);
            a = r.extensions[Oe.KHR_TEXTURE_TRANSFORM].extendTexture(a, o), r.associations.set(a, c);
          }
        }
        return i !== void 0 && (a.colorSpace = i), e[t] = a, a;
      });
    }
    assignFinalMaterial(e) {
      const t = e.geometry;
      let n = e.material;
      const i = t.attributes.tangent === void 0, r = t.attributes.color !== void 0, a = t.attributes.normal === void 0;
      if (e.isPoints) {
        const o = "PointsMaterial:" + n.uuid;
        let c = this.cache.get(o);
        c || (c = new vl(), en.prototype.copy.call(c, n), c.color.copy(n.color), c.map = n.map, c.sizeAttenuation = false, this.cache.add(o, c)), n = c;
      } else if (e.isLine) {
        const o = "LineBasicMaterial:" + n.uuid;
        let c = this.cache.get(o);
        c || (c = new xl(), en.prototype.copy.call(c, n), c.color.copy(n.color), c.map = n.map, this.cache.add(o, c)), n = c;
      }
      if (i || r || a) {
        let o = "ClonedMaterial:" + n.uuid + ":";
        i && (o += "derivative-tangents:"), r && (o += "vertex-colors:"), a && (o += "flat-shading:");
        let c = this.cache.get(o);
        c || (c = n.clone(), r && (c.vertexColors = true), a && (c.flatShading = true), i && (c.normalScale && (c.normalScale.y *= -1), c.clearcoatNormalScale && (c.clearcoatNormalScale.y *= -1)), this.cache.add(o, c), this.associations.set(c, this.associations.get(n))), n = c;
      }
      e.material = n;
    }
    getMaterialType() {
      return Dn;
    }
    loadMaterial(e) {
      const t = this, n = this.json, i = this.extensions, r = n.materials[e];
      let a;
      const o = {}, c = r.extensions || {}, l = [];
      if (c[Oe.KHR_MATERIALS_UNLIT]) {
        const u = i[Oe.KHR_MATERIALS_UNLIT];
        a = u.getMaterialType(), l.push(u.extendParams(o, r, t));
      } else {
        const u = r.pbrMetallicRoughness || {};
        if (o.color = new we(1, 1, 1), o.opacity = 1, Array.isArray(u.baseColorFactor)) {
          const d = u.baseColorFactor;
          o.color.setRGB(d[0], d[1], d[2], gt), o.opacity = d[3];
        }
        u.baseColorTexture !== void 0 && l.push(t.assignTexture(o, "map", u.baseColorTexture, vt)), o.metalness = u.metallicFactor !== void 0 ? u.metallicFactor : 1, o.roughness = u.roughnessFactor !== void 0 ? u.roughnessFactor : 1, u.metallicRoughnessTexture !== void 0 && (l.push(t.assignTexture(o, "metalnessMap", u.metallicRoughnessTexture)), l.push(t.assignTexture(o, "roughnessMap", u.metallicRoughnessTexture))), a = this._invokeOne(function(d) {
          return d.getMaterialType && d.getMaterialType(e);
        }), l.push(Promise.all(this._invokeAll(function(d) {
          return d.extendMaterialParams && d.extendMaterialParams(e, o);
        })));
      }
      r.doubleSided === true && (o.side = Jt);
      const h = r.alphaMode || Xr.OPAQUE;
      if (h === Xr.BLEND ? (o.transparent = true, o.depthWrite = false) : (o.transparent = false, h === Xr.MASK && (o.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)), r.normalTexture !== void 0 && a !== jn && (l.push(t.assignTexture(o, "normalMap", r.normalTexture)), o.normalScale = new Me(1, 1), r.normalTexture.scale !== void 0)) {
        const u = r.normalTexture.scale;
        o.normalScale.set(u, u);
      }
      if (r.occlusionTexture !== void 0 && a !== jn && (l.push(t.assignTexture(o, "aoMap", r.occlusionTexture)), r.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = r.occlusionTexture.strength)), r.emissiveFactor !== void 0 && a !== jn) {
        const u = r.emissiveFactor;
        o.emissive = new we().setRGB(u[0], u[1], u[2], gt);
      }
      return r.emissiveTexture !== void 0 && a !== jn && l.push(t.assignTexture(o, "emissiveMap", r.emissiveTexture, vt)), Promise.all(l).then(function() {
        const u = new a(o);
        return r.name && (u.name = r.name), pn(u, r), t.associations.set(u, {
          materials: e
        }), r.extensions && Xn(i, u, r), u;
      });
    }
    createUniqueName(e) {
      const t = Ke.sanitizeNodeName(e || "");
      return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
    }
    loadGeometries(e) {
      const t = this, n = this.extensions, i = this.primitiveCache;
      function r(o) {
        return n[Oe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o, t).then(function(c) {
          return Oc(c, o, t);
        });
      }
      const a = [];
      for (let o = 0, c = e.length; o < c; o++) {
        const l = e[o], h = q_(l), u = i[h];
        if (u) a.push(u.promise);
        else {
          let d;
          l.extensions && l.extensions[Oe.KHR_DRACO_MESH_COMPRESSION] ? d = r(l) : d = Oc(new Ht(), l, t), i[h] = {
            primitive: l,
            promise: d
          }, a.push(d);
        }
      }
      return Promise.all(a);
    }
    loadMesh(e) {
      const t = this, n = this.json, i = this.extensions, r = n.meshes[e], a = r.primitives, o = [];
      for (let c = 0, l = a.length; c < l; c++) {
        const h = a[c].material === void 0 ? G_(this.cache) : this.getDependency("material", a[c].material);
        o.push(h);
      }
      return o.push(t.loadGeometries(a)), Promise.all(o).then(function(c) {
        const l = c.slice(0, c.length - 1), h = c[c.length - 1], u = [];
        for (let f = 0, g = h.length; f < g; f++) {
          const _ = h[f], m = a[f];
          let p;
          const E = l[f];
          if (m.mode === Bt.TRIANGLES || m.mode === Bt.TRIANGLE_STRIP || m.mode === Bt.TRIANGLE_FAN || m.mode === void 0) p = r.isSkinnedMesh === true ? new ag(_, E) : new pt(_, E), p.isSkinnedMesh === true && p.normalizeSkinWeights(), m.mode === Bt.TRIANGLE_STRIP ? p.geometry = Dc(p.geometry, Zc) : m.mode === Bt.TRIANGLE_FAN && (p.geometry = Dc(p.geometry, ba));
          else if (m.mode === Bt.LINES) p = new hg(_, E);
          else if (m.mode === Bt.LINE_STRIP) p = new Ya(_, E);
          else if (m.mode === Bt.LINE_LOOP) p = new ug(_, E);
          else if (m.mode === Bt.POINTS) p = new dg(_, E);
          else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + m.mode);
          Object.keys(p.geometry.morphAttributes).length > 0 && X_(p, r), p.name = t.createUniqueName(r.name || "mesh_" + e), pn(p, r), m.extensions && Xn(i, p, m), t.assignFinalMaterial(p), u.push(p);
        }
        for (let f = 0, g = u.length; f < g; f++) t.associations.set(u[f], {
          meshes: e,
          primitives: f
        });
        if (u.length === 1) return r.extensions && Xn(i, u[0], r), u[0];
        const d = new Zn();
        r.extensions && Xn(i, d, r), t.associations.set(d, {
          meshes: e
        });
        for (let f = 0, g = u.length; f < g; f++) d.add(u[f]);
        return d;
      });
    }
    loadCamera(e) {
      let t;
      const n = this.json.cameras[e], i = n[n.type];
      if (!i) {
        console.warn("THREE.GLTFLoader: Missing camera parameters.");
        return;
      }
      return n.type === "perspective" ? t = new At(Qc.radToDeg(i.yfov), i.aspectRatio || 1, i.znear || 1, i.zfar || 2e6) : n.type === "orthographic" && (t = new Ga(-i.xmag, i.xmag, i.ymag, -i.ymag, i.znear, i.zfar)), n.name && (t.name = this.createUniqueName(n.name)), pn(t, n), Promise.resolve(t);
    }
    loadSkin(e) {
      const t = this.json.skins[e], n = [];
      for (let i = 0, r = t.joints.length; i < r; i++) n.push(this._loadNodeShallow(t.joints[i]));
      return t.inverseBindMatrices !== void 0 ? n.push(this.getDependency("accessor", t.inverseBindMatrices)) : n.push(null), Promise.all(n).then(function(i) {
        const r = i.pop(), a = i, o = [], c = [];
        for (let l = 0, h = a.length; l < h; l++) {
          const u = a[l];
          if (u) {
            o.push(u);
            const d = new Le();
            r !== null && d.fromArray(r.array, l * 16), c.push(d);
          } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[l]);
        }
        return new qa(o, c);
      });
    }
    loadAnimation(e) {
      const t = this.json, n = this, i = t.animations[e], r = i.name ? i.name : "animation_" + e, a = [], o = [], c = [], l = [], h = [];
      for (let u = 0, d = i.channels.length; u < d; u++) {
        const f = i.channels[u], g = i.samplers[f.sampler], _ = f.target, m = _.node, p = i.parameters !== void 0 ? i.parameters[g.input] : g.input, E = i.parameters !== void 0 ? i.parameters[g.output] : g.output;
        _.node !== void 0 && (a.push(this.getDependency("node", m)), o.push(this.getDependency("accessor", p)), c.push(this.getDependency("accessor", E)), l.push(g), h.push(_));
      }
      return Promise.all([
        Promise.all(a),
        Promise.all(o),
        Promise.all(c),
        Promise.all(l),
        Promise.all(h)
      ]).then(function(u) {
        const d = u[0], f = u[1], g = u[2], _ = u[3], m = u[4], p = [];
        for (let E = 0, y = d.length; E < y; E++) {
          const T = d[E], U = f[E], A = g[E], R = _[E], F = m[E];
          if (T === void 0) continue;
          T.updateMatrix && T.updateMatrix();
          const S = n._createAnimationTracks(T, U, A, R, F);
          if (S) for (let M = 0; M < S.length; M++) p.push(S[M]);
        }
        return new vg(r, void 0, p);
      });
    }
    createNodeMesh(e) {
      const t = this.json, n = this, i = t.nodes[e];
      return i.mesh === void 0 ? null : n.getDependency("mesh", i.mesh).then(function(r) {
        const a = n._getNodeRef(n.meshCache, i.mesh, r);
        return i.weights !== void 0 && a.traverse(function(o) {
          if (o.isMesh) for (let c = 0, l = i.weights.length; c < l; c++) o.morphTargetInfluences[c] = i.weights[c];
        }), a;
      });
    }
    loadNode(e) {
      const t = this.json, n = this, i = t.nodes[e], r = n._loadNodeShallow(e), a = [], o = i.children || [];
      for (let l = 0, h = o.length; l < h; l++) a.push(n.getDependency("node", o[l]));
      const c = i.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", i.skin);
      return Promise.all([
        r,
        Promise.all(a),
        c
      ]).then(function(l) {
        const h = l[0], u = l[1], d = l[2];
        d !== null && h.traverse(function(f) {
          f.isSkinnedMesh && f.bind(d, K_);
        });
        for (let f = 0, g = u.length; f < g; f++) h.add(u[f]);
        return h;
      });
    }
    _loadNodeShallow(e) {
      const t = this.json, n = this.extensions, i = this;
      if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
      const r = t.nodes[e], a = r.name ? i.createUniqueName(r.name) : "", o = [], c = i._invokeOne(function(l) {
        return l.createNodeMesh && l.createNodeMesh(e);
      });
      return c && o.push(c), r.camera !== void 0 && o.push(i.getDependency("camera", r.camera).then(function(l) {
        return i._getNodeRef(i.cameraCache, r.camera, l);
      })), i._invokeAll(function(l) {
        return l.createNodeAttachment && l.createNodeAttachment(e);
      }).forEach(function(l) {
        o.push(l);
      }), this.nodeCache[e] = Promise.all(o).then(function(l) {
        let h;
        if (r.isBone === true ? h = new gl() : l.length > 1 ? h = new Zn() : l.length === 1 ? h = l[0] : h = new tt(), h !== l[0]) for (let u = 0, d = l.length; u < d; u++) h.add(l[u]);
        if (r.name && (h.userData.name = r.name, h.name = a), pn(h, r), r.extensions && Xn(n, h, r), r.matrix !== void 0) {
          const u = new Le();
          u.fromArray(r.matrix), h.applyMatrix4(u);
        } else r.translation !== void 0 && h.position.fromArray(r.translation), r.rotation !== void 0 && h.quaternion.fromArray(r.rotation), r.scale !== void 0 && h.scale.fromArray(r.scale);
        return i.associations.has(h) || i.associations.set(h, {}), i.associations.get(h).nodes = e, h;
      }), this.nodeCache[e];
    }
    loadScene(e) {
      const t = this.extensions, n = this.json.scenes[e], i = this, r = new Zn();
      n.name && (r.name = i.createUniqueName(n.name)), pn(r, n), n.extensions && Xn(t, r, n);
      const a = n.nodes || [], o = [];
      for (let c = 0, l = a.length; c < l; c++) o.push(i.getDependency("node", a[c]));
      return Promise.all(o).then(function(c) {
        for (let h = 0, u = c.length; h < u; h++) r.add(c[h]);
        const l = (h) => {
          const u = /* @__PURE__ */ new Map();
          for (const [d, f] of i.associations) (d instanceof en || d instanceof mt) && u.set(d, f);
          return h.traverse((d) => {
            const f = i.associations.get(d);
            f != null && u.set(d, f);
          }), u;
        };
        return i.associations = l(r), r;
      });
    }
    _createAnimationTracks(e, t, n, i, r) {
      const a = [], o = e.name ? e.name : e.uuid, c = [];
      Rn[r.path] === Rn.weights ? e.traverse(function(d) {
        d.morphTargetInfluences && c.push(d.name ? d.name : d.uuid);
      }) : c.push(o);
      let l;
      switch (Rn[r.path]) {
        case Rn.weights:
          l = Ni;
          break;
        case Rn.rotation:
          l = Oi;
          break;
        case Rn.position:
        case Rn.scale:
          l = Fi;
          break;
        default:
          switch (n.itemSize) {
            case 1:
              l = Ni;
              break;
            case 2:
            case 3:
            default:
              l = Fi;
              break;
          }
          break;
      }
      const h = i.interpolation !== void 0 ? V_[i.interpolation] : ss, u = this._getArrayFromAccessor(n);
      for (let d = 0, f = c.length; d < f; d++) {
        const g = new l(c[d] + "." + Rn[r.path], t.array, u, h);
        i.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(g), a.push(g);
      }
      return a;
    }
    _getArrayFromAccessor(e) {
      let t = e.array;
      if (e.normalized) {
        const n = La(t.constructor), i = new Float32Array(t.length);
        for (let r = 0, a = t.length; r < a; r++) i[r] = t[r] * n;
        t = i;
      }
      return t;
    }
    _createCubicSplineTrackInterpolant(e) {
      e.createInterpolant = function(n) {
        const i = this instanceof Oi ? H_ : wl;
        return new i(this.times, this.values, this.getValueSize() / 3, n);
      }, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
    }
  }
  function Z_(s, e, t) {
    const n = e.attributes, i = new Mn();
    if (n.POSITION !== void 0) {
      const o = t.json.accessors[n.POSITION], c = o.min, l = o.max;
      if (c !== void 0 && l !== void 0) {
        if (i.set(new C(c[0], c[1], c[2]), new C(l[0], l[1], l[2])), o.normalized) {
          const h = La(wi[o.componentType]);
          i.min.multiplyScalar(h), i.max.multiplyScalar(h);
        }
      } else {
        console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        return;
      }
    } else return;
    const r = e.targets;
    if (r !== void 0) {
      const o = new C(), c = new C();
      for (let l = 0, h = r.length; l < h; l++) {
        const u = r[l];
        if (u.POSITION !== void 0) {
          const d = t.json.accessors[u.POSITION], f = d.min, g = d.max;
          if (f !== void 0 && g !== void 0) {
            if (c.setX(Math.max(Math.abs(f[0]), Math.abs(g[0]))), c.setY(Math.max(Math.abs(f[1]), Math.abs(g[1]))), c.setZ(Math.max(Math.abs(f[2]), Math.abs(g[2]))), d.normalized) {
              const _ = La(wi[d.componentType]);
              c.multiplyScalar(_);
            }
            o.max(c);
          } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        }
      }
      i.expandByVector(o);
    }
    s.boundingBox = i;
    const a = new nn();
    i.getCenter(a.center), a.radius = i.min.distanceTo(i.max) / 2, s.boundingSphere = a;
  }
  function Oc(s, e, t) {
    const n = e.attributes, i = [];
    function r(a, o) {
      return t.getDependency("accessor", a).then(function(c) {
        s.setAttribute(o, c);
      });
    }
    for (const a in n) {
      const o = Pa[a] || a.toLowerCase();
      o in s.attributes || i.push(r(n[a], o));
    }
    if (e.indices !== void 0 && !s.index) {
      const a = t.getDependency("accessor", e.indices).then(function(o) {
        s.setIndex(o);
      });
      i.push(a);
    }
    return He.workingColorSpace !== gt && "COLOR_0" in n && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`), pn(s, e), Z_(s, e, t), Promise.all(i).then(function() {
      return e.targets !== void 0 ? W_(s, e.targets, t) : s;
    });
  }
  const Yr = /* @__PURE__ */ new WeakMap();
  class $_ extends ei {
    constructor(e) {
      super(e), this.decoderPath = "", this.decoderConfig = {}, this.decoderBinary = null, this.decoderPending = null, this.workerLimit = 4, this.workerPool = [], this.workerNextTaskID = 1, this.workerSourceURL = "", this.defaultAttributeIDs = {
        position: "POSITION",
        normal: "NORMAL",
        color: "COLOR",
        uv: "TEX_COORD"
      }, this.defaultAttributeTypes = {
        position: "Float32Array",
        normal: "Float32Array",
        color: "Float32Array",
        uv: "Float32Array"
      };
    }
    setDecoderPath(e) {
      return this.decoderPath = e, this;
    }
    setDecoderConfig(e) {
      return this.decoderConfig = e, this;
    }
    setWorkerLimit(e) {
      return this.workerLimit = e, this;
    }
    load(e, t, n, i) {
      const r = new tr(this.manager);
      r.setPath(this.path), r.setResponseType("arraybuffer"), r.setRequestHeader(this.requestHeader), r.setWithCredentials(this.withCredentials), r.load(e, (a) => {
        this.parse(a, t, i);
      }, n, i);
    }
    parse(e, t, n = () => {
    }) {
      this.decodeDracoFile(e, t, null, null, vt, n).catch(n);
    }
    decodeDracoFile(e, t, n, i, r = gt, a = () => {
    }) {
      const o = {
        attributeIDs: n || this.defaultAttributeIDs,
        attributeTypes: i || this.defaultAttributeTypes,
        useUniqueIDs: !!n,
        vertexColorSpace: r
      };
      return this.decodeGeometry(e, o).then(t).catch(a);
    }
    decodeGeometry(e, t) {
      const n = JSON.stringify(t);
      if (Yr.has(e)) {
        const c = Yr.get(e);
        if (c.key === n) return c.promise;
        if (e.byteLength === 0) throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.");
      }
      let i;
      const r = this.workerNextTaskID++, a = e.byteLength, o = this._getWorker(r, a).then((c) => (i = c, new Promise((l, h) => {
        i._callbacks[r] = {
          resolve: l,
          reject: h
        }, i.postMessage({
          type: "decode",
          id: r,
          taskConfig: t,
          buffer: e
        }, [
          e
        ]);
      }))).then((c) => this._createGeometry(c.geometry));
      return o.catch(() => true).then(() => {
        i && r && this._releaseTask(i, r);
      }), Yr.set(e, {
        key: n,
        promise: o
      }), o;
    }
    _createGeometry(e) {
      const t = new Ht();
      e.index && t.setIndex(new yt(e.index.array, 1));
      for (let n = 0; n < e.attributes.length; n++) {
        const i = e.attributes[n], r = i.name, a = i.array, o = i.itemSize, c = new yt(a, o);
        r === "color" && (this._assignVertexColorSpace(c, i.vertexColorSpace), c.normalized = !(a instanceof Float32Array)), t.setAttribute(r, c);
      }
      return t;
    }
    _assignVertexColorSpace(e, t) {
      if (t !== vt) return;
      const n = new we();
      for (let i = 0, r = e.count; i < r; i++) n.fromBufferAttribute(e, i).convertSRGBToLinear(), e.setXYZ(i, n.r, n.g, n.b);
    }
    _loadLibrary(e, t) {
      const n = new tr(this.manager);
      return n.setPath(this.decoderPath), n.setResponseType(t), n.setWithCredentials(this.withCredentials), new Promise((i, r) => {
        n.load(e, i, void 0, r);
      });
    }
    preload() {
      return this._initDecoder(), this;
    }
    _initDecoder() {
      if (this.decoderPending) return this.decoderPending;
      const e = typeof WebAssembly != "object" || this.decoderConfig.type === "js", t = [];
      return e ? t.push(this._loadLibrary("draco_decoder.js", "text")) : (t.push(this._loadLibrary("draco_wasm_wrapper.js", "text")), t.push(this._loadLibrary("draco_decoder.wasm", "arraybuffer"))), this.decoderPending = Promise.all(t).then((n) => {
        const i = n[0];
        e || (this.decoderConfig.wasmBinary = n[1]);
        const r = J_.toString(), a = [
          "/* draco decoder */",
          i,
          "",
          "/* worker */",
          r.substring(r.indexOf("{") + 1, r.lastIndexOf("}"))
        ].join(`
`);
        this.workerSourceURL = URL.createObjectURL(new Blob([
          a
        ]));
      }), this.decoderPending;
    }
    _getWorker(e, t) {
      return this._initDecoder().then(() => {
        if (this.workerPool.length < this.workerLimit) {
          const i = new Worker(this.workerSourceURL);
          i._callbacks = {}, i._taskCosts = {}, i._taskLoad = 0, i.postMessage({
            type: "init",
            decoderConfig: this.decoderConfig
          }), i.onmessage = function(r) {
            const a = r.data;
            switch (a.type) {
              case "decode":
                i._callbacks[a.id].resolve(a);
                break;
              case "error":
                i._callbacks[a.id].reject(a);
                break;
              default:
                console.error('THREE.DRACOLoader: Unexpected message, "' + a.type + '"');
            }
          }, this.workerPool.push(i);
        } else this.workerPool.sort(function(i, r) {
          return i._taskLoad > r._taskLoad ? -1 : 1;
        });
        const n = this.workerPool[this.workerPool.length - 1];
        return n._taskCosts[e] = t, n._taskLoad += t, n;
      });
    }
    _releaseTask(e, t) {
      e._taskLoad -= e._taskCosts[t], delete e._callbacks[t], delete e._taskCosts[t];
    }
    debug() {
      console.log("Task load: ", this.workerPool.map((e) => e._taskLoad));
    }
    dispose() {
      for (let e = 0; e < this.workerPool.length; ++e) this.workerPool[e].terminate();
      return this.workerPool.length = 0, this.workerSourceURL !== "" && URL.revokeObjectURL(this.workerSourceURL), this;
    }
  }
  function J_() {
    let s, e;
    onmessage = function(a) {
      const o = a.data;
      switch (o.type) {
        case "init":
          s = o.decoderConfig, e = new Promise(function(h) {
            s.onModuleLoaded = function(u) {
              h({
                draco: u
              });
            }, DracoDecoderModule(s);
          });
          break;
        case "decode":
          const c = o.buffer, l = o.taskConfig;
          e.then((h) => {
            const u = h.draco, d = new u.Decoder();
            try {
              const f = t(u, d, new Int8Array(c), l), g = f.attributes.map((_) => _.array.buffer);
              f.index && g.push(f.index.array.buffer), self.postMessage({
                type: "decode",
                id: o.id,
                geometry: f
              }, g);
            } catch (f) {
              console.error(f), self.postMessage({
                type: "error",
                id: o.id,
                error: f.message
              });
            } finally {
              u.destroy(d);
            }
          });
          break;
      }
    };
    function t(a, o, c, l) {
      const h = l.attributeIDs, u = l.attributeTypes;
      let d, f;
      const g = o.GetEncodedGeometryType(c);
      if (g === a.TRIANGULAR_MESH) d = new a.Mesh(), f = o.DecodeArrayToMesh(c, c.byteLength, d);
      else if (g === a.POINT_CLOUD) d = new a.PointCloud(), f = o.DecodeArrayToPointCloud(c, c.byteLength, d);
      else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");
      if (!f.ok() || d.ptr === 0) throw new Error("THREE.DRACOLoader: Decoding failed: " + f.error_msg());
      const _ = {
        index: null,
        attributes: []
      };
      for (const m in h) {
        const p = self[u[m]];
        let E, y;
        if (l.useUniqueIDs) y = h[m], E = o.GetAttributeByUniqueId(d, y);
        else {
          if (y = o.GetAttributeId(d, a[h[m]]), y === -1) continue;
          E = o.GetAttribute(d, y);
        }
        const T = i(a, o, d, m, p, E);
        m === "color" && (T.vertexColorSpace = l.vertexColorSpace), _.attributes.push(T);
      }
      return g === a.TRIANGULAR_MESH && (_.index = n(a, o, d)), a.destroy(d), _;
    }
    function n(a, o, c) {
      const h = c.num_faces() * 3, u = h * 4, d = a._malloc(u);
      o.GetTrianglesUInt32Array(c, u, d);
      const f = new Uint32Array(a.HEAPF32.buffer, d, h).slice();
      return a._free(d), {
        array: f,
        itemSize: 1
      };
    }
    function i(a, o, c, l, h, u) {
      const d = u.num_components(), g = c.num_points() * d, _ = g * h.BYTES_PER_ELEMENT, m = r(a, h), p = a._malloc(_);
      o.GetAttributeDataArrayForAllPoints(c, u, m, _, p);
      const E = new h(a.HEAPF32.buffer, p, g).slice();
      return a._free(p), {
        name: l,
        array: E,
        itemSize: d
      };
    }
    function r(a, o) {
      switch (o) {
        case Float32Array:
          return a.DT_FLOAT32;
        case Int8Array:
          return a.DT_INT8;
        case Int16Array:
          return a.DT_INT16;
        case Int32Array:
          return a.DT_INT32;
        case Uint8Array:
          return a.DT_UINT8;
        case Uint16Array:
          return a.DT_UINT16;
        case Uint32Array:
          return a.DT_UINT32;
      }
    }
  }
  const Q_ = [], Rl = or((s) => ({
    assetsToLoad: Q_,
    loadedAssets: {},
    addLoadedAsset: (e, t) => s((n) => ({
      loadedAssets: {
        ...n.loadedAssets,
        [t]: e
      }
    }))
  }));
  class ex {
    constructor() {
      this.assetStore = Rl.getState(), this.assetsToLoad = this.assetStore.assetsToLoad, this.addLoadedAsset = this.assetStore.addLoadedAsset, this.instantiateLoaders(), this.startLoading();
    }
    instantiateLoaders() {
      const e = new $_();
      e.setDecoderPath("/draco/"), this.gltfLoader = new g_(), this.gltfLoader.setDRACOLoader(e), this.textureLoader = new Sl();
    }
    startLoading() {
      this.assetsToLoad.forEach((e) => {
        e.type === "texture" && this.textureLoader.load(e.path, (t) => {
          this.addLoadedAsset(t, e.id);
        }), e.type === "model" && this.gltfLoader.load(e.path, (t) => {
          this.addLoadedAsset(t, e.id);
        });
      });
    }
  }
  class tx {
    constructor() {
      this.assetStore = Rl, this.overlay = document.querySelector(".overlay"), this.loading = document.querySelector(".loading"), this.startButton = document.querySelector(".start"), this.assetStore.subscribe((e) => {
        this.numberOfLoadedAssets = Object.keys(e.loadedAssets).length, this.numberOfAssetsToLoad = e.assetsToLoad.length, this.progress = this.numberOfLoadedAssets / this.numberOfAssetsToLoad, this.progress = Math.trunc(this.progress * 100), document.getElementById("progressPercentage").innerHTML = this.progress, this.progress === 100 && (this.loading.classList.add("fade"), window.setTimeout(() => this.ready(), 1200));
      });
    }
    ready() {
      this.loading.remove(), this.startButton.style.display = "inline", this.startButton.classList.add("fadeIn"), this.startButton.addEventListener("click", () => {
        console.log("started"), this.overlay.classList.add("fade"), this.startButton.classList.add("fadeOut"), window.setTimeout(() => {
          this.overlay.remove(), this.startButton.remove();
        }, 2e3);
      }, {
        once: true
      });
    }
  }
  class nx {
    constructor() {
      this.startListening(), this.inputStore = Zt;
    }
    startListening() {
      window.addEventListener("keydown", (e) => this.onKeyDown(e)), window.addEventListener("keyup", (e) => this.onKeyUp(e));
    }
    onKeyDown(e) {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          Zt.setState({
            forward: true
          });
          break;
        case "KeyA":
        case "ArrowLeft":
          Zt.setState({
            left: true
          });
          break;
        case "KeyS":
        case "ArrowDown":
          Zt.setState({
            backward: true
          });
          break;
        case "KeyD":
        case "ArrowRight":
          Zt.setState({
            right: true
          });
          break;
      }
    }
    onKeyUp(e) {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          Zt.setState({
            forward: false
          });
          break;
        case "KeyA":
        case "ArrowLeft":
          Zt.setState({
            left: false
          });
          break;
        case "KeyS":
        case "ArrowDown":
          Zt.setState({
            backward: false
          });
          break;
        case "KeyD":
        case "ArrowRight":
          Zt.setState({
            right: false
          });
          break;
      }
    }
  }
  let Kr = null;
  class Fn {
    constructor() {
      if (Kr) return Kr;
      Kr = this, this.canvas = document.querySelector("canvas.threejs"), this.scene = new ig(), this.assetLoader = new ex(), this.preloader = new tx(), this.inputController = new nx(), this.world = new p_(), this.camera = new r_(), this.renderer = new a_(), this.loop = new o_(), this.resize = new m_();
    }
  }
  new Fn();
})();
