const MAX_SIDE = 1600;

// ---------------- Tuning knobs ----------------
// calm = plain / dark fabric, busy = plaid / check / stripes. Beech ke fabrics blend hote hain.
const COAT   = { depth: 0.50, local: 1.7, depthBusy: 0.36, localBusy: 2.0 };
const POCKET = { depth: 0.55, local: 2.0, depthBusy: 0.42, localBusy: 2.3 };

const BUSY_MIN = 0.15;   // isse kam pattern contrast = calm
const BUSY_MAX = 0.75;   // isse zyada = poora busy

// Dark fabrics ke liye sheen (roshni) jo folds / lapel dikhati hai
const LIFT = 0.045;
const LIFT_CHROMA = 0.7;
const DARK_REF = 0.22;

const SIG_LOCAL = 0.020;
const SIG_DENOISE = 0.0011;
const HIGHLIGHT = 0.03;
const DARK_CUTOFF = 90;    // isse dark = button / buttonhole, original kaale rahenge
const VERSION = "v10";

const imageCache = new Map();
const resultCache = new Map();
const shadeCache = new Map();

function loadImage(src) {
  if (!imageCache.has(src)) {
    imageCache.set(
      src,
      new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => {
          imageCache.delete(src);
          reject(new Error(`Image load failed: ${src}`));
        };
        img.src = src;
      })
    );
  }
  return imageCache.get(src);
}

const makeCanvas = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};

function resizeHigh(img, w, h) {
  let cur = img;
  let cw = img.naturalWidth || img.width;
  let ch = img.naturalHeight || img.height;
  while (cw / 2 >= w && ch / 2 >= h) {
    cw = Math.floor(cw / 2);
    ch = Math.floor(ch / 2);
    const step = makeCanvas(cw, ch);
    const sctx = step.getContext("2d");
    sctx.imageSmoothingQuality = "high";
    sctx.drawImage(cur, 0, 0, cw, ch);
    cur = step;
  }
  const out = makeCanvas(w, h);
  const octx = out.getContext("2d");
  octx.imageSmoothingQuality = "high";
  octx.drawImage(cur, 0, 0, w, h);
  return out;
}

function boxBlur(src, w, h, r) {
  r = Math.max(1, Math.round(r));
  const d = 2 * r + 1;
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0;
    for (let x = -r; x <= r; x++) sum += src[row + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[row + x] = sum / d;
      sum += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let y = -r; y <= r; y++) sum += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = sum / d;
      sum += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}

const radiusFor = (sigma) => Math.max(1, Math.round(1.22 * sigma));

function maskedBlur(val, wgt, w, h, sigma) {
  const r = radiusFor(sigma);
  const num = new Float32Array(val.length);
  for (let i = 0; i < val.length; i++) num[i] = val[i] * wgt[i];
  const n = boxBlur(boxBlur(num, w, h, r), w, h, r);
  const d = boxBlur(boxBlur(wgt, w, h, r), w, h, r);
  for (let i = 0; i < n.length; i++) n[i] = d[i] > 1e-3 ? n[i] / d[i] : val[i];
  return n;
}

function percentileOf(values, q) {
  const sorted = Float32Array.from(values).sort();
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(sorted.length * q)))];
}

