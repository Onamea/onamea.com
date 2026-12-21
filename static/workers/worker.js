var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/_dnt.polyfills.js
if (!Object.hasOwn) {
  Object.defineProperty(Object, "hasOwn", {
    value: function(object, property) {
      if (object == null) {
        throw new TypeError("Cannot convert undefined or null to object");
      }
      return Object.prototype.hasOwnProperty.call(Object(object), property);
    },
    configurable: true,
    enumerable: false,
    writable: true
  });
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_Ed25519.js
var Crypto_Ed25519_exports = {};
__export(Crypto_Ed25519_exports, {
  INDEX: () => INDEX,
  MNEMONIC_SUPPORTED: () => MNEMONIC_SUPPORTED,
  NAME: () => NAME,
  PRIMARY_KEY_LENGTH: () => PRIMARY_KEY_LENGTH,
  PRIVATE_KEY_LENGTH: () => PRIVATE_KEY_LENGTH,
  PUBLIC_KEY_LENGTH: () => PUBLIC_KEY_LENGTH,
  SIGNATURE_LENGTH: () => SIGNATURE_LENGTH,
  XPUB_SUPPORTED: () => XPUB_SUPPORTED,
  appendCryptoIndexToPrimaryChars: () => appendCryptoIndexToPrimaryChars2,
  derivePublicKeyFromXPub: () => derivePublicKeyFromXPub2,
  displayPrivateKey: () => displayPrivateKey3,
  displayPublicKey: () => displayPublicKey3,
  displaySignature: () => displaySignature2,
  generateKeyPair: () => generateKeyPair2,
  isPrimaryKey: () => isPrimaryKey2,
  isPrivateKey: () => isPrivateKey2,
  isPrivateKeyDisplay: () => isPrivateKeyDisplay2,
  isPublicKey: () => isPublicKey2,
  isPublicKeyDisplay: () => isPublicKeyDisplay2,
  isSignature: () => isSignature2,
  isSignatureDisplay: () => isSignatureDisplay2,
  keyPairFromMnemonic: () => keyPairFromMnemonic2,
  keyPairFromPrivateKey: () => keyPairFromPrivateKey2,
  primaryKeyToPublicKey: () => primaryKeyToPublicKey2,
  publicKeyToPrimaryKey: () => publicKeyToPrimaryKey2,
  sign: () => sign2,
  splitPrimaryKeyAndCryptoIndex: () => splitPrimaryKeyAndCryptoIndex2,
  verify: () => verify2
});

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/ed25519/3.1.0/index.js
var ed25519_CURVE = Object.freeze({
  p: 0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffedn,
  n: 0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3edn,
  h: 8n,
  a: 0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffecn,
  d: 0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3n,
  Gx: 0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51an,
  Gy: 0x6666666666666666666666666666666666666666666666666666666666666658n
});
var { p: P, n: N, Gx, Gy, a: _a, d: _d, h } = ed25519_CURVE;
var L = 32;
var captureTrace = (...args) => {
  if ("captureStackTrace" in Error && typeof Error.captureStackTrace === "function") {
    Error.captureStackTrace(...args);
  }
};
var err = (message = "") => {
  const e = new Error(message);
  captureTrace(e, err);
  throw e;
};
var isBig = (n) => typeof n === "bigint";
var isStr = (s) => typeof s === "string";
var isBytes = (a) => a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
var abytes = (value, length, title = "") => {
  const bytes = isBytes(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    const msg = prefix + "expected Uint8Array" + ofLen + ", got " + got;
    throw bytes ? new RangeError(msg) : new TypeError(msg);
  }
  return value;
};
var u8n = (len) => new Uint8Array(len);
var u8fr = (buf) => Uint8Array.from(buf);
var padh = (n, pad) => n.toString(16).padStart(pad, "0");
var bytesToHex = (b) => Array.from(abytes(b)).map((e) => padh(e, 2)).join("");
var C = {
  _0: 48,
  _9: 57,
  A: 65,
  F: 70,
  a: 97,
  f: 102
};
var _ch = (ch) => {
  if (ch >= C._0 && ch <= C._9) return ch - C._0;
  if (ch >= C.A && ch <= C.F) return ch - (C.A - 10);
  if (ch >= C.a && ch <= C.f) return ch - (C.a - 10);
  return;
};
var hexToBytes = (hex) => {
  const e = "hex invalid";
  if (!isStr(hex)) return err(e);
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2) return err(e);
  const array = u8n(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = _ch(hex.charCodeAt(hi));
    const n2 = _ch(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) return err(e);
    array[ai] = n1 * 16 + n2;
  }
  return array;
};
var cr = () => globalThis?.crypto;
var subtle = () => cr()?.subtle ?? err("crypto.subtle must be defined, consider polyfill");
var concatBytes = (...arrs) => {
  let len = 0;
  for (const a of arrs) len += abytes(a).length;
  const r = u8n(len);
  let pad = 0;
  arrs.forEach((a) => {
    r.set(a, pad);
    pad += a.length;
  });
  return r;
};
var big = BigInt;
var assertRange = (n, min, max, msg = "bad number: out of range") => {
  if (!isBig(n)) throw new TypeError(msg);
  if (min <= n && n < max) return n;
  throw new RangeError(msg);
};
var M = (a, b = P) => {
  const r = a % b;
  return r >= 0n ? r : b + r;
};
var P_MASK = (1n << 255n) - 1n;
var modP = (num) => {
  if (num < 0n) err("negative coordinate");
  let r = (num >> 255n) * 19n + (num & P_MASK);
  r = (r >> 255n) * 19n + (r & P_MASK);
  return r % P;
};
var modN = (a) => M(a, N);
var invert = (num, md) => {
  if (num === 0n || md <= 0n) err("no inverse n=" + num + " mod=" + md);
  let a = M(num, md), b = md, x = 0n, y = 1n, u = 1n, v = 0n;
  while (a !== 0n) {
    const q = b / a, r = b % a;
    const m = x - u * q, n = y - v * q;
    b = a, a = r, x = u, y = v, u = m, v = n;
  }
  return b === 1n ? M(x, md) : err("no inverse");
};
var callHash = (name) => {
  const fn = hashes[name];
  if (typeof fn !== "function") err("hashes." + name + " not set");
  return fn;
};
var checkDigest = (value) => abytes(value, 64, "digest");
var apoint = (p) => p instanceof Point ? p : err("Point expected");
var B256 = 2n ** 256n;
var Point = class _Point {
  static BASE;
  static ZERO;
  X;
  Y;
  Z;
  T;
  // Constructor only bounds-checks and freezes XYZT coordinates; it does not prove the point is
  // on-curve or that T matches X*Y/Z.
  constructor(X, Y, Z, T) {
    const max = B256;
    this.X = assertRange(X, 0n, max);
    this.Y = assertRange(Y, 0n, max);
    this.Z = assertRange(Z, 1n, max);
    this.T = assertRange(T, 0n, max);
    Object.freeze(this);
  }
  static CURVE() {
    return ed25519_CURVE;
  }
  static fromAffine(p) {
    return new _Point(p.x, p.y, 1n, modP(p.x * p.y));
  }
  /** RFC8032 5.1.3: Bytes to Point. */
  static fromBytes(hex, zip215 = false) {
    const d = _d;
    const normed = u8fr(abytes(hex, L));
    const lastByte = hex[31];
    normed[31] = lastByte & ~128;
    const y = bytesToNumberLE(normed);
    const max = zip215 ? B256 : P;
    assertRange(y, 0n, max);
    const y2 = modP(y * y);
    const u = M(y2 - 1n);
    const v = modP(d * y2 + 1n);
    let { isValid, value: x } = uvRatio(u, v);
    if (!isValid) err("bad point: y not sqrt");
    const isXOdd = (x & 1n) === 1n;
    const isLastByteOdd = (lastByte & 128) !== 0;
    if (!zip215 && x === 0n && isLastByteOdd) err("bad point: x==0, isLastByteOdd");
    if (isLastByteOdd !== isXOdd) x = M(-x);
    return new _Point(x, y, 1n, modP(x * y));
  }
  static fromHex(hex, zip215) {
    return _Point.fromBytes(hexToBytes(hex), zip215);
  }
  get x() {
    return this.toAffine().x;
  }
  get y() {
    return this.toAffine().y;
  }
  /** Checks if the point is valid and on-curve. */
  assertValidity() {
    const a = _a;
    const d = _d;
    const p = this;
    if (p.is0()) return err("bad point: ZERO");
    const { X, Y, Z, T } = p;
    const X2 = modP(X * X);
    const Y2 = modP(Y * Y);
    const Z2 = modP(Z * Z);
    const Z4 = modP(Z2 * Z2);
    const aX2 = modP(X2 * a);
    const left = modP(Z2 * (aX2 + Y2));
    const right = M(Z4 + modP(d * modP(X2 * Y2)));
    if (left !== right) return err("bad point: equation left != right (1)");
    const XY = modP(X * Y);
    const ZT = modP(Z * T);
    if (XY !== ZT) return err("bad point: equation left != right (2)");
    return this;
  }
  /** Equality check: compare points P&Q. */
  equals(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
    const X1Z2 = modP(X1 * Z2);
    const X2Z1 = modP(X2 * Z1);
    const Y1Z2 = modP(Y1 * Z2);
    const Y2Z1 = modP(Y2 * Z1);
    return X1Z2 === X2Z1 && Y1Z2 === Y2Z1;
  }
  is0() {
    return this.equals(I);
  }
  /** Flip point over y coordinate. */
  negate() {
    return new _Point(M(-this.X), this.Y, this.Z, M(-this.T));
  }
  /** Point doubling. Complete formula. Cost: `4M + 4S + 1*a + 6add + 1*2`. */
  double() {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const a = _a;
    const A = modP(X1 * X1);
    const B = modP(Y1 * Y1);
    const C3 = modP(2n * Z1 * Z1);
    const D2 = modP(a * A);
    const x1y1 = M(X1 + Y1);
    const E = M(modP(x1y1 * x1y1) - A - B);
    const G3 = M(D2 + B);
    const F2 = M(G3 - C3);
    const H = M(D2 - B);
    const X3 = modP(E * F2);
    const Y3 = modP(G3 * H);
    const T3 = modP(E * H);
    const Z3 = modP(F2 * G3);
    return new _Point(X3, Y3, Z3, T3);
  }
  /** Point addition. Complete formula. Cost: `8M + 1*k + 8add + 1*2`. */
  add(other) {
    const { X: X1, Y: Y1, Z: Z1, T: T1 } = this;
    const { X: X2, Y: Y2, Z: Z2, T: T2 } = apoint(other);
    const a = _a;
    const d = _d;
    const A = modP(X1 * X2);
    const B = modP(Y1 * Y2);
    const C3 = modP(modP(T1 * d) * T2);
    const D2 = modP(Z1 * Z2);
    const E = M(modP(M(X1 + Y1) * M(X2 + Y2)) - A - B);
    const F2 = M(D2 - C3);
    const G3 = M(D2 + C3);
    const H = M(B - modP(a * A));
    const X3 = modP(E * F2);
    const Y3 = modP(G3 * H);
    const T3 = modP(E * H);
    const Z3 = modP(F2 * G3);
    return new _Point(X3, Y3, Z3, T3);
  }
  subtract(other) {
    return this.add(apoint(other).negate());
  }
  /**
     * Point-by-scalar multiplication. Safe mode requires `1 <= n < CURVE.n`.
     * Unsafe mode additionally permits `n = 0` and returns the identity point for that case.
     * Uses {@link wNAF} for base point.
     * Uses fake point to mitigate side-channel leakage.
     * @param n - scalar by which point is multiplied
     * @param safe - safe mode guards against timing attacks; unsafe mode is faster
     */
  multiply(n, safe = true) {
    if (!safe && n === 0n) return I;
    assertRange(n, 1n, N);
    if (!safe && this.is0()) return I;
    if (n === 1n) return this;
    if (this.equals(G)) return wNAF(n).p;
    let p = I;
    let f = G;
    for (let d = this; n > 0n; d = d.double(), n >>= 1n) {
      if (n & 1n) p = p.add(d);
      else if (safe) f = f.add(d);
    }
    return p;
  }
  multiplyUnsafe(scalar) {
    return this.multiply(scalar, false);
  }
  /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
  toAffine() {
    const { X, Y, Z } = this;
    if (this.equals(I)) return {
      x: 0n,
      y: 1n
    };
    const iz = invert(Z, P);
    if (modP(Z * iz) !== 1n) err("invalid inverse");
    const x = modP(X * iz);
    const y = modP(Y * iz);
    return {
      x,
      y
    };
  }
  toBytes() {
    const { x, y } = this.toAffine();
    const b = numTo32bLE(y);
    b[31] |= x & 1n ? 128 : 0;
    return b;
  }
  toHex() {
    return bytesToHex(this.toBytes());
  }
  clearCofactor() {
    return this.multiply(big(h), false);
  }
  isSmallOrder() {
    return this.clearCofactor().is0();
  }
  isTorsionFree() {
    let p = this.multiply(N / 2n, false).double();
    if (N % 2n) p = p.add(this);
    return p.is0();
  }
};
var G = new Point(Gx, Gy, 1n, M(Gx * Gy));
var I = new Point(0n, 1n, 1n, 0n);
Point.BASE = G;
Point.ZERO = I;
var numTo32bLE = (num) => hexToBytes(padh(assertRange(num, 0n, B256), 64)).reverse();
var bytesToNumberLE = (b) => big("0x" + bytesToHex(u8fr(abytes(b)).reverse()));
var pow2 = (x, power) => {
  let r = x;
  while (power-- > 0n) {
    r = modP(r * r);
  }
  return r;
};
var pow_2_252_3 = (x) => {
  const x2 = modP(x * x);
  const b2 = modP(x2 * x);
  const b4 = modP(pow2(b2, 2n) * b2);
  const b5 = modP(pow2(b4, 1n) * x);
  const b10 = modP(pow2(b5, 5n) * b5);
  const b20 = modP(pow2(b10, 10n) * b10);
  const b40 = modP(pow2(b20, 20n) * b20);
  const b80 = modP(pow2(b40, 40n) * b40);
  const b160 = modP(pow2(b80, 80n) * b80);
  const b240 = modP(pow2(b160, 80n) * b80);
  const b250 = modP(pow2(b240, 10n) * b10);
  const pow_p_5_8 = modP(pow2(b250, 2n) * x);
  return {
    pow_p_5_8,
    b2
  };
};
var RM1 = 0x2b8324804fc1df0b2b4d00993dfbd7a72f431806ad2fe478c4ee1b274a0ea0b0n;
var uvRatio = (u, v) => {
  const v3 = modP(v * modP(v * v));
  const v7 = modP(modP(v3 * v3) * v);
  const pow = pow_2_252_3(modP(u * v7)).pow_p_5_8;
  let x = modP(u * modP(v3 * pow));
  const vx2 = modP(v * modP(x * x));
  const root1 = x;
  const root2 = modP(x * RM1);
  const useRoot1 = vx2 === u;
  const useRoot2 = vx2 === M(-u);
  const noRoot = vx2 === M(-u * RM1);
  if (useRoot1) x = root1;
  if (useRoot2 || noRoot) x = root2;
  if ((M(x) & 1n) === 1n) x = M(-x);
  return {
    isValid: useRoot1 || useRoot2,
    value: x
  };
};
var modL_LE = (hash) => modN(bytesToNumberLE(hash));
var sha512s = (...m) => checkDigest(callHash("sha512")(concatBytes(...m)));
var hash2extK = (hashed) => {
  const copy = u8fr(hashed);
  const head = copy.slice(0, 32);
  head[0] &= 248;
  head[31] &= 127;
  head[31] |= 64;
  const prefix = copy.slice(32, 64);
  const scalar = modL_LE(head);
  const point = G.multiply(scalar);
  const pointBytes = point.toBytes();
  return {
    head,
    prefix,
    scalar,
    point,
    pointBytes
  };
};
var getExtendedPublicKey = (secretKey) => hash2extK(sha512s(abytes(secretKey, L)));
var getPublicKey = (priv) => getExtendedPublicKey(priv).pointBytes;
var hashes = {
  sha512Async: async (message) => {
    const s = subtle();
    const m = concatBytes(message);
    return u8n(await s.digest("SHA-512", m.buffer));
  },
  sha512: void 0
};
var W = 8;
var scalarBits = 256;
var pwindows = Math.ceil(scalarBits / W) + 1;
var pwindowSize = 2 ** (W - 1);
var precompute = () => {
  const points = [];
  let p = G;
  let b = p;
  for (let w = 0; w < pwindows; w++) {
    b = p;
    points.push(b);
    for (let i = 1; i < pwindowSize; i++) {
      b = b.add(p);
      points.push(b);
    }
    p = b.double();
  }
  return points;
};
var Gpows = void 0;
var ctneg = (cnd, p) => {
  const n = p.negate();
  return cnd ? n : p;
};
var wNAF = (n) => {
  const comp = Gpows || (Gpows = precompute());
  let p = I;
  let f = G;
  const pow_2_w = 2 ** W;
  const maxNum = pow_2_w;
  const mask = big(pow_2_w - 1);
  const shiftBy = big(W);
  for (let w = 0; w < pwindows; w++) {
    let wbits = Number(n & mask);
    n >>= shiftBy;
    if (wbits > pwindowSize) {
      wbits -= maxNum;
      n += 1n;
    }
    const off = w * pwindowSize;
    const offF = off;
    const offP = off + Math.abs(wbits) - 1;
    const isEven2 = w % 2 !== 0;
    const isNeg = wbits < 0;
    if (wbits === 0) {
      f = f.add(ctneg(isEven2, comp[offF]));
    } else {
      p = p.add(ctneg(isNeg, comp[offP]));
    }
  }
  if (n !== 0n) err("invalid wnaf");
  return {
    p,
    f
  };
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.3.0/src/_u64.js
var U32_MASK64 = /* @__PURE__ */ (() => BigInt(2 ** 32 - 1))();
var _32n = /* @__PURE__ */ BigInt(32);
function fromBig(n, le = false) {
  if (le) return {
    h: Number(n & U32_MASK64),
    l: Number(n >> _32n & U32_MASK64)
  };
  return {
    h: Number(n >> _32n & U32_MASK64) | 0,
    l: Number(n & U32_MASK64) | 0
  };
}
function split(lst, le = false) {
  const len = lst.length;
  let Ah = new Uint32Array(len);
  let Al = new Uint32Array(len);
  for (let i = 0; i < len; i++) {
    const { h: h2, l } = fromBig(lst[i], le);
    [Ah[i], Al[i]] = [
      h2,
      l
    ];
  }
  return [
    Ah,
    Al
  ];
}
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE2) {
  const h2 = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE2 ? l : h2, isLE2);
  view.setUint32(byteOffset + 4, isLE2 ? h2 : l, isLE2);
}
var shrSH = (h2, _l, s) => h2 >>> s;
var shrSL = (h2, l, s) => h2 << 32 - s | l >>> s;
var rotrSH = (h2, l, s) => h2 >>> s | l << 32 - s;
var rotrSL = (h2, l, s) => h2 << 32 - s | l >>> s;
var rotrBH = (h2, l, s) => h2 << 64 - s | l >>> s - 32;
var rotrBL = (h2, l, s) => h2 >>> s - 32 | l << 64 - s;
function add(Ah, Al, Bh, Bl) {
  const l = (Al >>> 0) + (Bl >>> 0);
  return {
    h: Ah + Bh + (l / 2 ** 32 | 0) | 0,
    l: l | 0
  };
}
var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.3.0/src/utils.js
function isBytes2(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number") throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes2(value, length, title = "") {
  if (isBytes2(value) && (length === void 0 || value.length === length)) return value;
  if (length !== void 0) anumber(length, "length");
  const bytes = isBytes2(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes) throw new TypeError(message);
  throw new RangeError(message);
}
var aobject = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value)) throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
function aexists(instance, checkFinished = true) {
  if (instance.destroyed) throw new Error("hash was destroyed");
  if (checkFinished && instance.finished) throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes2(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function checkOpts(defaults, opts, title = "opts") {
  aobject(defaults, "defaults");
  if (opts !== void 0) aobject(opts, title);
  const merged = Object.assign(defaults, opts);
  return merged;
}
function createHasher(hashCons, info = {}) {
  if (typeof hashCons !== "function") throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([
    6,
    9,
    96,
    134,
    72,
    1,
    101,
    3,
    4,
    2,
    suffix
  ])
});

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.3.0/src/_md.js
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE2) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE2;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes2(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen) this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed) this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE: isLE2 } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE2);
    this.process(view, 0);
    this.roundClean();
    const oview = out === buffer ? view : createView(out);
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length) throw new Error("invalid outputLen");
    for (let i = 0; i < outLen; i++) oview.setUint32(4 * i, state[i], isLE2);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos) to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
var SHA512_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.3.0/src/sha2.js
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA2_32B = class extends HashMD {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and makes sha256 3x slower (measured).
  A = 0;
  B = 0;
  C = 0;
  D = 0;
  E = 0;
  F = 0;
  G = 0;
  H = 0;
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    this.A = IV[0] | 0;
    this.B = IV[1] | 0;
    this.C = IV[2] | 0;
    this.D = IV[3] | 0;
    this.E = IV[4] | 0;
    this.F = IV[5] | 0;
    this.G = IV[6] | 0;
    this.H = IV[7] | 0;
  }
  get() {
    const { A, B, C: C3, D: D2, E, F: F2, G: G3, H } = this;
    return [
      A,
      B,
      C3,
      D2,
      E,
      F2,
      G3,
      H
    ];
  }
  // prettier-ignore
  set(A, B, C3, D2, E, F2, G3, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C3 | 0;
    this.D = D2 | 0;
    this.E = E | 0;
    this.F = F2 | 0;
    this.G = G3 | 0;
    this.H = H | 0;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4) SHA256_W[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W[i - 15];
      const W22 = SHA256_W[i - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s1 = rotr(W22, 17) ^ rotr(W22, 19) ^ W22 >>> 10;
      SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
    }
    let { A, B, C: C3, D: D2, E, F: F2, G: G3, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F2, G3) + SHA256_K[i] + SHA256_W[i] | 0;
      const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
      const T2 = sigma0 + Maj(A, B, C3) | 0;
      H = G3;
      G3 = F2;
      F2 = E;
      E = D2 + T1 | 0;
      D2 = C3;
      C3 = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C3 = C3 + this.C | 0;
    D2 = D2 + this.D | 0;
    E = E + this.E | 0;
    F2 = F2 + this.F | 0;
    G3 = G3 + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C3, D2, E, F2, G3, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var K512 = /* @__PURE__ */ (() => split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((n) => BigInt(n))))();
var SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
var SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
var SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
var SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
var SHA2_64B = class extends HashMD {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // h -- high 32 bits, l -- low 32 bits
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and slows hashing down (measured on sha256).
  Ah = 0;
  Al = 0;
  Bh = 0;
  Bl = 0;
  Ch = 0;
  Cl = 0;
  Dh = 0;
  Dl = 0;
  Eh = 0;
  El = 0;
  Fh = 0;
  Fl = 0;
  Gh = 0;
  Gl = 0;
  Hh = 0;
  Hl = 0;
  constructor(outputLen, IV) {
    super(128, outputLen, 16, false);
    this.Ah = IV[0] | 0;
    this.Al = IV[1] | 0;
    this.Bh = IV[2] | 0;
    this.Bl = IV[3] | 0;
    this.Ch = IV[4] | 0;
    this.Cl = IV[5] | 0;
    this.Dh = IV[6] | 0;
    this.Dl = IV[7] | 0;
    this.Eh = IV[8] | 0;
    this.El = IV[9] | 0;
    this.Fh = IV[10] | 0;
    this.Fl = IV[11] | 0;
    this.Gh = IV[12] | 0;
    this.Gl = IV[13] | 0;
    this.Hh = IV[14] | 0;
    this.Hl = IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
    return [
      Ah,
      Al,
      Bh,
      Bl,
      Ch,
      Cl,
      Dh,
      Dl,
      Eh,
      El,
      Fh,
      Fl,
      Gh,
      Gl,
      Hh,
      Hl
    ];
  }
  // prettier-ignore
  set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
    this.Ah = Ah | 0;
    this.Al = Al | 0;
    this.Bh = Bh | 0;
    this.Bl = Bl | 0;
    this.Ch = Ch | 0;
    this.Cl = Cl | 0;
    this.Dh = Dh | 0;
    this.Dl = Dl | 0;
    this.Eh = Eh | 0;
    this.El = El | 0;
    this.Fh = Fh | 0;
    this.Fl = Fl | 0;
    this.Gh = Gh | 0;
    this.Gl = Gl | 0;
    this.Hh = Hh | 0;
    this.Hl = Hl | 0;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4) {
      SHA512_W_H[i] = view.getUint32(offset);
      SHA512_W_L[i] = view.getUint32(offset += 4);
    }
    for (let i = 16; i < 80; i++) {
      const W15h = SHA512_W_H[i - 15] | 0;
      const W15l = SHA512_W_L[i - 15] | 0;
      const s0h = rotrSH(W15h, W15l, 1) ^ rotrSH(W15h, W15l, 8) ^ shrSH(W15h, W15l, 7);
      const s0l = rotrSL(W15h, W15l, 1) ^ rotrSL(W15h, W15l, 8) ^ shrSL(W15h, W15l, 7);
      const W2h = SHA512_W_H[i - 2] | 0;
      const W2l = SHA512_W_L[i - 2] | 0;
      const s1h = rotrSH(W2h, W2l, 19) ^ rotrBH(W2h, W2l, 61) ^ shrSH(W2h, W2l, 6);
      const s1l = rotrSL(W2h, W2l, 19) ^ rotrBL(W2h, W2l, 61) ^ shrSL(W2h, W2l, 6);
      const SUMl = add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
      const SUMh = add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
      SHA512_W_H[i] = SUMh | 0;
      SHA512_W_L[i] = SUMl | 0;
    }
    let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
    for (let i = 0; i < 80; i++) {
      const sigma1h = rotrSH(Eh, El, 14) ^ rotrSH(Eh, El, 18) ^ rotrBH(Eh, El, 41);
      const sigma1l = rotrSL(Eh, El, 14) ^ rotrSL(Eh, El, 18) ^ rotrBL(Eh, El, 41);
      const CHIh = Eh & Fh ^ ~Eh & Gh;
      const CHIl = El & Fl ^ ~El & Gl;
      const T1ll = add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
      const T1h = add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
      const T1l = T1ll | 0;
      const sigma0h = rotrSH(Ah, Al, 28) ^ rotrBH(Ah, Al, 34) ^ rotrBH(Ah, Al, 39);
      const sigma0l = rotrSL(Ah, Al, 28) ^ rotrBL(Ah, Al, 34) ^ rotrBL(Ah, Al, 39);
      const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
      const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
      Hh = Gh | 0;
      Hl = Gl | 0;
      Gh = Fh | 0;
      Gl = Fl | 0;
      Fh = Eh | 0;
      Fl = El | 0;
      ({ h: Eh, l: El } = add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
      Dh = Ch | 0;
      Dl = Cl | 0;
      Ch = Bh | 0;
      Cl = Bl | 0;
      Bh = Ah | 0;
      Bl = Al | 0;
      const All = add3L(T1l, sigma0l, MAJl);
      Ah = add3H(All, T1h, sigma0h, MAJh);
      Al = All | 0;
    }
    ({ h: Ah, l: Al } = add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
    ({ h: Bh, l: Bl } = add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
    ({ h: Ch, l: Cl } = add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
    ({ h: Dh, l: Dl } = add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
    ({ h: Eh, l: El } = add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
    ({ h: Fh, l: Fl } = add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
    ({ h: Gh, l: Gl } = add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
    ({ h: Hh, l: Hl } = add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
    this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
  }
  roundClean() {
    clean(SHA512_W_H, SHA512_W_L);
  }
  destroy() {
    this.destroyed = true;
    clean(this.buffer);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var _SHA512 = class extends SHA2_64B {
  constructor() {
    super(64, SHA512_IV);
  }
};
var sha256 = /* @__PURE__ */ createHasher(() => new _SHA256(), /* @__PURE__ */ oidNist(1));
var sha512 = /* @__PURE__ */ createHasher(() => new _SHA512(), /* @__PURE__ */ oidNist(3));

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/isNumber.js
var isNumber_default = (value) => {
  return typeof value === "number" && isNaN(value) === false && isFinite(value);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/isString.js
var isString = (value) => {
  return typeof value === "string";
};
var isNonEmptyString = (value, shouldTrim = false) => {
  if (isString(value) === false) return false;
  const s = shouldTrim ? value.trim() : value;
  return s.length > 0;
};
var isString_default = isString;

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/CryptoNames.js
var cryptoNames = [
  "Ed25519",
  "ECDSA",
  "Schnorr",
  "ML-DSA-65"
];
var indexOfCrypto = (name) => {
  return cryptoNames.indexOf(name);
};
var isCryptoIndex = (value) => {
  return isNumber_default(value) && Number.isInteger(value) && value >= 0 && value < cryptoNames.length;
};
var parseCryptoIndex = (s) => {
  const index = parseInt(s, 10);
  if (isCryptoIndex(index) === false) {
    throw new Error("Invalid Crypto index");
  }
  return index;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@scure/bip39/2.2.0/src/wordlists/english.js
var wordlist = /* @__PURE__ */ Object.freeze(`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split("\n"));

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/utils.js
function isBytes3(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
function anumber2(n, title = "") {
  if (typeof n !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(`${prefix}expected number, got ${typeof n}`);
  }
  if (!Number.isSafeInteger(n) || n < 0) {
    const prefix = title && `"${title}" `;
    throw new RangeError(`${prefix}expected integer >= 0, got ${n}`);
  }
}
function abytes3(value, length, title = "") {
  const bytes = isBytes3(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    const message = prefix + "expected Uint8Array" + ofLen + ", got " + got;
    if (!bytes) throw new TypeError(message);
    throw new RangeError(message);
  }
  return value;
}
function ahash(h2) {
  if (typeof h2 !== "function" || typeof h2.create !== "function") throw new TypeError("Hash must wrapped by utils.createHasher");
  anumber2(h2.outputLen);
  anumber2(h2.blockLen);
  if (h2.outputLen < 1) throw new Error('"outputLen" must be >= 1');
  if (h2.blockLen < 1) throw new Error('"blockLen" must be >= 1');
}
function aexists2(instance, checkFinished = true) {
  if (instance.destroyed) throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished) throw new Error("Hash#digest() has already been called");
}
function aoutput2(out, instance) {
  abytes3(out, void 0, "digestInto() output");
  const min = instance.outputLen;
  if (out.length < min) {
    throw new RangeError('"digestInto() output" expected to be of length >=' + min);
  }
}
function clean2(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView2(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr2(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function rotl(word, shift) {
  return word << shift | word >>> 32 - shift >>> 0;
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({
  length: 256
}, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex2(bytes) {
  abytes3(bytes);
  if (hasHexBuiltin) return bytes.toHex();
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += hexes[bytes[i]];
  }
  return hex;
}
var asciis = {
  _0: 48,
  _9: 57,
  A: 65,
  F: 70,
  a: 97,
  f: 102
};
function asciiToBase16(ch) {
  if (ch >= asciis._0 && ch <= asciis._9) return ch - asciis._0;
  if (ch >= asciis.A && ch <= asciis.F) return ch - (asciis.A - 10);
  if (ch >= asciis.a && ch <= asciis.f) return ch - (asciis.a - 10);
  return;
}
function hexToBytes2(hex) {
  if (typeof hex !== "string") throw new TypeError("hex string expected, got " + typeof hex);
  if (hasHexBuiltin) {
    try {
      return Uint8Array.fromHex(hex);
    } catch (error) {
      if (error instanceof SyntaxError) throw new RangeError(error.message);
      throw error;
    }
  }
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2) throw new RangeError("hex string expected, got unpadded hex of length " + hl);
  const array = new Uint8Array(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = asciiToBase16(hex.charCodeAt(hi));
    const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) {
      const char = hex[hi] + hex[hi + 1];
      throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai] = n1 * 16 + n2;
  }
  return array;
}
function utf8ToBytes(str) {
  if (typeof str !== "string") throw new TypeError("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function kdfInputToBytes(data, errorTitle = "") {
  if (typeof data === "string") return utf8ToBytes(data);
  return abytes3(data, void 0, errorTitle);
}
function concatBytes2(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    const a = arrays[i];
    abytes3(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i = 0, pad = 0; i < arrays.length; i++) {
    const a = arrays[i];
    res.set(a, pad);
    pad += a.length;
  }
  return res;
}
function checkOpts2(defaults, opts) {
  if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]") throw new TypeError("options must be object or undefined");
  const merged = Object.assign(defaults, opts);
  return merged;
}
function createHasher2(hashCons, info = {}) {
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function randomBytes(bytesLength = 32) {
  anumber2(bytesLength, "bytesLength");
  const cr2 = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr2?.getRandomValues !== "function") throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536) throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr2.getRandomValues(new Uint8Array(bytesLength));
}
var oidNist2 = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([
    6,
    9,
    96,
    134,
    72,
    1,
    101,
    3,
    4,
    2,
    suffix
  ])
});

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/hmac.js
var _HMAC = class {
  oHash;
  iHash;
  blockLen;
  outputLen;
  canXOF = false;
  finished = false;
  destroyed = false;
  constructor(hash, key) {
    ahash(hash);
    abytes3(key, void 0, "key");
    this.iHash = hash.create();
    if (typeof this.iHash.update !== "function") throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen;
    this.outputLen = this.iHash.outputLen;
    const blockLen = this.blockLen;
    const pad = new Uint8Array(blockLen);
    pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
    for (let i = 0; i < pad.length; i++) pad[i] ^= 54;
    this.iHash.update(pad);
    this.oHash = hash.create();
    for (let i = 0; i < pad.length; i++) pad[i] ^= 54 ^ 92;
    this.oHash.update(pad);
    clean2(pad);
  }
  update(buf) {
    aexists2(this);
    this.iHash.update(buf);
    return this;
  }
  digestInto(out) {
    aexists2(this);
    aoutput2(out, this);
    this.finished = true;
    const buf = out.subarray(0, this.outputLen);
    this.iHash.digestInto(buf);
    this.oHash.update(buf);
    this.oHash.digestInto(buf);
    this.destroy();
  }
  digest() {
    const out = new Uint8Array(this.oHash.outputLen);
    this.digestInto(out);
    return out;
  }
  _cloneInto(to) {
    to ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
    to = to;
    to.finished = finished;
    to.destroyed = destroyed;
    to.blockLen = blockLen;
    to.outputLen = outputLen;
    to.oHash = oHash._cloneInto(to.oHash);
    to.iHash = iHash._cloneInto(to.iHash);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = true;
    this.oHash.destroy();
    this.iHash.destroy();
  }
};
var hmac = /* @__PURE__ */ (() => {
  const hmac_ = (hash, key, message) => new _HMAC(hash, key).update(message).digest();
  hmac_.create = (hash, key) => new _HMAC(hash, key);
  return hmac_;
})();

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/pbkdf2.js
function pbkdf2Init(hash, _password, _salt, _opts) {
  ahash(hash);
  const opts = checkOpts2({
    dkLen: 32,
    asyncTick: 10
  }, _opts);
  const { c, dkLen, asyncTick } = opts;
  anumber2(c, "c");
  anumber2(dkLen, "dkLen");
  anumber2(asyncTick, "asyncTick");
  if (c < 1) throw new Error("iterations (c) must be >= 1");
  if (dkLen < 1) throw new Error('"dkLen" must be >= 1');
  if (dkLen > (2 ** 32 - 1) * hash.outputLen) throw new Error("derived key too long");
  const password = kdfInputToBytes(_password, "password");
  const salt = kdfInputToBytes(_salt, "salt");
  const DK = new Uint8Array(dkLen);
  const PRF = hmac.create(hash, password);
  const PRFSalt = PRF._cloneInto().update(salt);
  return {
    c,
    dkLen,
    asyncTick,
    DK,
    PRF,
    PRFSalt
  };
}
function pbkdf2Output(PRF, PRFSalt, DK, prfW, u) {
  PRF.destroy();
  PRFSalt.destroy();
  if (prfW) prfW.destroy();
  clean2(u);
  return DK;
}
function pbkdf2(hash, password, salt, opts) {
  const { c, dkLen, DK, PRF, PRFSalt } = pbkdf2Init(hash, password, salt, opts);
  let prfW;
  const arr = new Uint8Array(4);
  const view = createView2(arr);
  const u = new Uint8Array(PRF.outputLen);
  for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += PRF.outputLen) {
    const Ti = DK.subarray(pos, pos + PRF.outputLen);
    view.setInt32(0, ti, false);
    (prfW = PRFSalt._cloneInto(prfW)).update(arr).digestInto(u);
    Ti.set(u.subarray(0, Ti.length));
    for (let ui = 1; ui < c; ui++) {
      PRF._cloneInto(prfW).update(u).digestInto(u);
      for (let i = 0; i < Ti.length; i++) Ti[i] ^= u[i];
    }
  }
  return pbkdf2Output(PRF, PRFSalt, DK, prfW, u);
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/_md.js
function Chi2(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj2(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD2 = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE2) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE2;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView2(this.buffer);
  }
  update(data) {
    aexists2(this);
    abytes3(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView2(data);
        for (; blockLen <= len - pos; pos += blockLen) this.process(dataView, pos);
        continue;
      }
      buffer.set(data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
      }
    }
    this.length += data.length;
    this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists2(this);
    aoutput2(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE: isLE2 } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    clean2(this.buffer.subarray(pos));
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      pos = 0;
    }
    for (let i = pos; i < blockLen; i++) buffer[i] = 0;
    view.setBigUint64(blockLen - 8, BigInt(this.length * 8), isLE2);
    this.process(view, 0);
    const oview = createView2(out);
    const len = this.outputLen;
    if (len % 4) throw new Error("_sha2: outputLen must be aligned to 32bit");
    const outLen = len / 4;
    const state = this.get();
    if (outLen > state.length) throw new Error("_sha2: outputLen bigger than state");
    for (let i = 0; i < outLen; i++) oview.setUint32(4 * i, state[i], isLE2);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneInto(to) {
    to ||= new this.constructor();
    to.set(...this.get());
    const { blockLen, buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (length % blockLen) to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV2 = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
var SHA512_IV2 = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/_u64.js
var U32_MASK642 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
var _32n2 = /* @__PURE__ */ BigInt(32);
function fromBig2(n, le = false) {
  if (le) return {
    h: Number(n & U32_MASK642),
    l: Number(n >> _32n2 & U32_MASK642)
  };
  return {
    h: Number(n >> _32n2 & U32_MASK642) | 0,
    l: Number(n & U32_MASK642) | 0
  };
}
function split2(lst, le = false) {
  const len = lst.length;
  let Ah = new Uint32Array(len);
  let Al = new Uint32Array(len);
  for (let i = 0; i < len; i++) {
    const { h: h2, l } = fromBig2(lst[i], le);
    [Ah[i], Al[i]] = [
      h2,
      l
    ];
  }
  return [
    Ah,
    Al
  ];
}
var shrSH2 = (h2, _l, s) => h2 >>> s;
var shrSL2 = (h2, l, s) => h2 << 32 - s | l >>> s;
var rotrSH2 = (h2, l, s) => h2 >>> s | l << 32 - s;
var rotrSL2 = (h2, l, s) => h2 << 32 - s | l >>> s;
var rotrBH2 = (h2, l, s) => h2 << 64 - s | l >>> s - 32;
var rotrBL2 = (h2, l, s) => h2 >>> s - 32 | l << 64 - s;
function add2(Ah, Al, Bh, Bl) {
  const l = (Al >>> 0) + (Bl >>> 0);
  return {
    h: Ah + Bh + (l / 2 ** 32 | 0) | 0,
    l: l | 0
  };
}
var add3L2 = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
var add3H2 = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
var add4L2 = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
var add4H2 = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
var add5L2 = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
var add5H2 = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/sha2.js
var SHA256_K2 = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W2 = /* @__PURE__ */ new Uint32Array(64);
var SHA2_32B2 = class extends HashMD2 {
  constructor(outputLen) {
    super(64, outputLen, 8, false);
  }
  get() {
    const { A, B, C: C3, D: D2, E, F: F2, G: G3, H } = this;
    return [
      A,
      B,
      C3,
      D2,
      E,
      F2,
      G3,
      H
    ];
  }
  // prettier-ignore
  set(A, B, C3, D2, E, F2, G3, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C3 | 0;
    this.D = D2 | 0;
    this.E = E | 0;
    this.F = F2 | 0;
    this.G = G3 | 0;
    this.H = H | 0;
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4) SHA256_W2[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W2[i - 15];
      const W22 = SHA256_W2[i - 2];
      const s0 = rotr2(W15, 7) ^ rotr2(W15, 18) ^ W15 >>> 3;
      const s1 = rotr2(W22, 17) ^ rotr2(W22, 19) ^ W22 >>> 10;
      SHA256_W2[i] = s1 + SHA256_W2[i - 7] + s0 + SHA256_W2[i - 16] | 0;
    }
    let { A, B, C: C3, D: D2, E, F: F2, G: G3, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr2(E, 6) ^ rotr2(E, 11) ^ rotr2(E, 25);
      const T1 = H + sigma1 + Chi2(E, F2, G3) + SHA256_K2[i] + SHA256_W2[i] | 0;
      const sigma0 = rotr2(A, 2) ^ rotr2(A, 13) ^ rotr2(A, 22);
      const T2 = sigma0 + Maj2(A, B, C3) | 0;
      H = G3;
      G3 = F2;
      F2 = E;
      E = D2 + T1 | 0;
      D2 = C3;
      C3 = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C3 = C3 + this.C | 0;
    D2 = D2 + this.D | 0;
    E = E + this.E | 0;
    F2 = F2 + this.F | 0;
    G3 = G3 + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C3, D2, E, F2, G3, H);
  }
  roundClean() {
    clean2(SHA256_W2);
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean2(this.buffer);
  }
};
var _SHA2562 = class extends SHA2_32B2 {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  A = SHA256_IV2[0] | 0;
  B = SHA256_IV2[1] | 0;
  C = SHA256_IV2[2] | 0;
  D = SHA256_IV2[3] | 0;
  E = SHA256_IV2[4] | 0;
  F = SHA256_IV2[5] | 0;
  G = SHA256_IV2[6] | 0;
  H = SHA256_IV2[7] | 0;
  constructor() {
    super(32);
  }
};
var K5122 = /* @__PURE__ */ (() => split2([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((n) => BigInt(n))))();
var SHA512_Kh2 = /* @__PURE__ */ (() => K5122[0])();
var SHA512_Kl2 = /* @__PURE__ */ (() => K5122[1])();
var SHA512_W_H2 = /* @__PURE__ */ new Uint32Array(80);
var SHA512_W_L2 = /* @__PURE__ */ new Uint32Array(80);
var SHA2_64B2 = class extends HashMD2 {
  constructor(outputLen) {
    super(128, outputLen, 16, false);
  }
  // prettier-ignore
  get() {
    const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
    return [
      Ah,
      Al,
      Bh,
      Bl,
      Ch,
      Cl,
      Dh,
      Dl,
      Eh,
      El,
      Fh,
      Fl,
      Gh,
      Gl,
      Hh,
      Hl
    ];
  }
  // prettier-ignore
  set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
    this.Ah = Ah | 0;
    this.Al = Al | 0;
    this.Bh = Bh | 0;
    this.Bl = Bl | 0;
    this.Ch = Ch | 0;
    this.Cl = Cl | 0;
    this.Dh = Dh | 0;
    this.Dl = Dl | 0;
    this.Eh = Eh | 0;
    this.El = El | 0;
    this.Fh = Fh | 0;
    this.Fl = Fl | 0;
    this.Gh = Gh | 0;
    this.Gl = Gl | 0;
    this.Hh = Hh | 0;
    this.Hl = Hl | 0;
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4) {
      SHA512_W_H2[i] = view.getUint32(offset);
      SHA512_W_L2[i] = view.getUint32(offset += 4);
    }
    for (let i = 16; i < 80; i++) {
      const W15h = SHA512_W_H2[i - 15] | 0;
      const W15l = SHA512_W_L2[i - 15] | 0;
      const s0h = rotrSH2(W15h, W15l, 1) ^ rotrSH2(W15h, W15l, 8) ^ shrSH2(W15h, W15l, 7);
      const s0l = rotrSL2(W15h, W15l, 1) ^ rotrSL2(W15h, W15l, 8) ^ shrSL2(W15h, W15l, 7);
      const W2h = SHA512_W_H2[i - 2] | 0;
      const W2l = SHA512_W_L2[i - 2] | 0;
      const s1h = rotrSH2(W2h, W2l, 19) ^ rotrBH2(W2h, W2l, 61) ^ shrSH2(W2h, W2l, 6);
      const s1l = rotrSL2(W2h, W2l, 19) ^ rotrBL2(W2h, W2l, 61) ^ shrSL2(W2h, W2l, 6);
      const SUMl = add4L2(s0l, s1l, SHA512_W_L2[i - 7], SHA512_W_L2[i - 16]);
      const SUMh = add4H2(SUMl, s0h, s1h, SHA512_W_H2[i - 7], SHA512_W_H2[i - 16]);
      SHA512_W_H2[i] = SUMh | 0;
      SHA512_W_L2[i] = SUMl | 0;
    }
    let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
    for (let i = 0; i < 80; i++) {
      const sigma1h = rotrSH2(Eh, El, 14) ^ rotrSH2(Eh, El, 18) ^ rotrBH2(Eh, El, 41);
      const sigma1l = rotrSL2(Eh, El, 14) ^ rotrSL2(Eh, El, 18) ^ rotrBL2(Eh, El, 41);
      const CHIh = Eh & Fh ^ ~Eh & Gh;
      const CHIl = El & Fl ^ ~El & Gl;
      const T1ll = add5L2(Hl, sigma1l, CHIl, SHA512_Kl2[i], SHA512_W_L2[i]);
      const T1h = add5H2(T1ll, Hh, sigma1h, CHIh, SHA512_Kh2[i], SHA512_W_H2[i]);
      const T1l = T1ll | 0;
      const sigma0h = rotrSH2(Ah, Al, 28) ^ rotrBH2(Ah, Al, 34) ^ rotrBH2(Ah, Al, 39);
      const sigma0l = rotrSL2(Ah, Al, 28) ^ rotrBL2(Ah, Al, 34) ^ rotrBL2(Ah, Al, 39);
      const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
      const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
      Hh = Gh | 0;
      Hl = Gl | 0;
      Gh = Fh | 0;
      Gl = Fl | 0;
      Fh = Eh | 0;
      Fl = El | 0;
      ({ h: Eh, l: El } = add2(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
      Dh = Ch | 0;
      Dl = Cl | 0;
      Ch = Bh | 0;
      Cl = Bl | 0;
      Bh = Ah | 0;
      Bl = Al | 0;
      const All = add3L2(T1l, sigma0l, MAJl);
      Ah = add3H2(All, T1h, sigma0h, MAJh);
      Al = All | 0;
    }
    ({ h: Ah, l: Al } = add2(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
    ({ h: Bh, l: Bl } = add2(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
    ({ h: Ch, l: Cl } = add2(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
    ({ h: Dh, l: Dl } = add2(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
    ({ h: Eh, l: El } = add2(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
    ({ h: Fh, l: Fl } = add2(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
    ({ h: Gh, l: Gl } = add2(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
    ({ h: Hh, l: Hl } = add2(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
    this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
  }
  roundClean() {
    clean2(SHA512_W_H2, SHA512_W_L2);
  }
  destroy() {
    this.destroyed = true;
    clean2(this.buffer);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var _SHA5122 = class extends SHA2_64B2 {
  Ah = SHA512_IV2[0] | 0;
  Al = SHA512_IV2[1] | 0;
  Bh = SHA512_IV2[2] | 0;
  Bl = SHA512_IV2[3] | 0;
  Ch = SHA512_IV2[4] | 0;
  Cl = SHA512_IV2[5] | 0;
  Dh = SHA512_IV2[6] | 0;
  Dl = SHA512_IV2[7] | 0;
  Eh = SHA512_IV2[8] | 0;
  El = SHA512_IV2[9] | 0;
  Fh = SHA512_IV2[10] | 0;
  Fl = SHA512_IV2[11] | 0;
  Gh = SHA512_IV2[12] | 0;
  Gl = SHA512_IV2[13] | 0;
  Hh = SHA512_IV2[14] | 0;
  Hl = SHA512_IV2[15] | 0;
  constructor() {
    super(64);
  }
};
var sha2562 = /* @__PURE__ */ createHasher2(() => new _SHA2562(), /* @__PURE__ */ oidNist2(1));
var sha5122 = /* @__PURE__ */ createHasher2(() => new _SHA5122(), /* @__PURE__ */ oidNist2(3));

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@scure/base/2.2.0/index.js
function isBytes4(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
function isArrayOf(isString2, arr) {
  if (!Array.isArray(arr)) return false;
  if (arr.length === 0) return true;
  if (isString2) {
    return arr.every((item) => typeof item === "string");
  } else {
    return arr.every((item) => Number.isSafeInteger(item));
  }
}
function afn(input) {
  if (typeof input !== "function") throw new TypeError("function expected");
  return true;
}
function astr(label, input) {
  if (typeof input !== "string") throw new TypeError(`${label}: string expected`);
  return true;
}
function anumber3(n) {
  if (typeof n !== "number") throw new TypeError(`number expected, got ${typeof n}`);
  if (!Number.isSafeInteger(n)) throw new RangeError(`invalid integer: ${n}`);
}
function aArr(input) {
  if (!Array.isArray(input)) throw new TypeError("array expected");
}
function astrArr(label, input) {
  if (!isArrayOf(true, input)) throw new TypeError(`${label}: array of strings expected`);
}
function anumArr(label, input) {
  if (!isArrayOf(false, input)) throw new TypeError(`${label}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function chain(...args) {
  const id = (a) => a;
  const wrap = (a, b) => (c) => a(b(c));
  const encode2 = args.map((x) => x.encode).reduceRight(wrap, id);
  const decode2 = args.map((x) => x.decode).reduce(wrap, id);
  return {
    encode: encode2,
    decode: decode2
  };
}
// @__NO_SIDE_EFFECTS__
function alphabet(letters) {
  const lettersA = typeof letters === "string" ? letters.split("") : letters;
  const len = lettersA.length;
  astrArr("alphabet", lettersA);
  const indexes = new Map(lettersA.map((l, i) => [
    l,
    i
  ]));
  return {
    encode: (digits) => {
      aArr(digits);
      return digits.map((i) => {
        if (!Number.isSafeInteger(i) || i < 0 || i >= len) throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${letters}`);
        return lettersA[i];
      });
    },
    decode: (input) => {
      aArr(input);
      return input.map((letter) => {
        astr("alphabet.decode", letter);
        const i = indexes.get(letter);
        if (i === void 0) throw new Error(`Unknown letter: "${letter}". Allowed: ${letters}`);
        return i;
      });
    }
  };
}
// @__NO_SIDE_EFFECTS__
function join(separator = "") {
  astr("join", separator);
  return {
    encode: (from) => {
      astrArr("join.decode", from);
      return from.join(separator);
    },
    decode: (to) => {
      astr("join.decode", to);
      return to.split(separator);
    }
  };
}
// @__NO_SIDE_EFFECTS__
function padding(bits, chr = "=") {
  anumber3(bits);
  astr("padding", chr);
  return {
    encode(data) {
      astrArr("padding.encode", data);
      while (data.length * bits % 8) data.push(chr);
      return data;
    },
    decode(input) {
      astrArr("padding.decode", input);
      let end = input.length;
      if (end * bits % 8) throw new Error("padding: invalid, string should have whole number of bytes");
      for (; end > 0 && input[end - 1] === chr; end--) {
        const last = end - 1;
        const byte = last * bits;
        if (byte % 8 === 0) throw new Error("padding: invalid, string has too much padding");
      }
      return input.slice(0, end);
    }
  };
}
function convertRadix(data, from, to) {
  if (from < 2) throw new RangeError(`convertRadix: invalid from=${from}, base cannot be less than 2`);
  if (to < 2) throw new RangeError(`convertRadix: invalid to=${to}, base cannot be less than 2`);
  aArr(data);
  if (!data.length) return [];
  let pos = 0;
  const res = [];
  const digits = Array.from(data, (d) => {
    anumber3(d);
    if (d < 0 || d >= from) throw new Error(`invalid integer: ${d}`);
    return d;
  });
  const dlen = digits.length;
  while (true) {
    let carry = 0;
    let done = true;
    for (let i = pos; i < dlen; i++) {
      const digit = digits[i];
      const fromCarry = from * carry;
      const digitBase = fromCarry + digit;
      if (!Number.isSafeInteger(digitBase) || fromCarry / from !== carry || digitBase - digit !== fromCarry) {
        throw new Error("convertRadix: carry overflow");
      }
      const div = digitBase / to;
      carry = digitBase % to;
      const rounded = Math.floor(div);
      digits[i] = rounded;
      if (!Number.isSafeInteger(rounded) || rounded * to + carry !== digitBase) throw new Error("convertRadix: carry overflow");
      if (!done) continue;
      else if (!rounded) pos = i;
      else done = false;
    }
    res.push(carry);
    if (done) break;
  }
  for (let i = 0; i < data.length - 1 && data[i] === 0; i++) res.push(0);
  return res.reverse();
}
var gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
var radix2carry = /* @__NO_SIDE_EFFECTS__ */ (from, to) => from + (to - gcd(from, to));
var powers = /* @__PURE__ */ (() => {
  let res = [];
  for (let i = 0; i < 40; i++) res.push(2 ** i);
  return res;
})();
function convertRadix2(data, from, to, padding2) {
  aArr(data);
  if (from <= 0 || from > 32) throw new RangeError(`convertRadix2: wrong from=${from}`);
  if (to <= 0 || to > 32) throw new RangeError(`convertRadix2: wrong to=${to}`);
  if (/* @__PURE__ */ radix2carry(from, to) > 32) {
    throw new Error(`convertRadix2: carry overflow from=${from} to=${to} carryBits=${/* @__PURE__ */ radix2carry(from, to)}`);
  }
  let carry = 0;
  let pos = 0;
  const max = powers[from];
  const mask = powers[to] - 1;
  const res = [];
  for (const n of data) {
    anumber3(n);
    if (n >= max) throw new Error(`convertRadix2: invalid data word=${n} from=${from}`);
    carry = carry << from | n;
    if (pos + from > 32) throw new Error(`convertRadix2: carry overflow pos=${pos} from=${from}`);
    pos += from;
    for (; pos >= to; pos -= to) res.push((carry >> pos - to & mask) >>> 0);
    const pow = powers[pos];
    if (pow === void 0) throw new Error("invalid carry");
    carry &= pow - 1;
  }
  carry = carry << to - pos & mask;
  if (!padding2 && pos >= from) throw new Error("Excess padding");
  if (!padding2 && carry > 0) throw new Error(`Non-zero padding: ${carry}`);
  if (padding2 && pos > 0) res.push(carry >>> 0);
  return res;
}
// @__NO_SIDE_EFFECTS__
function radix(num) {
  anumber3(num);
  const _256 = 2 ** 8;
  return {
    encode: (bytes) => {
      if (!isBytes4(bytes)) throw new TypeError("radix.encode input should be Uint8Array");
      return convertRadix(Array.from(bytes), _256, num);
    },
    decode: (digits) => {
      anumArr("radix.decode", digits);
      return Uint8Array.from(convertRadix(digits, num, _256));
    }
  };
}
// @__NO_SIDE_EFFECTS__
function radix2(bits, revPadding = false) {
  anumber3(bits);
  if (bits <= 0 || bits > 32) throw new RangeError("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ radix2carry(8, bits) > 32 || /* @__PURE__ */ radix2carry(bits, 8) > 32) throw new RangeError("radix2: carry overflow");
  return {
    encode: (bytes) => {
      if (!isBytes4(bytes)) throw new TypeError("radix2.encode input should be Uint8Array");
      return convertRadix2(Array.from(bytes), 8, bits, !revPadding);
    },
    decode: (digits) => {
      anumArr("radix2.decode", digits);
      return Uint8Array.from(convertRadix2(digits, bits, 8, revPadding));
    }
  };
}
function checksum(len, fn) {
  anumber3(len);
  if (len <= 0) throw new RangeError(`checksum length must be positive: ${len}`);
  afn(fn);
  const _fn = fn;
  return {
    encode(data) {
      if (!isBytes4(data)) throw new TypeError("checksum.encode: input should be Uint8Array");
      const sum = _fn(data).slice(0, len);
      const res = new Uint8Array(data.length + len);
      res.set(data);
      res.set(sum, data.length);
      return res;
    },
    decode(data) {
      if (!isBytes4(data)) throw new TypeError("checksum.decode: input should be Uint8Array");
      const payload = data.slice(0, -len);
      const oldChecksum = data.slice(-len);
      const newChecksum = _fn(payload).slice(0, len);
      for (let i = 0; i < len; i++) if (newChecksum[i] !== oldChecksum[i]) throw new Error("Invalid checksum");
      return payload;
    }
  };
}
var utils = /* @__PURE__ */ Object.freeze({
  alphabet,
  chain,
  checksum,
  convertRadix,
  convertRadix2,
  radix,
  radix2,
  join,
  padding
});
var genBase58 = /* @__NO_SIDE_EFFECTS__ */ (abc) => /* @__PURE__ */ chain(/* @__PURE__ */ radix(58), /* @__PURE__ */ alphabet(abc), /* @__PURE__ */ join(""));
var base58 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ genBase58("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));
var createBase58check = (sha2563) => {
  afn(sha2563);
  const _sha256 = sha2563;
  return /* @__PURE__ */ chain(checksum(4, (data) => _sha256(_sha256(data))), base58);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@scure/bip39/2.2.0/src/index.js
var isJapanese = (wordlist2) => wordlist2[0] === "\u3042\u3044\u3053\u304F\u3057\u3093";
function nfkd(str) {
  if (typeof str !== "string") throw new TypeError("invalid mnemonic type: " + typeof str);
  return str.normalize("NFKD");
}
function normalize(str) {
  const norm = nfkd(str);
  const words = norm.split(" ");
  if (![
    12,
    15,
    18,
    21,
    24
  ].includes(words.length)) throw new Error("Invalid mnemonic");
  return {
    nfkd: norm,
    words
  };
}
function aentropy(ent) {
  abytes3(ent);
  if (![
    16,
    20,
    24,
    28,
    32
  ].includes(ent.length)) throw new RangeError("invalid entropy length");
}
function generateMnemonic(wordlist2, strength = 128) {
  anumber2(strength);
  if (strength % 32 !== 0 || strength > 256) throw new RangeError("Invalid entropy");
  return entropyToMnemonic(randomBytes(strength / 8), wordlist2);
}
var calcChecksum = (entropy) => {
  const bitsLeft = 8 - entropy.length / 4;
  return new Uint8Array([
    sha2562(entropy)[0] >> bitsLeft << bitsLeft
  ]);
};
function getCoder(wordlist2) {
  if (!Array.isArray(wordlist2) || wordlist2.length !== 2048 || typeof wordlist2[0] !== "string") throw new TypeError("Wordlist: expected array of 2048 strings");
  wordlist2.forEach((i) => {
    if (typeof i !== "string") throw new TypeError("wordlist: non-string element: " + i);
  });
  return utils.chain(utils.checksum(1, calcChecksum), utils.radix2(11, true), utils.alphabet(wordlist2));
}
function mnemonicToEntropy(mnemonic, wordlist2) {
  const { words } = normalize(mnemonic);
  const entropy = getCoder(wordlist2).decode(words);
  aentropy(entropy);
  return entropy;
}
function entropyToMnemonic(entropy, wordlist2) {
  aentropy(entropy);
  const words = getCoder(wordlist2).encode(entropy);
  return words.join(isJapanese(wordlist2) ? "\u3000" : " ");
}
function validateMnemonic(mnemonic, wordlist2) {
  try {
    mnemonicToEntropy(mnemonic, wordlist2);
  } catch (e) {
    return false;
  }
  return true;
}
var psalt = (passphrase) => nfkd("mnemonic" + passphrase);
function mnemonicToSeedSync(mnemonic, passphrase = "") {
  return pbkdf2(sha5122, normalize(mnemonic).nfkd, psalt(passphrase), {
    c: 2048,
    dkLen: 64
  });
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/curves/2.2.0/src/utils.js
var abytes4 = (value, length, title) => abytes3(value, length, title);
var anumber4 = anumber2;
var bytesToHex3 = bytesToHex2;
var concatBytes3 = (...arrays) => concatBytes2(...arrays);
var hexToBytes3 = (hex) => hexToBytes2(hex);
var isBytes5 = isBytes3;
var randomBytes2 = (bytesLength) => randomBytes(bytesLength);
var _0n = /* @__PURE__ */ BigInt(0);
var _1n = /* @__PURE__ */ BigInt(1);
function abool(value, title = "") {
  if (typeof value !== "boolean") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected boolean, got type=" + typeof value);
  }
  return value;
}
function abignumber(n) {
  if (typeof n === "bigint") {
    if (!isPosBig(n)) throw new RangeError("positive bigint expected, got " + n);
  } else anumber4(n);
  return n;
}
function asafenumber(value, title = "") {
  if (typeof value !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected number, got type=" + typeof value);
  }
  if (!Number.isSafeInteger(value)) {
    const prefix = title && `"${title}" `;
    throw new RangeError(prefix + "expected safe integer, got " + value);
  }
}
function numberToHexUnpadded(num) {
  const hex = abignumber(num).toString(16);
  return hex.length & 1 ? "0" + hex : hex;
}
function hexToNumber(hex) {
  if (typeof hex !== "string") throw new TypeError("hex string expected, got " + typeof hex);
  return hex === "" ? _0n : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes) {
  return hexToNumber(bytesToHex2(bytes));
}
function bytesToNumberLE2(bytes) {
  return hexToNumber(bytesToHex2(copyBytes(abytes3(bytes)).reverse()));
}
function numberToBytesBE(n, len) {
  anumber2(len);
  if (len === 0) throw new RangeError("zero length");
  n = abignumber(n);
  const hex = n.toString(16);
  if (hex.length > len * 2) throw new RangeError("number too large");
  return hexToBytes2(hex.padStart(len * 2, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function copyBytes(bytes) {
  return Uint8Array.from(abytes4(bytes));
}
var isPosBig = (n) => typeof n === "bigint" && _0n <= n;
function inRange(n, min, max) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
function aInRange(title, n, min, max) {
  if (!inRange(n, min, max)) throw new RangeError("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
function bitLen(n) {
  if (n < _0n) throw new Error("expected non-negative bigint, got " + n);
  let len;
  for (len = 0; n > _0n; n >>= _1n, len += 1) ;
  return len;
}
var bitMask = (n) => (_1n << BigInt(n)) - _1n;
function createHmacDrbg(hashLen, qByteLen, hmacFn) {
  anumber2(hashLen, "hashLen");
  anumber2(qByteLen, "qByteLen");
  if (typeof hmacFn !== "function") throw new TypeError("hmacFn must be a function");
  const u8n3 = (len) => new Uint8Array(len);
  const NULL2 = Uint8Array.of();
  const byte02 = Uint8Array.of(0);
  const byte12 = Uint8Array.of(1);
  const _maxDrbgIters2 = 1e3;
  let v = u8n3(hashLen);
  let k = u8n3(hashLen);
  let i = 0;
  const reset = () => {
    v.fill(1);
    k.fill(0);
    i = 0;
  };
  const h2 = (...msgs) => hmacFn(k, concatBytes3(v, ...msgs));
  const reseed = (seed = NULL2) => {
    k = h2(byte02, seed);
    v = h2();
    if (seed.length === 0) return;
    k = h2(byte12, seed);
    v = h2();
  };
  const gen = () => {
    if (i++ >= _maxDrbgIters2) throw new Error("drbg: tried max amount of iterations");
    let len = 0;
    const out = [];
    while (len < qByteLen) {
      v = h2();
      const sl = v.slice();
      out.push(sl);
      len += v.length;
    }
    return concatBytes3(...out);
  };
  const genUntil = (seed, pred) => {
    reset();
    reseed(seed);
    let res = void 0;
    while ((res = pred(gen())) === void 0) reseed();
    reset();
    return res;
  };
  return genUntil;
}
function validateObject(object, fields = {}, optFields = {}) {
  if (Object.prototype.toString.call(object) !== "[object Object]") throw new TypeError("expected valid options object");
  function checkField(fieldName, expectedType, isOpt) {
    if (!isOpt && expectedType !== "function" && !Object.hasOwn(object, fieldName)) throw new TypeError(`param "${fieldName}" is invalid: expected own property`);
    const val = object[fieldName];
    if (isOpt && val === void 0) return;
    const current = typeof val;
    if (current !== expectedType || val === null) throw new TypeError(`param "${fieldName}" is invalid: expected ${expectedType}, got ${current}`);
  }
  const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
  iter(fields, false);
  iter(optFields, true);
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/curves/2.2.0/src/abstract/modular.js
var _0n2 = /* @__PURE__ */ BigInt(0);
var _1n2 = /* @__PURE__ */ BigInt(1);
var _2n = /* @__PURE__ */ BigInt(2);
var _3n = /* @__PURE__ */ BigInt(3);
var _4n = /* @__PURE__ */ BigInt(4);
var _5n = /* @__PURE__ */ BigInt(5);
var _7n = /* @__PURE__ */ BigInt(7);
var _8n = /* @__PURE__ */ BigInt(8);
var _9n = /* @__PURE__ */ BigInt(9);
var _16n = /* @__PURE__ */ BigInt(16);
function mod(a, b) {
  if (b <= _0n2) throw new Error("mod: expected positive modulus, got " + b);
  const result = a % b;
  return result >= _0n2 ? result : b + result;
}
function pow22(x, power, modulo) {
  if (power < _0n2) throw new Error("pow2: expected non-negative exponent, got " + power);
  let res = x;
  while (power-- > _0n2) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert2(number, modulo) {
  if (number === _0n2) throw new Error("invert: expected non-zero number");
  if (modulo <= _0n2) throw new Error("invert: expected positive modulus, got " + modulo);
  let a = mod(number, modulo);
  let b = modulo;
  let x = _0n2, y = _1n2, u = _1n2, v = _0n2;
  while (a !== _0n2) {
    const q = b / a;
    const r = b - a * q;
    const m = x - u * q;
    const n = y - v * q;
    b = a, a = r, x = u, y = v, u = m, v = n;
  }
  const gcd2 = b;
  if (gcd2 !== _1n2) throw new Error("invert: does not exist");
  return mod(x, modulo);
}
function assertIsSquare(Fp, root, n) {
  const F2 = Fp;
  if (!F2.eql(F2.sqr(root), n)) throw new Error("Cannot find square root");
}
function sqrt3mod4(Fp, n) {
  const F2 = Fp;
  const p1div4 = (F2.ORDER + _1n2) / _4n;
  const root = F2.pow(n, p1div4);
  assertIsSquare(F2, root, n);
  return root;
}
function sqrt5mod8(Fp, n) {
  const F2 = Fp;
  const p5div8 = (F2.ORDER - _5n) / _8n;
  const n2 = F2.mul(n, _2n);
  const v = F2.pow(n2, p5div8);
  const nv = F2.mul(n, v);
  const i = F2.mul(F2.mul(nv, _2n), v);
  const root = F2.mul(nv, F2.sub(i, F2.ONE));
  assertIsSquare(F2, root, n);
  return root;
}
function sqrt9mod16(P3) {
  const Fp_ = Field(P3);
  const tn = tonelliShanks(P3);
  const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
  const c2 = tn(Fp_, c1);
  const c3 = tn(Fp_, Fp_.neg(c1));
  const c4 = (P3 + _7n) / _16n;
  return (Fp, n) => {
    const F2 = Fp;
    let tv1 = F2.pow(n, c4);
    let tv2 = F2.mul(tv1, c1);
    const tv3 = F2.mul(tv1, c2);
    const tv4 = F2.mul(tv1, c3);
    const e1 = F2.eql(F2.sqr(tv2), n);
    const e2 = F2.eql(F2.sqr(tv3), n);
    tv1 = F2.cmov(tv1, tv2, e1);
    tv2 = F2.cmov(tv4, tv3, e2);
    const e3 = F2.eql(F2.sqr(tv2), n);
    const root = F2.cmov(tv1, tv2, e3);
    assertIsSquare(F2, root, n);
    return root;
  };
}
function tonelliShanks(P3) {
  if (P3 < _3n) throw new Error("sqrt is not defined for small field");
  let Q2 = P3 - _1n2;
  let S = 0;
  while (Q2 % _2n === _0n2) {
    Q2 /= _2n;
    S++;
  }
  let Z = _2n;
  const _Fp = Field(P3);
  while (FpLegendre(_Fp, Z) === 1) {
    if (Z++ > 1e3) throw new Error("Cannot find square root: probably non-prime P");
  }
  if (S === 1) return sqrt3mod4;
  let cc = _Fp.pow(Z, Q2);
  const Q1div2 = (Q2 + _1n2) / _2n;
  return function tonelliSlow(Fp, n) {
    const F2 = Fp;
    if (F2.is0(n)) return n;
    if (FpLegendre(F2, n) !== 1) throw new Error("Cannot find square root");
    let M3 = S;
    let c = F2.mul(F2.ONE, cc);
    let t = F2.pow(n, Q2);
    let R = F2.pow(n, Q1div2);
    while (!F2.eql(t, F2.ONE)) {
      if (F2.is0(t)) return F2.ZERO;
      let i = 1;
      let t_tmp = F2.sqr(t);
      while (!F2.eql(t_tmp, F2.ONE)) {
        i++;
        t_tmp = F2.sqr(t_tmp);
        if (i === M3) throw new Error("Cannot find square root");
      }
      const exponent = _1n2 << BigInt(M3 - i - 1);
      const b = F2.pow(c, exponent);
      M3 = i;
      c = F2.sqr(b);
      t = F2.mul(t, c);
      R = F2.mul(R, b);
    }
    return R;
  };
}
function FpSqrt(P3) {
  if (P3 % _4n === _3n) return sqrt3mod4;
  if (P3 % _8n === _5n) return sqrt5mod8;
  if (P3 % _16n === _9n) return sqrt9mod16(P3);
  return tonelliShanks(P3);
}
var FIELD_FIELDS = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function validateField(field) {
  const initial = {
    ORDER: "bigint",
    BYTES: "number",
    BITS: "number"
  };
  const opts = FIELD_FIELDS.reduce((map, val) => {
    map[val] = "function";
    return map;
  }, initial);
  validateObject(field, opts);
  asafenumber(field.BYTES, "BYTES");
  asafenumber(field.BITS, "BITS");
  if (field.BYTES < 1 || field.BITS < 1) throw new Error("invalid field: expected BYTES/BITS > 0");
  if (field.ORDER <= _1n2) throw new Error("invalid field: expected ORDER > 1, got " + field.ORDER);
  return field;
}
function FpPow(Fp, num, power) {
  const F2 = Fp;
  if (power < _0n2) throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n2) return F2.ONE;
  if (power === _1n2) return num;
  let p = F2.ONE;
  let d = num;
  while (power > _0n2) {
    if (power & _1n2) p = F2.mul(p, d);
    d = F2.sqr(d);
    power >>= _1n2;
  }
  return p;
}
function FpInvertBatch(Fp, nums, passZero = false) {
  const F2 = Fp;
  const inverted = new Array(nums.length).fill(passZero ? F2.ZERO : void 0);
  const multipliedAcc = nums.reduce((acc, num, i) => {
    if (F2.is0(num)) return acc;
    inverted[i] = acc;
    return F2.mul(acc, num);
  }, F2.ONE);
  const invertedAcc = F2.inv(multipliedAcc);
  nums.reduceRight((acc, num, i) => {
    if (F2.is0(num)) return acc;
    inverted[i] = F2.mul(acc, inverted[i]);
    return F2.mul(acc, num);
  }, invertedAcc);
  return inverted;
}
function FpLegendre(Fp, n) {
  const F2 = Fp;
  const p1mod2 = (F2.ORDER - _1n2) / _2n;
  const powered = F2.pow(n, p1mod2);
  const yes = F2.eql(powered, F2.ONE);
  const zero = F2.eql(powered, F2.ZERO);
  const no = F2.eql(powered, F2.neg(F2.ONE));
  if (!yes && !zero && !no) throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  if (nBitLength !== void 0) anumber4(nBitLength);
  if (n <= _0n2) throw new Error("invalid n length: expected positive n, got " + n);
  if (nBitLength !== void 0 && nBitLength < 1) throw new Error("invalid n length: expected positive bit length, got " + nBitLength);
  const bits = bitLen(n);
  if (nBitLength !== void 0 && nBitLength < bits) throw new Error(`invalid n length: expected bit length (${bits}) >= n.length (${nBitLength})`);
  const _nBitLength = nBitLength !== void 0 ? nBitLength : bits;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return {
    nBitLength: _nBitLength,
    nByteLength
  };
}
var FIELD_SQRT = /* @__PURE__ */ new WeakMap();
var _Field = class {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = _0n2;
  ONE = _1n2;
  _lengths;
  _mod;
  constructor(ORDER, opts = {}) {
    if (ORDER <= _1n2) throw new Error("invalid field: expected ORDER > 1, got " + ORDER);
    let _nbitLength = void 0;
    this.isLE = false;
    if (opts != null && typeof opts === "object") {
      if (typeof opts.BITS === "number") _nbitLength = opts.BITS;
      if (typeof opts.sqrt === "function")
        Object.defineProperty(this, "sqrt", {
          value: opts.sqrt,
          enumerable: true
        });
      if (typeof opts.isLE === "boolean") this.isLE = opts.isLE;
      if (opts.allowedLengths) this._lengths = Object.freeze(opts.allowedLengths.slice());
      if (typeof opts.modFromBytes === "boolean") this._mod = opts.modFromBytes;
    }
    const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
    if (nByteLength > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = ORDER;
    this.BITS = nBitLength;
    this.BYTES = nByteLength;
    Object.freeze(this);
  }
  create(num) {
    return mod(num, this.ORDER);
  }
  isValid(num) {
    if (typeof num !== "bigint") throw new TypeError("invalid field element: expected bigint, got " + typeof num);
    return _0n2 <= num && num < this.ORDER;
  }
  is0(num) {
    return num === _0n2;
  }
  // is valid and invertible
  isValidNot0(num) {
    return !this.is0(num) && this.isValid(num);
  }
  isOdd(num) {
    return (num & _1n2) === _1n2;
  }
  neg(num) {
    return mod(-num, this.ORDER);
  }
  eql(lhs, rhs) {
    return lhs === rhs;
  }
  sqr(num) {
    return mod(num * num, this.ORDER);
  }
  add(lhs, rhs) {
    return mod(lhs + rhs, this.ORDER);
  }
  sub(lhs, rhs) {
    return mod(lhs - rhs, this.ORDER);
  }
  mul(lhs, rhs) {
    return mod(lhs * rhs, this.ORDER);
  }
  pow(num, power) {
    return FpPow(this, num, power);
  }
  div(lhs, rhs) {
    return mod(lhs * invert2(rhs, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(num) {
    return num * num;
  }
  addN(lhs, rhs) {
    return lhs + rhs;
  }
  subN(lhs, rhs) {
    return lhs - rhs;
  }
  mulN(lhs, rhs) {
    return lhs * rhs;
  }
  inv(num) {
    return invert2(num, this.ORDER);
  }
  sqrt(num) {
    let sqrt = FIELD_SQRT.get(this);
    if (!sqrt) FIELD_SQRT.set(this, sqrt = FpSqrt(this.ORDER));
    return sqrt(this, num);
  }
  toBytes(num) {
    return this.isLE ? numberToBytesLE(num, this.BYTES) : numberToBytesBE(num, this.BYTES);
  }
  fromBytes(bytes, skipValidation = false) {
    abytes4(bytes);
    const { _lengths: allowedLengths, BYTES, isLE: isLE2, ORDER, _mod: modFromBytes } = this;
    if (allowedLengths) {
      if (bytes.length < 1 || !allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
        throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
      }
      const padded = new Uint8Array(BYTES);
      padded.set(bytes, isLE2 ? 0 : padded.length - bytes.length);
      bytes = padded;
    }
    if (bytes.length !== BYTES) throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
    let scalar = isLE2 ? bytesToNumberLE2(bytes) : bytesToNumberBE(bytes);
    if (modFromBytes) scalar = mod(scalar, ORDER);
    if (!skipValidation) {
      if (!this.isValid(scalar)) throw new Error("invalid field element: outside of range 0..ORDER");
    }
    return scalar;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(lst) {
    return FpInvertBatch(this, lst);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(a, b, condition) {
    abool(condition, "condition");
    return condition ? b : a;
  }
};
Object.freeze(_Field.prototype);
function Field(ORDER, opts = {}) {
  return new _Field(ORDER, opts);
}
function getFieldBytesLength(fieldOrder) {
  if (typeof fieldOrder !== "bigint") throw new Error("field order must be bigint");
  if (fieldOrder <= _1n2) throw new Error("field order must be greater than 1");
  const bitLength = bitLen(fieldOrder - _1n2);
  return Math.ceil(bitLength / 8);
}
function getMinHashLength(fieldOrder) {
  const length = getFieldBytesLength(fieldOrder);
  return length + Math.ceil(length / 2);
}
function mapHashToField(key, fieldOrder, isLE2 = false) {
  abytes4(key);
  const len = key.length;
  const fieldLen = getFieldBytesLength(fieldOrder);
  const minLen = Math.max(getMinHashLength(fieldOrder), 16);
  if (len < minLen || len > 1024) throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
  const num = isLE2 ? bytesToNumberLE2(key) : bytesToNumberBE(key);
  const reduced = mod(num, fieldOrder - _1n2) + _1n2;
  return isLE2 ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/curves/2.2.0/src/abstract/curve.js
var _0n3 = /* @__PURE__ */ BigInt(0);
var _1n3 = /* @__PURE__ */ BigInt(1);
function negateCt(condition, item) {
  const neg = item.negate();
  return condition ? neg : item;
}
function normalizeZ(c, points) {
  const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
  return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
}
function validateW(W3, bits) {
  if (!Number.isSafeInteger(W3) || W3 <= 0 || W3 > bits) throw new Error("invalid window size, expected [1.." + bits + "], got W=" + W3);
}
function calcWOpts(W3, scalarBits3) {
  validateW(W3, scalarBits3);
  const windows = Math.ceil(scalarBits3 / W3) + 1;
  const windowSize = 2 ** (W3 - 1);
  const maxNumber = 2 ** W3;
  const mask = bitMask(W3);
  const shiftBy = BigInt(W3);
  return {
    windows,
    windowSize,
    mask,
    maxNumber,
    shiftBy
  };
}
function calcOffsets(n, window, wOpts) {
  const { windowSize, mask, maxNumber, shiftBy } = wOpts;
  let wbits = Number(n & mask);
  let nextN = n >> shiftBy;
  if (wbits > windowSize) {
    wbits -= maxNumber;
    nextN += _1n3;
  }
  const offsetStart = window * windowSize;
  const offset = offsetStart + Math.abs(wbits) - 1;
  const isZero = wbits === 0;
  const isNeg = wbits < 0;
  const isNegF = window % 2 !== 0;
  const offsetF = offsetStart;
  return {
    nextN,
    offset,
    isZero,
    isNeg,
    isNegF,
    offsetF
  };
}
var pointPrecomputes = /* @__PURE__ */ new WeakMap();
var pointWindowSizes = /* @__PURE__ */ new WeakMap();
function getW(P3) {
  return pointWindowSizes.get(P3) || 1;
}
function assert0(n) {
  if (n !== _0n3) throw new Error("invalid wNAF");
}
var wNAF2 = class {
  BASE;
  ZERO;
  Fn;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(Point4, bits) {
    this.BASE = Point4.BASE;
    this.ZERO = Point4.ZERO;
    this.Fn = Point4.Fn;
    this.bits = bits;
  }
  // non-const time multiplication ladder
  _unsafeLadder(elm, n, p = this.ZERO) {
    let d = elm;
    while (n > _0n3) {
      if (n & _1n3) p = p.add(d);
      d = d.double();
      n >>= _1n3;
    }
    return p;
  }
  /**
     * Creates a wNAF precomputation window. Used for caching.
     * Default window size is set by `utils.precompute()` and is equal to 8.
     * Number of precomputed points depends on the curve size:
     * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
     * - 𝑊 is the window size
     * - 𝑛 is the bitlength of the curve order.
     * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
     * @param point - Point instance
     * @param W - window size
     * @returns precomputed point tables flattened to a single array
     */
  precomputeWindow(point, W3) {
    const { windows, windowSize } = calcWOpts(W3, this.bits);
    const points = [];
    let p = point;
    let base = p;
    for (let window = 0; window < windows; window++) {
      base = p;
      points.push(base);
      for (let i = 1; i < windowSize; i++) {
        base = base.add(p);
        points.push(base);
      }
      p = base.double();
    }
    return points;
  }
  /**
     * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
     * More compact implementation:
     * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
     * @returns real and fake (for const-time) points
     */
  wNAF(W3, precomputes, n) {
    if (!this.Fn.isValid(n)) throw new Error("invalid scalar");
    let p = this.ZERO;
    let f = this.BASE;
    const wo = calcWOpts(W3, this.bits);
    for (let window = 0; window < wo.windows; window++) {
      const { nextN, offset, isZero, isNeg, isNegF, offsetF } = calcOffsets(n, window, wo);
      n = nextN;
      if (isZero) {
        f = f.add(negateCt(isNegF, precomputes[offsetF]));
      } else {
        p = p.add(negateCt(isNeg, precomputes[offset]));
      }
    }
    assert0(n);
    return {
      p,
      f
    };
  }
  /**
     * Implements unsafe EC multiplication using precomputed tables
     * and w-ary non-adjacent form.
     * @param acc - accumulator point to add result of multiplication
     * @returns point
     */
  wNAFUnsafe(W3, precomputes, n, acc = this.ZERO) {
    const wo = calcWOpts(W3, this.bits);
    for (let window = 0; window < wo.windows; window++) {
      if (n === _0n3) break;
      const { nextN, offset, isZero, isNeg } = calcOffsets(n, window, wo);
      n = nextN;
      if (isZero) {
        continue;
      } else {
        const item = precomputes[offset];
        acc = acc.add(isNeg ? item.negate() : item);
      }
    }
    assert0(n);
    return acc;
  }
  getPrecomputes(W3, point, transform) {
    let comp = pointPrecomputes.get(point);
    if (!comp) {
      comp = this.precomputeWindow(point, W3);
      if (W3 !== 1) {
        if (typeof transform === "function") comp = transform(comp);
        pointPrecomputes.set(point, comp);
      }
    }
    return comp;
  }
  cached(point, scalar, transform) {
    const W3 = getW(point);
    return this.wNAF(W3, this.getPrecomputes(W3, point, transform), scalar);
  }
  unsafe(point, scalar, transform, prev) {
    const W3 = getW(point);
    if (W3 === 1) return this._unsafeLadder(point, scalar, prev);
    return this.wNAFUnsafe(W3, this.getPrecomputes(W3, point, transform), scalar, prev);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(P3, W3) {
    validateW(W3, this.bits);
    pointWindowSizes.set(P3, W3);
    pointPrecomputes.delete(P3);
  }
  hasCache(elm) {
    return getW(elm) !== 1;
  }
};
function mulEndoUnsafe(Point4, point, k1, k2) {
  let acc = point;
  let p1 = Point4.ZERO;
  let p2 = Point4.ZERO;
  while (k1 > _0n3 || k2 > _0n3) {
    if (k1 & _1n3) p1 = p1.add(acc);
    if (k2 & _1n3) p2 = p2.add(acc);
    acc = acc.double();
    k1 >>= _1n3;
    k2 >>= _1n3;
  }
  return {
    p1,
    p2
  };
}
function createField(order, field, isLE2) {
  if (field) {
    if (field.ORDER !== order) throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    validateField(field);
    return field;
  } else {
    return Field(order, {
      isLE: isLE2
    });
  }
}
function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
  if (FpFnLE === void 0) FpFnLE = type === "edwards";
  if (!CURVE || typeof CURVE !== "object") throw new Error(`expected valid ${type} CURVE object`);
  for (const p of [
    "p",
    "n",
    "h"
  ]) {
    const val = CURVE[p];
    if (!(typeof val === "bigint" && val > _0n3)) throw new Error(`CURVE.${p} must be positive bigint`);
  }
  const Fp = createField(CURVE.p, curveOpts.Fp, FpFnLE);
  const Fn2 = createField(CURVE.n, curveOpts.Fn, FpFnLE);
  const _b2 = type === "weierstrass" ? "b" : "d";
  const params = [
    "Gx",
    "Gy",
    "a",
    _b2
  ];
  for (const p of params) {
    if (!Fp.isValid(CURVE[p])) throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
  }
  CURVE = Object.freeze(Object.assign({}, CURVE));
  return {
    CURVE,
    Fp,
    Fn: Fn2
  };
}
function createKeygen(randomSecretKey2, getPublicKey4) {
  return function keygen3(seed) {
    const secretKey = randomSecretKey2(seed);
    return {
      secretKey,
      publicKey: getPublicKey4(secretKey)
    };
  };
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/curves/2.2.0/src/abstract/weierstrass.js
var divNearest = (num, den) => (num + (num >= 0 ? den : -den) / _2n2) / den;
function _splitEndoScalar(k, basis, n) {
  aInRange("scalar", k, _0n4, n);
  const [[a1, b1], [a2, b2]] = basis;
  const c1 = divNearest(b2 * k, n);
  const c2 = divNearest(-b1 * k, n);
  let k1 = k - c1 * a1 - c2 * a2;
  let k2 = -c1 * b1 - c2 * b2;
  const k1neg = k1 < _0n4;
  const k2neg = k2 < _0n4;
  if (k1neg) k1 = -k1;
  if (k2neg) k2 = -k2;
  const MAX_NUM = bitMask(Math.ceil(bitLen(n) / 2)) + _1n4;
  if (k1 < _0n4 || k1 >= MAX_NUM || k2 < _0n4 || k2 >= MAX_NUM) {
    throw new Error("splitScalar (endomorphism): failed for k");
  }
  return {
    k1neg,
    k1,
    k2neg,
    k2
  };
}
function validateSigFormat(format) {
  if (![
    "compact",
    "recovered",
    "der"
  ].includes(format)) throw new Error('Signature format must be "compact", "recovered", or "der"');
  return format;
}
function validateSigOpts(opts, def) {
  validateObject(opts);
  const optsn = {};
  for (let optName of Object.keys(def)) {
    optsn[optName] = opts[optName] === void 0 ? def[optName] : opts[optName];
  }
  abool(optsn.lowS, "lowS");
  abool(optsn.prehash, "prehash");
  if (optsn.format !== void 0) validateSigFormat(optsn.format);
  return optsn;
}
var DERErr = class extends Error {
  constructor(m = "") {
    super(m);
  }
};
var DER = {
  // asn.1 DER encoding utils
  Err: DERErr,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (tag, data) => {
      const { Err: E } = DER;
      asafenumber(tag, "tag");
      if (tag < 0 || tag > 255) throw new E("tlv.encode: wrong tag");
      if (typeof data !== "string") throw new TypeError('"data" expected string, got type=' + typeof data);
      if (data.length & 1) throw new E("tlv.encode: unpadded data");
      const dataLen = data.length / 2;
      const len = numberToHexUnpadded(dataLen);
      if (len.length / 2 & 128) throw new E("tlv.encode: long form length too big");
      const lenLen = dataLen > 127 ? numberToHexUnpadded(len.length / 2 | 128) : "";
      const t = numberToHexUnpadded(tag);
      return t + lenLen + len + data;
    },
    // v - value, l - left bytes (unparsed)
    decode(tag, data) {
      const { Err: E } = DER;
      data = abytes4(data, void 0, "DER data");
      let pos = 0;
      if (tag < 0 || tag > 255) throw new E("tlv.encode: wrong tag");
      if (data.length < 2 || data[pos++] !== tag) throw new E("tlv.decode: wrong tlv");
      const first = data[pos++];
      const isLong = !!(first & 128);
      let length = 0;
      if (!isLong) length = first;
      else {
        const lenLen = first & 127;
        if (!lenLen) throw new E("tlv.decode(long): indefinite length not supported");
        if (lenLen > 4) throw new E("tlv.decode(long): byte length is too big");
        const lengthBytes = data.subarray(pos, pos + lenLen);
        if (lengthBytes.length !== lenLen) throw new E("tlv.decode: length bytes not complete");
        if (lengthBytes[0] === 0) throw new E("tlv.decode(long): zero leftmost byte");
        for (const b of lengthBytes) length = length << 8 | b;
        pos += lenLen;
        if (length < 128) throw new E("tlv.decode(long): not minimal encoding");
      }
      const v = data.subarray(pos, pos + length);
      if (v.length !== length) throw new E("tlv.decode: wrong value length");
      return {
        v,
        l: data.subarray(pos + length)
      };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(num) {
      const { Err: E } = DER;
      abignumber(num);
      if (num < _0n4) throw new E("integer: negative integers are not allowed");
      let hex = numberToHexUnpadded(num);
      if (Number.parseInt(hex[0], 16) & 8) hex = "00" + hex;
      if (hex.length & 1) throw new E("unexpected DER parsing assertion: unpadded hex");
      return hex;
    },
    decode(data) {
      const { Err: E } = DER;
      if (data.length < 1) throw new E("invalid signature integer: empty");
      if (data[0] & 128) throw new E("invalid signature integer: negative");
      if (data.length > 1 && data[0] === 0 && !(data[1] & 128)) throw new E("invalid signature integer: unnecessary leading zero");
      return bytesToNumberBE(data);
    }
  },
  toSig(bytes) {
    const { Err: E, _int: int, _tlv: tlv } = DER;
    const data = abytes4(bytes, void 0, "signature");
    const { v: seqBytes, l: seqLeftBytes } = tlv.decode(48, data);
    if (seqLeftBytes.length) throw new E("invalid signature: left bytes after parsing");
    const { v: rBytes, l: rLeftBytes } = tlv.decode(2, seqBytes);
    const { v: sBytes, l: sLeftBytes } = tlv.decode(2, rLeftBytes);
    if (sLeftBytes.length) throw new E("invalid signature: left bytes after parsing");
    return {
      r: int.decode(rBytes),
      s: int.decode(sBytes)
    };
  },
  hexFromSig(sig) {
    const { _tlv: tlv, _int: int } = DER;
    const rs = tlv.encode(2, int.encode(sig.r));
    const ss = tlv.encode(2, int.encode(sig.s));
    const seq = rs + ss;
    return tlv.encode(48, seq);
  }
};
Object.freeze(DER._tlv);
Object.freeze(DER._int);
Object.freeze(DER);
var _0n4 = /* @__PURE__ */ BigInt(0);
var _1n4 = /* @__PURE__ */ BigInt(1);
var _2n2 = /* @__PURE__ */ BigInt(2);
var _3n2 = /* @__PURE__ */ BigInt(3);
var _4n2 = /* @__PURE__ */ BigInt(4);
function weierstrass(params, extraOpts = {}) {
  const validated = createCurveFields("weierstrass", params, extraOpts);
  const Fp = validated.Fp;
  const Fn2 = validated.Fn;
  let CURVE = validated.CURVE;
  const { h: cofactor, n: CURVE_ORDER } = CURVE;
  validateObject(extraOpts, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object"
  });
  const { endo, allowInfinityPoint } = extraOpts;
  if (endo) {
    if (!Fp.is0(CURVE.a) || typeof endo.beta !== "bigint" || !Array.isArray(endo.basises)) {
      throw new Error('invalid endo: expected "beta": bigint and "basises": array');
    }
  }
  const lengths3 = getWLengths(Fp, Fn2);
  function assertCompressionIsSupported() {
    if (!Fp.isOdd) throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function pointToBytes(_c, point, isCompressed) {
    if (allowInfinityPoint && point.is0()) return Uint8Array.of(0);
    const { x, y } = point.toAffine();
    const bx = Fp.toBytes(x);
    abool(isCompressed, "isCompressed");
    if (isCompressed) {
      assertCompressionIsSupported();
      const hasEvenY = !Fp.isOdd(y);
      return concatBytes3(pprefix(hasEvenY), bx);
    } else {
      return concatBytes3(Uint8Array.of(4), bx, Fp.toBytes(y));
    }
  }
  function pointFromBytes(bytes) {
    abytes4(bytes, void 0, "Point");
    const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths3;
    const length = bytes.length;
    const head = bytes[0];
    const tail = bytes.subarray(1);
    if (allowInfinityPoint && length === 1 && head === 0) return {
      x: Fp.ZERO,
      y: Fp.ZERO
    };
    if (length === comp && (head === 2 || head === 3)) {
      const x = Fp.fromBytes(tail);
      if (!Fp.isValid(x)) throw new Error("bad point: is not on curve, wrong x");
      const y2 = weierstrassEquation(x);
      let y;
      try {
        y = Fp.sqrt(y2);
      } catch (sqrtError) {
        const err3 = sqrtError instanceof Error ? ": " + sqrtError.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + err3);
      }
      assertCompressionIsSupported();
      const evenY = Fp.isOdd(y);
      const evenH = (head & 1) === 1;
      if (evenH !== evenY) y = Fp.neg(y);
      return {
        x,
        y
      };
    } else if (length === uncomp && head === 4) {
      const L3 = Fp.BYTES;
      const x = Fp.fromBytes(tail.subarray(0, L3));
      const y = Fp.fromBytes(tail.subarray(L3, L3 * 2));
      if (!isValidXY(x, y)) throw new Error("bad point: is not on curve");
      return {
        x,
        y
      };
    } else {
      throw new Error(`bad point: got length ${length}, expected compressed=${comp} or uncompressed=${uncomp}`);
    }
  }
  const encodePoint = extraOpts.toBytes === void 0 ? pointToBytes : extraOpts.toBytes;
  const decodePoint = extraOpts.fromBytes === void 0 ? pointFromBytes : extraOpts.fromBytes;
  function weierstrassEquation(x) {
    const x2 = Fp.sqr(x);
    const x3 = Fp.mul(x2, x);
    return Fp.add(Fp.add(x3, Fp.mul(x, CURVE.a)), CURVE.b);
  }
  function isValidXY(x, y) {
    const left = Fp.sqr(y);
    const right = weierstrassEquation(x);
    return Fp.eql(left, right);
  }
  if (!isValidXY(CURVE.Gx, CURVE.Gy)) throw new Error("bad curve params: generator point");
  const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n2), _4n2);
  const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
  if (Fp.is0(Fp.add(_4a3, _27b2))) throw new Error("bad curve params: a or b");
  function acoord(title, n, banZero = false) {
    if (!Fp.isValid(n) || banZero && Fp.is0(n)) throw new Error(`bad point coordinate ${title}`);
    return n;
  }
  function aprjpoint(other) {
    if (!(other instanceof Point4)) throw new Error("Weierstrass Point expected");
  }
  function splitEndoScalarN(k) {
    if (!endo || !endo.basises) throw new Error("no endo");
    return _splitEndoScalar(k, endo.basises, Fn2.ORDER);
  }
  function finishEndo(endoBeta, k1p, k2p, k1neg, k2neg) {
    k2p = new Point4(Fp.mul(k2p.X, endoBeta), k2p.Y, k2p.Z);
    k1p = negateCt(k1neg, k1p);
    k2p = negateCt(k2neg, k2p);
    return k1p.add(k2p);
  }
  class Point4 {
    // base / generator point
    static BASE = new Point4(CURVE.Gx, CURVE.Gy, Fp.ONE);
    // zero / infinity / identity point
    static ZERO = new Point4(Fp.ZERO, Fp.ONE, Fp.ZERO);
    // math field
    static Fp = Fp;
    // scalar field
    static Fn = Fn2;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(X, Y, Z) {
      this.X = acoord("x", X);
      this.Y = acoord("y", Y, true);
      this.Z = acoord("z", Z);
      Object.freeze(this);
    }
    static CURVE() {
      return CURVE;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(p) {
      const { x, y } = p || {};
      if (!p || !Fp.isValid(x) || !Fp.isValid(y)) throw new Error("invalid affine point");
      if (p instanceof Point4) throw new Error("projective point not allowed");
      if (Fp.is0(x) && Fp.is0(y)) return Point4.ZERO;
      return new Point4(x, y, Fp.ONE);
    }
    static fromBytes(bytes) {
      const P3 = Point4.fromAffine(decodePoint(abytes4(bytes, void 0, "point")));
      P3.assertValidity();
      return P3;
    }
    static fromHex(hex) {
      return Point4.fromBytes(hexToBytes3(hex));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
         *
         * @param windowSize
         * @param isLazy - true will defer table computation until the first multiplication
         * @returns
         */
    precompute(windowSize = 8, isLazy = true) {
      wnaf.createCache(this, windowSize);
      if (!isLazy) this.multiply(_3n2);
      return this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const p = this;
      if (p.is0()) {
        if (extraOpts.allowInfinityPoint && Fp.is0(p.X) && Fp.eql(p.Y, Fp.ONE) && Fp.is0(p.Z)) return;
        throw new Error("bad point: ZERO");
      }
      const { x, y } = p.toAffine();
      if (!Fp.isValid(x) || !Fp.isValid(y)) throw new Error("bad point: x or y not field elements");
      if (!isValidXY(x, y)) throw new Error("bad point: equation left != right");
      if (!p.isTorsionFree()) throw new Error("bad point: not in prime-order subgroup");
    }
    hasEvenY() {
      const { y } = this.toAffine();
      if (!Fp.isOdd) throw new Error("Field doesn't support isOdd");
      return !Fp.isOdd(y);
    }
    /** Compare one point to another. */
    equals(other) {
      aprjpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
      const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
      return U1 && U2;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new Point4(this.X, Fp.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a, b } = CURVE;
      const b3 = Fp.mul(b, _3n2);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      let t0 = Fp.mul(X1, X1);
      let t1 = Fp.mul(Y1, Y1);
      let t2 = Fp.mul(Z1, Z1);
      let t3 = Fp.mul(X1, Y1);
      t3 = Fp.add(t3, t3);
      Z3 = Fp.mul(X1, Z1);
      Z3 = Fp.add(Z3, Z3);
      X3 = Fp.mul(a, Z3);
      Y3 = Fp.mul(b3, t2);
      Y3 = Fp.add(X3, Y3);
      X3 = Fp.sub(t1, Y3);
      Y3 = Fp.add(t1, Y3);
      Y3 = Fp.mul(X3, Y3);
      X3 = Fp.mul(t3, X3);
      Z3 = Fp.mul(b3, Z3);
      t2 = Fp.mul(a, t2);
      t3 = Fp.sub(t0, t2);
      t3 = Fp.mul(a, t3);
      t3 = Fp.add(t3, Z3);
      Z3 = Fp.add(t0, t0);
      t0 = Fp.add(Z3, t0);
      t0 = Fp.add(t0, t2);
      t0 = Fp.mul(t0, t3);
      Y3 = Fp.add(Y3, t0);
      t2 = Fp.mul(Y1, Z1);
      t2 = Fp.add(t2, t2);
      t0 = Fp.mul(t2, t3);
      X3 = Fp.sub(X3, t0);
      Z3 = Fp.mul(t2, t1);
      Z3 = Fp.add(Z3, Z3);
      Z3 = Fp.add(Z3, Z3);
      return new Point4(X3, Y3, Z3);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(other) {
      aprjpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      const a = CURVE.a;
      const b3 = Fp.mul(CURVE.b, _3n2);
      let t0 = Fp.mul(X1, X2);
      let t1 = Fp.mul(Y1, Y2);
      let t2 = Fp.mul(Z1, Z2);
      let t3 = Fp.add(X1, Y1);
      let t4 = Fp.add(X2, Y2);
      t3 = Fp.mul(t3, t4);
      t4 = Fp.add(t0, t1);
      t3 = Fp.sub(t3, t4);
      t4 = Fp.add(X1, Z1);
      let t5 = Fp.add(X2, Z2);
      t4 = Fp.mul(t4, t5);
      t5 = Fp.add(t0, t2);
      t4 = Fp.sub(t4, t5);
      t5 = Fp.add(Y1, Z1);
      X3 = Fp.add(Y2, Z2);
      t5 = Fp.mul(t5, X3);
      X3 = Fp.add(t1, t2);
      t5 = Fp.sub(t5, X3);
      Z3 = Fp.mul(a, t4);
      X3 = Fp.mul(b3, t2);
      Z3 = Fp.add(X3, Z3);
      X3 = Fp.sub(t1, Z3);
      Z3 = Fp.add(t1, Z3);
      Y3 = Fp.mul(X3, Z3);
      t1 = Fp.add(t0, t0);
      t1 = Fp.add(t1, t0);
      t2 = Fp.mul(a, t2);
      t4 = Fp.mul(b3, t4);
      t1 = Fp.add(t1, t2);
      t2 = Fp.sub(t0, t2);
      t2 = Fp.mul(a, t2);
      t4 = Fp.add(t4, t2);
      t0 = Fp.mul(t1, t4);
      Y3 = Fp.add(Y3, t0);
      t0 = Fp.mul(t5, t4);
      X3 = Fp.mul(t3, X3);
      X3 = Fp.sub(X3, t0);
      t0 = Fp.mul(t3, t1);
      Z3 = Fp.mul(t5, Z3);
      Z3 = Fp.add(Z3, t0);
      return new Point4(X3, Y3, Z3);
    }
    subtract(other) {
      aprjpoint(other);
      return this.add(other.negate());
    }
    is0() {
      return this.equals(Point4.ZERO);
    }
    /**
         * Constant time multiplication.
         * Uses wNAF method. Windowed method may be 10% faster,
         * but takes 2x longer to generate and consumes 2x memory.
         * Uses precomputes when available.
         * Uses endomorphism for Koblitz curves.
         * @param scalar - by which the point would be multiplied
         * @returns New point
         */
    multiply(scalar) {
      const { endo: endo2 } = extraOpts;
      if (!Fn2.isValidNot0(scalar)) throw new RangeError("invalid scalar: out of range");
      let point, fake;
      const mul = (n) => wnaf.cached(this, n, (p) => normalizeZ(Point4, p));
      if (endo2) {
        const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(scalar);
        const { p: k1p, f: k1f } = mul(k1);
        const { p: k2p, f: k2f } = mul(k2);
        fake = k1f.add(k2f);
        point = finishEndo(endo2.beta, k1p, k2p, k1neg, k2neg);
      } else {
        const { p, f } = mul(scalar);
        point = p;
        fake = f;
      }
      return normalizeZ(Point4, [
        point,
        fake
      ])[0];
    }
    /**
         * Non-constant-time multiplication. Uses double-and-add algorithm.
         * It's faster, but should only be used when you don't care about
         * an exposed secret key e.g. sig verification, which works over *public* keys.
         */
    multiplyUnsafe(scalar) {
      const { endo: endo2 } = extraOpts;
      const p = this;
      const sc = scalar;
      if (!Fn2.isValid(sc)) throw new RangeError("invalid scalar: out of range");
      if (sc === _0n4 || p.is0()) return Point4.ZERO;
      if (sc === _1n4) return p;
      if (wnaf.hasCache(this)) return this.multiply(sc);
      if (endo2) {
        const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(sc);
        const { p1, p2 } = mulEndoUnsafe(Point4, p, k1, k2);
        return finishEndo(endo2.beta, p1, p2, k1neg, k2neg);
      } else {
        return wnaf.unsafe(p, sc);
      }
    }
    /**
         * Converts Projective point to affine (x, y) coordinates.
         * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
         * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
         */
    toAffine(invertedZ) {
      const p = this;
      let iz = invertedZ;
      const { X, Y, Z } = p;
      if (Fp.eql(Z, Fp.ONE)) return {
        x: X,
        y: Y
      };
      const is0 = p.is0();
      if (iz == null) iz = is0 ? Fp.ONE : Fp.inv(Z);
      const x = Fp.mul(X, iz);
      const y = Fp.mul(Y, iz);
      const zz = Fp.mul(Z, iz);
      if (is0) return {
        x: Fp.ZERO,
        y: Fp.ZERO
      };
      if (!Fp.eql(zz, Fp.ONE)) throw new Error("invZ was invalid");
      return {
        x,
        y
      };
    }
    /**
         * Checks whether Point is free of torsion elements (is in prime subgroup).
         * Always torsion-free for cofactor=1 curves.
         */
    isTorsionFree() {
      const { isTorsionFree } = extraOpts;
      if (cofactor === _1n4) return true;
      if (isTorsionFree) return isTorsionFree(Point4, this);
      return wnaf.unsafe(this, CURVE_ORDER).is0();
    }
    clearCofactor() {
      const { clearCofactor } = extraOpts;
      if (cofactor === _1n4) return this;
      if (clearCofactor) return clearCofactor(Point4, this);
      return this.multiplyUnsafe(cofactor);
    }
    isSmallOrder() {
      if (cofactor === _1n4) return this.is0();
      return this.clearCofactor().is0();
    }
    toBytes(isCompressed = true) {
      abool(isCompressed, "isCompressed");
      this.assertValidity();
      return encodePoint(Point4, this, isCompressed);
    }
    toHex(isCompressed = true) {
      return bytesToHex3(this.toBytes(isCompressed));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const bits = Fn2.BITS;
  const wnaf = new wNAF2(Point4, extraOpts.endo ? Math.ceil(bits / 2) : bits);
  if (bits >= 8) Point4.BASE.precompute(8);
  Object.freeze(Point4.prototype);
  Object.freeze(Point4);
  return Point4;
}
function pprefix(hasEvenY) {
  return Uint8Array.of(hasEvenY ? 2 : 3);
}
function getWLengths(Fp, Fn2) {
  return {
    secretKey: Fn2.BYTES,
    publicKey: 1 + Fp.BYTES,
    publicKeyUncompressed: 1 + 2 * Fp.BYTES,
    publicKeyHasPrefix: true,
    // Raw compact `(r || s)` signature width; DER and recovered signatures use
    // different lengths outside this helper.
    signature: 2 * Fn2.BYTES
  };
}
function ecdh(Point4, ecdhOpts = {}) {
  const { Fn: Fn2 } = Point4;
  const randomBytes_ = ecdhOpts.randomBytes === void 0 ? randomBytes2 : ecdhOpts.randomBytes;
  const lengths3 = Object.assign(getWLengths(Point4.Fp, Fn2), {
    seed: Math.max(getMinHashLength(Fn2.ORDER), 16)
  });
  function isValidSecretKey2(secretKey) {
    try {
      const num = Fn2.fromBytes(secretKey);
      return Fn2.isValidNot0(num);
    } catch (error) {
      return false;
    }
  }
  function isValidPublicKey2(publicKey, isCompressed) {
    const { publicKey: comp, publicKeyUncompressed } = lengths3;
    try {
      const l = publicKey.length;
      if (isCompressed === true && l !== comp) return false;
      if (isCompressed === false && l !== publicKeyUncompressed) return false;
      return !!Point4.fromBytes(publicKey);
    } catch (error) {
      return false;
    }
  }
  function randomSecretKey2(seed) {
    seed = seed === void 0 ? randomBytes_(lengths3.seed) : seed;
    return mapHashToField(abytes4(seed, lengths3.seed, "seed"), Fn2.ORDER);
  }
  function getPublicKey4(secretKey, isCompressed = true) {
    return Point4.BASE.multiply(Fn2.fromBytes(secretKey)).toBytes(isCompressed);
  }
  function isProbPub(item) {
    const { secretKey, publicKey, publicKeyUncompressed } = lengths3;
    const allowedLengths = Fn2._lengths;
    if (!isBytes5(item)) return void 0;
    const l = abytes4(item, void 0, "key").length;
    const isPub = l === publicKey || l === publicKeyUncompressed;
    const isSec = l === secretKey || !!allowedLengths?.includes(l);
    if (isPub && isSec) return void 0;
    return isPub;
  }
  function getSharedSecret(secretKeyA, publicKeyB, isCompressed = true) {
    if (isProbPub(secretKeyA) === true) throw new Error("first arg must be private key");
    if (isProbPub(publicKeyB) === false) throw new Error("second arg must be public key");
    const s = Fn2.fromBytes(secretKeyA);
    const b = Point4.fromBytes(publicKeyB);
    return b.multiply(s).toBytes(isCompressed);
  }
  const utils3 = {
    isValidSecretKey: isValidSecretKey2,
    isValidPublicKey: isValidPublicKey2,
    randomSecretKey: randomSecretKey2
  };
  const keygen3 = createKeygen(randomSecretKey2, getPublicKey4);
  Object.freeze(utils3);
  Object.freeze(lengths3);
  return Object.freeze({
    getPublicKey: getPublicKey4,
    getSharedSecret,
    keygen: keygen3,
    Point: Point4,
    utils: utils3,
    lengths: lengths3
  });
}
function ecdsa(Point4, hash, ecdsaOpts = {}) {
  const hash_ = hash;
  ahash(hash_);
  validateObject(ecdsaOpts, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  ecdsaOpts = Object.assign({}, ecdsaOpts);
  const randomBytes6 = ecdsaOpts.randomBytes === void 0 ? randomBytes2 : ecdsaOpts.randomBytes;
  const hmac2 = ecdsaOpts.hmac === void 0 ? (key, msg) => hmac(hash_, key, msg) : ecdsaOpts.hmac;
  const { Fp, Fn: Fn2 } = Point4;
  const { ORDER: CURVE_ORDER, BITS: fnBits } = Fn2;
  const { keygen: keygen3, getPublicKey: getPublicKey4, getSharedSecret, utils: utils3, lengths: lengths3 } = ecdh(Point4, ecdsaOpts);
  const defaultSigOpts = {
    prehash: true,
    lowS: typeof ecdsaOpts.lowS === "boolean" ? ecdsaOpts.lowS : true,
    format: "compact",
    extraEntropy: false
  };
  const hasLargeRecoveryLifts = CURVE_ORDER * _2n2 + _1n4 < Fp.ORDER;
  function isBiggerThanHalfOrder(number) {
    const HALF = CURVE_ORDER >> _1n4;
    return number > HALF;
  }
  function validateRS(title, num) {
    if (!Fn2.isValidNot0(num)) throw new Error(`invalid signature ${title}: out of range 1..Point.Fn.ORDER`);
    return num;
  }
  function assertRecoverableCurve() {
    if (hasLargeRecoveryLifts) throw new Error('"recovered" sig type is not supported for cofactor >2 curves');
  }
  function validateSigLength(bytes, format) {
    validateSigFormat(format);
    const size = lengths3.signature;
    const sizer = format === "compact" ? size : format === "recovered" ? size + 1 : void 0;
    return abytes4(bytes, sizer);
  }
  class Signature2 {
    r;
    s;
    recovery;
    constructor(r, s, recovery) {
      this.r = validateRS("r", r);
      this.s = validateRS("s", s);
      if (recovery != null) {
        assertRecoverableCurve();
        if (![
          0,
          1,
          2,
          3
        ].includes(recovery)) throw new Error("invalid recovery id");
        this.recovery = recovery;
      }
      Object.freeze(this);
    }
    static fromBytes(bytes, format = defaultSigOpts.format) {
      validateSigLength(bytes, format);
      let recid;
      if (format === "der") {
        const { r: r2, s: s2 } = DER.toSig(abytes4(bytes));
        return new Signature2(r2, s2);
      }
      if (format === "recovered") {
        recid = bytes[0];
        format = "compact";
        bytes = bytes.subarray(1);
      }
      const L3 = lengths3.signature / 2;
      const r = bytes.subarray(0, L3);
      const s = bytes.subarray(L3, L3 * 2);
      return new Signature2(Fn2.fromBytes(r), Fn2.fromBytes(s), recid);
    }
    static fromHex(hex, format) {
      return this.fromBytes(hexToBytes3(hex), format);
    }
    assertRecovery() {
      const { recovery } = this;
      if (recovery == null) throw new Error("invalid recovery id: must be present");
      return recovery;
    }
    addRecoveryBit(recovery) {
      return new Signature2(this.r, this.s, recovery);
    }
    // Unlike the top-level helper below, this method expects a digest that has
    // already been hashed to the curve's message representative.
    recoverPublicKey(messageHash) {
      const { r, s } = this;
      const recovery = this.assertRecovery();
      const radj = recovery === 2 || recovery === 3 ? r + CURVE_ORDER : r;
      if (!Fp.isValid(radj)) throw new Error("invalid recovery id: sig.r+curve.n != R.x");
      const x = Fp.toBytes(radj);
      const R = Point4.fromBytes(concatBytes3(pprefix((recovery & 1) === 0), x));
      const ir = Fn2.inv(radj);
      const h2 = bits2int_modN2(abytes4(messageHash, void 0, "msgHash"));
      const u1 = Fn2.create(-h2 * ir);
      const u2 = Fn2.create(s * ir);
      const Q2 = Point4.BASE.multiplyUnsafe(u1).add(R.multiplyUnsafe(u2));
      if (Q2.is0()) throw new Error("invalid recovery: point at infinify");
      Q2.assertValidity();
      return Q2;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return isBiggerThanHalfOrder(this.s);
    }
    toBytes(format = defaultSigOpts.format) {
      validateSigFormat(format);
      if (format === "der") return hexToBytes3(DER.hexFromSig(this));
      const { r, s } = this;
      const rb = Fn2.toBytes(r);
      const sb = Fn2.toBytes(s);
      if (format === "recovered") {
        assertRecoverableCurve();
        return concatBytes3(Uint8Array.of(this.assertRecovery()), rb, sb);
      }
      return concatBytes3(rb, sb);
    }
    toHex(format) {
      return bytesToHex3(this.toBytes(format));
    }
  }
  Object.freeze(Signature2.prototype);
  Object.freeze(Signature2);
  const bits2int2 = ecdsaOpts.bits2int === void 0 ? function bits2int_def(bytes) {
    if (bytes.length > 8192) throw new Error("input is too large");
    const num = bytesToNumberBE(bytes);
    const delta = bytes.length * 8 - fnBits;
    return delta > 0 ? num >> BigInt(delta) : num;
  } : ecdsaOpts.bits2int;
  const bits2int_modN2 = ecdsaOpts.bits2int_modN === void 0 ? function bits2int_modN_def(bytes) {
    return Fn2.create(bits2int2(bytes));
  } : ecdsaOpts.bits2int_modN;
  const ORDER_MASK = bitMask(fnBits);
  function int2octets(num) {
    aInRange("num < 2^" + fnBits, num, _0n4, ORDER_MASK);
    return Fn2.toBytes(num);
  }
  function validateMsgAndHash(message, prehash) {
    abytes4(message, void 0, "message");
    return prehash ? abytes4(hash_(message), void 0, "prehashed message") : message;
  }
  function prepSig(message, secretKey, opts) {
    const { lowS, prehash, extraEntropy } = validateSigOpts(opts, defaultSigOpts);
    message = validateMsgAndHash(message, prehash);
    const h1int = bits2int_modN2(message);
    const d = Fn2.fromBytes(secretKey);
    if (!Fn2.isValidNot0(d)) throw new Error("invalid private key");
    const seedArgs = [
      int2octets(d),
      int2octets(h1int)
    ];
    if (extraEntropy != null && extraEntropy !== false) {
      const e = extraEntropy === true ? randomBytes6(lengths3.secretKey) : extraEntropy;
      seedArgs.push(abytes4(e, void 0, "extraEntropy"));
    }
    const seed = concatBytes3(...seedArgs);
    const m = h1int;
    function k2sig(kBytes) {
      const k = bits2int2(kBytes);
      if (!Fn2.isValidNot0(k)) return;
      const ik = Fn2.inv(k);
      const q = Point4.BASE.multiply(k).toAffine();
      const r = Fn2.create(q.x);
      if (r === _0n4) return;
      const s = Fn2.create(ik * Fn2.create(m + r * d));
      if (s === _0n4) return;
      let recovery = (q.x === r ? 0 : 2) | Number(q.y & _1n4);
      let normS = s;
      if (lowS && isBiggerThanHalfOrder(s)) {
        normS = Fn2.neg(s);
        recovery ^= 1;
      }
      return new Signature2(r, normS, hasLargeRecoveryLifts ? void 0 : recovery);
    }
    return {
      seed,
      k2sig
    };
  }
  function sign6(message, secretKey, opts = {}) {
    const { seed, k2sig } = prepSig(message, secretKey, opts);
    const drbg = createHmacDrbg(hash_.outputLen, Fn2.BYTES, hmac2);
    const sig = drbg(seed, k2sig);
    return sig.toBytes(opts.format);
  }
  function verify7(signature, message, publicKey, opts = {}) {
    const { lowS, prehash, format } = validateSigOpts(opts, defaultSigOpts);
    publicKey = abytes4(publicKey, void 0, "publicKey");
    message = validateMsgAndHash(message, prehash);
    if (!isBytes5(signature)) {
      const end = signature instanceof Signature2 ? ", use sig.toBytes()" : "";
      throw new Error("verify expects Uint8Array signature" + end);
    }
    validateSigLength(signature, format);
    try {
      const sig = Signature2.fromBytes(signature, format);
      const P3 = Point4.fromBytes(publicKey);
      if (lowS && sig.hasHighS()) return false;
      const { r, s } = sig;
      const h2 = bits2int_modN2(message);
      const is = Fn2.inv(s);
      const u1 = Fn2.create(h2 * is);
      const u2 = Fn2.create(r * is);
      const R = Point4.BASE.multiplyUnsafe(u1).add(P3.multiplyUnsafe(u2));
      if (R.is0()) return false;
      const v = Fn2.create(R.x);
      return v === r;
    } catch (e) {
      return false;
    }
  }
  function recoverPublicKey(signature, message, opts = {}) {
    const { prehash } = validateSigOpts(opts, defaultSigOpts);
    message = validateMsgAndHash(message, prehash);
    return Signature2.fromBytes(signature, "recovered").recoverPublicKey(message).toBytes();
  }
  return Object.freeze({
    keygen: keygen3,
    getPublicKey: getPublicKey4,
    getSharedSecret,
    utils: utils3,
    lengths: lengths3,
    Point: Point4,
    sign: sign6,
    verify: verify7,
    recoverPublicKey,
    Signature: Signature2,
    hash: hash_
  });
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/curves/2.2.0/src/secp256k1.js
var secp256k1_CURVE = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
};
var secp256k1_ENDO = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [
      BigInt("0x3086d221a7d46bcde86c90e49284eb15"),
      -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")
    ],
    [
      BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),
      BigInt("0x3086d221a7d46bcde86c90e49284eb15")
    ]
  ]
};
var _2n3 = /* @__PURE__ */ BigInt(2);
function sqrtMod(y) {
  const P3 = secp256k1_CURVE.p;
  const _3n3 = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
  const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
  const b2 = y * y * y % P3;
  const b3 = b2 * b2 * y % P3;
  const b6 = pow22(b3, _3n3, P3) * b3 % P3;
  const b9 = pow22(b6, _3n3, P3) * b3 % P3;
  const b11 = pow22(b9, _2n3, P3) * b2 % P3;
  const b22 = pow22(b11, _11n, P3) * b11 % P3;
  const b44 = pow22(b22, _22n, P3) * b22 % P3;
  const b88 = pow22(b44, _44n, P3) * b44 % P3;
  const b176 = pow22(b88, _88n, P3) * b88 % P3;
  const b220 = pow22(b176, _44n, P3) * b44 % P3;
  const b223 = pow22(b220, _3n3, P3) * b3 % P3;
  const t1 = pow22(b223, _23n, P3) * b22 % P3;
  const t2 = pow22(t1, _6n, P3) * b2 % P3;
  const root = pow22(t2, _2n3, P3);
  if (!Fpk1.eql(Fpk1.sqr(root), y)) throw new Error("Cannot find square root");
  return root;
}
var Fpk1 = Field(secp256k1_CURVE.p, {
  sqrt: sqrtMod
});
var Pointk1 = /* @__PURE__ */ weierstrass(secp256k1_CURVE, {
  Fp: Fpk1,
  endo: secp256k1_ENDO
});
var secp256k1 = /* @__PURE__ */ ecdsa(Pointk1, sha2562);

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.2.0/src/legacy.js
var Rho160 = /* @__PURE__ */ Uint8Array.from([
  7,
  4,
  13,
  1,
  10,
  6,
  15,
  3,
  12,
  0,
  9,
  5,
  2,
  14,
  11,
  8
]);
var Id160 = /* @__PURE__ */ (() => Uint8Array.from(new Array(16).fill(0).map((_, i) => i)))();
var Pi160 = /* @__PURE__ */ (() => Id160.map((i) => (9 * i + 5) % 16))();
var idxLR = /* @__PURE__ */ (() => {
  const L3 = [
    Id160
  ];
  const R = [
    Pi160
  ];
  const res = [
    L3,
    R
  ];
  for (let i = 0; i < 4; i++) for (let j of res) j.push(j[i].map((k) => Rho160[k]));
  return res;
})();
var idxL = /* @__PURE__ */ (() => idxLR[0])();
var idxR = /* @__PURE__ */ (() => idxLR[1])();
var shifts160 = /* @__PURE__ */ [
  [
    11,
    14,
    15,
    12,
    5,
    8,
    7,
    9,
    11,
    13,
    14,
    15,
    6,
    7,
    9,
    8
  ],
  [
    12,
    13,
    11,
    15,
    6,
    9,
    9,
    7,
    12,
    15,
    11,
    13,
    7,
    8,
    7,
    7
  ],
  [
    13,
    15,
    14,
    11,
    7,
    7,
    6,
    8,
    13,
    14,
    13,
    12,
    5,
    5,
    6,
    9
  ],
  [
    14,
    11,
    12,
    14,
    8,
    6,
    5,
    5,
    15,
    12,
    15,
    14,
    9,
    9,
    8,
    6
  ],
  [
    15,
    12,
    13,
    13,
    9,
    5,
    8,
    6,
    14,
    11,
    12,
    11,
    8,
    6,
    5,
    5
  ]
].map((i) => Uint8Array.from(i));
var shiftsL160 = /* @__PURE__ */ idxL.map((idx, i) => idx.map((j) => shifts160[i][j]));
var shiftsR160 = /* @__PURE__ */ idxR.map((idx, i) => idx.map((j) => shifts160[i][j]));
var Kl160 = /* @__PURE__ */ Uint32Array.from([
  0,
  1518500249,
  1859775393,
  2400959708,
  2840853838
]);
var Kr160 = /* @__PURE__ */ Uint32Array.from([
  1352829926,
  1548603684,
  1836072691,
  2053994217,
  0
]);
function ripemd_f(group, x, y, z) {
  if (group === 0) return x ^ y ^ z;
  if (group === 1) return x & y | ~x & z;
  if (group === 2) return (x | ~y) ^ z;
  if (group === 3) return x & z | y & ~z;
  return x ^ (y | ~z);
}
var BUF_160 = /* @__PURE__ */ new Uint32Array(16);
var _RIPEMD160 = class extends HashMD2 {
  h0 = 1732584193 | 0;
  h1 = 4023233417 | 0;
  h2 = 2562383102 | 0;
  h3 = 271733878 | 0;
  h4 = 3285377520 | 0;
  constructor() {
    super(64, 20, 8, true);
  }
  get() {
    const { h0, h1, h2, h3, h4 } = this;
    return [
      h0,
      h1,
      h2,
      h3,
      h4
    ];
  }
  set(h0, h1, h2, h3, h4) {
    this.h0 = h0 | 0;
    this.h1 = h1 | 0;
    this.h2 = h2 | 0;
    this.h3 = h3 | 0;
    this.h4 = h4 | 0;
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4) BUF_160[i] = view.getUint32(offset, true);
    let al = this.h0 | 0, ar = al, bl = this.h1 | 0, br = bl, cl = this.h2 | 0, cr2 = cl, dl = this.h3 | 0, dr = dl, el = this.h4 | 0, er = el;
    for (let group = 0; group < 5; group++) {
      const rGroup = 4 - group;
      const hbl = Kl160[group], hbr = Kr160[group];
      const rl = idxL[group], rr = idxR[group];
      const sl = shiftsL160[group], sr = shiftsR160[group];
      for (let i = 0; i < 16; i++) {
        const tl = rotl(al + ripemd_f(group, bl, cl, dl) + BUF_160[rl[i]] + hbl, sl[i]) + el | 0;
        al = el, el = dl, dl = rotl(cl, 10) | 0, cl = bl, bl = tl;
      }
      for (let i = 0; i < 16; i++) {
        const tr = rotl(ar + ripemd_f(rGroup, br, cr2, dr) + BUF_160[rr[i]] + hbr, sr[i]) + er | 0;
        ar = er, er = dr, dr = rotl(cr2, 10) | 0, cr2 = br, br = tr;
      }
    }
    this.set(this.h1 + cl + dr | 0, this.h2 + dl + er | 0, this.h3 + el + ar | 0, this.h4 + al + br | 0, this.h0 + bl + cr2 | 0);
  }
  roundClean() {
    clean2(BUF_160);
  }
  destroy() {
    this.destroyed = true;
    clean2(this.buffer);
    this.set(0, 0, 0, 0, 0);
  }
};
var ripemd160 = /* @__PURE__ */ createHasher2(() => new _RIPEMD160());

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@scure/bip32/2.2.0/index.js
var Point2 = /* @__PURE__ */ (() => secp256k1.Point)();
var Fn = /* @__PURE__ */ (() => Point2.Fn)();
var base58check = /* @__PURE__ */ createBase58check(sha2562);
var MASTER_SECRET = /* @__PURE__ */ (() => {
  return Uint8Array.from("Bitcoin seed".split(""), (char) => char.charCodeAt(0));
})();
var BITCOIN_VERSIONS = {
  private: 76066276,
  public: 76067358
};
var HARDENED_OFFSET = 2147483648;
var hash160 = (data) => ripemd160(sha2562(data));
var fromU32 = (data) => createView2(data).getUint32(0, false);
var toU32 = (n) => {
  if (typeof n !== "number") throw new TypeError("invalid number, should be from 0 to 2**32-1, got " + n);
  if (!Number.isSafeInteger(n) || n < 0 || n > 2 ** 32 - 1) throw new RangeError("invalid number, should be from 0 to 2**32-1, got " + n);
  const buf = new Uint8Array(4);
  createView2(buf).setUint32(0, n, false);
  return buf;
};
var HDKey = class _HDKey {
  get fingerprint() {
    if (!this.pubHash) {
      throw new Error("No publicKey set!");
    }
    return fromU32(this.pubHash);
  }
  get identifier() {
    return this.pubHash;
  }
  get pubKeyHash() {
    return this.pubHash;
  }
  // Returns the live private key buffer for this instance.
  // Copy it first if you need an immutable snapshot.
  get privateKey() {
    return this._privateKey || null;
  }
  get publicKey() {
    return this._publicKey || null;
  }
  get privateExtendedKey() {
    const priv = this._privateKey;
    if (!priv) {
      throw new Error("No private key");
    }
    return base58check.encode(this.serialize(this.versions.private, concatBytes2(Uint8Array.of(0), priv)));
  }
  get publicExtendedKey() {
    if (!this._publicKey) {
      throw new Error("No public key");
    }
    return base58check.encode(this.serialize(this.versions.public, this._publicKey));
  }
  static fromMasterSeed(seed, versions = BITCOIN_VERSIONS) {
    abytes3(seed);
    if (8 * seed.length < 128 || 8 * seed.length > 512) {
      throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got " + seed.length);
    }
    const I3 = hmac(sha5122, MASTER_SECRET, seed);
    const privateKey = I3.slice(0, 32);
    const chainCode = I3.slice(32);
    return new _HDKey({
      versions,
      chainCode,
      privateKey
    });
  }
  static fromExtendedKey(base58key, versions = BITCOIN_VERSIONS) {
    const keyBuffer = base58check.decode(base58key);
    const keyView = createView2(keyBuffer);
    const version = keyView.getUint32(0, false);
    const opt = {
      versions,
      depth: keyBuffer[4],
      parentFingerprint: keyView.getUint32(5, false),
      index: keyView.getUint32(9, false),
      chainCode: keyBuffer.slice(13, 45)
    };
    const key = keyBuffer.slice(45);
    const isPriv = key[0] === 0;
    if (version !== versions[isPriv ? "private" : "public"]) {
      throw new Error("Version mismatch");
    }
    if (isPriv) {
      return new _HDKey({
        ...opt,
        privateKey: key.slice(1)
      });
    } else {
      return new _HDKey({
        ...opt,
        publicKey: key
      });
    }
  }
  static fromJSON(json) {
    return _HDKey.fromExtendedKey(json.xpriv);
  }
  versions;
  depth = 0;
  index = 0;
  chainCode = null;
  parentFingerprint = 0;
  _privateKey;
  _publicKey;
  pubHash;
  constructor(opt) {
    if (!opt || typeof opt !== "object") {
      throw new Error("HDKey.constructor must not be called directly");
    }
    this.versions = opt.versions || BITCOIN_VERSIONS;
    this.depth = opt.depth || 0;
    this.chainCode = opt.chainCode ? Uint8Array.from(opt.chainCode) : null;
    this.index = opt.index || 0;
    this.parentFingerprint = opt.parentFingerprint || 0;
    if (!this.depth) {
      if (this.parentFingerprint || this.index) {
        throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");
      }
    }
    if (this.depth > 255) {
      throw new Error("HDKey: depth exceeds the serializable value 255");
    }
    if (opt.publicKey && opt.privateKey) {
      throw new Error("HDKey: publicKey and privateKey at same time.");
    }
    if (opt.privateKey) {
      if (!secp256k1.utils.isValidSecretKey(opt.privateKey)) throw new Error("Invalid private key");
      this._privateKey = Uint8Array.from(opt.privateKey);
      this._publicKey = secp256k1.getPublicKey(this._privateKey, true);
    } else if (opt.publicKey) {
      this._publicKey = Point2.fromBytes(opt.publicKey).toBytes(true);
    } else {
      throw new Error("HDKey: no public or private key provided");
    }
    this.pubHash = hash160(this._publicKey);
  }
  derive(path) {
    if (!/^[mM]'?/.test(path)) {
      throw new Error('Path must start with "m" or "M"');
    }
    if (/^[mM]'?$/.test(path)) {
      return this;
    }
    const parts = path.replace(/^[mM]'?\//, "").split("/");
    let child = this;
    for (const c of parts) {
      const m = /^(\d+)('?)$/.exec(c);
      const m1 = m && m[1];
      if (!m || m.length !== 3 || typeof m1 !== "string") throw new Error("invalid child index: " + c);
      let idx = +m1;
      if (!Number.isSafeInteger(idx) || idx >= HARDENED_OFFSET) {
        throw new Error("Invalid index");
      }
      if (m[2] === "'") {
        idx += HARDENED_OFFSET;
      }
      child = child.deriveChild(idx);
    }
    return child;
  }
  /**
     * @param _I - Test-only override for the 64-byte HMAC-SHA512 output; normal callers must omit it.
     */
  deriveChild(index, _I) {
    if (!this._publicKey || !this.chainCode) {
      throw new Error("No publicKey or chainCode set");
    }
    let data = toU32(index);
    if (index >= HARDENED_OFFSET) {
      const priv = this._privateKey;
      if (!priv) {
        throw new Error("Could not derive hardened child key");
      }
      data = concatBytes2(Uint8Array.of(0), priv, data);
    } else {
      data = concatBytes2(this._publicKey, data);
    }
    const out = _I || hmac(sha5122, this.chainCode, data);
    abytes3(out, 64);
    const childTweak = out.slice(0, 32);
    const chainCode = out.slice(32);
    const opt = {
      versions: this.versions,
      chainCode,
      depth: this.depth + 1,
      parentFingerprint: this.fingerprint,
      index
    };
    if (opt.depth > 255) {
      throw new Error("HDKey: depth exceeds the serializable value 255");
    }
    try {
      const ctweak = Fn.fromBytes(childTweak);
      if (this._privateKey) {
        const added = Fn.create(Fn.fromBytes(this._privateKey) + ctweak);
        if (!Fn.isValidNot0(added)) {
          throw new Error("The tweak was out of range or the resulted private key is invalid");
        }
        opt.privateKey = Fn.toBytes(added);
      } else {
        const point = Point2.fromBytes(this._publicKey);
        const added = ctweak === 0n ? point : point.add(Point2.BASE.multiply(ctweak));
        if (added.equals(Point2.ZERO)) {
          throw new Error("The tweak was equal to negative P, which made the result key invalid");
        }
        opt.publicKey = added.toBytes(true);
      }
      return new _HDKey(opt);
    } catch (err3) {
      return this.deriveChild(index + 1);
    }
  }
  sign(hash) {
    if (!this._privateKey) {
      throw new Error("No privateKey set!");
    }
    abytes3(hash, 32);
    return secp256k1.sign(hash, this._privateKey, {
      prehash: false
    });
  }
  verify(hash, signature) {
    abytes3(hash, 32);
    abytes3(signature, 64);
    if (!this._publicKey) {
      throw new Error("No publicKey set!");
    }
    return secp256k1.verify(signature, hash, this._publicKey, {
      prehash: false
    });
  }
  wipePrivateData() {
    if (this._privateKey) {
      this._privateKey.fill(0);
      this._privateKey = void 0;
    }
    return this;
  }
  toJSON() {
    return {
      xpriv: this.privateExtendedKey,
      xpub: this.publicExtendedKey
    };
  }
  serialize(version, key) {
    if (!this.chainCode) {
      throw new Error("No chainCode set");
    }
    abytes3(key, 33);
    return concatBytes2(toU32(version), new Uint8Array([
      this.depth
    ]), toU32(this.parentFingerprint), toU32(this.index), this.chainCode, key);
  }
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/isArray.js
var isArray_default = (value) => Array.isArray(value);

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Mnemonic.js
var lengths = [
  12,
  15,
  18,
  21,
  24
];
var isMnemonicWord = (word) => {
  return isString_default(word) && wordlist.includes(word);
};
var isMnemonic = (value) => {
  return isArray_default(value) && lengths.includes(value.length) && value.every(isMnemonicWord) && verifyMnemonic(value);
};
var verifyMnemonic = (value) => {
  return validateMnemonic(displayMnemonic(value), wordlist);
};
var displayMnemonic = (mnemonic) => {
  return mnemonic.join(" ");
};
var isMnemonicPassphrase = (value) => {
  return isNonEmptyString(value, true);
};
var displayMnemonicDisplayWithPassphrase = (mnemonicDisplay, passphrase) => {
  return `${mnemonicDisplay}${passphrase ? ` ${passphrase}` : ""}`;
};
var displayMnemonicWithPassphrase = (mnemonic, passphrase) => {
  return displayMnemonicDisplayWithPassphrase(displayMnemonic(mnemonic), passphrase);
};
var generateMnemonic2 = (length = 12) => {
  const strength = length / 3 * 32;
  const mnemonicString = generateMnemonic(wordlist, strength);
  return mnemonicString.split(" ");
};
var mnemonicToPrivateKey = (mnemonic, passphrase) => {
  if (isMnemonic(mnemonic) === false) throw new Error("Invalid Mnemonic");
  const mnemonicString = displayMnemonic(mnemonic);
  const seed = mnemonicToSeedSync(mnemonicString, passphrase);
  const hdkey = HDKey.fromMasterSeed(seed);
  const privateKey = hdkey.privateKey;
  if (privateKey === null) throw new Error("Failed to derive private key");
  return privateKey;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/Hex.js
var HEX_REGEX_STRING = "^[0-9a-f]*$";
var HEX_REGEX = new RegExp(HEX_REGEX_STRING);
var HEX_REGEX_CASE_INSENSITIVE = new RegExp(HEX_REGEX_STRING, "i");
var isHexString = (value) => {
  return isString_default(value) && value.length % 2 === 0 && HEX_REGEX.test(value);
};
var toHex = (arr) => {
  return Array.from(arr).map((byte) => byte.toString(16).padStart(2, "0")).join("");
};
var fromHex = (hex) => {
  if (isHexString(hex) === false) {
    throw new Error(`Invalid HexString: ${hex}`);
  }
  const s = hex.length % 2 === 0 ? hex : "0" + hex;
  const bytes = [];
  for (let i = 0; i < s.length; i += 2) {
    bytes.push(parseInt(s.slice(i, i + 2), 16));
  }
  return new Uint8Array(bytes);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/KeyPair.js
var displayPublicKey = (publicKey) => {
  return toHex(publicKey);
};
var displayPrivateKey = (privateKey) => {
  return toHex(privateKey);
};
var displayKeyPair = (keyPair) => {
  const { publicKey, privateKey, mnemonic, mnemonicPassphrase } = keyPair;
  const publicKeyDisplay = displayPublicKey(publicKey);
  const privateKeyDisplay = displayPrivateKey(privateKey);
  const mnemonicDisplay = mnemonic !== void 0 ? displayMnemonic(mnemonic) : void 0;
  const mnemonicDisplayWithPassphrase = mnemonic !== void 0 ? displayMnemonicWithPassphrase(mnemonic, mnemonicPassphrase) : void 0;
  return {
    ...keyPair,
    publicKeyDisplay,
    privateKeyDisplay,
    mnemonicDisplay,
    mnemonicDisplayWithPassphrase
  };
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/characters_2.js
var characters_2_default = [
  {
    "index": 0,
    "primary": "0",
    "secondary": "Oo_",
    "fingerprint": [
      {
        "character": "\u{1F600}",
        "codePoints": [
          "U+1F600"
        ]
      },
      {
        "character": "\u{1F60A}",
        "codePoints": [
          "U+1F60A"
        ]
      }
    ]
  },
  {
    "index": 1,
    "primary": "1",
    "secondary": "IiLl",
    "fingerprint": [
      {
        "character": "\u2712\uFE0F",
        "codePoints": [
          "U+2712",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2712",
        "codePoints": [
          "U+2712"
        ]
      }
    ]
  },
  {
    "index": 2,
    "primary": "2",
    "secondary": "Zz",
    "fingerprint": [
      {
        "character": "\u{1F374}",
        "codePoints": [
          "U+1F374"
        ]
      }
    ]
  },
  {
    "index": 3,
    "primary": "3",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u2764\uFE0F",
        "codePoints": [
          "U+2764",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2764",
        "codePoints": [
          "U+2764"
        ]
      }
    ]
  },
  {
    "index": 4,
    "primary": "4",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u{1F4AA}",
        "codePoints": [
          "U+1F4AA"
        ]
      }
    ]
  },
  {
    "index": 5,
    "primary": "5",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u2B50",
        "codePoints": [
          "U+2B50"
        ]
      }
    ]
  },
  {
    "index": 6,
    "primary": "6",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u{1F44D}",
        "codePoints": [
          "U+1F44D"
        ]
      }
    ]
  },
  {
    "index": 7,
    "primary": "7",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u{1F64F}",
        "codePoints": [
          "U+1F64F"
        ]
      }
    ]
  },
  {
    "index": 8,
    "primary": "8",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u2603\uFE0F",
        "codePoints": [
          "U+2603",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2603",
        "codePoints": [
          "U+2603"
        ]
      },
      {
        "character": "\u26C4",
        "codePoints": [
          "U+26C4"
        ]
      }
    ]
  },
  {
    "index": 9,
    "primary": "9",
    "secondary": "",
    "fingerprint": [
      {
        "character": "\u{1F3C1}",
        "codePoints": [
          "U+1F3C1"
        ]
      }
    ]
  },
  {
    "index": 10,
    "primary": "A",
    "secondary": "a",
    "fingerprint": [
      {
        "character": "\u2708\uFE0F",
        "codePoints": [
          "U+2708",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2708",
        "codePoints": [
          "U+2708"
        ]
      }
    ]
  },
  {
    "index": 11,
    "primary": "B",
    "secondary": "b",
    "fingerprint": [
      {
        "character": "\u26BD",
        "codePoints": [
          "U+26BD"
        ]
      }
    ]
  },
  {
    "index": 12,
    "primary": "C",
    "secondary": "c",
    "fingerprint": [
      {
        "character": "\u{1F697}",
        "codePoints": [
          "U+1F697"
        ]
      }
    ]
  },
  {
    "index": 13,
    "primary": "D",
    "secondary": "d",
    "fingerprint": [
      {
        "character": "\u{1F319}",
        "codePoints": [
          "U+1F319"
        ]
      }
    ]
  },
  {
    "index": 14,
    "primary": "E",
    "secondary": "e",
    "fingerprint": [
      {
        "character": "\u26A1\uFE0F",
        "codePoints": [
          "U+26A1",
          "U+FE0F"
        ]
      },
      {
        "character": "\u26A1",
        "codePoints": [
          "U+26A1"
        ]
      }
    ]
  },
  {
    "index": 15,
    "primary": "F",
    "secondary": "f",
    "fingerprint": [
      {
        "character": "\u{1F525}",
        "codePoints": [
          "U+1F525"
        ]
      }
    ]
  },
  {
    "index": 16,
    "primary": "G",
    "secondary": "g",
    "fingerprint": [
      {
        "character": "\u{1F381}",
        "codePoints": [
          "U+1F381"
        ]
      }
    ]
  },
  {
    "index": 17,
    "primary": "H",
    "secondary": "h",
    "fingerprint": [
      {
        "character": "\u{1F3E0}",
        "codePoints": [
          "U+1F3E0"
        ]
      }
    ]
  },
  {
    "index": 18,
    "primary": "J",
    "secondary": "j",
    "fingerprint": [
      {
        "character": "\u{1F511}",
        "codePoints": [
          "U+1F511"
        ]
      }
    ]
  },
  {
    "index": 19,
    "primary": "K",
    "secondary": "k",
    "fingerprint": [
      {
        "character": "\u{1F451}",
        "codePoints": [
          "U+1F451"
        ]
      }
    ]
  },
  {
    "index": 20,
    "primary": "M",
    "secondary": "m",
    "fingerprint": [
      {
        "character": "\u{1F3B5}",
        "codePoints": [
          "U+1F3B5"
        ]
      }
    ]
  },
  {
    "index": 21,
    "primary": "N",
    "secondary": "n",
    "fingerprint": [
      {
        "character": "\u{1F4A1}",
        "codePoints": [
          "U+1F4A1"
        ]
      }
    ]
  },
  {
    "index": 22,
    "primary": "P",
    "secondary": "p",
    "fingerprint": [
      {
        "character": "\u{1F389}",
        "codePoints": [
          "U+1F389"
        ]
      }
    ]
  },
  {
    "index": 23,
    "primary": "Q",
    "secondary": "q",
    "fingerprint": [
      {
        "character": "\u2615\uFE0F",
        "codePoints": [
          "U+2615",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2615",
        "codePoints": [
          "U+2615"
        ]
      }
    ]
  },
  {
    "index": 24,
    "primary": "R",
    "secondary": "r",
    "fingerprint": [
      {
        "character": "\u{1F680}",
        "codePoints": [
          "U+1F680"
        ]
      }
    ]
  },
  {
    "index": 25,
    "primary": "S",
    "secondary": "s",
    "fingerprint": [
      {
        "character": "\u2600\uFE0F",
        "codePoints": [
          "U+2600",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2600",
        "codePoints": [
          "U+2600"
        ]
      }
    ]
  },
  {
    "index": 26,
    "primary": "T",
    "secondary": "t",
    "fingerprint": [
      {
        "character": "\u{1F384}",
        "codePoints": [
          "U+1F384"
        ]
      }
    ]
  },
  {
    "index": 27,
    "primary": "U",
    "secondary": "u",
    "fingerprint": [
      {
        "character": "\u2614\uFE0F",
        "codePoints": [
          "U+2614",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2614",
        "codePoints": [
          "U+2614"
        ]
      },
      {
        "character": "\u2602\uFE0F",
        "codePoints": [
          "U+2602",
          "U+FE0F"
        ]
      }
    ]
  },
  {
    "index": 28,
    "primary": "V",
    "secondary": "v",
    "fingerprint": [
      {
        "character": "\u{1F338}",
        "codePoints": [
          "U+1F338"
        ]
      }
    ]
  },
  {
    "index": 29,
    "primary": "W",
    "secondary": "w",
    "fingerprint": [
      {
        "character": "\u{1F98B}",
        "codePoints": [
          "U+1F98B"
        ]
      }
    ]
  },
  {
    "index": 30,
    "primary": "X",
    "secondary": "x",
    "fingerprint": [
      {
        "character": "\u2601\uFE0F",
        "codePoints": [
          "U+2601",
          "U+FE0F"
        ]
      },
      {
        "character": "\u2601",
        "codePoints": [
          "U+2601"
        ]
      }
    ]
  },
  {
    "index": 31,
    "primary": "Y",
    "secondary": "y",
    "fingerprint": [
      {
        "character": "\u23F0",
        "codePoints": [
          "U+23F0"
        ]
      }
    ]
  }
];

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/characters.js
var createCharsString = (key) => {
  return characters_2_default.map((c) => c[key]).join("");
};
var primaryChars = createCharsString("primary");
var secondaryChars = createCharsString("secondary");
var fingerprintChars = characters_2_default.map((c) => c.fingerprint.map((entry) => entry.character));
var primaryCharsRegex = new RegExp(`^[${primaryChars}]+$`);
var nameRegex = new RegExp(`^[${primaryChars}${secondaryChars}]+$`);
var nameStartRegex = new RegExp(`^[${primaryChars}${secondaryChars}]+`);
var primaryAlphabet = primaryChars;
var isPrimaryChars = (value) => {
  return isString_default(value) && primaryCharsRegex.test(value);
};
var getLastSecondaryCharIndex = (str) => {
  for (let i = str.length - 1; i >= 0; i--) {
    if (secondaryChars.includes(str[i])) {
      return i;
    }
  }
  return -1;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/Base32.js
var toBase32Length = (byteLength) => {
  return Math.ceil(byteLength * 8 / 5);
};
var uint8ArrayToBase32Array = (input) => {
  const result = [];
  let bits = 0;
  let value = 0;
  for (let i = 0; i < input.length; i++) {
    value = value << 8 | input[i];
    bits += 8;
    while (bits >= 5) {
      result.push(value >>> bits - 5 & 31);
      bits -= 5;
    }
  }
  if (bits > 0) {
    result.push(value << 5 - bits & 31);
  }
  return result;
};
var base32ToUint8Array = (input) => {
  const result = [];
  let bits = 0;
  let value = 0;
  for (let i = 0; i < input.length; i++) {
    value = value << 5 | input[i] & 31;
    bits += 5;
    while (bits >= 8) {
      result.push(value >>> bits - 8 & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(result);
};
var encode = (arr, alphabet2) => {
  const chars = Array.from(alphabet2);
  return arr.map((v) => chars[v]).join("");
};
var decode = (str, alphabet2) => {
  const chars = Array.from(alphabet2);
  return Array.from(str).map((char) => {
    const index = chars.indexOf(char);
    if (index === -1) {
      throw new Error(`Character not in alphabet: ${char}`);
    }
    return index;
  });
};
var isCanonicalBase32 = (str, alphabet2) => {
  try {
    const decoded = decode(str, alphabet2);
    return encode(uint8ArrayToBase32Array(base32ToUint8Array(decoded)), alphabet2) === str;
  } catch {
    return false;
  }
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/codec.js
var hashToFingerprint = (hash) => {
  return uint8ArrayToBase32Array(hash);
};
var publicKeyToPrimaryChars = (publicKey) => {
  return encode(uint8ArrayToBase32Array(publicKey), primaryAlphabet);
};
var primaryCharsToUint8Array = (chars) => {
  return base32ToUint8Array(decode(chars, primaryAlphabet));
};
var nameToPrimaryChars = (name) => {
  return Array.from(name).map((char) => characters_2_default.find(({ secondary }) => secondary.includes(char))?.primary ?? char).join("");
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/isUint8Array.js
var isUint8Array = (value) => {
  return value instanceof Uint8Array;
};
var isUint8ArrayOfLength = (value, length) => {
  return isUint8Array(value) && value.length === length;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/XPub.js
var MAX_INDEX = 2 ** 31 - 1;
var XPUB_LENGTH = 111;
var isXPub = (value) => {
  if (isString_default(value) === false || value.startsWith("xpub") === false || value.length !== XPUB_LENGTH) return false;
  try {
    return HDKey.fromExtendedKey(value).publicExtendedKey === value;
  } catch {
    return false;
  }
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/last.js
var last_default = (s, n = 0) => {
  if (n > s.length) throw new Error("Index out of range");
  const i = Math.abs(n);
  if (i === 0) {
    return s.slice(-1);
  } else {
    return s.slice(-i - 1, -i);
  }
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/digest.js
var digest_default = async (arr) => {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(arr)));
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/stringToUint8Array.js
var stringToUint8Array_default = (str) => {
  const encoder = new TextEncoder();
  return encoder.encode(str);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/Hash.js
var isHash = (value) => {
  return isHexString(value) && value.length === 64;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto.js
var isPublicKey = (length) => (value) => {
  return isUint8ArrayOfLength(value, length);
};
var displayPublicKey2 = (publicKey) => {
  return toHex(publicKey);
};
var isPublicKeyDisplay = (length) => (value) => {
  return isHexString(value) && fromHex(value).length === length;
};
var isPrivateKey = (length) => (value) => {
  return isUint8ArrayOfLength(value, length);
};
var displayPrivateKey2 = (privateKey) => {
  return toHex(privateKey);
};
var isPrivateKeyDisplay = (length) => (value) => {
  return isHexString(value) && isPrivateKey(length)(fromHex(value));
};
var publicKeyToPrimaryKey = (length, index) => (publicKey) => {
  if (isPublicKey(length)(publicKey) === false) {
    throw new Error("Invalid PublicKey");
  }
  return appendCryptoIndexToPrimaryChars(index)(publicKeyToPrimaryChars(publicKey));
};
var primaryKeyToPublicKey = (length, index) => (primaryKey) => {
  if (isPrimaryKey(length, index)(primaryKey) === false) {
    throw new Error("Invalid PrimaryKey");
  }
  const primaryChars2 = primaryKey.slice(0, -1);
  return primaryCharsToUint8Array(primaryChars2);
};
var isSignature = (length) => (value) => {
  return isUint8ArrayOfLength(value, length);
};
var displaySignature = (length) => (signature) => {
  if (isSignature(length)(signature) === false) {
    throw new Error("Invalid Signature");
  }
  return toHex(signature);
};
var isSignatureDisplay = (length) => (value) => {
  return isHexString(value) && fromHex(value).length === length;
};
var isPrimaryKey = (length, index) => (value) => {
  if (isPrimaryChars(value) === false || value.length !== length) return false;
  try {
    if (parseCryptoIndex(last_default(value)) !== index) return false;
  } catch {
    return false;
  }
  return isCanonicalBase32(value.slice(0, -1), primaryAlphabet);
};
var appendCryptoIndexToPrimaryChars = (index) => (primaryChars2) => {
  return primaryChars2 + index.toString();
};
var splitPrimaryKeyAndCryptoIndex = (length, index) => (primaryKey) => {
  if (isPrimaryKey(length, index)(primaryKey) === false) {
    throw new Error("Invalid PrimaryKey");
  }
  const indexString = last_default(primaryKey);
  if (indexString !== index.toString()) {
    throw new Error("Invalid Crypto index in PrimaryKey");
  }
  const primaryChars2 = primaryKey.slice(0, -1);
  return [
    primaryChars2,
    index
  ];
};
var sign = (length, sign6) => async (hash, privateKey) => {
  if (isHash(hash) === false) throw new Error("Invalid Hash");
  if (isPrivateKey(length)(privateKey) === false) throw new Error("Invalid PrivateKey");
  return await sign6(fromHex(hash), privateKey);
};
var verify = (signatureLength, publicKeyLength, verify7) => (hash, signature, publicKey) => {
  if (isHash(hash) === false) throw new Error("Invalid Hash");
  if (isSignature(signatureLength)(signature) === false) throw new Error("Invalid Signature");
  if (isPublicKey(publicKeyLength)(publicKey) === false) throw new Error("Invalid PublicKey");
  return verify7(signature, fromHex(hash), publicKey);
};
var generateKeyPair = (cryptoName, getPublicKey4, keygen3) => (mnemonicLength, mnemonicPassphrase) => {
  if (mnemonicLength) {
    if (mnemonicPassphrase !== void 0 && isMnemonicPassphrase(mnemonicPassphrase) === false) throw new Error("Invalid MnemonicPassphrase");
    const mnemonic = generateMnemonic2(mnemonicLength);
    const mnemonicDisplay = displayMnemonic(mnemonic);
    const seed = mnemonicToSeedSync(mnemonicDisplay, mnemonicPassphrase);
    const hdkey = HDKey.fromMasterSeed(seed);
    const { privateKey } = hdkey;
    if (privateKey == null) throw new Error("Failed to derive private key");
    const publicKey = getPublicKey4(privateKey);
    return displayKeyPair({
      cryptoName,
      publicKey,
      privateKey,
      mnemonic,
      mnemonicPassphrase
    });
  } else {
    const { secretKey: privateKey, publicKey } = keygen3();
    return displayKeyPair({
      cryptoName,
      publicKey,
      privateKey
    });
  }
};
var derivePublicKeyFromXPub = (cryptoName, isXPubSupported, toPublicKey = (publicKey) => publicKey) => (xpub, index) => {
  if (isXPubSupported === false) {
    throw new Error(`derivePublicKeyFromXPub not implemented for ${cryptoName}`);
  }
  if (Number.isInteger(index) === false || index < 0 || index > MAX_INDEX) {
    throw new Error("Invalid child index");
  }
  if (isXPub(xpub) === false) throw new Error("Invalid XPub");
  const hdkey = HDKey.fromExtendedKey(xpub);
  const childKey = hdkey.deriveChild(index);
  if (childKey.publicKey === null) {
    throw new Error("Failed to derive child public key");
  }
  return toPublicKey(childKey.publicKey);
};
var keyPairFromPrivateKey = (cryptoName, getPublicKey4) => async (privateKey) => {
  const publicKey = await getPublicKey4(privateKey);
  return displayKeyPair({
    cryptoName,
    publicKey,
    privateKey
  });
};
var keyPairFromMnemonic = (cryptoName, keyPairFromPrivateKey7, isMnemonicSupported) => async (mnemonic, mnemonicPassphrase) => {
  if (isMnemonicSupported === false) {
    throw new Error(`keyPairFromMnemonic is not supported for ${cryptoName}`);
  }
  const privateKey = mnemonicToPrivateKey(mnemonic, mnemonicPassphrase);
  const keyPair = await keyPairFromPrivateKey7(privateKey);
  return displayKeyPair({
    ...keyPair,
    mnemonic,
    mnemonicPassphrase
  });
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/toPrimaryKeyLength.js
var toPrimaryKeyLength = (bytesLength) => {
  return toBase32Length(bytesLength) + 1;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/utils/toBuffer.js
var toBuffer_default = (arr) => {
  return new Uint8Array(arr).buffer;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_Ed25519.js
var NAME = "Ed25519";
var INDEX = indexOfCrypto(NAME);
var PUBLIC_KEY_LENGTH = 32;
var PRIVATE_KEY_LENGTH = 48;
var SIGNATURE_LENGTH = 64;
var PRIMARY_KEY_LENGTH = toPrimaryKeyLength(PUBLIC_KEY_LENGTH);
var MNEMONIC_SUPPORTED = false;
var XPUB_SUPPORTED = false;
if (hashes.sha512 === void 0) {
  hashes.sha512 = sha512;
}
var isPublicKey2 = isPublicKey(PUBLIC_KEY_LENGTH);
var displayPublicKey3 = displayPublicKey2;
var isPublicKeyDisplay2 = isPublicKeyDisplay(PUBLIC_KEY_LENGTH);
var displayPrivateKey3 = displayPrivateKey2;
var publicKeyToPrimaryKey2 = publicKeyToPrimaryKey(PUBLIC_KEY_LENGTH, INDEX);
var primaryKeyToPublicKey2 = primaryKeyToPublicKey(PRIMARY_KEY_LENGTH, INDEX);
var isSignature2 = isSignature(SIGNATURE_LENGTH);
var displaySignature2 = displaySignature(SIGNATURE_LENGTH);
var isSignatureDisplay2 = isSignatureDisplay(SIGNATURE_LENGTH);
var isPrimaryKey2 = isPrimaryKey(PRIMARY_KEY_LENGTH, INDEX);
var appendCryptoIndexToPrimaryChars2 = appendCryptoIndexToPrimaryChars(INDEX);
var splitPrimaryKeyAndCryptoIndex2 = splitPrimaryKeyAndCryptoIndex(PRIMARY_KEY_LENGTH, INDEX);
var derivePublicKeyFromXPub2 = derivePublicKeyFromXPub(NAME, XPUB_SUPPORTED);
var isPrivateKey2 = (value) => {
  const prefix = "302e020100300506032b657004220420";
  return isPrivateKey(PRIVATE_KEY_LENGTH)(value) && toHex(value.subarray(0, 16)) === prefix;
};
var isPrivateKeyDisplay2 = (value) => {
  return isPrivateKeyDisplay(PRIVATE_KEY_LENGTH)(value) && isPrivateKey2(fromHex(value));
};
var sign2 = async (hash, privateKey) => {
  if (isHash(hash) === false) throw new Error("Invalid Hash");
  if (isPrivateKey2(privateKey) === false) throw new Error("Invalid PrivateKey");
  const cryptoKey = await crypto.subtle.importKey("pkcs8", toBuffer_default(privateKey), "Ed25519", false, [
    "sign"
  ]);
  const signatureBuffer = await crypto.subtle.sign("Ed25519", cryptoKey, toBuffer_default(fromHex(hash)));
  return new Uint8Array(signatureBuffer);
};
var verify2 = async (hash, signature, publicKey) => {
  if (isHash(hash) === false) throw new Error("Invalid Hash");
  if (isSignature2(signature) === false) throw new Error("Invalid Signature");
  if (isPublicKey2(publicKey) === false) throw new Error("Invalid PublicKey");
  const cryptoKey = await crypto.subtle.importKey("raw", toBuffer_default(publicKey), "Ed25519", false, [
    "verify"
  ]);
  const isValid = await crypto.subtle.verify("Ed25519", cryptoKey, toBuffer_default(signature), toBuffer_default(fromHex(hash)));
  return isValid;
};
var generateKeyPair2 = async () => {
  const keyPair = await crypto.subtle.generateKey("Ed25519", true, [
    "sign",
    "verify"
  ]);
  const publicKeyRaw = await crypto.subtle.exportKey("raw", keyPair.publicKey);
  const publicKey = new Uint8Array(publicKeyRaw);
  const privateKeyRaw = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
  const privateKey = new Uint8Array(privateKeyRaw);
  return displayKeyPair({
    cryptoName: NAME,
    publicKey,
    privateKey
  });
};
var keyPairFromPrivateKey_ = keyPairFromPrivateKey(NAME, getPublicKey);
var keyPairFromPrivateKey2 = async (privateKey) => {
  const keyPair = await keyPairFromPrivateKey_(privateKey.slice(-32));
  return {
    ...keyPair,
    privateKey,
    privateKeyDisplay: displayPrivateKey3(privateKey)
  };
};
var keyPairFromMnemonic2 = keyPairFromMnemonic(NAME, keyPairFromPrivateKey2, MNEMONIC_SUPPORTED);

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_ECDSA.js
var Crypto_ECDSA_exports = {};
__export(Crypto_ECDSA_exports, {
  INDEX: () => INDEX2,
  MNEMONIC_SUPPORTED: () => MNEMONIC_SUPPORTED2,
  NAME: () => NAME2,
  PRIMARY_KEY_LENGTH: () => PRIMARY_KEY_LENGTH2,
  PRIVATE_KEY_LENGTH: () => PRIVATE_KEY_LENGTH2,
  PUBLIC_KEY_LENGTH: () => PUBLIC_KEY_LENGTH2,
  PUBLIC_KEY_X_LENGTH: () => PUBLIC_KEY_X_LENGTH,
  SIGNATURE_LENGTH: () => SIGNATURE_LENGTH2,
  UNCOMPRESSED_PUBLIC_KEY_PREFIX: () => UNCOMPRESSED_PUBLIC_KEY_PREFIX,
  XPUB_SUPPORTED: () => XPUB_SUPPORTED2,
  appendCryptoIndexToPrimaryChars: () => appendCryptoIndexToPrimaryChars3,
  appendFlagToPrimaryChars: () => appendFlagToPrimaryChars,
  derivePublicKeyFromXPub: () => derivePublicKeyFromXPub3,
  displayPrivateKey: () => displayPrivateKey4,
  displayPublicKey: () => displayPublicKey4,
  displaySignature: () => displaySignature3,
  fromPublicKeyUncompressed: () => fromPublicKeyUncompressed,
  generateKeyPair: () => generateKeyPair3,
  isFlag: () => isFlag,
  isPrimaryKey: () => isPrimaryKey3,
  isPrivateKey: () => isPrivateKey3,
  isPrivateKeyDisplay: () => isPrivateKeyDisplay3,
  isPublicKey: () => isPublicKey3,
  isPublicKeyDisplay: () => isPublicKeyDisplay3,
  isPublicKeyUncompressed: () => isPublicKeyUncompressed,
  isPublicKeyX: () => isPublicKeyX,
  isSignature: () => isSignature3,
  isSignatureDisplay: () => isSignatureDisplay3,
  keyPairFromMnemonic: () => keyPairFromMnemonic3,
  keyPairFromPrivateKey: () => keyPairFromPrivateKey3,
  parseFlag: () => parseFlag,
  prependFlagToPublicKeyX: () => prependFlagToPublicKeyX,
  primaryKeyToPublicKey: () => primaryKeyToPublicKey3,
  publicKeyToPrimaryKey: () => publicKeyToPrimaryKey3,
  readFlagFromPublicKey: () => readFlagFromPublicKey,
  readPublicKeyXFromPublicKey: () => readPublicKeyXFromPublicKey,
  sign: () => sign3,
  splitPrimaryKey: () => splitPrimaryKey,
  splitPrimaryKeyAndCryptoIndex: () => splitPrimaryKeyAndCryptoIndex3,
  splitPublicKey: () => splitPublicKey,
  toPublicKeyUncompressed: () => toPublicKeyUncompressed,
  verify: () => verify4
});

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/secp256k1/3.1.0/index.js
var secp256k1_CURVE2 = Object.freeze({
  p: 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,
  n: 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,
  h: 1n,
  a: 0n,
  b: 7n,
  Gx: 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,
  Gy: 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n
});
var { p: P2, n: N2, Gx: Gx2, Gy: Gy2, b: _b } = secp256k1_CURVE2;
var L2 = 32;
var L22 = 64;
var lengths2 = {
  publicKey: L2 + 1,
  publicKeyUncompressed: L22 + 1,
  signature: L22,
  // 48-byte keygen seed floor: 384 bits exceeds FIPS 186-5 Table A.2's
  // 352-bit recommendation for 256-bit prime curves.
  seed: L2 + L2 / 2
};
var err2 = (message = "", E = Error) => {
  const e = new E(message);
  const { captureStackTrace } = Error;
  if (typeof captureStackTrace === "function") captureStackTrace(e, err2);
  throw e;
};
var isBytes6 = (a) => a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && a.BYTES_PER_ELEMENT === 1;
var abytes5 = (value, length, title = "") => {
  const bytes = isBytes6(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    const msg = prefix + "expected Uint8Array" + ofLen + ", got " + got;
    return bytes ? err2(msg, RangeError) : err2(msg, TypeError);
  }
  return value;
};
var u8n2 = (len) => new Uint8Array(len);
var padh2 = (n, pad) => n.toString(16).padStart(pad, "0");
var bytesToHex4 = (b) => {
  let hex = "";
  for (const e of abytes5(b)) hex += padh2(e, 2);
  return hex;
};
var C2 = {
  _0: 48,
  _9: 57,
  A: 65,
  F: 70,
  a: 97,
  f: 102
};
var _ch2 = (ch) => ch >= C2._0 && ch <= C2._9 ? ch - C2._0 : ch >= C2.A && ch <= C2.F ? ch - (C2.A - 10) : ch >= C2.a && ch <= C2.f ? ch - (C2.a - 10) : void 0;
var hexToBytes4 = (hex) => {
  const e = "hex invalid";
  if (typeof hex !== "string") return err2(e);
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2) return err2(e);
  const array = u8n2(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = _ch2(hex.charCodeAt(hi));
    const n2 = _ch2(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) return err2(e);
    array[ai] = n1 * 16 + n2;
  }
  return array;
};
var subtle2 = () => globalThis?.crypto?.subtle ?? err2("crypto.subtle must be defined, consider polyfill");
var concatBytes4 = (...arrs) => {
  let len = 0;
  for (const a of arrs) len += abytes5(a).length;
  const r = u8n2(len);
  let pad = 0;
  for (const a of arrs) r.set(a, pad), pad += a.length;
  return r;
};
var randomBytes3 = (len = L2) => (globalThis?.crypto).getRandomValues(u8n2(len));
var big2 = BigInt;
var arange = (n, min, max, msg = "bad number: out of range") => {
  if (typeof n !== "bigint") return err2(msg, TypeError);
  if (min <= n && n < max) return n;
  return err2(msg, RangeError);
};
var M2 = (a, b = P2) => {
  const r = a % b;
  return r >= 0n ? r : b + r;
};
var modN2 = (a) => M2(a, N2);
var invert3 = (num, md) => {
  if (num === 0n || md <= 0n) err2("no inverse n=" + num + " mod=" + md);
  let a = M2(num, md), b = md, x = 0n, y = 1n, u = 1n, v = 0n;
  while (a !== 0n) {
    const q = b / a, r = b % a;
    const m = x - u * q, n = y - v * q;
    b = a, a = r, x = u, y = v, u = m, v = n;
  }
  return b === 1n ? M2(x, md) : err2("no inverse");
};
var callHash2 = (name) => {
  const fn = hashes2[name];
  if (typeof fn !== "function") err2("hashes." + name + " not set");
  return fn;
};
var gh = (name, a, b) => abytes5(callHash2(name)(a, b), L2, "digest");
var gha = (name, a, b) => Promise.resolve(callHash2(name)(a, b)).then((r) => abytes5(r, L2, "digest"));
var apoint2 = (p) => p instanceof Point3 ? p : err2("Point expected");
var koblitz = (x) => M2(M2(x * x) * x + _b);
var FpIsValid = (n) => arange(n, 0n, P2);
var FpIsValidNot0 = (n) => arange(n, 1n, P2);
var FnIsValidNot0 = (n) => arange(n, 1n, N2);
var isEven = (y) => !(y & 1n);
var u8of = (n) => Uint8Array.of(n);
var getPrefix = (y) => u8of(isEven(y) ? 2 : 3);
var lift_x = (x) => {
  const c = koblitz(FpIsValidNot0(x));
  let r = 1n;
  for (let num = c, e = (P2 + 1n) / 4n; e > 0n; e >>= 1n) {
    if (e & 1n) r = r * num % P2;
    num = num * num % P2;
  }
  if (M2(r * r) !== c) err2("sqrt invalid");
  return isEven(r) ? r : M2(-r);
};
var Point3 = class _Point {
  static BASE;
  static ZERO;
  X;
  Y;
  Z;
  constructor(X, Y, Z) {
    this.X = FpIsValid(X);
    this.Y = FpIsValidNot0(Y);
    this.Z = FpIsValid(Z);
    Object.freeze(this);
  }
  /** Returns the shared curve metadata object by reference.
     * It is readonly only at type level, and mutating it won't retarget arithmetic,
     * which already uses module-load snapshots. */
  static CURVE() {
    return secp256k1_CURVE2;
  }
  /** Create 3d xyz point from 2d xy. (0, 0) => (0, 1, 0), not (0, 0, 1) */
  static fromAffine(ap) {
    const { x, y } = ap;
    return x === 0n && y === 0n ? I2 : new _Point(x, y, 1n);
  }
  /** Convert Uint8Array or hex string to Point. */
  static fromBytes(bytes) {
    abytes5(bytes);
    const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths2;
    let p = void 0;
    const length = bytes.length;
    const head = bytes[0];
    const tail = bytes.subarray(1);
    const x = sliceBytesNumBE(tail, 0, L2);
    if (length === comp && (head === 2 || head === 3)) {
      let y = lift_x(x);
      if (head === 3) y = M2(-y);
      p = new _Point(x, y, 1n);
    }
    if (length === uncomp && head === 4) p = new _Point(x, sliceBytesNumBE(tail, L2, L22), 1n);
    return p ? p.assertValidity() : err2("bad point: not on curve");
  }
  static fromHex(hex) {
    return _Point.fromBytes(hexToBytes4(hex));
  }
  get x() {
    return this.toAffine().x;
  }
  get y() {
    return this.toAffine().y;
  }
  /** Equality check: compare points P&Q. */
  equals(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint2(other);
    const X1Z2 = M2(X1 * Z2);
    const X2Z1 = M2(X2 * Z1);
    const Y1Z2 = M2(Y1 * Z2);
    const Y2Z1 = M2(Y2 * Z1);
    return X1Z2 === X2Z1 && Y1Z2 === Y2Z1;
  }
  is0() {
    return this.equals(I2);
  }
  /** Flip point over y coordinate. */
  negate() {
    return new _Point(this.X, M2(-this.Y), this.Z);
  }
  /** Point doubling: P+P, complete formula. */
  double() {
    return this.add(this);
  }
  /**
     * Point addition: P+Q, complete, exception-free formula
     * (Renes-Costello-Batina, algo 1 of [2015/1060](https://eprint.iacr.org/2015/1060)).
     * Cost: `12M + 0S + 3*a + 3*b3 + 23add`.
     */
  // prettier-ignore
  add(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint2(other);
    const a = 0n;
    const b = _b;
    let X3 = 0n, Y3 = 0n, Z3 = 0n;
    const b3 = M2(b * 3n);
    let t0 = M2(X1 * X2), t1 = M2(Y1 * Y2), t2 = M2(Z1 * Z2), t3 = M2(X1 + Y1);
    let t4 = M2(X2 + Y2);
    t3 = M2(t3 * t4);
    t4 = M2(t0 + t1);
    t3 = M2(t3 - t4);
    t4 = M2(X1 + Z1);
    let t5 = M2(X2 + Z2);
    t4 = M2(t4 * t5);
    t5 = M2(t0 + t2);
    t4 = M2(t4 - t5);
    t5 = M2(Y1 + Z1);
    X3 = M2(Y2 + Z2);
    t5 = M2(t5 * X3);
    X3 = M2(t1 + t2);
    t5 = M2(t5 - X3);
    Z3 = M2(a * t4);
    X3 = M2(b3 * t2);
    Z3 = M2(X3 + Z3);
    X3 = M2(t1 - Z3);
    Z3 = M2(t1 + Z3);
    Y3 = M2(X3 * Z3);
    t1 = M2(t0 + t0);
    t1 = M2(t1 + t0);
    t2 = M2(a * t2);
    t4 = M2(b3 * t4);
    t1 = M2(t1 + t2);
    t2 = M2(t0 - t2);
    t2 = M2(a * t2);
    t4 = M2(t4 + t2);
    t0 = M2(t1 * t4);
    Y3 = M2(Y3 + t0);
    t0 = M2(t5 * t4);
    X3 = M2(t3 * X3);
    X3 = M2(X3 - t0);
    t0 = M2(t3 * t1);
    Z3 = M2(t5 * Z3);
    Z3 = M2(Z3 + t0);
    return new _Point(X3, Y3, Z3);
  }
  subtract(other) {
    return this.add(apoint2(other).negate());
  }
  /**
     * Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
     * Uses {@link wNAF} for base point.
     * Uses fake point to mitigate leakage shape in JS, not as a hard constant-time guarantee.
     * @param n scalar by which point is multiplied
     * @param safe safe mode guards against timing attacks; unsafe mode is faster
     */
  multiply(n, safe = true) {
    if (!safe && n === 0n) return I2;
    FnIsValidNot0(n);
    if (n === 1n) return this;
    if (this.equals(G2)) return wNAF3(n).p;
    let p = I2;
    let f = G2;
    for (let d = this; n > 0n; d = d.double(), n >>= 1n) {
      if (n & 1n) p = p.add(d);
      else if (safe) f = f.add(d);
    }
    return p;
  }
  multiplyUnsafe(scalar) {
    return this.multiply(scalar, false);
  }
  /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
  toAffine() {
    const { X: x, Y: y, Z: z } = this;
    if (this.equals(I2)) return {
      x: 0n,
      y: 0n
    };
    if (z === 1n) return {
      x,
      y
    };
    const iz = invert3(z, P2);
    if (M2(z * iz) !== 1n) err2("inverse invalid");
    return {
      x: M2(x * iz),
      y: M2(y * iz)
    };
  }
  /** Checks if the point is valid and on-curve. */
  assertValidity() {
    const { x, y } = this.toAffine();
    FpIsValidNot0(x);
    FpIsValidNot0(y);
    return M2(y * y) === koblitz(x) ? this : err2("bad point: not on curve");
  }
  /** Converts point to 33/65-byte Uint8Array. */
  toBytes(isCompressed = true) {
    const { x, y } = this.assertValidity().toAffine();
    const x32b = numTo32b(x);
    if (isCompressed) return concatBytes4(getPrefix(y), x32b);
    return concatBytes4(u8of(4), x32b, numTo32b(y));
  }
  toHex(isCompressed) {
    return bytesToHex4(this.toBytes(isCompressed));
  }
};
var G2 = new Point3(Gx2, Gy2, 1n);
var I2 = new Point3(0n, 1n, 0n);
Point3.BASE = G2;
Point3.ZERO = I2;
var doubleScalarMulUns = (R, u1, u2) => {
  return G2.multiply(u1, false).add(R.multiply(u2, false)).assertValidity();
};
var bytesToNumBE = (b) => big2("0x" + (bytesToHex4(b) || "0"));
var sliceBytesNumBE = (b, from, to) => bytesToNumBE(b.subarray(from, to));
var B2562 = 2n ** 256n;
var numTo32b = (num) => hexToBytes4(padh2(arange(num, 0n, B2562), L22));
var secretKeyToScalar = (secretKey) => {
  const num = bytesToNumBE(abytes5(secretKey, L2, "secret key"));
  return arange(num, 1n, N2, "invalid secret key: outside of range");
};
var highS = (n) => n > N2 >> 1n;
var getPublicKey2 = (privKey, isCompressed = true) => {
  return G2.multiply(secretKeyToScalar(privKey)).toBytes(isCompressed);
};
var isValidSecretKey = (secretKey) => {
  try {
    return !!secretKeyToScalar(secretKey);
  } catch (error) {
    return false;
  }
};
var isValidPublicKey = (publicKey, isCompressed) => {
  const { publicKey: comp, publicKeyUncompressed } = lengths2;
  try {
    const l = publicKey.length;
    if (isCompressed === true && l !== comp) return false;
    if (isCompressed === false && l !== publicKeyUncompressed) return false;
    return !!Point3.fromBytes(publicKey);
  } catch (error) {
    return false;
  }
};
var assertRecoveryBit = (recovery) => [
  0,
  1,
  2,
  3
].includes(recovery) ? recovery : err2("invalid recovery id");
var assertSigFormat = (format) => {
  if (format === SIG_DER) err2('Signature format "der" is not supported: switch to noble-curves');
  if (format != null && format !== SIG_COMPACT && format !== SIG_RECOVERED) err2("Signature format must be one of: compact, recovered, der");
};
var assertSigLength = (sig, format = SIG_COMPACT) => {
  assertSigFormat(format);
  const len = lengths2.signature + Number(format === SIG_RECOVERED);
  if (sig.length !== len) err2(`Signature format "${format}" expects Uint8Array with length ${len}`);
};
var Signature = class _Signature {
  r;
  s;
  recovery;
  constructor(r, s, recovery) {
    this.r = FnIsValidNot0(r);
    this.s = FnIsValidNot0(s);
    if (recovery != null) this.recovery = assertRecoveryBit(recovery);
    Object.freeze(this);
  }
  static fromBytes(b, format = SIG_COMPACT) {
    assertSigLength(b, format);
    let rec;
    if (format === SIG_RECOVERED) {
      rec = b[0];
      b = b.subarray(1);
    }
    const r = sliceBytesNumBE(b, 0, L2);
    const s = sliceBytesNumBE(b, L2, L22);
    return new _Signature(r, s, rec);
  }
  addRecoveryBit(bit) {
    return new _Signature(this.r, this.s, bit);
  }
  hasHighS() {
    return highS(this.s);
  }
  toBytes(format = SIG_COMPACT) {
    assertSigFormat(format);
    const { r, s, recovery } = this;
    const res = concatBytes4(numTo32b(r), numTo32b(s));
    if (format === SIG_RECOVERED) {
      return concatBytes4(u8of(assertRecoveryBit(recovery)), res);
    }
    return res;
  }
};
var bits2int = (bytes) => {
  if (bytes.length > 8192) err2("input is too large");
  const delta = bytes.length * 8 - 256;
  const num = bytesToNumBE(bytes);
  return delta > 0 ? num >> big2(delta) : num;
};
var bits2int_modN = (bytes) => modN2(bits2int(abytes5(bytes)));
var SIG_COMPACT = "compact";
var SIG_RECOVERED = "recovered";
var SIG_DER = "der";
var _sha = "SHA-256";
var hashes2 = {
  hmacSha256Async: async (key, message) => {
    const s = subtle2();
    const name = "HMAC";
    const k = await s.importKey("raw", key, {
      name,
      hash: {
        name: _sha
      }
    }, false, [
      "sign"
    ]);
    return u8n2(await s.sign(name, k, message));
  },
  hmacSha256: void 0,
  sha256Async: async (msg) => u8n2(await subtle2().digest(_sha, msg)),
  sha256: void 0
};
var prepMsg = (msg, opts, async_) => {
  const message = abytes5(msg, void 0, "message");
  if (!opts.prehash) return message;
  return async_ ? gha("sha256Async", message) : gh("sha256", message);
};
var NULL = /* @__PURE__ */ u8n2(0);
var byte0 = /* @__PURE__ */ u8of(0);
var byte1 = /* @__PURE__ */ u8of(1);
var _maxDrbgIters = 1e3;
var _drbgErr = "drbg: tried max amount of iterations";
var hmacDrbgAsync = async (seed, pred) => {
  let v = u8n2(L2);
  let k = u8n2(L2);
  let i = 0;
  const reset = () => {
    v.fill(1);
    k.fill(0);
  };
  const h2 = (...b) => gha("hmacSha256Async", k, concatBytes4(v, ...b));
  const reseed = async (seed2 = NULL) => {
    k = await h2(byte0, seed2);
    v = await h2();
    if (seed2.length === 0) return;
    k = await h2(byte1, seed2);
    v = await h2();
  };
  const gen = async () => {
    if (i++ >= _maxDrbgIters) err2(_drbgErr);
    v = await h2();
    return v;
  };
  reset();
  await reseed(seed);
  let res = void 0;
  while (!(res = pred(await gen()))) await reseed();
  reset();
  return res;
};
var _sign = (messageHash, secretKey, opts, hmacDrbg) => {
  let { lowS, extraEntropy } = opts;
  const int2octets = numTo32b;
  const h1i = bits2int_modN(messageHash);
  const h1o = int2octets(h1i);
  const d = secretKeyToScalar(secretKey);
  const seedArgs = [
    int2octets(d),
    h1o
  ];
  if (extraEntropy != null && extraEntropy !== false) {
    const e = extraEntropy === true ? randomBytes3(L2) : extraEntropy;
    seedArgs.push(abytes5(e, void 0, "extraEntropy"));
  }
  const seed = concatBytes4(...seedArgs);
  const m = h1i;
  const k2sig = (kBytes) => {
    const k = bits2int(kBytes);
    if (!(1n <= k && k < N2)) return;
    const ik = invert3(k, N2);
    const q = G2.multiply(k).toAffine();
    const r = modN2(q.x);
    if (r === 0n) return;
    const s = modN2(ik * modN2(m + r * d));
    if (s === 0n) return;
    let recovery = (q.x === r ? 0 : 2) | Number(q.y & 1n);
    let normS = s;
    if (lowS && highS(s)) {
      normS = modN2(-s);
      recovery ^= 1;
    }
    const sig = new Signature(r, normS, recovery);
    return sig.toBytes(opts.format);
  };
  return hmacDrbg(seed, k2sig);
};
var _verify = (sig, messageHash, publicKey, opts = {}) => {
  const { lowS, format } = opts;
  if (sig instanceof Signature) err2("Signature must be in Uint8Array, use .toBytes()");
  assertSigLength(sig, format);
  abytes5(publicKey, void 0, "publicKey");
  try {
    const { r, s } = Signature.fromBytes(sig, format);
    const h2 = bits2int_modN(messageHash);
    const P3 = Point3.fromBytes(publicKey);
    if (lowS && highS(s)) return false;
    const is = invert3(s, N2);
    const u1 = modN2(h2 * is);
    const u2 = modN2(r * is);
    const R = doubleScalarMulUns(P3, u1, u2).toAffine();
    const v = modN2(R.x);
    return v === r;
  } catch (error) {
    return false;
  }
};
var setDefaults = (opts) => {
  return {
    lowS: opts.lowS ?? true,
    prehash: opts.prehash ?? true,
    format: opts.format ?? SIG_COMPACT,
    extraEntropy: opts.extraEntropy ?? false
  };
};
var signAsync = async (message, secretKey, opts = {}) => {
  opts = setDefaults(opts);
  assertSigFormat(opts.format);
  const msg = await prepMsg(message, opts, true);
  return _sign(msg, secretKey, opts, hmacDrbgAsync);
};
var verify3 = (signature, message, publicKey, opts = {}) => {
  opts = setDefaults(opts);
  const msg = prepMsg(message, opts, false);
  return _verify(signature, msg, publicKey, opts);
};
var randomSecretKey = (seed) => {
  seed = seed === void 0 ? randomBytes3(lengths2.seed) : seed;
  abytes5(seed);
  if (seed.length < lengths2.seed || seed.length > 1024) return err2("expected 48-1024b", RangeError);
  const num = M2(bytesToNumBE(seed), N2 - 1n);
  return numTo32b(num + 1n);
};
var createKeygen2 = (getPublicKey4) => (seed) => {
  const secretKey = randomSecretKey(seed);
  return {
    secretKey,
    publicKey: getPublicKey4(secretKey)
  };
};
var keygen = /* @__PURE__ */ createKeygen2(getPublicKey2);
var utils2 = /* @__PURE__ */ Object.freeze({
  isValidSecretKey,
  isValidPublicKey,
  randomSecretKey
});
var getTag = (tag) => Uint8Array.from("BIP0340/" + tag, (c) => c.charCodeAt(0));
var T_AUX = "aux";
var T_NONCE = "nonce";
var T_CHALLENGE = "challenge";
var taggedHash = (tag, ...messages) => {
  const tagH = gh("sha256", getTag(tag));
  return gh("sha256", concatBytes4(tagH, tagH, ...messages));
};
var taggedHashAsync = (tag, ...messages) => gha("sha256Async", getTag(tag)).then((tagH) => gha("sha256Async", concatBytes4(tagH, tagH, ...messages)));
var extpubSchnorr = (priv) => {
  const d_ = secretKeyToScalar(priv);
  const p = G2.multiply(d_);
  const { x, y } = p.assertValidity().toAffine();
  const d = isEven(y) ? d_ : modN2(-d_);
  const px = numTo32b(x);
  return {
    d,
    px
  };
};
var bytesModN = (bytes) => modN2(bytesToNumBE(bytes));
var challenge = (...args) => bytesModN(taggedHash(T_CHALLENGE, ...args));
var challengeAsync = async (...args) => bytesModN(await taggedHashAsync(T_CHALLENGE, ...args));
var pubSchnorr = (secretKey) => {
  return extpubSchnorr(secretKey).px;
};
var keygenSchnorr = /* @__PURE__ */ createKeygen2(pubSchnorr);
var prepSigSchnorr = (message, secretKey, auxRand) => {
  const { px, d } = extpubSchnorr(secretKey);
  return {
    m: abytes5(message),
    px,
    d,
    a: abytes5(auxRand, L2)
  };
};
var extractK = (rand) => {
  const k_ = bytesModN(rand);
  if (k_ === 0n) err2("sign failed: k is zero");
  const { px, d } = extpubSchnorr(numTo32b(k_));
  return {
    rx: px,
    k: d
  };
};
var createSigSchnorr = (k, px, e, d) => {
  return concatBytes4(px, numTo32b(modN2(k + e * d)));
};
var E_INVSIG = "invalid signature produced";
var signSchnorr = (message, secretKey, auxRand = randomBytes3(L2)) => {
  const { m, px, d, a } = prepSigSchnorr(message, secretKey, auxRand);
  const aux = taggedHash(T_AUX, a);
  const t = numTo32b(d ^ bytesToNumBE(aux));
  const rand = taggedHash(T_NONCE, t, px, m);
  const { rx, k } = extractK(rand);
  const e = challenge(rx, px, m);
  const sig = createSigSchnorr(k, rx, e, d);
  if (!verifySchnorr(sig, m, px)) err2(E_INVSIG);
  return sig;
};
var signSchnorrAsync = async (message, secretKey, auxRand = randomBytes3(L2)) => {
  const { m, px, d, a } = prepSigSchnorr(message, secretKey, auxRand);
  const aux = await taggedHashAsync(T_AUX, a);
  const t = numTo32b(d ^ bytesToNumBE(aux));
  const rand = await taggedHashAsync(T_NONCE, t, px, m);
  const { rx, k } = extractK(rand);
  const e = await challengeAsync(rx, px, m);
  const sig = createSigSchnorr(k, rx, e, d);
  if (!await verifySchnorrAsync(sig, m, px)) err2(E_INVSIG);
  return sig;
};
var callSyncAsyncFn = (res, later) => {
  return res instanceof Promise ? res.then(later) : later(res);
};
var _verifSchnorr = (signature, message, publicKey, challengeFn) => {
  const sig = abytes5(signature, L22, "signature");
  const msg = abytes5(message, void 0, "message");
  const pub = abytes5(publicKey, L2, "publicKey");
  try {
    const x = bytesToNumBE(pub);
    const y = lift_x(x);
    const P_ = new Point3(x, y, 1n).assertValidity();
    const px = numTo32b(P_.toAffine().x);
    const r = sliceBytesNumBE(sig, 0, L2);
    arange(r, 1n, P2);
    const s = sliceBytesNumBE(sig, L2, L22);
    arange(s, 1n, N2);
    const i = concatBytes4(numTo32b(r), px, msg);
    return callSyncAsyncFn(challengeFn(i), (e) => {
      const { x: x2, y: y2 } = doubleScalarMulUns(P_, s, modN2(-e)).toAffine();
      if (!isEven(y2) || x2 !== r) return false;
      return true;
    });
  } catch (error) {
    return false;
  }
};
var verifySchnorr = (s, m, p) => _verifSchnorr(s, m, p, challenge);
var verifySchnorrAsync = async (s, m, p) => _verifSchnorr(s, m, p, challengeAsync);
var schnorr = /* @__PURE__ */ Object.freeze({
  keygen: keygenSchnorr,
  getPublicKey: pubSchnorr,
  sign: signSchnorr,
  verify: verifySchnorr,
  signAsync: signSchnorrAsync,
  verifyAsync: verifySchnorrAsync
});
var W2 = 8;
var scalarBits2 = 256;
var pwindows2 = Math.ceil(scalarBits2 / W2) + 1;
var pwindowSize2 = 2 ** (W2 - 1);
var precompute2 = () => {
  const points = [];
  let p = G2;
  let b = p;
  for (let w = 0; w < pwindows2; w++) {
    b = p;
    points.push(b);
    for (let i = 1; i < pwindowSize2; i++) {
      b = b.add(p);
      points.push(b);
    }
    p = b.double();
  }
  return points;
};
var Gpows2 = void 0;
var ctneg2 = (cnd, p) => {
  const n = p.negate();
  return cnd ? n : p;
};
var wNAF3 = (n) => {
  const comp = Gpows2 || (Gpows2 = precompute2());
  let p = I2;
  let f = G2;
  const pow_2_w = 2 ** W2;
  const maxNum = pow_2_w;
  const mask = big2(pow_2_w - 1);
  const shiftBy = big2(W2);
  for (let w = 0; w < pwindows2; w++) {
    let wbits = Number(n & mask);
    n >>= shiftBy;
    if (wbits > pwindowSize2) {
      wbits -= maxNum;
      n += 1n;
    }
    const off = w * pwindowSize2;
    const offF = off;
    const offP = off + Math.abs(wbits) - 1;
    const isEven2 = w % 2 !== 0;
    const isNeg = wbits < 0;
    if (wbits === 0) {
      f = f.add(ctneg2(isEven2, comp[offF]));
    } else {
      p = p.add(ctneg2(isNeg, comp[offP]));
    }
  }
  if (n !== 0n) err2("invalid wnaf");
  return {
    p,
    f
  };
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_ECDSA.js
var NAME2 = "ECDSA";
var INDEX2 = indexOfCrypto(NAME2);
var PRIVATE_KEY_LENGTH2 = 32;
var PUBLIC_KEY_X_LENGTH = 32;
var PUBLIC_KEY_LENGTH2 = 1 + PUBLIC_KEY_X_LENGTH;
var UNCOMPRESSED_PUBLIC_KEY_PREFIX = 4;
var PRIMARY_KEY_LENGTH2 = toPrimaryKeyLength(PUBLIC_KEY_LENGTH2);
var SIGNATURE_LENGTH2 = 64;
var MNEMONIC_SUPPORTED2 = true;
var XPUB_SUPPORTED2 = true;
if (hashes2.sha256 === void 0) {
  hashes2.sha256 = sha256;
}
var flags = [
  2,
  3
];
var displayPublicKey4 = displayPublicKey2;
var displayPrivateKey4 = displayPrivateKey2;
var isSignature3 = isSignature(SIGNATURE_LENGTH2);
var displaySignature3 = displaySignature(SIGNATURE_LENGTH2);
var isSignatureDisplay3 = isSignatureDisplay(SIGNATURE_LENGTH2);
var appendCryptoIndexToPrimaryChars3 = appendCryptoIndexToPrimaryChars(INDEX2);
var sign3 = sign(PRIVATE_KEY_LENGTH2, signAsync);
var verify4 = verify(SIGNATURE_LENGTH2, PUBLIC_KEY_LENGTH2, verify3);
var generateKeyPair3 = generateKeyPair(NAME2, getPublicKey2, keygen);
var keyPairFromPrivateKey3 = keyPairFromPrivateKey(NAME2, getPublicKey2);
var keyPairFromMnemonic3 = keyPairFromMnemonic(NAME2, keyPairFromPrivateKey3, MNEMONIC_SUPPORTED2);
var derivePublicKeyFromXPub3 = derivePublicKeyFromXPub(NAME2, XPUB_SUPPORTED2);
var isPrivateKey3 = (value) => {
  return isPrivateKey(PRIVATE_KEY_LENGTH2)(value) && utils2.isValidSecretKey(value);
};
var isPrivateKeyDisplay3 = (value) => {
  return isPrivateKeyDisplay(PRIVATE_KEY_LENGTH2)(value) && isPrivateKey3(fromHex(value));
};
var isFlag = (value) => {
  return isNumber_default(value) && flags.includes(value);
};
var parseFlag = (s) => {
  const flag = parseInt(s, 10);
  if (isFlag(flag) === false) {
    throw new Error("Invalid Flag");
  }
  return flag;
};
var isValidPoint = (value) => {
  try {
    Point3.fromBytes(value);
    return true;
  } catch {
    return false;
  }
};
var isPublicKey3 = (value) => {
  return isPublicKey(PUBLIC_KEY_LENGTH2)(value) && isFlag(value[0]) && isValidPoint(value);
};
var isPublicKeyDisplay3 = (value) => {
  return isPublicKeyDisplay(PUBLIC_KEY_LENGTH2)(value) && isPublicKey3(fromHex(value));
};
var isPublicKeyX = (value) => {
  return isUint8ArrayOfLength(value, PUBLIC_KEY_X_LENGTH);
};
var isPublicKeyUncompressed = (value) => {
  return isUint8ArrayOfLength(value, 65) && value[0] === UNCOMPRESSED_PUBLIC_KEY_PREFIX && isValidPoint(value);
};
var toPublicKeyUncompressed = (publicKey) => {
  if (isPublicKey3(publicKey) === false) {
    throw new Error("Invalid PublicKey");
  }
  const point = Point3.fromBytes(publicKey);
  const uncompressed = point.toBytes(false);
  if (isPublicKeyUncompressed(uncompressed) === false) {
    throw new Error("Failed to convert to uncompressed public key");
  }
  return uncompressed;
};
var fromPublicKeyUncompressed = (publicKeyUncompressed) => {
  if (isPublicKeyUncompressed(publicKeyUncompressed) === false) {
    throw new Error("Invalid PublicKeyUncompressed");
  }
  const point = Point3.fromBytes(publicKeyUncompressed);
  const compressed = point.toBytes(true);
  if (isPublicKey3(compressed) === false) {
    throw new Error("Failed to convert to compressed public key");
  }
  return compressed;
};
var readFlagFromPublicKey = (publicKey) => {
  return publicKey[0];
};
var readPublicKeyXFromPublicKey = (publicKey) => {
  return publicKey.subarray(1);
};
var isPrimaryKey3 = (value) => {
  if (isPrimaryChars(value) === false || value.length !== PRIMARY_KEY_LENGTH2) return false;
  if (last_default(value) !== INDEX2.toString()) return false;
  const primaryChars2 = value.slice(0, -1);
  const publicKeyXChars = primaryChars2.slice(0, -1);
  const flag = Number(last_default(primaryChars2));
  if (isFlag(flag) === false || isCanonicalBase32(publicKeyXChars, primaryAlphabet) === false) return false;
  return isPublicKey3(prependFlagToPublicKeyX(primaryCharsToUint8Array(publicKeyXChars), flag));
};
var splitPrimaryKeyAndCryptoIndex3 = (primaryKey) => {
  if (isPrimaryKey3(primaryKey) === false) {
    throw new Error("Invalid PrimaryKey");
  }
  return [
    primaryKey.slice(0, -1),
    INDEX2
  ];
};
var splitPublicKey = (publicKey) => {
  const flag = readFlagFromPublicKey(publicKey);
  const publicKeyX = readPublicKeyXFromPublicKey(publicKey);
  return [
    flag,
    publicKeyX
  ];
};
var splitPrimaryKey = (primaryKey) => {
  const [primaryCharsAndFlag, index] = splitPrimaryKeyAndCryptoIndex3(primaryKey);
  const flag = parseFlag(last_default(primaryCharsAndFlag));
  const primaryChars2 = primaryCharsAndFlag.slice(0, -1);
  return [
    primaryChars2,
    flag,
    index
  ];
};
var prependFlagToPublicKeyX = (arr, flag) => {
  return new Uint8Array([
    flag,
    ...arr
  ]);
};
var appendFlagToPrimaryChars = (primaryChars2, flag) => {
  return `${primaryChars2}${flag}`;
};
var publicKeyToPrimaryKey3 = (publicKey) => {
  if (isPublicKey3(publicKey) === false) {
    throw new Error("Invalid PublicKey");
  }
  const [flag, publicKeyX] = splitPublicKey(publicKey);
  return appendCryptoIndexToPrimaryChars(INDEX2)(appendFlagToPrimaryChars(publicKeyToPrimaryChars(publicKeyX), flag));
};
var primaryKeyToPublicKey3 = (primaryKey) => {
  const [primaryChars2, flag] = splitPrimaryKey(primaryKey);
  return prependFlagToPublicKeyX(primaryCharsToUint8Array(primaryChars2), flag);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_Schnorr.js
var Crypto_Schnorr_exports = {};
__export(Crypto_Schnorr_exports, {
  INDEX: () => INDEX3,
  MNEMONIC_SUPPORTED: () => MNEMONIC_SUPPORTED3,
  NAME: () => NAME3,
  PRIMARY_KEY_LENGTH: () => PRIMARY_KEY_LENGTH3,
  PRIVATE_KEY_LENGTH: () => PRIVATE_KEY_LENGTH3,
  PUBLIC_KEY_LENGTH: () => PUBLIC_KEY_LENGTH3,
  SIGNATURE_LENGTH: () => SIGNATURE_LENGTH3,
  XPUB_SUPPORTED: () => XPUB_SUPPORTED3,
  appendCryptoIndexToPrimaryChars: () => appendCryptoIndexToPrimaryChars4,
  derivePublicKeyFromXPub: () => derivePublicKeyFromXPub4,
  displayPrivateKey: () => displayPrivateKey5,
  displayPublicKey: () => displayPublicKey5,
  displaySignature: () => displaySignature4,
  generateKeyPair: () => generateKeyPair4,
  isPrimaryKey: () => isPrimaryKey4,
  isPrivateKey: () => isPrivateKey4,
  isPrivateKeyDisplay: () => isPrivateKeyDisplay4,
  isPublicKey: () => isPublicKey4,
  isPublicKeyDisplay: () => isPublicKeyDisplay4,
  isSignature: () => isSignature4,
  isSignatureDisplay: () => isSignatureDisplay4,
  keyPairFromMnemonic: () => keyPairFromMnemonic4,
  keyPairFromPrivateKey: () => keyPairFromPrivateKey4,
  primaryKeyToPublicKey: () => primaryKeyToPublicKey4,
  publicKeyToPrimaryKey: () => publicKeyToPrimaryKey4,
  sign: () => sign4,
  splitPrimaryKeyAndCryptoIndex: () => splitPrimaryKeyAndCryptoIndex4,
  verify: () => verify5
});
var NAME3 = "Schnorr";
var INDEX3 = indexOfCrypto(NAME3);
var PUBLIC_KEY_LENGTH3 = 32;
var PRIVATE_KEY_LENGTH3 = 32;
var SIGNATURE_LENGTH3 = 64;
var PRIMARY_KEY_LENGTH3 = toPrimaryKeyLength(PUBLIC_KEY_LENGTH3);
var MNEMONIC_SUPPORTED3 = true;
var XPUB_SUPPORTED3 = true;
var { getPublicKey: getPublicKey3, signAsync: signAsync2, verify: secpVerify, keygen: keygen2 } = schnorr;
var toXOnlyPublicKey = (publicKey) => publicKey.slice(1);
var isPublicKey4 = isPublicKey(PUBLIC_KEY_LENGTH3);
var displayPublicKey5 = displayPublicKey2;
var isPublicKeyDisplay4 = isPublicKeyDisplay(PUBLIC_KEY_LENGTH3);
var displayPrivateKey5 = displayPrivateKey2;
var publicKeyToPrimaryKey4 = publicKeyToPrimaryKey(PUBLIC_KEY_LENGTH3, INDEX3);
var primaryKeyToPublicKey4 = primaryKeyToPublicKey(PRIMARY_KEY_LENGTH3, INDEX3);
var isSignature4 = isSignature(SIGNATURE_LENGTH3);
var displaySignature4 = displaySignature(SIGNATURE_LENGTH3);
var isSignatureDisplay4 = isSignatureDisplay(SIGNATURE_LENGTH3);
var isPrimaryKey4 = isPrimaryKey(PRIMARY_KEY_LENGTH3, INDEX3);
var appendCryptoIndexToPrimaryChars4 = appendCryptoIndexToPrimaryChars(INDEX3);
var splitPrimaryKeyAndCryptoIndex4 = splitPrimaryKeyAndCryptoIndex(PRIMARY_KEY_LENGTH3, INDEX3);
var sign4 = sign(PRIVATE_KEY_LENGTH3, signAsync2);
var verify5 = verify(SIGNATURE_LENGTH3, PUBLIC_KEY_LENGTH3, secpVerify);
var generateKeyPair4 = generateKeyPair(NAME3, getPublicKey3, keygen2);
var keyPairFromPrivateKey4 = keyPairFromPrivateKey(NAME3, getPublicKey3);
var keyPairFromMnemonic4 = keyPairFromMnemonic(NAME3, keyPairFromPrivateKey4, MNEMONIC_SUPPORTED3);
var derivePublicKeyFromXPub4 = derivePublicKeyFromXPub(NAME3, XPUB_SUPPORTED3, toXOnlyPublicKey);
var isPrivateKey4 = (value) => {
  return isPrivateKey(PRIVATE_KEY_LENGTH3)(value) && utils2.isValidSecretKey(value);
};
var isPrivateKeyDisplay4 = (value) => {
  return isPrivateKeyDisplay(PRIVATE_KEY_LENGTH3)(value) && isPrivateKey4(fromHex(value));
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_ML-DSA.js
var Crypto_ML_DSA_exports = {};
__export(Crypto_ML_DSA_exports, {
  INDEX: () => INDEX4,
  MNEMONIC_SUPPORTED: () => MNEMONIC_SUPPORTED4,
  NAME: () => NAME4,
  PRIMARY_KEY_LENGTH: () => PRIMARY_KEY_LENGTH4,
  PRIVATE_KEY_LENGTH: () => PRIVATE_KEY_LENGTH4,
  PUBLIC_KEY_LENGTH: () => PUBLIC_KEY_LENGTH4,
  SIGNATURE_LENGTH: () => SIGNATURE_LENGTH4,
  XPUB_SUPPORTED: () => XPUB_SUPPORTED4,
  appendCryptoIndexToPrimaryChars: () => appendCryptoIndexToPrimaryChars5,
  derivePublicKeyFromXPub: () => derivePublicKeyFromXPub5,
  displayPrivateKey: () => displayPrivateKey6,
  displayPublicKey: () => displayPublicKey6,
  displaySignature: () => displaySignature5,
  generateKeyPair: () => generateKeyPair5,
  isPrimaryKey: () => isPrimaryKey5,
  isPrivateKey: () => isPrivateKey5,
  isPrivateKeyDisplay: () => isPrivateKeyDisplay5,
  isPublicKey: () => isPublicKey5,
  isPublicKeyDisplay: () => isPublicKeyDisplay5,
  isSignature: () => isSignature5,
  isSignatureDisplay: () => isSignatureDisplay5,
  keyPairFromMnemonic: () => keyPairFromMnemonic5,
  keyPairFromPrivateKey: () => keyPairFromPrivateKey5,
  primaryKeyToPublicKey: () => primaryKeyToPublicKey5,
  publicKeyToPrimaryKey: () => publicKeyToPrimaryKey5,
  sign: () => sign5,
  splitPrimaryKeyAndCryptoIndex: () => splitPrimaryKeyAndCryptoIndex5,
  verify: () => verify6
});

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.5.0/src/utils.js
function isBytes7(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle2 = (title) => title ? `"${title}" ` : "";
function anumber5(n, title = "") {
  if (typeof n !== "number") throw new TypeError(atitle2(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError(atitle2(title) + "expected integer >= 0, got " + n);
  return n;
}
function abool2(value, title = "") {
  if (typeof value !== "boolean") throw new TypeError(atitle2(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abytes6(value, length, title = "") {
  if (isBytes7(value) && (length === void 0 || value.length === length)) return value;
  if (length !== void 0) anumber5(length, "length");
  const bytes = isBytes7(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle2(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes) throw new TypeError(message);
  throw new RangeError(message);
}
function ahash2(h2) {
  if (typeof h2 !== "function" || typeof h2.create !== "function") throw new TypeError("expected hash wrapped by utils.createHasher");
  if (Object.prototype.hasOwnProperty.call(h2, "tupleMode") && h2.tupleMode) throw new TypeError("expected a byte-stream hash");
  anumber5(h2.outputLen);
  anumber5(h2.blockLen);
  if (h2.outputLen < 1 || h2.blockLen < 1) throw new Error("hash blockLen / outputLen must be >= 1");
}
function _i32(arr) {
  return new Int32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
var isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([
  287454020
]).buffer)[0] === 68)();
function byteSwap(word) {
  return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
}
function byteSwap32(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] = byteSwap(arr[i]);
  }
  return arr;
}
var swap32IfBE = isLE ? (u) => u : byteSwap32;
var hasHexBuiltin2 = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes2 = /* @__PURE__ */ Array.from({
  length: 256
}, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex5(bytes) {
  abytes6(bytes);
  if (hasHexBuiltin2) return bytes.toHex();
  const batch = [];
  let hex = "";
  for (const byte of bytes) {
    batch.push(hexes2[byte]);
    if (batch.length === 4096) {
      hex += batch.join("");
      batch.length = 0;
    }
  }
  return hex + batch.join("");
}
function concatBytes5(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    const a = arrays[i];
    abytes6(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i = 0, pad = 0; i < arrays.length; i++) {
    const a = arrays[i];
    res.set(a, pad);
    pad += a.length;
  }
  return res;
}
function randomBytes4(bytesLength = 32) {
  anumber5(bytesLength, "bytesLength");
  const cr2 = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr2?.getRandomValues !== "function") throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536) throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr2.getRandomValues(new Uint8Array(bytesLength));
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/hashes/2.5.0/src/sha3.js
var SHA3_IOTA = /* @__PURE__ */ (() => {
  const t = new Int32Array(48);
  for (let round = 0, R = 1; round < 24; round++) {
    for (let j = 0; j < 7; j++) {
      R = (R << 1 ^ (R >> 7) * 113) & 255;
      if (R & 2) {
        if (j === 0) t[round] ^= 1;
        else t[round + 24] ^= 1 << (1 << j - 1) - 1;
      }
    }
  }
  return t;
})();
var SHA3_SCRATCH = /* @__PURE__ */ new Int32Array(50);
var rotl2 = (x, s) => x << s | x >>> 32 - s;
function keccakP1600BI(s, rounds) {
  const t = SHA3_SCRATCH;
  let v;
  let c0, c1, c2, c3, c4;
  let c5, c6, c7, c8, c9;
  let d0, d1, d2, d3, d4;
  let d5, d6, d7, d8, d9;
  let e0, e1, e2, e3, e4;
  c0 = s[0] ^ s[10] ^ s[20] ^ s[30] ^ s[40];
  c1 = s[1] ^ s[11] ^ s[21] ^ s[31] ^ s[41];
  c2 = s[2] ^ s[12] ^ s[22] ^ s[32] ^ s[42];
  c3 = s[3] ^ s[13] ^ s[23] ^ s[33] ^ s[43];
  c4 = s[4] ^ s[14] ^ s[24] ^ s[34] ^ s[44];
  c5 = s[5] ^ s[15] ^ s[25] ^ s[35] ^ s[45];
  c6 = s[6] ^ s[16] ^ s[26] ^ s[36] ^ s[46];
  c7 = s[7] ^ s[17] ^ s[27] ^ s[37] ^ s[47];
  c8 = s[8] ^ s[18] ^ s[28] ^ s[38] ^ s[48];
  c9 = s[9] ^ s[19] ^ s[29] ^ s[39] ^ s[49];
  const start = 24 - rounds;
  for (let round = start & ~1; round < 24; round++) {
    if (round < start) t.set(s);
    else {
      const a = s, b = t;
      d0 = rotl2(c3, 1) ^ c8;
      d1 = c2 ^ c9;
      d2 = rotl2(c5, 1) ^ c0;
      d3 = c4 ^ c1;
      d4 = rotl2(c7, 1) ^ c2;
      d5 = c6 ^ c3;
      d6 = rotl2(c9, 1) ^ c4;
      d7 = c8 ^ c5;
      d8 = rotl2(c1, 1) ^ c6;
      d9 = c0 ^ c7;
      e0 = a[0] ^ d0;
      e1 = rotl2(a[12] ^ d2, 22);
      e2 = rotl2(a[25] ^ d5, 22);
      e3 = rotl2(a[37] ^ d7, 11);
      e4 = rotl2(a[48] ^ d8, 7);
      v = e0 ^ e1 & e2 ^ SHA3_IOTA[round];
      b[0] = v;
      c0 = v;
      v = e1 ^ ~e2 & e3;
      b[2] = v;
      c2 = v;
      v = ~e2 ^ (e3 | e4);
      b[4] = v;
      c4 = v;
      v = e3 ^ e4 & e0;
      b[6] = v;
      c6 = v;
      v = e4 ^ (e0 | e1);
      b[8] = v;
      c8 = v;
      e0 = rotl2(a[6] ^ d6, 14);
      e1 = rotl2(a[18] ^ d8, 10);
      e2 = rotl2(a[21] ^ d1, 2);
      e3 = rotl2(a[33] ^ d3, 23);
      e4 = rotl2(a[45] ^ d5, 31);
      v = e0 ^ e1 & e2;
      b[10] = v;
      c0 ^= v;
      v = e1 ^ (e2 | e3);
      b[12] = v;
      c2 ^= v;
      v = e2 ^ (~e3 | e4);
      b[14] = v;
      c4 ^= v;
      v = e3 ^ e4 & e0;
      b[16] = v;
      c6 ^= v;
      v = e4 ^ (e0 | e1);
      b[18] = v;
      c8 ^= v;
      e0 = rotl2(a[3] ^ d3, 1);
      e1 = rotl2(a[14] ^ d4, 3);
      e2 = rotl2(a[27] ^ d7, 13);
      e3 = rotl2(a[38] ^ d8, 4);
      e4 = rotl2(a[40] ^ d0, 9);
      v = e0 ^ e1 & e2;
      b[20] = v;
      c0 ^= v;
      v = e1 ^ (e2 | e3);
      b[22] = v;
      c2 ^= v;
      v = e2 ^ e3 & e4;
      b[24] = v;
      c4 ^= v;
      v = e3 ^ (e4 | ~e0);
      b[26] = v;
      c6 ^= v;
      v = e4 ^ (e0 | e1);
      b[28] = v;
      c8 ^= v;
      e0 = rotl2(a[9] ^ d9, 14);
      e1 = rotl2(a[10] ^ d0, 18);
      e2 = rotl2(a[22] ^ d2, 5);
      e3 = rotl2(a[35] ^ d5, 8);
      e4 = rotl2(a[46] ^ d6, 28);
      v = e0 ^ (e1 | e2);
      b[30] = v;
      c0 ^= v;
      v = e1 ^ e2 & ~e3;
      b[32] = v;
      c2 ^= v;
      v = e2 ^ e3 & e4;
      b[34] = v;
      c4 ^= v;
      v = e3 ^ (e4 | e0);
      b[36] = v;
      c6 ^= v;
      v = e4 ^ e0 & e1;
      b[38] = v;
      c8 ^= v;
      e0 = rotl2(a[4] ^ d4, 31);
      e1 = rotl2(a[17] ^ d7, 28);
      e2 = rotl2(a[29] ^ d9, 20);
      e3 = rotl2(a[31] ^ d1, 21);
      e4 = rotl2(a[42] ^ d2, 1);
      v = e0 ^ e1 & e2;
      b[40] = v;
      c0 ^= v;
      v = e1 ^ (e2 | ~e3);
      b[42] = v;
      c2 ^= v;
      v = e2 ^ (e3 | e4);
      b[44] = v;
      c4 ^= v;
      v = e3 ^ e4 & e0;
      b[46] = v;
      c6 ^= v;
      v = e4 ^ (e0 | e1);
      b[48] = v;
      c8 ^= v;
      e0 = a[1] ^ d1;
      e1 = rotl2(a[13] ^ d3, 22);
      e2 = rotl2(a[24] ^ d4, 21);
      e3 = rotl2(a[36] ^ d6, 10);
      e4 = rotl2(a[49] ^ d9, 7);
      v = e0 ^ e1 & e2 ^ SHA3_IOTA[round + 24];
      b[1] = v;
      c1 = v;
      v = e1 ^ ~e2 & e3;
      b[3] = v;
      c3 = v;
      v = ~e2 ^ (e3 | e4);
      b[5] = v;
      c5 = v;
      v = e3 ^ e4 & e0;
      b[7] = v;
      c7 = v;
      v = e4 ^ (e0 | e1);
      b[9] = v;
      c9 = v;
      e0 = rotl2(a[7] ^ d7, 14);
      e1 = rotl2(a[19] ^ d9, 10);
      e2 = rotl2(a[20] ^ d0, 1);
      e3 = rotl2(a[32] ^ d2, 22);
      e4 = rotl2(a[44] ^ d4, 30);
      v = e0 ^ e1 & e2;
      b[11] = v;
      c1 ^= v;
      v = e1 ^ (e2 | e3);
      b[13] = v;
      c3 ^= v;
      v = e2 ^ (~e3 | e4);
      b[15] = v;
      c5 ^= v;
      v = e3 ^ e4 & e0;
      b[17] = v;
      c7 ^= v;
      v = e4 ^ (e0 | e1);
      b[19] = v;
      c9 ^= v;
      e0 = a[2] ^ d2;
      e1 = rotl2(a[15] ^ d5, 3);
      e2 = rotl2(a[26] ^ d6, 12);
      e3 = rotl2(a[39] ^ d9, 4);
      e4 = rotl2(a[41] ^ d1, 9);
      v = e0 ^ e1 & e2;
      b[21] = v;
      c1 ^= v;
      v = e1 ^ (e2 | e3);
      b[23] = v;
      c3 ^= v;
      v = e2 ^ e3 & e4;
      b[25] = v;
      c5 ^= v;
      v = e3 ^ (e4 | ~e0);
      b[27] = v;
      c7 ^= v;
      v = e4 ^ (e0 | e1);
      b[29] = v;
      c9 ^= v;
      e0 = rotl2(a[8] ^ d8, 13);
      e1 = rotl2(a[11] ^ d1, 18);
      e2 = rotl2(a[23] ^ d3, 5);
      e3 = rotl2(a[34] ^ d4, 7);
      e4 = rotl2(a[47] ^ d7, 28);
      v = e0 ^ (e1 | e2);
      b[31] = v;
      c1 ^= v;
      v = e1 ^ e2 & ~e3;
      b[33] = v;
      c3 ^= v;
      v = e2 ^ e3 & e4;
      b[35] = v;
      c5 ^= v;
      v = e3 ^ (e4 | e0);
      b[37] = v;
      c7 ^= v;
      v = e4 ^ e0 & e1;
      b[39] = v;
      c9 ^= v;
      e0 = rotl2(a[5] ^ d5, 31);
      e1 = rotl2(a[16] ^ d6, 27);
      e2 = rotl2(a[28] ^ d8, 19);
      e3 = rotl2(a[30] ^ d0, 20);
      e4 = rotl2(a[43] ^ d3, 1);
      v = e0 ^ e1 & e2;
      b[41] = v;
      c1 ^= v;
      v = e1 ^ (e2 | ~e3);
      b[43] = v;
      c3 ^= v;
      v = e2 ^ (e3 | e4);
      b[45] = v;
      c5 ^= v;
      v = e3 ^ e4 & e0;
      b[47] = v;
      c7 ^= v;
      v = e4 ^ (e0 | e1);
      b[49] = v;
      c9 ^= v;
    }
    round++;
    {
      const a = t, b = s;
      d0 = rotl2(c3, 1) ^ c8;
      d1 = c2 ^ c9;
      d2 = rotl2(c5, 1) ^ c0;
      d3 = c4 ^ c1;
      d4 = rotl2(c7, 1) ^ c2;
      d5 = c6 ^ c3;
      d6 = rotl2(c9, 1) ^ c4;
      d7 = c8 ^ c5;
      d8 = rotl2(c1, 1) ^ c6;
      d9 = c0 ^ c7;
      e0 = a[0] ^ d0;
      e1 = rotl2(a[12] ^ d2, 22);
      e2 = rotl2(a[25] ^ d5, 22);
      e3 = rotl2(a[37] ^ d7, 11);
      e4 = rotl2(a[48] ^ d8, 7);
      v = e0 ^ e1 & e2 ^ SHA3_IOTA[round];
      b[0] = v;
      c0 = v;
      v = e1 ^ ~e2 & e3;
      b[2] = v;
      c2 = v;
      v = ~e2 ^ (e3 | e4);
      b[4] = v;
      c4 = v;
      v = e3 ^ e4 & e0;
      b[6] = v;
      c6 = v;
      v = e4 ^ (e0 | e1);
      b[8] = v;
      c8 = v;
      e0 = rotl2(a[6] ^ d6, 14);
      e1 = rotl2(a[18] ^ d8, 10);
      e2 = rotl2(a[21] ^ d1, 2);
      e3 = rotl2(a[33] ^ d3, 23);
      e4 = rotl2(a[45] ^ d5, 31);
      v = e0 ^ e1 & e2;
      b[10] = v;
      c0 ^= v;
      v = e1 ^ (e2 | e3);
      b[12] = v;
      c2 ^= v;
      v = e2 ^ (~e3 | e4);
      b[14] = v;
      c4 ^= v;
      v = e3 ^ e4 & e0;
      b[16] = v;
      c6 ^= v;
      v = e4 ^ (e0 | e1);
      b[18] = v;
      c8 ^= v;
      e0 = rotl2(a[3] ^ d3, 1);
      e1 = rotl2(a[14] ^ d4, 3);
      e2 = rotl2(a[27] ^ d7, 13);
      e3 = rotl2(a[38] ^ d8, 4);
      e4 = rotl2(a[40] ^ d0, 9);
      v = e0 ^ e1 & e2;
      b[20] = v;
      c0 ^= v;
      v = e1 ^ (e2 | e3);
      b[22] = v;
      c2 ^= v;
      v = e2 ^ e3 & e4;
      b[24] = v;
      c4 ^= v;
      v = e3 ^ (e4 | ~e0);
      b[26] = v;
      c6 ^= v;
      v = e4 ^ (e0 | e1);
      b[28] = v;
      c8 ^= v;
      e0 = rotl2(a[9] ^ d9, 14);
      e1 = rotl2(a[10] ^ d0, 18);
      e2 = rotl2(a[22] ^ d2, 5);
      e3 = rotl2(a[35] ^ d5, 8);
      e4 = rotl2(a[46] ^ d6, 28);
      v = e0 ^ (e1 | e2);
      b[30] = v;
      c0 ^= v;
      v = e1 ^ e2 & ~e3;
      b[32] = v;
      c2 ^= v;
      v = e2 ^ e3 & e4;
      b[34] = v;
      c4 ^= v;
      v = e3 ^ (e4 | e0);
      b[36] = v;
      c6 ^= v;
      v = e4 ^ e0 & e1;
      b[38] = v;
      c8 ^= v;
      e0 = rotl2(a[4] ^ d4, 31);
      e1 = rotl2(a[17] ^ d7, 28);
      e2 = rotl2(a[29] ^ d9, 20);
      e3 = rotl2(a[31] ^ d1, 21);
      e4 = rotl2(a[42] ^ d2, 1);
      v = e0 ^ e1 & e2;
      b[40] = v;
      c0 ^= v;
      v = e1 ^ (e2 | ~e3);
      b[42] = v;
      c2 ^= v;
      v = e2 ^ (e3 | e4);
      b[44] = v;
      c4 ^= v;
      v = e3 ^ e4 & e0;
      b[46] = v;
      c6 ^= v;
      v = e4 ^ (e0 | e1);
      b[48] = v;
      c8 ^= v;
      e0 = a[1] ^ d1;
      e1 = rotl2(a[13] ^ d3, 22);
      e2 = rotl2(a[24] ^ d4, 21);
      e3 = rotl2(a[36] ^ d6, 10);
      e4 = rotl2(a[49] ^ d9, 7);
      v = e0 ^ e1 & e2 ^ SHA3_IOTA[round + 24];
      b[1] = v;
      c1 = v;
      v = e1 ^ ~e2 & e3;
      b[3] = v;
      c3 = v;
      v = ~e2 ^ (e3 | e4);
      b[5] = v;
      c5 = v;
      v = e3 ^ e4 & e0;
      b[7] = v;
      c7 = v;
      v = e4 ^ (e0 | e1);
      b[9] = v;
      c9 = v;
      e0 = rotl2(a[7] ^ d7, 14);
      e1 = rotl2(a[19] ^ d9, 10);
      e2 = rotl2(a[20] ^ d0, 1);
      e3 = rotl2(a[32] ^ d2, 22);
      e4 = rotl2(a[44] ^ d4, 30);
      v = e0 ^ e1 & e2;
      b[11] = v;
      c1 ^= v;
      v = e1 ^ (e2 | e3);
      b[13] = v;
      c3 ^= v;
      v = e2 ^ (~e3 | e4);
      b[15] = v;
      c5 ^= v;
      v = e3 ^ e4 & e0;
      b[17] = v;
      c7 ^= v;
      v = e4 ^ (e0 | e1);
      b[19] = v;
      c9 ^= v;
      e0 = a[2] ^ d2;
      e1 = rotl2(a[15] ^ d5, 3);
      e2 = rotl2(a[26] ^ d6, 12);
      e3 = rotl2(a[39] ^ d9, 4);
      e4 = rotl2(a[41] ^ d1, 9);
      v = e0 ^ e1 & e2;
      b[21] = v;
      c1 ^= v;
      v = e1 ^ (e2 | e3);
      b[23] = v;
      c3 ^= v;
      v = e2 ^ e3 & e4;
      b[25] = v;
      c5 ^= v;
      v = e3 ^ (e4 | ~e0);
      b[27] = v;
      c7 ^= v;
      v = e4 ^ (e0 | e1);
      b[29] = v;
      c9 ^= v;
      e0 = rotl2(a[8] ^ d8, 13);
      e1 = rotl2(a[11] ^ d1, 18);
      e2 = rotl2(a[23] ^ d3, 5);
      e3 = rotl2(a[34] ^ d4, 7);
      e4 = rotl2(a[47] ^ d7, 28);
      v = e0 ^ (e1 | e2);
      b[31] = v;
      c1 ^= v;
      v = e1 ^ e2 & ~e3;
      b[33] = v;
      c3 ^= v;
      v = e2 ^ e3 & e4;
      b[35] = v;
      c5 ^= v;
      v = e3 ^ (e4 | e0);
      b[37] = v;
      c7 ^= v;
      v = e4 ^ e0 & e1;
      b[39] = v;
      c9 ^= v;
      e0 = rotl2(a[5] ^ d5, 31);
      e1 = rotl2(a[16] ^ d6, 27);
      e2 = rotl2(a[28] ^ d8, 19);
      e3 = rotl2(a[30] ^ d0, 20);
      e4 = rotl2(a[43] ^ d3, 1);
      v = e0 ^ e1 & e2;
      b[41] = v;
      c1 ^= v;
      v = e1 ^ (e2 | ~e3);
      b[43] = v;
      c3 ^= v;
      v = e2 ^ (e3 | e4);
      b[45] = v;
      c5 ^= v;
      v = e3 ^ e4 & e0;
      b[47] = v;
      c7 ^= v;
      v = e4 ^ (e0 | e1);
      b[49] = v;
      c9 ^= v;
    }
  }
}
function unshuffle32(x) {
  let t = (x ^ x >>> 1) & 572662306;
  x ^= t ^ t << 1;
  t = (x ^ x >>> 2) & 202116108;
  x ^= t ^ t << 2;
  t = (x ^ x >>> 4) & 15728880;
  x ^= t ^ t << 4;
  t = (x ^ x >>> 8) & 65280;
  return x ^ t ^ t << 8;
}
function shuffle32(x) {
  let t = (x ^ x >>> 8) & 65280;
  x ^= t ^ t << 8;
  t = (x ^ x >>> 4) & 15728880;
  x ^= t ^ t << 4;
  t = (x ^ x >>> 2) & 202116108;
  x ^= t ^ t << 2;
  t = (x ^ x >>> 1) & 572662306;
  return x ^ t ^ t << 1;
}
function toBI(s, words) {
  for (let i = 0; i < words; i += 2) {
    const lo = unshuffle32(s[i]);
    const hi = unshuffle32(s[i + 1]);
    s[i] = lo & 65535 | hi << 16;
    s[i + 1] = lo >>> 16 | hi & 4294901760;
  }
}
function fromBI(s, words) {
  for (let i = 0; i < words; i += 2) {
    const ev = s[i];
    const od = s[i + 1];
    s[i] = shuffle32(ev & 65535 | od << 16);
    s[i + 1] = shuffle32(ev >>> 16 | od & 4294901760);
  }
}
function flipLC(s) {
  s[2] = ~s[2];
  s[3] = ~s[3];
  s[14] = ~s[14];
  s[15] = ~s[15];
  s[16] = ~s[16];
  s[17] = ~s[17];
  s[28] = ~s[28];
  s[29] = ~s[29];
  s[34] = ~s[34];
  s[35] = ~s[35];
  s[44] = ~s[44];
  s[45] = ~s[45];
}
function wipeScratch() {
  for (let i = 0; i < 50; i++) SHA3_SCRATCH[i] = 0;
}
function keccakP1600(s, rounds) {
  toBI(s, 50);
  flipLC(s);
  keccakP1600BI(s, rounds);
  flipLC(s);
  fromBI(s, 50);
  wipeScratch();
}
var setBytes = Uint8Array.prototype.set;
var checkRounds = (rounds) => {
  anumber5(rounds, "rounds");
  if (rounds < 1 || rounds > 24) throw new Error('"rounds" expected integer 1..24');
};
function keccakP(s, rounds = 24) {
  if (!(s instanceof Uint32Array)) throw new TypeError('"s" expected Uint32Array(50), got type=' + typeof s);
  if (s.length !== 50) throw new RangeError('"s" expected Uint32Array(50), got length=' + s.length);
  checkRounds(rounds);
  keccakP1600(_i32(s), rounds);
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/post-quantum/0.8.0/src/utils.js
var abytesDoc = abytes6;
var randomBytes5 = randomBytes4;
function aobject2(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value) || Object.prototype.toString.call(value) !== "[object Object]") throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
function equalBytes(a, b) {
  a = abytes6(a);
  b = abytes6(b);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
function copyBytes2(bytes) {
  return new Uint8Array(abytes6(bytes));
}
function validateOpts(opts) {
  if (isBytes7(opts)) throw new TypeError('"opts" expected object, got Uint8Array');
  if (ArrayBuffer.isView(opts)) throw new TypeError('"opts" expected object, got ArrayBuffer view');
  aobject2(opts, "opts");
}
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function getOwnOption(opts, key) {
  if (hasOwn(opts, key)) return opts[key];
  if (!(key in opts)) return void 0;
  for (let p = Object.getPrototypeOf(opts); p !== null; p = Object.getPrototypeOf(p)) {
    if (!hasOwn(p, key)) continue;
    if (p === Object.prototype) return void 0;
    throw new TypeError(`"${key}" option must be an own property`);
  }
  return void 0;
}
var VER_OPT_KEYS = /* @__PURE__ */ Object.freeze([
  "context"
]);
var SIG_OPT_KEYS = /* @__PURE__ */ Object.freeze([
  "context",
  "extraEntropy"
]);
function checkOptKeys(opts, allowed) {
  validateOpts(opts);
  for (const k of Object.keys(opts)) {
    if (allowed.includes(k)) continue;
    if (opts[k] === void 0) continue;
    throw new TypeError('unexpected option "' + String(k) + '"; expected one of: ' + allowed.join(", "));
  }
  const normalized = /* @__PURE__ */ Object.create(null);
  for (const k of allowed) {
    const v = getOwnOption(opts, k);
    if (v !== void 0) normalized[k] = v;
  }
  return Object.freeze(normalized);
}
function validateVerOpts(opts, allowed = VER_OPT_KEYS) {
  const normalized = checkOptKeys(opts, allowed);
  if (normalized.context !== void 0) abytes6(normalized.context, void 0, "opts.context");
  return normalized;
}
function validateSigOpts2(opts, allowed = SIG_OPT_KEYS) {
  const normalized = checkOptKeys(opts, allowed);
  if (normalized.context !== void 0) abytes6(normalized.context, void 0, "opts.context");
  if (normalized.extraEntropy !== false && normalized.extraEntropy !== void 0) abytes6(normalized.extraEntropy, void 0, "opts.extraEntropy");
  return normalized;
}
function cleanBytes(...list) {
  for (const t of list) {
    if (Array.isArray(t)) for (const b of t) b.fill(0);
    else t.fill(0);
  }
}
var EMPTY = /* @__PURE__ */ Uint8Array.of();
function getMessage(msg, ctx = EMPTY) {
  abytes6(msg, void 0, "msg");
  abytes6(ctx, void 0, "ctx");
  if (ctx.length > 255) throw new RangeError("context should be 255 bytes or less");
  return concatBytes5(new Uint8Array([
    0,
    ctx.length
  ]), ctx, msg);
}
var oidNistP = /* @__PURE__ */ Uint8Array.from([
  6,
  9,
  96,
  134,
  72,
  1,
  101,
  3,
  4,
  2
]);
var XOF_OID_OUTPUT_LEN = /* @__PURE__ */ (() => ({
  "060960864801650304020b": 32,
  "060960864801650304020c": 64
}))();
function checkHash(hash, requiredStrength = 0) {
  if (typeof hash !== "function" || typeof hash.create !== "function") throw new TypeError('"hash" expected hash function, got type=' + typeof hash);
  ahash2(hash);
  anumber5(requiredStrength, "requiredStrength");
  const oid = hash.oid;
  abytes6(oid, void 0, "hash.oid");
  if (!equalBytes(oid.subarray(0, 10), oidNistP)) throw new Error('"hash.oid" is invalid: expected NIST hash');
  const xofLen = XOF_OID_OUTPUT_LEN[bytesToHex5(oid)];
  if (xofLen !== void 0 && hash.outputLen !== xofLen) {
    throw new Error("Pre-hash XOF output length must be " + xofLen + " bytes for this OID, got: " + hash.outputLen);
  }
  const collisionResistance = hash.outputLen * 8 / 2;
  if (requiredStrength > collisionResistance) {
    throw new Error("Pre-hash security strength too low: " + collisionResistance + ", required: " + requiredStrength);
  }
}
function getMessagePrehash(hash, msg, ctx = EMPTY) {
  checkHash(hash);
  abytes6(msg, void 0, "msg");
  abytes6(ctx, void 0, "ctx");
  if (ctx.length > 255) throw new RangeError("context should be 255 bytes or less");
  const { outputLen, oid } = hash;
  const hashed = abytes6(hash(msg), outputLen, "hash(msg)");
  return concatBytes5(new Uint8Array([
    1,
    ctx.length
  ]), ctx, oid, hashed);
}

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/deps/jsr.io/@noble/post-quantum/0.8.0/src/ml-dsa.js
var INTERNAL_SIG_OPT_KEYS = /* @__PURE__ */ Object.freeze([
  "extraEntropy",
  "externalMu"
]);
var INTERNAL_VER_OPT_KEYS = /* @__PURE__ */ Object.freeze([
  "externalMu"
]);
function validateInternalOpts(opts, allowed) {
  const normalized = checkOptKeys(opts, allowed);
  if (normalized.externalMu !== void 0) abool2(normalized.externalMu, "opts.externalMu");
  return normalized;
}
var N3 = 256;
var Q = 8380417;
var Q_HALF = 4190208;
var ROOT_OF_UNITY = 1753;
var F = 8347681;
var F_S = -32736;
var D = 13;
var T0_BIAS = 4096;
var GAMMA1_17 = 131072;
var GAMMA1_19 = 524288;
var GAMMA2_1 = Math.floor((Q - 1) / 88) | 0;
var GAMMA2_2 = Math.floor((Q - 1) / 32) | 0;
var PARAMS = /* @__PURE__ */ (() => Object.freeze({
  2: Object.freeze({
    K: 4,
    L: 4,
    D,
    GAMMA1: 2 ** 17,
    GAMMA2: GAMMA2_1,
    TAU: 39,
    ETA: 2,
    OMEGA: 80
  }),
  3: Object.freeze({
    K: 6,
    L: 5,
    D,
    GAMMA1: 2 ** 19,
    GAMMA2: GAMMA2_2,
    TAU: 49,
    ETA: 4,
    OMEGA: 55
  }),
  5: Object.freeze({
    K: 8,
    L: 7,
    D,
    GAMMA1: 2 ** 19,
    GAMMA2: GAMMA2_2,
    TAU: 60,
    ETA: 2,
    OMEGA: 75
  })
}))();
var NTT_TABLES = /* @__PURE__ */ (() => {
  const pows = new Int32Array(N3);
  pows[0] = 1;
  for (let i = 1; i < N3; i++) pows[i] = pows[i - 1] * ROOT_OF_UNITY % Q;
  const zetasS = new Int32Array(N3);
  const zetasF = new Float64Array(N3);
  for (let i = 0; i < N3; i++) {
    let brv = 0;
    for (let b = 0, x = i; b < 8; b++, x >>= 1) brv = brv << 1 | x & 1;
    const z = pows[brv];
    const zs = z > Q_HALF ? z - Q : z;
    zetasS[i] = zs;
    zetasF[i] = zs / Q;
  }
  const z1Raw = pows[128];
  const z1fRaw = z1Raw * F % Q;
  const z1fS = z1fRaw > Q_HALF ? z1fRaw - Q : z1fRaw;
  return {
    zetasS,
    zetasF,
    z1fS,
    z1fF: z1fS / Q,
    invQ: 1 / Q,
    fF: F_S / Q
  };
})();
function nttForward(a, off) {
  const { zetasS, zetasF } = NTT_TABLES;
  let k = 0;
  for (let len = 128; len >= 2; len >>= 2) {
    const half = len >> 1, step = len << 1;
    for (let start = 0; start < N3; start += step) {
      const z0 = zetasS[++k], z0F = zetasF[k], k1 = k << 1;
      const z1 = zetasS[k1], z1F = zetasF[k1], z2 = zetasS[k1 + 1], z2F = zetasF[k1 + 1];
      for (let j = off + start, end = off + start + half; j < end; j++) {
        const j1 = j + half, j2 = j + len, j3 = j2 + half;
        const x0 = a[j], x1 = a[j1], x2 = a[j2], x3 = a[j3];
        const t2 = Math.imul(x2, z0) - Math.imul(x2 * z0F | 0, Q) | 0;
        const t3 = Math.imul(x3, z0) - Math.imul(x3 * z0F | 0, Q) | 0;
        const y0 = x0 + t2 | 0, y2 = x0 - t2 | 0, y1 = x1 + t3 | 0, y3 = x1 - t3 | 0;
        const u1 = Math.imul(y1, z1) - Math.imul(y1 * z1F | 0, Q) | 0;
        const u3 = Math.imul(y3, z2) - Math.imul(y3 * z2F | 0, Q) | 0;
        a[j] = y0 + u1 | 0;
        a[j1] = y0 - u1 | 0;
        a[j2] = y2 + u3 | 0;
        a[j3] = y2 - u3 | 0;
      }
    }
    k += N3 / len;
  }
}
function nttInverse(a, off) {
  const { zetasS, zetasF, z1fS, z1fF, fF } = NTT_TABLES;
  for (let len = 1; len < 64; len <<= 2) {
    const dbl = len << 1, step = len << 2;
    for (let start = 0, kp = 128 / len - 1; start < N3; start += step, kp--) {
      const kR = kp << 1, kL = kR + 1;
      const zL2 = zetasS[kL], zLF2 = zetasF[kL], zR2 = zetasS[kR], zRF2 = zetasF[kR];
      const zP = zetasS[kp], zPF = zetasF[kp];
      for (let j = off + start, end = off + start + len; j < end; j++) {
        const j1 = j + len, j2 = j + dbl, j3 = j2 + len;
        const x0 = a[j], x1 = a[j1], x2 = a[j2], x3 = a[j3];
        const y0 = x0 + x1 | 0, d0 = x1 - x0 | 0;
        const y1 = Math.imul(d0, zL2) - Math.imul(d0 * zLF2 | 0, Q) | 0;
        const y2 = x2 + x3 | 0, d1 = x3 - x2 | 0;
        const y3 = Math.imul(d1, zR2) - Math.imul(d1 * zRF2 | 0, Q) | 0;
        a[j] = y0 + y2 | 0;
        const d2 = y2 - y0 | 0;
        a[j2] = Math.imul(d2, zP) - Math.imul(d2 * zPF | 0, Q) | 0;
        a[j1] = y1 + y3 | 0;
        const d3 = y3 - y1 | 0;
        a[j3] = Math.imul(d3, zP) - Math.imul(d3 * zPF | 0, Q) | 0;
      }
    }
  }
  const zL = zetasS[3], zLF = zetasF[3], zR = zetasS[2], zRF = zetasF[2];
  for (let j = off, end = off + 64; j < end; j++) {
    const j1 = j + 64, j2 = j + 128, j3 = j + 192;
    const x0 = a[j], x1 = a[j1], x2 = a[j2], x3 = a[j3];
    const y0 = x0 + x1 | 0, d0 = x1 - x0 | 0;
    const y1 = Math.imul(d0, zL) - Math.imul(d0 * zLF | 0, Q) | 0;
    const y2 = x2 + x3 | 0, d1 = x3 - x2 | 0;
    const y3 = Math.imul(d1, zR) - Math.imul(d1 * zRF | 0, Q) | 0;
    const s0 = y0 + y2 | 0, d2 = y2 - y0 | 0;
    a[j] = Math.imul(s0, F_S) - Math.imul(s0 * fF | 0, Q) | 0;
    a[j2] = Math.imul(d2, z1fS) - Math.imul(d2 * z1fF | 0, Q) | 0;
    const s1 = y1 + y3 | 0, d3 = y3 - y1 | 0;
    a[j1] = Math.imul(s1, F_S) - Math.imul(s1 * fF | 0, Q) | 0;
    a[j3] = Math.imul(d3, z1fS) - Math.imul(d3 * z1fF | 0, Q) | 0;
  }
}
function mulNTTInto(dst, a, aOff, b) {
  const { invQ } = NTT_TABLES;
  for (let i = 0; i < N3; i++) {
    const ai = a[aOff + i];
    const bi = b[i];
    const q = ai * bi * invQ | 0;
    dst[i] = Math.imul(ai, bi) - Math.imul(q, Q) | 0;
  }
}
function polyChknormCentered(p, off, B) {
  let bad = 0;
  for (let i = off; i < off + N3; i++) {
    const v = p[i];
    const m = v >> 31;
    const abs = (v ^ m) - m;
    bad |= B - 1 - abs >> 31;
  }
  return bad !== 0;
}
function polyCenter(p) {
  for (let c = 0; c < N3; c++) {
    let t = p[c];
    t = t + (t >> 31 & Q) | 0;
    p[c] = t - (Q_HALF - t >> 31 & Q) | 0;
  }
}
function power2RoundInto(t1, t0, t, s2, s2Off) {
  for (let c = 0; c < N3; c++) {
    let v = t[c] + s2[s2Off + c] | 0;
    v = v + (v >> 31 & Q) | 0;
    v = v + (v >> 31 & Q) | 0;
    v = v - (Q - 1 - v >> 31 & Q) | 0;
    const r1 = v + 4095 >> D;
    t1[c] = r1;
    t0[c] = v - (r1 << D);
  }
}
function packT1(out, outOff, p) {
  for (let i = 0; i < 64; i++) {
    const j = i << 2, o = outOff + i * 5;
    const t0 = p[j], t1 = p[j + 1], t2 = p[j + 2], t3 = p[j + 3];
    out[o] = t0;
    out[o + 1] = t0 >> 8 | t1 << 2;
    out[o + 2] = t1 >> 6 | t2 << 4;
    out[o + 3] = t2 >> 4 | t3 << 6;
    out[o + 4] = t3 >> 2;
  }
}
function unpackT1(out, src, srcOff) {
  for (let i = 0; i < 64; i++) {
    const j = i << 2, o = srcOff + i * 5;
    const b0 = src[o], b1 = src[o + 1], b2 = src[o + 2], b3 = src[o + 3], b4 = src[o + 4];
    out[j] = b0 | (b1 & 3) << 8;
    out[j + 1] = b1 >> 2 | (b2 & 15) << 6;
    out[j + 2] = b2 >> 4 | (b3 & 63) << 4;
    out[j + 3] = b3 >> 6 | b4 << 2;
  }
}
function packT0(out, outOff, p) {
  for (let i = 0; i < 32; i++) {
    const j = i << 3, o = outOff + i * 13;
    const t0 = T0_BIAS - p[j], t1 = T0_BIAS - p[j + 1], t2 = T0_BIAS - p[j + 2], t3 = T0_BIAS - p[j + 3], t4 = T0_BIAS - p[j + 4], t5 = T0_BIAS - p[j + 5], t6 = T0_BIAS - p[j + 6], t7 = T0_BIAS - p[j + 7];
    out[o] = t0;
    out[o + 1] = t0 >> 8 | t1 << 5;
    out[o + 2] = t1 >> 3;
    out[o + 3] = t1 >> 11 | t2 << 2;
    out[o + 4] = t2 >> 6 | t3 << 7;
    out[o + 5] = t3 >> 1;
    out[o + 6] = t3 >> 9 | t4 << 4;
    out[o + 7] = t4 >> 4;
    out[o + 8] = t4 >> 12 | t5 << 1;
    out[o + 9] = t5 >> 7 | t6 << 6;
    out[o + 10] = t6 >> 2;
    out[o + 11] = t6 >> 10 | t7 << 3;
    out[o + 12] = t7 >> 5;
  }
}
function unpackT0(out, outOff, src, srcOff) {
  for (let i = 0; i < 32; i++) {
    const j = outOff + (i << 3), o = srcOff + i * 13;
    const b0 = src[o], b1 = src[o + 1], b2 = src[o + 2], b3 = src[o + 3], b4 = src[o + 4], b5 = src[o + 5], b6 = src[o + 6], b7 = src[o + 7], b8 = src[o + 8], b9 = src[o + 9], b10 = src[o + 10], b11 = src[o + 11], b12 = src[o + 12];
    out[j] = T0_BIAS - (b0 | (b1 & 31) << 8);
    out[j + 1] = T0_BIAS - (b1 >> 5 | b2 << 3 | (b3 & 3) << 11);
    out[j + 2] = T0_BIAS - (b3 >> 2 | (b4 & 127) << 6);
    out[j + 3] = T0_BIAS - (b4 >> 7 | b5 << 1 | (b6 & 15) << 9);
    out[j + 4] = T0_BIAS - (b6 >> 4 | b7 << 4 | (b8 & 1) << 12);
    out[j + 5] = T0_BIAS - (b8 >> 1 | (b9 & 63) << 7);
    out[j + 6] = T0_BIAS - (b9 >> 6 | b10 << 2 | (b11 & 7) << 10);
    out[j + 7] = T0_BIAS - (b11 >> 3 | b12 << 5);
  }
}
function packEta2(out, outOff, p, pOff) {
  for (let i = 0; i < 32; i++) {
    const j = pOff + (i << 3), o = outOff + i * 3;
    const t0 = 2 - p[j], t1 = 2 - p[j + 1], t2 = 2 - p[j + 2], t3 = 2 - p[j + 3], t4 = 2 - p[j + 4], t5 = 2 - p[j + 5], t6 = 2 - p[j + 6], t7 = 2 - p[j + 7];
    out[o] = t0 | t1 << 3 | t2 << 6;
    out[o + 1] = t2 >> 2 | t3 << 1 | t4 << 4 | t5 << 7;
    out[o + 2] = t5 >> 1 | t6 << 2 | t7 << 5;
  }
}
function unpackEta2(out, outOff, src, srcOff) {
  for (let i = 0; i < 32; i++) {
    const j = outOff + (i << 3), o = srcOff + i * 3;
    const b0 = src[o], b1 = src[o + 1], b2 = src[o + 2];
    const t0 = b0 & 7, t1 = b0 >> 3 & 7, t2 = b0 >> 6 | (b1 & 1) << 2, t3 = b1 >> 1 & 7, t4 = b1 >> 4 & 7, t5 = b1 >> 7 | (b2 & 3) << 1, t6 = b2 >> 2 & 7, t7 = b2 >> 5;
    if ((t0 | t1 | t2 | t3 | t4 | t5 | t6 | t7) > 4 && (t0 > 4 || t1 > 4 || t2 > 4 || t3 > 4 || t4 > 4 || t5 > 4 || t6 > 4 || t7 > 4)) throw new Error("malformed key s1/s2 outside of ETA range [-2, 2]");
    out[j] = 2 - t0;
    out[j + 1] = 2 - t1;
    out[j + 2] = 2 - t2;
    out[j + 3] = 2 - t3;
    out[j + 4] = 2 - t4;
    out[j + 5] = 2 - t5;
    out[j + 6] = 2 - t6;
    out[j + 7] = 2 - t7;
  }
}
function packEta4(out, outOff, p, pOff) {
  for (let i = 0; i < 128; i++) {
    const j = pOff + (i << 1), o = outOff + i;
    const t0 = 4 - p[j], t1 = 4 - p[j + 1];
    out[o] = t0 | t1 << 4;
  }
}
function unpackEta4(out, outOff, src, srcOff) {
  for (let i = 0; i < 128; i++) {
    const j = outOff + (i << 1), o = srcOff + i;
    const b0 = src[o];
    const t0 = b0 & 15, t1 = b0 >> 4;
    if (t0 > 8 || t1 > 8) throw new Error("malformed key s1/s2 outside of ETA range [-4, 4]");
    out[j] = 4 - t0;
    out[j + 1] = 4 - t1;
  }
}
function packZ18(out, outOff, p, pOff) {
  for (let i = 0; i < 64; i++) {
    const j = pOff + (i << 2), o = outOff + i * 9;
    const t0 = GAMMA1_17 - p[j], t1 = GAMMA1_17 - p[j + 1], t2 = GAMMA1_17 - p[j + 2], t3 = GAMMA1_17 - p[j + 3];
    out[o] = t0;
    out[o + 1] = t0 >> 8;
    out[o + 2] = t0 >> 16 | t1 << 2;
    out[o + 3] = t1 >> 6;
    out[o + 4] = t1 >> 14 | t2 << 4;
    out[o + 5] = t2 >> 4;
    out[o + 6] = t2 >> 12 | t3 << 6;
    out[o + 7] = t3 >> 2;
    out[o + 8] = t3 >> 10;
  }
}
function unpackZ18(out, outOff, src, srcOff) {
  for (let i = 0; i < 64; i++) {
    const j = outOff + (i << 2), o = srcOff + i * 9;
    const b0 = src[o], b1 = src[o + 1], b2 = src[o + 2], b3 = src[o + 3], b4 = src[o + 4], b5 = src[o + 5], b6 = src[o + 6], b7 = src[o + 7], b8 = src[o + 8];
    out[j] = GAMMA1_17 - (b0 | b1 << 8 | (b2 & 3) << 16);
    out[j + 1] = GAMMA1_17 - (b2 >> 2 | b3 << 6 | (b4 & 15) << 14);
    out[j + 2] = GAMMA1_17 - (b4 >> 4 | b5 << 4 | (b6 & 63) << 12);
    out[j + 3] = GAMMA1_17 - (b6 >> 6 | b7 << 2 | b8 << 10);
  }
}
function packZ20(out, outOff, p, pOff) {
  for (let i = 0; i < 128; i++) {
    const j = pOff + (i << 1), o = outOff + i * 5;
    const t0 = GAMMA1_19 - p[j], t1 = GAMMA1_19 - p[j + 1];
    out[o] = t0;
    out[o + 1] = t0 >> 8;
    out[o + 2] = t0 >> 16 | t1 << 4;
    out[o + 3] = t1 >> 4;
    out[o + 4] = t1 >> 12;
  }
}
function unpackZ20(out, outOff, src, srcOff) {
  for (let i = 0; i < 128; i++) {
    const j = outOff + (i << 1), o = srcOff + i * 5;
    const b0 = src[o], b1 = src[o + 1], b2 = src[o + 2], b3 = src[o + 3], b4 = src[o + 4];
    out[j] = GAMMA1_19 - (b0 | b1 << 8 | (b2 & 15) << 16);
    out[j + 1] = GAMMA1_19 - (b2 >> 4 | b3 << 4 | b4 << 12);
  }
}
function newSponge() {
  const buf = new ArrayBuffer(200);
  return {
    st: new Uint8Array(buf),
    st32: new Uint32Array(buf)
  };
}
function permute(st32) {
  swap32IfBE(st32);
  keccakP(st32);
  swap32IfBE(st32);
}
function shake256Absorb(sp, in1, in2, in3) {
  const { st, st32 } = sp;
  st32.fill(0);
  let pos = 0;
  const absorb = (buf) => {
    const len = buf.length;
    let i = 0;
    if (pos === 0 && (buf.byteOffset & 3) === 0 && len >= 136) {
      const b32 = new Uint32Array(buf.buffer, buf.byteOffset, len >> 2);
      let w = 0;
      while (len - i >= 136) {
        for (let k = 0; k < 34; k++) st32[k] ^= b32[w + k];
        permute(st32);
        w += 34;
        i += 136;
      }
    }
    while (i < len) {
      st[pos++] ^= buf[i++];
      if (pos === 136) {
        permute(st32);
        pos = 0;
      }
    }
  };
  absorb(in1);
  if (in2) absorb(in2);
  if (in3) absorb(in3);
  st[pos] ^= 31;
  st[135] ^= 128;
  permute(st32);
}
function shake256Fixed(sp, in1, in2, in3, out) {
  shake256Absorb(sp, in1, in2, in3);
  const { st, st32 } = sp;
  let pos = 0;
  const len = out.length;
  while (pos < len) {
    if (pos > 0) permute(st32);
    const take = Math.min(136, len - pos);
    out.set(st.subarray(0, take), pos);
    pos += take;
  }
}
function expandPolyA(sp, rho, j, i, out, outOff) {
  const { st, st32 } = sp;
  st32.fill(0);
  st.set(rho, 0);
  st[32] = j;
  st[33] = i;
  st[34] = 31;
  st[167] = 128;
  let cnt = 0;
  while (cnt < N3) {
    permute(st32);
    for (let p = 0; p < 168 && cnt < N3; p += 3) {
      const t = (st[p] | st[p + 1] << 8 | st[p + 2] << 16) & 8388607;
      if (t < Q) out[outOff + cnt++] = t;
    }
  }
}
function expandPolyAMAC(sp, rho, j, i, acc, sHat, sOff) {
  const { st, st32 } = sp;
  st32.fill(0);
  st.set(rho, 0);
  st[32] = j;
  st[33] = i;
  st[34] = 31;
  st[167] = 128;
  let cnt = 0;
  while (cnt < N3) {
    permute(st32);
    for (let p = 0; p < 168 && cnt < N3; p += 3) {
      const t = (st[p] | st[p + 1] << 8 | st[p + 2] << 16) & 8388607;
      if (t < Q) {
        acc[cnt] += t * sHat[sOff + cnt];
        cnt++;
      }
    }
  }
}
function expandEta(sp, rhoPrime, nonce, eta, out, outOff) {
  const { st, st32 } = sp;
  st32.fill(0);
  st.set(rhoPrime, 0);
  st[64] = nonce & 255;
  st[65] = nonce >> 8 & 255;
  st[66] = 31;
  st[135] = 128;
  let cnt = 0;
  if (eta === 2) {
    while (cnt < N3) {
      permute(st32);
      for (let p = 0; p < 136 && cnt < N3; p++) {
        const b = st[p];
        const t0 = b & 15;
        const t1 = b >> 4;
        if (t0 < 15) out[outOff + cnt++] = 2 - (t0 - (205 * t0 >> 10) * 5);
        if (t1 < 15 && cnt < N3) out[outOff + cnt++] = 2 - (t1 - (205 * t1 >> 10) * 5);
      }
    }
  } else {
    while (cnt < N3) {
      permute(st32);
      for (let p = 0; p < 136 && cnt < N3; p++) {
        const b = st[p];
        const t0 = b & 15;
        const t1 = b >> 4;
        if (t0 < 9) out[outOff + cnt++] = 4 - t0;
        if (t1 < 9 && cnt < N3) out[outOff + cnt++] = 4 - t1;
      }
    }
  }
}
function sampleInBall(sp, seed, tau, out) {
  out.fill(0);
  shake256Absorb(sp, seed, null, null);
  const { st, st32 } = sp;
  let signsLo = (st[0] | st[1] << 8 | st[2] << 16 | st[3] << 24) >>> 0;
  let signsHi = (st[4] | st[5] << 8 | st[6] << 16 | st[7] << 24) >>> 0;
  let pos = 8;
  const start = N3 - tau;
  for (let i = start; i < N3; i++) {
    let b;
    do {
      if (pos >= 136) {
        permute(st32);
        pos = 0;
      }
      b = st[pos++];
    } while (b > i);
    out[i] = out[b];
    const bit = i - start < 32 ? signsLo & 1 : signsHi & 1;
    if (i - start < 32) signsLo >>>= 1;
    else signsHi >>>= 1;
    out[b] = 1 - (bit << 1);
  }
}
function getRounding(GAMMA2) {
  const isGamma2_2 = GAMMA2 === GAMMA2_2;
  const ALPHA = 2 * GAMMA2;
  const highBitsAndPackW1 = (w, wOff, w1, w1Out, w1PackOff) => {
    if (isGamma2_2) {
      for (let c = 0; c < N3; c += 2) {
        let v0 = w[wOff + c];
        v0 = v0 + (v0 >> 31 & Q) | 0;
        v0 = v0 - (Q - 1 - v0 >> 31 & Q) | 0;
        w[wOff + c] = v0;
        const h0 = Math.imul(v0 + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        w1[wOff + c] = h0;
        let v1 = w[wOff + c + 1];
        v1 = v1 + (v1 >> 31 & Q) | 0;
        v1 = v1 - (Q - 1 - v1 >> 31 & Q) | 0;
        w[wOff + c + 1] = v1;
        const h1 = Math.imul(v1 + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        w1[wOff + c + 1] = h1;
        w1Out[w1PackOff++] = h0 | h1 << 4;
      }
    } else {
      for (let c = 0; c < N3; c += 4) {
        let v0 = w[wOff + c];
        v0 = v0 + (v0 >> 31 & Q) | 0;
        v0 = v0 - (Q - 1 - v0 >> 31 & Q) | 0;
        w[wOff + c] = v0;
        let h0 = Math.imul(v0 + 127 >> 7, 11275) + (1 << 23) >> 24;
        h0 ^= 43 - h0 >> 31 & h0;
        w1[wOff + c] = h0;
        let v1 = w[wOff + c + 1];
        v1 = v1 + (v1 >> 31 & Q) | 0;
        v1 = v1 - (Q - 1 - v1 >> 31 & Q) | 0;
        w[wOff + c + 1] = v1;
        let h1 = Math.imul(v1 + 127 >> 7, 11275) + (1 << 23) >> 24;
        h1 ^= 43 - h1 >> 31 & h1;
        w1[wOff + c + 1] = h1;
        let v2 = w[wOff + c + 2];
        v2 = v2 + (v2 >> 31 & Q) | 0;
        v2 = v2 - (Q - 1 - v2 >> 31 & Q) | 0;
        w[wOff + c + 2] = v2;
        let h2 = Math.imul(v2 + 127 >> 7, 11275) + (1 << 23) >> 24;
        h2 ^= 43 - h2 >> 31 & h2;
        w1[wOff + c + 2] = h2;
        let v3 = w[wOff + c + 3];
        v3 = v3 + (v3 >> 31 & Q) | 0;
        v3 = v3 - (Q - 1 - v3 >> 31 & Q) | 0;
        w[wOff + c + 3] = v3;
        let h3 = Math.imul(v3 + 127 >> 7, 11275) + (1 << 23) >> 24;
        h3 ^= 43 - h3 >> 31 & h3;
        w1[wOff + c + 3] = h3;
        w1Out[w1PackOff++] = h0 | h1 << 6;
        w1Out[w1PackOff++] = h1 >> 2 | h2 << 4;
        w1Out[w1PackOff++] = h2 >> 4 | h3 << 2;
      }
    }
  };
  const lowBitsSub = (r0All, rOff, w, cs2) => {
    if (isGamma2_2) {
      for (let c = 0; c < N3; c++) {
        let t = cs2[c];
        t = t + (t >> 31 & Q) | 0;
        t = t - (Q_HALF - t >> 31 & Q) | 0;
        let v = w[rOff + c] - t | 0;
        v = v + (v >> 31 & Q) | 0;
        v = v - (Q - 1 - v >> 31 & Q) | 0;
        const a1 = Math.imul(v + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        let a0 = v - Math.imul(a1, ALPHA) | 0;
        a0 = a0 - (Q_HALF - a0 >> 31 & Q) | 0;
        r0All[rOff + c] = a0;
      }
    } else {
      for (let c = 0; c < N3; c++) {
        let t = cs2[c];
        t = t + (t >> 31 & Q) | 0;
        t = t - (Q_HALF - t >> 31 & Q) | 0;
        let v = w[rOff + c] - t | 0;
        v = v + (v >> 31 & Q) | 0;
        v = v - (Q - 1 - v >> 31 & Q) | 0;
        let a1 = Math.imul(v + 127 >> 7, 11275) + (1 << 23) >> 24;
        a1 ^= 43 - a1 >> 31 & a1;
        let a0 = v - Math.imul(a1, ALPHA) | 0;
        a0 = a0 - (Q_HALF - a0 >> 31 & Q) | 0;
        r0All[rOff + c] = a0;
      }
    }
  };
  const useHintAndPackW1 = (wApprox, hRow, w1Out, w1PackOff) => {
    if (isGamma2_2) {
      for (let c = 0; c < N3; c += 2) {
        let v0 = wApprox[c];
        v0 = v0 + (v0 >> 31 & Q) | 0;
        v0 = v0 - (Q - 1 - v0 >> 31 & Q) | 0;
        let a10 = Math.imul(v0 + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (hRow[c]) {
          let a00 = v0 - Math.imul(a10, ALPHA) | 0;
          a00 = a00 - (Q_HALF - a00 >> 31 & Q) | 0;
          a10 = a00 > 0 ? a10 + 1 & 15 : a10 - 1 & 15;
        }
        let v1 = wApprox[c + 1];
        v1 = v1 + (v1 >> 31 & Q) | 0;
        v1 = v1 - (Q - 1 - v1 >> 31 & Q) | 0;
        let a11 = Math.imul(v1 + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (hRow[c + 1]) {
          let a01 = v1 - Math.imul(a11, ALPHA) | 0;
          a01 = a01 - (Q_HALF - a01 >> 31 & Q) | 0;
          a11 = a01 > 0 ? a11 + 1 & 15 : a11 - 1 & 15;
        }
        w1Out[w1PackOff++] = a10 | a11 << 4;
      }
    } else {
      const useOne = (idx) => {
        let v = wApprox[idx];
        v = v + (v >> 31 & Q) | 0;
        v = v - (Q - 1 - v >> 31 & Q) | 0;
        let a1 = Math.imul(v + 127 >> 7, 11275) + (1 << 23) >> 24;
        a1 ^= 43 - a1 >> 31 & a1;
        if (hRow[idx]) {
          let a0 = v - Math.imul(a1, ALPHA) | 0;
          a0 = a0 - (Q_HALF - a0 >> 31 & Q) | 0;
          a1 = a0 > 0 ? a1 === 43 ? 0 : a1 + 1 : a1 === 0 ? 43 : a1 - 1;
        }
        return a1;
      };
      for (let c = 0; c < N3; c += 4) {
        const a0 = useOne(c);
        const a1 = useOne(c + 1);
        const a2 = useOne(c + 2);
        const a3 = useOne(c + 3);
        w1Out[w1PackOff++] = a0 | a1 << 6;
        w1Out[w1PackOff++] = a1 >> 2 | a2 << 4;
        w1Out[w1PackOff++] = a2 >> 4 | a3 << 2;
      }
    }
  };
  return {
    highBitsAndPackW1,
    lowBitsSub,
    useHintAndPackW1
  };
}
function getDilithium(opts_) {
  const opts = opts_;
  const { K, L: L3, GAMMA1, GAMMA2, TAU, ETA, OMEGA } = opts;
  const { CRH_BYTES, TR_BYTES, C_TILDE_BYTES, securityLevel } = opts;
  if (![
    2,
    4
  ].includes(ETA)) throw new Error("Wrong ETA");
  if (![
    GAMMA1_17,
    GAMMA1_19
  ].includes(GAMMA1)) throw new Error("Wrong GAMMA1");
  if (![
    GAMMA2_1,
    GAMMA2_2
  ].includes(GAMMA2)) throw new Error("Wrong GAMMA2");
  const BETA = TAU * ETA;
  const isGamma2_2 = GAMMA2 === GAMMA2_2;
  const INV_Q = 1 / Q;
  const { highBitsAndPackW1, lowBitsSub, useHintAndPackW1 } = getRounding(GAMMA2);
  const ETA_POLY_BYTES = ETA === 2 ? 96 : 128;
  const Z_POLY_BYTES = GAMMA1 === GAMMA1_17 ? 576 : 640;
  const W1_POLY_BYTES = isGamma2_2 ? 128 : 192;
  const PK_LEN = 32 + K * 320;
  const SK_LEN = 32 + 32 + TR_BYTES + (L3 + K) * ETA_POLY_BYTES + K * 416;
  const SIG_LEN = C_TILDE_BYTES + L3 * Z_POLY_BYTES + OMEGA + K;
  const packEta = ETA === 2 ? packEta2 : packEta4;
  const unpackEta = ETA === 2 ? unpackEta2 : unpackEta4;
  const packZ = GAMMA1 === GAMMA1_17 ? packZ18 : packZ20;
  const unpackZ = GAMMA1 === GAMMA1_17 ? unpackZ18 : unpackZ20;
  const matRowMul = (w, wOff, A, aRow, z) => {
    const a0 = aRow;
    const a1 = aRow + 256;
    const a2 = aRow + 512;
    const a3 = aRow + 768;
    if (L3 === 7) {
      const a4 = aRow + 1024;
      const a5 = aRow + 1280;
      const a6 = aRow + 1536;
      for (let c = 0; c < N3; c++) {
        const sum = A[a0 + c] * z[c] + A[a1 + c] * z[256 + c] + A[a2 + c] * z[512 + c] + A[a3 + c] * z[768 + c] + A[a4 + c] * z[1024 + c] + A[a5 + c] * z[1280 + c] + A[a6 + c] * z[1536 + c];
        w[wOff + c] = sum - (sum * INV_Q | 0) * Q | 0;
      }
    } else if (L3 === 5) {
      const a4 = aRow + 1024;
      for (let c = 0; c < N3; c++) {
        const sum = A[a0 + c] * z[c] + A[a1 + c] * z[256 + c] + A[a2 + c] * z[512 + c] + A[a3 + c] * z[768 + c] + A[a4 + c] * z[1024 + c];
        w[wOff + c] = sum - (sum * INV_Q | 0) * Q | 0;
      }
    } else {
      for (let c = 0; c < N3; c++) {
        const sum = A[a0 + c] * z[c] + A[a1 + c] * z[256 + c] + A[a2 + c] * z[512 + c] + A[a3 + c] * z[768 + c];
        w[wOff + c] = sum - (sum * INV_Q | 0) * Q | 0;
      }
    }
  };
  const expandMask = (sp, rhoPrime, kappa, maskBuf, out, outOff) => {
    const { st, st32 } = sp;
    st32.fill(0);
    st.set(rhoPrime, 0);
    st[64] = kappa & 255;
    st[65] = kappa >> 8 & 255;
    st[66] = 31;
    st[135] = 128;
    let off = 0;
    for (let b = 0; b < 4; b++) {
      permute(st32);
      maskBuf.set(st.subarray(0, 136), off);
      off += 136;
    }
    permute(st32);
    maskBuf.set(st.subarray(0, Z_POLY_BYTES - 544), off);
    unpackZ(out, outOff, maskBuf, 0);
  };
  const signRandBytes = 32;
  const internal = Object.freeze({
    info: Object.freeze({
      type: "internal-ml-dsa"
    }),
    lengths: Object.freeze({
      secretKey: SK_LEN,
      publicKey: PK_LEN,
      seed: 32,
      signature: SIG_LEN,
      signRand: signRandBytes
    }),
    keygen: (seed) => {
      const seedDst = new Uint8Array(32 + 2);
      const randSeed = seed === void 0;
      if (randSeed) seed = randomBytes5(32);
      abytesDoc(seed, 32, "seed");
      seedDst.set(seed);
      if (randSeed) cleanBytes(seed);
      seedDst[32] = K;
      seedDst[33] = L3;
      const sp = newSponge();
      const seedExpanded = new Uint8Array(128);
      const s1 = new Int32Array(L3 * N3);
      const s2 = new Int32Array(K * N3);
      const s1Hat = new Int32Array(L3 * N3);
      const acc = new Float64Array(N3);
      const t = new Int32Array(N3);
      const t0 = new Int32Array(N3);
      const t1 = new Int32Array(N3);
      try {
        shake256Fixed(sp, seedDst, null, null, seedExpanded);
        const rho = seedExpanded.subarray(0, 32);
        const rhoPrime = seedExpanded.subarray(32, 96);
        const K_ = seedExpanded.subarray(96, 128);
        for (let i = 0; i < L3; i++) expandEta(sp, rhoPrime, i, ETA, s1, i * N3);
        for (let i = 0; i < K; i++) expandEta(sp, rhoPrime, L3 + i, ETA, s2, i * N3);
        s1Hat.set(s1);
        for (let i = 0; i < L3; i++) nttForward(s1Hat, i * N3);
        const publicKey = new Uint8Array(PK_LEN);
        publicKey.set(rho, 0);
        const secretKey = new Uint8Array(SK_LEN);
        secretKey.set(rho, 0);
        secretKey.set(K_, 32);
        let skOff = 64 + TR_BYTES;
        for (let i = 0; i < L3; i++, skOff += ETA_POLY_BYTES) packEta(secretKey, skOff, s1, i * N3);
        for (let i = 0; i < K; i++, skOff += ETA_POLY_BYTES) packEta(secretKey, skOff, s2, i * N3);
        for (let i = 0, pkOff = 32; i < K; i++, pkOff += 320, skOff += 416) {
          acc.fill(0);
          for (let j = 0; j < L3; j++) expandPolyAMAC(sp, rho, j, i, acc, s1Hat, j * N3);
          for (let c = 0; c < N3; c++) {
            const s = acc[c];
            t[c] = s - (s * INV_Q | 0) * Q | 0;
          }
          nttInverse(t, 0);
          power2RoundInto(t1, t0, t, s2, i * N3);
          packT1(publicKey, pkOff, t1);
          packT0(secretKey, skOff, t0);
        }
        shake256Fixed(sp, publicKey, null, null, secretKey.subarray(64, 64 + TR_BYTES));
        return {
          publicKey,
          secretKey
        };
      } finally {
        cleanBytes(sp.st, seedDst, seedExpanded, s1, s2, s1Hat, t, t0, t1);
        acc.fill(0);
      }
    },
    getPublicKey: (secretKey) => {
      abytesDoc(secretKey, SK_LEN, "secretKey");
      const rho = secretKey.subarray(0, 32);
      const sp = newSponge();
      const s1Hat = new Int32Array(L3 * N3);
      const s2 = new Int32Array(K * N3);
      const acc = new Float64Array(N3);
      const tmp = new Int32Array(N3);
      const t1 = new Int32Array(N3);
      try {
        let off = 64 + TR_BYTES;
        for (let i = 0; i < L3; i++, off += ETA_POLY_BYTES) {
          unpackEta(s1Hat, i * N3, secretKey, off);
          nttForward(s1Hat, i * N3);
        }
        for (let i = 0; i < K; i++, off += ETA_POLY_BYTES) {
          unpackEta(s2, i * N3, secretKey, off);
        }
        const publicKey = new Uint8Array(PK_LEN);
        publicKey.set(rho, 0);
        for (let i = 0, pkOff = 32; i < K; i++, pkOff += 320) {
          acc.fill(0);
          for (let j = 0; j < L3; j++) expandPolyAMAC(sp, rho, j, i, acc, s1Hat, j * N3);
          for (let c = 0; c < N3; c++) {
            const s = acc[c];
            tmp[c] = s - (s * INV_Q | 0) * Q | 0;
          }
          nttInverse(tmp, 0);
          power2RoundInto(t1, tmp, tmp, s2, i * N3);
          packT1(publicKey, pkOff, t1);
        }
        return publicKey;
      } finally {
        cleanBytes(sp.st, s1Hat, s2, tmp, t1);
        acc.fill(0);
      }
    },
    // NOTE: random is optional.
    sign: (msg, secretKey, opts2 = {}) => {
      opts2 = validateSigOpts2(opts2, INTERNAL_SIG_OPT_KEYS);
      opts2 = validateInternalOpts(opts2, INTERNAL_SIG_OPT_KEYS);
      const { extraEntropy: random, externalMu = false } = opts2;
      if (externalMu) abytesDoc(msg, CRH_BYTES, "mu");
      else abytesDoc(msg, void 0, "msg");
      const ownRnd = random === false || random === void 0;
      const rnd = random === false ? new Uint8Array(32) : random === void 0 ? randomBytes5(signRandBytes) : random;
      abytesDoc(rnd, 32, "extraEntropy");
      const s1Hat = new Int32Array(L3 * N3);
      const s2Hat = new Int32Array(K * N3);
      const t0Hat = new Int32Array(K * N3);
      try {
        abytesDoc(secretKey, SK_LEN, "secretKey");
        let off = 64 + TR_BYTES;
        for (let i = 0; i < L3; i++, off += ETA_POLY_BYTES) {
          unpackEta(s1Hat, i * N3, secretKey, off);
          nttForward(s1Hat, i * N3);
        }
        for (let i = 0; i < K; i++, off += ETA_POLY_BYTES) {
          unpackEta(s2Hat, i * N3, secretKey, off);
          nttForward(s2Hat, i * N3);
        }
        for (let i = 0; i < K; i++, off += 416) {
          unpackT0(t0Hat, i * N3, secretKey, off);
          nttForward(t0Hat, i * N3);
        }
      } catch (error) {
        cleanBytes(s1Hat, s2Hat, t0Hat);
        if (ownRnd) cleanBytes(rnd);
        throw error;
      }
      const rho = secretKey.subarray(0, 32);
      const _K = secretKey.subarray(32, 64);
      const tr = secretKey.subarray(64, 64 + TR_BYTES);
      const sp = newSponge();
      const A = new Int32Array(K * L3 * N3);
      const mu = externalMu ? msg : new Uint8Array(CRH_BYTES);
      const rhoprime = new Uint8Array(CRH_BYTES);
      const maskBuf = new Uint8Array(Z_POLY_BYTES);
      const y = new Int32Array(L3 * N3);
      const zNtt = new Int32Array(L3 * N3);
      const w = new Int32Array(K * N3);
      const w1 = new Uint8Array(K * N3);
      const cTildeIn = new Uint8Array(CRH_BYTES + K * W1_POLY_BYTES);
      const cTilde = new Uint8Array(C_TILDE_BYTES);
      const cHat = new Int32Array(N3);
      const zOut = new Int32Array(L3 * N3);
      const tmp = new Int32Array(N3);
      const r0All = new Int32Array(K * N3);
      const hintBuf = new Uint8Array(OMEGA + K);
      try {
        for (let i = 0; i < K; i++) {
          for (let j = 0; j < L3; j++) expandPolyA(sp, rho, j, i, A, (i * L3 + j) * N3);
        }
        if (!externalMu) shake256Fixed(sp, tr, msg, null, mu);
        shake256Fixed(sp, _K, rnd, mu, rhoprime);
        if (ownRnd) cleanBytes(rnd);
        cTildeIn.set(mu, 0);
        main_loop: for (let kappa = 0; ; ) {
          for (let i = 0; i < L3; i++, kappa++) {
            expandMask(sp, rhoprime, kappa, maskBuf, y, i * N3);
          }
          zNtt.set(y);
          for (let i = 0; i < L3; i++) nttForward(zNtt, i * N3);
          for (let i = 0, w1PackOff = CRH_BYTES; i < K; i++, w1PackOff += W1_POLY_BYTES) {
            const wOff = i * N3;
            matRowMul(w, wOff, A, i * L3 * N3, zNtt);
            nttInverse(w, wOff);
            highBitsAndPackW1(w, wOff, w1, cTildeIn, w1PackOff);
          }
          shake256Fixed(sp, cTildeIn, null, null, cTilde);
          sampleInBall(sp, cTilde, TAU, cHat);
          nttForward(cHat, 0);
          for (let i = 0; i < L3; i++) {
            const zOff = i * N3;
            mulNTTInto(tmp, s1Hat, zOff, cHat);
            nttInverse(tmp, 0);
            polyCenter(tmp);
            for (let c = 0; c < N3; c++) zOut[zOff + c] = tmp[c] + y[zOff + c] | 0;
            if (polyChknormCentered(zOut, zOff, GAMMA1 - BETA)) continue main_loop;
          }
          for (let i = 0; i < K; i++) {
            const rOff = i * N3;
            mulNTTInto(tmp, s2Hat, rOff, cHat);
            nttInverse(tmp, 0);
            lowBitsSub(r0All, rOff, w, tmp);
            if (polyChknormCentered(r0All, rOff, GAMMA2 - BETA)) continue main_loop;
          }
          let cnt = 0;
          hintBuf.fill(0);
          for (let i = 0; i < K; i++) {
            const hOff = i * N3;
            mulNTTInto(tmp, t0Hat, hOff, cHat);
            nttInverse(tmp, 0);
            polyCenter(tmp);
            if (polyChknormCentered(tmp, 0, GAMMA2)) continue main_loop;
            for (let c = 0; c < N3; c++) {
              const zSigned = r0All[hOff + c] + tmp[c] | 0;
              if (zSigned > GAMMA2 || zSigned < -GAMMA2 || zSigned === -GAMMA2 && w1[hOff + c] !== 0) {
                if (cnt >= OMEGA) continue main_loop;
                hintBuf[cnt++] = c;
              }
            }
            hintBuf[OMEGA + i] = cnt;
          }
          const res = new Uint8Array(SIG_LEN);
          res.set(cTilde, 0);
          let sigOff = C_TILDE_BYTES;
          for (let i = 0; i < L3; i++, sigOff += Z_POLY_BYTES) packZ(res, sigOff, zOut, i * N3);
          res.set(hintBuf, sigOff);
          return res;
        }
      } finally {
        cleanBytes(sp.st, A, s1Hat, s2Hat, t0Hat, rhoprime, maskBuf, y, zNtt, w, w1, cTildeIn, cTilde, cHat, zOut, tmp, r0All, hintBuf);
        if (ownRnd) cleanBytes(rnd);
        if (!externalMu) cleanBytes(mu);
      }
    },
    verify: (sig, msg, publicKey, opts2 = {}) => {
      opts2 = validateInternalOpts(opts2, INTERNAL_VER_OPT_KEYS);
      const { externalMu = false } = opts2;
      if (externalMu) abytesDoc(msg, CRH_BYTES, "mu");
      else abytesDoc(msg, void 0, "msg");
      abytesDoc(publicKey, PK_LEN, "publicKey");
      abytesDoc(sig, SIG_LEN, "signature");
      const sigCopy = copyBytes2(sig);
      const cTilde = sigCopy.subarray(0, C_TILDE_BYTES);
      const hintOff = C_TILDE_BYTES + L3 * Z_POLY_BYTES;
      let prevK = 0;
      for (let i = 0; i < K; i++) {
        const ki = sigCopy[hintOff + OMEGA + i];
        if (ki < prevK || ki > OMEGA) return false;
        for (let j = prevK + 1; j < ki; j++) {
          if (sigCopy[hintOff + j] <= sigCopy[hintOff + j - 1]) return false;
        }
        prevK = ki;
      }
      for (let j = prevK; j < OMEGA; j++) if (sigCopy[hintOff + j] !== 0) return false;
      const z = new Int32Array(L3 * N3);
      for (let i = 0; i < L3; i++) {
        unpackZ(z, i * N3, sigCopy, C_TILDE_BYTES + i * Z_POLY_BYTES);
        if (polyChknormCentered(z, i * N3, GAMMA1 - BETA)) return false;
        nttForward(z, i * N3);
      }
      const sp = newSponge();
      const rho = publicKey.subarray(0, 32);
      const tr = new Uint8Array(TR_BYTES);
      shake256Fixed(sp, publicKey, null, null, tr);
      const mu = externalMu ? msg : new Uint8Array(CRH_BYTES);
      if (!externalMu) shake256Fixed(sp, tr, msg, null, mu);
      const cHat = new Int32Array(N3);
      sampleInBall(sp, cTilde, TAU, cHat);
      nttForward(cHat, 0);
      const c2In = new Uint8Array(CRH_BYTES + K * W1_POLY_BYTES);
      c2In.set(mu, 0);
      const acc = new Float64Array(N3);
      const wApprox = new Int32Array(N3);
      const t1Poly = new Int32Array(N3);
      const hRow = new Uint8Array(N3);
      for (let i = 0, hStart = 0, w1PackOff = CRH_BYTES; i < K; i++, w1PackOff += W1_POLY_BYTES) {
        unpackT1(t1Poly, publicKey, 32 + i * 320);
        for (let c = 0; c < N3; c++) t1Poly[c] <<= D;
        nttForward(t1Poly, 0);
        acc.fill(0);
        for (let j = 0; j < L3; j++) expandPolyAMAC(sp, rho, j, i, acc, z, j * N3);
        for (let c = 0; c < N3; c++) {
          const ti = t1Poly[c];
          const ci = cHat[c];
          const ct = Math.imul(ti, ci) - Math.imul(ti * ci * INV_Q | 0, Q) | 0;
          const sum = acc[c] - ct;
          wApprox[c] = sum - (sum * INV_Q | 0) * Q | 0;
        }
        nttInverse(wApprox, 0);
        const hEnd = sigCopy[hintOff + OMEGA + i];
        for (let j = hStart; j < hEnd; j++) hRow[sigCopy[hintOff + j]] = 1;
        useHintAndPackW1(wApprox, hRow, c2In, w1PackOff);
        for (let j = hStart; j < hEnd; j++) hRow[sigCopy[hintOff + j]] = 0;
        hStart = hEnd;
      }
      const c2 = new Uint8Array(C_TILDE_BYTES);
      shake256Fixed(sp, c2In, null, null, c2);
      return equalBytes(cTilde, c2);
    }
  });
  return Object.freeze({
    info: Object.freeze({
      type: "ml-dsa"
    }),
    internal,
    securityLevel,
    keygen: internal.keygen,
    lengths: internal.lengths,
    getPublicKey: internal.getPublicKey,
    sign: (msg, secretKey, opts2 = {}) => {
      opts2 = validateSigOpts2(opts2);
      const M3 = getMessage(msg, opts2.context);
      const res = internal.sign(M3, secretKey, {
        extraEntropy: opts2.extraEntropy,
        externalMu: false
      });
      cleanBytes(M3);
      return res;
    },
    verify: (sig, msg, publicKey, opts2 = {}) => {
      opts2 = validateVerOpts(opts2);
      abytesDoc(sig, void 0, "signature");
      return internal.verify(sig, getMessage(msg, opts2.context), publicKey, {
        externalMu: false
      });
    },
    prehash: (hash) => {
      checkHash(hash, securityLevel);
      const rawHash = hash;
      return Object.freeze({
        info: Object.freeze({
          type: "hashml-dsa"
        }),
        securityLevel,
        lengths: internal.lengths,
        keygen: internal.keygen,
        getPublicKey: internal.getPublicKey,
        sign: (msg, secretKey, opts2 = {}) => {
          opts2 = validateSigOpts2(opts2);
          const M3 = getMessagePrehash(rawHash, msg, opts2.context);
          const res = internal.sign(M3, secretKey, {
            extraEntropy: opts2.extraEntropy,
            externalMu: false
          });
          cleanBytes(M3);
          return res;
        },
        verify: (sig, msg, publicKey, opts2 = {}) => {
          opts2 = validateVerOpts(opts2);
          abytesDoc(sig, void 0, "signature");
          return internal.verify(sig, getMessagePrehash(rawHash, msg, opts2.context), publicKey, {
            externalMu: false
          });
        }
      });
    }
  });
}
var ml_dsa65 = /* @__PURE__ */ (() => getDilithium({
  ...PARAMS[3],
  CRH_BYTES: 64,
  TR_BYTES: 64,
  C_TILDE_BYTES: 48,
  securityLevel: 192
}))();

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Crypto_ML-DSA.js
var NAME4 = "ML-DSA-65";
var INDEX4 = indexOfCrypto(NAME4);
var PUBLIC_KEY_LENGTH4 = 1952;
var PRIVATE_KEY_LENGTH4 = 54;
var SIGNATURE_LENGTH4 = 3309;
var PRIMARY_KEY_LENGTH4 = toPrimaryKeyLength(PUBLIC_KEY_LENGTH4);
var MNEMONIC_SUPPORTED4 = false;
var XPUB_SUPPORTED4 = false;
var isPublicKey5 = isPublicKey(PUBLIC_KEY_LENGTH4);
var displayPublicKey6 = displayPublicKey2;
var isPublicKeyDisplay5 = isPublicKeyDisplay(PUBLIC_KEY_LENGTH4);
var displayPrivateKey6 = displayPrivateKey2;
var publicKeyToPrimaryKey5 = publicKeyToPrimaryKey(PUBLIC_KEY_LENGTH4, INDEX4);
var primaryKeyToPublicKey5 = primaryKeyToPublicKey(PRIMARY_KEY_LENGTH4, INDEX4);
var isSignature5 = isSignature(SIGNATURE_LENGTH4);
var displaySignature5 = displaySignature(SIGNATURE_LENGTH4);
var isSignatureDisplay5 = isSignatureDisplay(SIGNATURE_LENGTH4);
var isPrimaryKey5 = isPrimaryKey(PRIMARY_KEY_LENGTH4, INDEX4);
var appendCryptoIndexToPrimaryChars5 = appendCryptoIndexToPrimaryChars(INDEX4);
var splitPrimaryKeyAndCryptoIndex5 = splitPrimaryKeyAndCryptoIndex(PRIMARY_KEY_LENGTH4, INDEX4);
var derivePublicKeyFromXPub5 = derivePublicKeyFromXPub(NAME4, XPUB_SUPPORTED4);
var isPrivateKey5 = (value) => {
  const prefix = "3034020100300b060960864801650304031204228020";
  return isPrivateKey(PRIVATE_KEY_LENGTH4)(value) && toHex(value.subarray(0, 22)) === prefix;
};
var isPrivateKeyDisplay5 = (value) => {
  if (isHexString(value) === false) return false;
  return isPrivateKey5(fromHex(value));
};
var sign5 = async (hash, privateKey) => {
  if (isHash(hash) === false) throw new Error("Invalid Hash");
  if (isPrivateKey5(privateKey) === false) throw new Error("Invalid PrivateKey");
  const cryptoKey = await crypto.subtle.importKey("pkcs8", toBuffer_default(privateKey), "ML-DSA-65", false, [
    "sign"
  ]);
  const signatureBuffer = await crypto.subtle.sign("ML-DSA-65", cryptoKey, toBuffer_default(fromHex(hash)));
  return new Uint8Array(signatureBuffer);
};
var verify6 = async (hash, signature, publicKey) => {
  if (isHash(hash) === false) throw new Error("Invalid Hash");
  if (isSignature5(signature) === false) throw new Error("Invalid Signature");
  if (isPublicKey5(publicKey) === false) throw new Error("Invalid PublicKey");
  const subtle3 = crypto.subtle;
  const cryptoKey = await subtle3.importKey("raw-public", toBuffer_default(publicKey), "ML-DSA-65", false, [
    "verify"
  ]);
  return await crypto.subtle.verify("ML-DSA-65", cryptoKey, toBuffer_default(signature), toBuffer_default(fromHex(hash)));
};
var generateKeyPair5 = async () => {
  const keyPair = await crypto.subtle.generateKey("ML-DSA-65", true, [
    "sign",
    "verify"
  ]);
  const subtle3 = crypto.subtle;
  const publicKeyRaw = await subtle3.exportKey("raw-public", keyPair.publicKey);
  const privateKeyRaw = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
  const publicKey = new Uint8Array(publicKeyRaw);
  const privateKey = new Uint8Array(privateKeyRaw);
  return displayKeyPair({
    cryptoName: NAME4,
    publicKey,
    privateKey
  });
};
var keyPairFromPrivateKey5 = async (privateKey) => {
  if (isPrivateKey5(privateKey) === false) throw new Error("Invalid PrivateKey");
  const seed = privateKey.slice(22);
  try {
    const { publicKey, secretKey } = await ml_dsa65.keygen(seed);
    secretKey.fill(0);
    return displayKeyPair({
      cryptoName: NAME4,
      publicKey,
      privateKey
    });
  } finally {
    seed.fill(0);
  }
};
var keyPairFromMnemonic5 = keyPairFromMnemonic(NAME4, keyPairFromPrivateKey5, MNEMONIC_SUPPORTED4);

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/lib/crypto/Cryptos.js
var cryptos = {
  Ed25519: Crypto_Ed25519_exports,
  ECDSA: Crypto_ECDSA_exports,
  Schnorr: Crypto_Schnorr_exports,
  "ML-DSA-65": Crypto_ML_DSA_exports
};
var isMnemonicSupportedByCryptoName = (name) => {
  return cryptos[name].MNEMONIC_SUPPORTED;
};
var isPublicKeyByCryptoName = (name, value) => {
  return cryptos[name].isPublicKey(value);
};
var displayPublicKeyByCryptoName = (name, publicKey) => {
  return cryptos[name].displayPublicKey(publicKey);
};
var isPrimaryKeyByCryptoName = (name, value) => {
  return cryptos[name].isPrimaryKey(value);
};
var publicKeyToPrimaryKey6 = (name, publicKey) => {
  return cryptos[name].publicKeyToPrimaryKey(publicKey);
};
var generateKeyPair6 = async (name, length, mnemonicPassphrase) => {
  if ((length !== void 0 || mnemonicPassphrase !== void 0) && isMnemonicSupportedByCryptoName(name) === false) {
    throw new Error(`Mnemonic generation is not supported for ${name}`);
  }
  return await cryptos[name].generateKeyPair(length, mnemonicPassphrase);
};
var derivePublicKeyFromXPub6 = (name, xpub, index) => {
  return cryptos[name].derivePublicKeyFromXPub(xpub, index);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/Crypto.js
var displayPublicKey7 = (publicKey) => {
  for (const cryptoName of cryptoNames) {
    if (isPublicKeyByCryptoName(cryptoName, publicKey)) {
      return displayPublicKeyByCryptoName(cryptoName, publicKey);
    }
  }
  throw new Error("Invalid PublicKey");
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/PrimaryKey.js
var isPrimaryKey6 = (value) => {
  if (isString_default(value) === false) return false;
  try {
    const cryptoName = readCryptoNameFromPrimaryKey(value);
    return isPrimaryKeyByCryptoName(cryptoName, value);
  } catch {
    return false;
  }
};
var readCryptoIndexFromPrimaryKey = (primaryKey) => {
  return parseCryptoIndex(last_default(primaryKey));
};
var readCryptoNameFromPrimaryKey = (primaryKey) => {
  const index = readCryptoIndexFromPrimaryKey(primaryKey);
  const name = cryptoNames[index];
  if (isPrimaryKeyByCryptoName(name, primaryKey) === false) {
    throw new Error("Invalid PrimaryKey");
  }
  return name;
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/Fingerprint.js
var uint8ArrayToFingerprint = async (uint8Array) => {
  const hash = await digest_default(uint8Array);
  return hashToFingerprint(hash);
};
var toFingerprint = async (str) => {
  const uint8Array = stringToUint8Array_default(str);
  return await uint8ArrayToFingerprint(uint8Array);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/NameKey.js
var delimiter = "@";
var parseNameKey = (nameKey) => {
  let name = void 0;
  let rest = void 0;
  const containsDelimiter = nameKey.includes(delimiter);
  if (containsDelimiter) {
    const parts = nameKey.split(delimiter);
    if (parts.length !== 2) {
      throw new Error(`Invalid NameKey: ${nameKey}`);
    }
    [name, rest] = parts;
  } else {
    const index = getLastSecondaryCharIndex(nameKey);
    if (index > -1) {
      [name, rest] = [
        nameKey.slice(0, index + 1),
        nameKey.slice(index + 1)
      ];
    }
  }
  if (name === void 0 || rest === void 0) {
    throw new Error(`Invalid NameKey: ${nameKey}`);
  }
  if (isName(name) === false) {
    throw new Error(`Invalid Name in NameKey: ${nameKey}`);
  }
  const primaryName = toPrimaryName(name);
  const primaryKey = `${primaryName}${rest}`;
  if (isPrimaryKey6(primaryKey) === false) {
    throw new Error(`${primaryKey}: Invalid PrimaryKey in NameKey: ${nameKey}`);
  }
  return [
    primaryKey,
    name,
    toNameKey(name, primaryKey)
  ];
};
var toNameKey = (name, primaryKey) => {
  if (isPrimaryKey6(primaryKey) === false) {
    throw new Error("Invalid PrimaryKey");
  }
  if (toPrimaryName(name) !== primaryKey.slice(0, name.length)) {
    throw new Error(`Name: ${name} does not belong to PrimaryKey: ${primaryKey}`);
  }
  return `${name}${delimiter}${primaryKey.slice(name.length)}`;
};
var isNameKey = (value) => {
  if (isString_default(value) === false) return false;
  try {
    return parseNameKey(value)[2] === value;
  } catch {
    return false;
  }
};
var nameKeyToFingerprint = async (nameKey) => {
  if (isNameKey(nameKey) === false) {
    throw new Error("Invalid NameKey");
  }
  return await toFingerprint(nameKey);
};

// ../../../../Library/Caches/deno/npm/registry.npmjs.org/@onamea/types/0.5.7/esm/Name.js
var isName = (value) => {
  return isString_default(value) && value.length > 0 && nameRegex.test(value);
};
var toPrimaryName = (name) => {
  if (isName(name) === false) {
    throw new Error("Invalid Name");
  }
  return nameToPrimaryChars(name);
};

// src/generateKeyPair.ts
var generateKeyPair7 = async (cryptoName, shouldGenerateMnemonic = false, mnemonicPassphrase, xPub, index) => {
  if (xPub !== void 0 && index !== void 0) {
    const publicKey = derivePublicKeyFromXPub6(cryptoName, xPub, index);
    const publicKeyDisplay = displayPublicKey7(publicKey);
    return {
      cryptoName,
      publicKey,
      publicKeyDisplay
    };
  } else {
    return await generateKeyPair6(cryptoName, shouldGenerateMnemonic ? 12 : void 0, mnemonicPassphrase);
  }
};

// src/lib/utils/equalArrays.ts
var equalArrays_default = (arr1, arr2) => {
  return arr1.length === arr2.length && arr1.every((value, index) => value === arr2[index]);
};

// src/worker.ts
var worker = self;
worker.onmessage = async (event) => {
  const { name, primaryName, fingerprint, cryptoName, shouldGenerateMnemonic, mnemonicPassphrase, xPub, offset = 0, maxAttempts, progressIntervalMs = 100 } = event.data;
  const searchLength = primaryName.length;
  const fingerprintLength = fingerprint?.length;
  let match = false;
  let totalAttempts = 0;
  let lastProgressSent = 0;
  const postProgress = () => {
    const now = Date.now();
    if (now - lastProgressSent < progressIntervalMs) {
      return;
    }
    lastProgressSent = now;
    worker.postMessage({
      success: false,
      totalAttempts
    });
  };
  while (match === false) {
    const index = offset + totalAttempts;
    const keyPair = await generateKeyPair7(cryptoName, shouldGenerateMnemonic, mnemonicPassphrase, xPub, index);
    const { publicKey } = keyPair;
    const primaryKey = publicKeyToPrimaryKey6(cryptoName, publicKey);
    const value = primaryKey.substring(0, searchLength);
    const isNameMatch = value === primaryName;
    const shouldMatchFingerprint = fingerprint !== void 0;
    let isMatch = isNameMatch;
    if (isNameMatch && shouldMatchFingerprint) {
      const nameKey = toNameKey(name, primaryKey);
      const fullFingerprint = await nameKeyToFingerprint(nameKey);
      const isFingerprintMatch = equalArrays_default(fullFingerprint.slice(0, fingerprintLength), fingerprint);
      isMatch = isFingerprintMatch;
    }
    if (isMatch) {
      worker.postMessage({
        success: true,
        ...keyPair,
        xPub,
        index
      });
      match = true;
    } else {
      totalAttempts++;
      if (maxAttempts !== void 0 && totalAttempts >= maxAttempts) {
        worker.postMessage({
          success: false,
          totalAttempts,
          maxAttemptsReached: true
        });
        break;
      }
      postProgress();
    }
  }
  self.close();
};
/*! noble-ed25519 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
/*! scure-bip32 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
/*! noble-post-quantum - MIT License (c) 2024 Paul Miller (paulmillr.com) */
