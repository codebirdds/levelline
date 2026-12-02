const MAX_SIDE = 1600;     // output max pixel size
const SHADE_GAMMA = 1.15;  // preserve fabric contrast without washing out bright threads
const imageCache = new Map();
const resultCache = new Map();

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

// Step-down resize: bade swatch ko chhota karte waqt sharp rehta hai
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

/**
 * space = { x, y, w, h, canvasW } -> node ki position/size (canvas units me)
 * tile  = ek fabric swatch canvas width ka kitna fraction cover kare (0.14 = 14%)
 */
export async function renderFabricImage({ garmentSrc, textureSrc, tile, mirror, pocketLayer, space }) {
  const key = [garmentSrc, textureSrc, tile, mirror, pocketLayer, space.x, space.y, space.w, space.h, space.canvasW].join("|");
  if (resultCache.has(key)) return resultCache.get(key);

  const [garment, texture] = await Promise.all([loadImage(garmentSrc), loadImage(textureSrc)]);

  const gw = garment.naturalWidth;
  const gh = garment.naturalHeight;
  const k = Math.min(1, MAX_SIDE / Math.max(gw, gh));
  const W = Math.max(1, Math.round(gw * k));
  const H = Math.max(1, Math.round(gh * k));
  const pxPerUnit = W / space.w;

  // 1) Garment pixels
  const gCanvas = makeCanvas(W, H);
  const gctx = gCanvas.getContext("2d", { willReadFrequently: true });
  gctx.drawImage(garment, 0, 0, W, H);
  const gImage = gctx.getImageData(0, 0, W, H);
  const gd = gImage.data;

  // 2) Fabric tile (mirror = seamless 2x2)
  const tileW = Math.max(8, Math.round(space.canvasW * tile * pxPerUnit));
  const tileH = Math.max(8, Math.round((tileW * texture.naturalHeight) / texture.naturalWidth));
  const base = resizeHigh(texture, tileW, tileH);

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

  // 3) Fabric ko poore node pe bichhao; origin canvas (0,0) pe -> coat/collar me continuous
  const fCanvas = makeCanvas(W, H);
  const fctx = fCanvas.getContext("2d", { willReadFrequently: true });
  const pattern = fctx.createPattern(unit, "repeat");
  if (pattern.setTransform) {
    pattern.setTransform(new DOMMatrix().translate(-space.x * pxPerUnit, -space.y * pxPerUnit));
  }
  fctx.fillStyle = pattern;
  fctx.fillRect(0, 0, W, H);
  const fd = fctx.getImageData(0, 0, W, H).data; // CORS fail hua to yahan error aayega -> fallback

  // 4) Garment ki "white" reference (90th percentile brightness)
  const hist = new Uint32Array(256);
  let count = 0;
  for (let i = 0; i < gd.length; i += 4) {
    if (gd[i + 3] < 200) continue;
    hist[(0.2126 * gd[i] + 0.7152 * gd[i + 1] + 0.0722 * gd[i + 2]) | 0]++;
    count++;
  }
  let ref = 255;
  let acc = 0;
  for (let v = 0; v < 256; v++) {
    acc += hist[v];
    if (acc >= count * 0.9) { ref = Math.max(v, 1); break; }
  }

  // 5) fabric x shading, garment ke alpha ke andar
  const shadeGamma = pocketLayer ? 1.35 : SHADE_GAMMA;
  for (let i = 0; i < gd.length; i += 4) {
    const a = gd[i + 3];
    if (a === 0) continue;
    const lum = 0.2126 * gd[i] + 0.7152 * gd[i + 1] + 0.0722 * gd[i + 2];
    // Do not brighten highlights past the fabric's own pixel values; that clips pale weave details.
    let s = Math.pow(Math.min(lum / ref, 1), shadeGamma);
    if (pocketLayer) {
      const seam = Math.max(0, Math.min(1, (ref * 0.58 - lum) / (ref * 0.25)));
      s *= 1 - seam * 0.18;
    }
    gd[i] = Math.min(255, fd[i] * s);
    gd[i + 1] = Math.min(255, fd[i + 1] * s);
    gd[i + 2] = Math.min(255, fd[i + 2] * s);
  }
  gctx.putImageData(gImage, 0, 0);

  const url = gCanvas.toDataURL("image/png");
  if (resultCache.size > 60) resultCache.delete(resultCache.keys().next().value);
  resultCache.set(key, url);
  return url;
}