const SRGB_TO_LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  const c = i / 255;
  SRGB_TO_LIN[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
const LIN_STEPS = 4096;
const LIN_TO_SRGB = new Uint8ClampedArray(LIN_STEPS + 1);
for (let i = 0; i <= LIN_STEPS; i++) {
  const c = i / LIN_STEPS;
  LIN_TO_SRGB[i] = (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055) * 255;
}

// Garment ka normalized shading: b = broad folds, d = local detail.
// Fabric-independent hai (depth/local baad me lagte hain) -> ek baar banta hai, cache hota hai
function buildShadeMap(gd, W, H) {
  const n = W * H;
  const side = Math.max(W, H);
  const lum = new Float32Array(n);
  const wgt = new Float32Array(n);
  const logL = new Float32Array(n);
  const bodyLog = [];

  for (let p = 0, i = 0; p < n; p++, i += 4) {
    const l = 0.2126 * gd[i] + 0.7152 * gd[i + 1] + 0.0722 * gd[i + 2];
    lum[p] = l;
    logL[p] = Math.log(Math.max(l, 1) / 255);
    if (gd[i + 3] >= 200 && l >= DARK_CUTOFF) {
      wgt[p] = 1;
      bodyLog.push(logL[p]);
    }
  }
  const b = new Float32Array(n);
  const d = new Float32Array(n);
  if (!bodyLog.length) return { b, d, lum };

  const ref = percentileOf(bodyLog, 0.9);
  const Ln = new Float32Array(n);
  for (let p = 0; p < n; p++) Ln[p] = wgt[p] ? logL[p] - ref : 0;

  const den = maskedBlur(Ln, wgt, W, H, SIG_DENOISE * side);
  const broad = maskedBlur(den, wgt, W, H, SIG_LOCAL * side);

  const bodyBroad = [];
  for (let p = 0; p < n; p++) if (wgt[p]) bodyBroad.push(broad[p]);
  const lo = Math.min(percentileOf(bodyBroad, 0.02), -1e-3);

  for (let p = 0; p < n; p++) {
    b[p] = broad[p] / lo;            // 1 = sabse gehra broad shadow, <=0 = roshni
    d[p] = (den[p] - broad[p]) / lo; // local detail (seams, lapel edge)
  }
  return { b, d, lum };
}

// Fabric ka pattern contrast (0 = plain, 1 = busy plaid/check)
function fabricBusyness(tileData) {
  let sum = 0, sum2 = 0, cnt = 0;
  for (let i = 0; i < tileData.length; i += 4) {
    const y = 0.2126 * SRGB_TO_LIN[tileData[i]] + 0.7152 * SRGB_TO_LIN[tileData[i + 1]] + 0.0722 * SRGB_TO_LIN[tileData[i + 2]];
    const v = Math.log(Math.max(y, 1e-3));
    sum += v; sum2 += v * v; cnt++;
  }
  const mean = sum / cnt;
  const std = Math.sqrt(Math.max(0, sum2 / cnt - mean * mean));
  return Math.min(1, Math.max(0, (std - BUSY_MIN) / (BUSY_MAX - BUSY_MIN)));
}

export async function renderFabricImage({ garmentSrc, textureSrc, tile, mirror, pocketLayer, space }) {
  const key = [VERSION, garmentSrc, textureSrc, tile, mirror, pocketLayer, space.x, space.y, space.w, space.h, space.canvasW].join("|");
  if (resultCache.has(key)) return resultCache.get(key);

  const [garment, texture] = await Promise.all([loadImage(garmentSrc), loadImage(textureSrc)]);

  const gw = garment.naturalWidth;
  const gh = garment.naturalHeight;
  const k = Math.min(1, MAX_SIDE / Math.max(gw, gh));
  const W = Math.max(1, Math.round(gw * k));
  const H = Math.max(1, Math.round(gh * k));
  const pxPerUnit = W / space.w;
  const P = pocketLayer ? POCKET : COAT;

  const gCanvas = makeCanvas(W, H);
  const gctx = gCanvas.getContext("2d", { willReadFrequently: true });
  gctx.drawImage(garment, 0, 0, W, H);
  const gImage = gctx.getImageData(0, 0, W, H);
  const gd = gImage.data;

  const shadeKey = `${VERSION}|${garmentSrc}|${W}x${H}`;
  let shade = shadeCache.get(shadeKey);
  if (!shade) {
    shade = buildShadeMap(gd, W, H);
    if (shadeCache.size > 6) shadeCache.delete(shadeCache.keys().next().value);
    shadeCache.set(shadeKey, shade);
  }

  // Fabric tile (mirror = seamless 2x2)
  const tileW = Math.max(8, Math.round(space.canvasW * tile * pxPerUnit));
  const tileH = Math.max(8, Math.round((tileW * texture.naturalHeight) / texture.naturalWidth));
  const base = resizeHigh(texture, tileW, tileH);

  const bData = base.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, tileW, tileH).data;
  let mr = 0, mg = 0, mb = 0;
  const px = bData.length / 4;
  for (let i = 0; i < bData.length; i += 4) {
    mr += SRGB_TO_LIN[bData[i]];
    mg += SRGB_TO_LIN[bData[i + 1]];
    mb += SRGB_TO_LIN[bData[i + 2]];
  }
  mr /= px; mg /= px; mb /= px;

  // Dark fabric -> sheen
  const fabricY = 0.2126 * mr + 0.7152 * mg + 0.0722 * mb;
  const darkness = Math.pow(1 - Math.min(1, fabricY / DARK_REF), 1.5);
  const meanC = Math.max((mr + mg + mb) / 3, 1e-5);
  const tintMax = Math.max(mr, mg, mb, 1e-5) / meanC;
  const tint = [mr, mg, mb].map((c) => c / meanC / tintMax);
  const sheen = tint.map((t) => LIFT * darkness * ((1 - LIFT_CHROMA) + LIFT_CHROMA * t));

  // Busy fabric (plaid/check) -> zyada depth + edge detail
  const busy = fabricBusyness(bData);
  const depth = P.depth + (P.depthBusy - P.depth) * busy;
  const local = P.local + (P.localBusy - P.local) * busy;
  const lnDepth = Math.log(depth);

  let unit = base;
  if (mirror) {
    unit = makeCanvas(tileW * 2, tileH * 2);
    const u = unit.getContext("2d");
    const put = (sx, sy, dx, dy) => {
      u.save();
      u.translate(dx, dy);
      u.scale(sx, sy);
      u.drawImage(base, 0, 0);
      u.restore();
    };
    put(1, 1, 0, 0);
    put(-1, 1, tileW * 2, 0);
    put(1, -1, 0, tileH * 2);
    put(-1, -1, tileW * 2, tileH * 2);
  }

  const fCanvas = makeCanvas(W, H);
  const fctx = fCanvas.getContext("2d", { willReadFrequently: true });
  const pattern = fctx.createPattern(unit, "repeat");
  if (pattern.setTransform) {
    pattern.setTransform(new DOMMatrix().translate(-space.x * pxPerUnit, -space.y * pxPerUnit));
  }
  fctx.fillStyle = pattern;
  fctx.fillRect(0, 0, W, H);
  const fd = fctx.getImageData(0, 0, W, H).data;

  // Composite (linear light): fabric x shade + dark fabric ke liye sheen
  const { b, d, lum } = shade;
  for (let p = 0, i = 0; p < b.length; p++, i += 4) {
    if (gd[i + 3] === 0) continue;
    if (lum[p] < DARK_CUTOFF) continue; // buttons / buttonholes: original kaale pixel

    const u = b[p] + local * d[p];
    const s = Math.exp(Math.min(lnDepth * u, HIGHLIGHT));
    const h = u <= 0 ? 1 : u >= 1 ? 0 : 1 - u;
    const hh = h * h;

    gd[i]     = LIN_TO_SRGB[Math.min(LIN_STEPS, Math.round((SRGB_TO_LIN[fd[i]]     * s + sheen[0] * hh) * LIN_STEPS))];
    gd[i + 1] = LIN_TO_SRGB[Math.min(LIN_STEPS, Math.round((SRGB_TO_LIN[fd[i + 1]] * s + sheen[1] * hh) * LIN_STEPS))];
    gd[i + 2] = LIN_TO_SRGB[Math.min(LIN_STEPS, Math.round((SRGB_TO_LIN[fd[i + 2]] * s + sheen[2] * hh) * LIN_STEPS))];
  }
  gctx.putImageData(gImage, 0, 0);

  const url = gCanvas.toDataURL("image/png");
  if (resultCache.size > 60) resultCache.delete(resultCache.keys().next().value);
  resultCache.set(key, url);
  return url;
}