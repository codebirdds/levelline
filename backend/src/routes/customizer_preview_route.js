const express = require("express");
const multer = require("multer");
const { authenticate } = require("../middlewares/auth");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024, files: 4 },
  fileFilter: (req, file, done) => {
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.mimetype)) {
      return done(new Error("Images must be PNG, JPG, or WebP."));
    }
    done(null, true);
  },
});

router.post("/enhance", authenticate, upload.fields([
  { name: "image", maxCount: 1 },
  { name: "userPhoto", maxCount: 1 },
  { name: "fabricImage", maxCount: 1 },
  { name: "trouserFabricImage", maxCount: 1 },
]), async (req, res, next) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ message: "Image enhancement is not configured." });
  }
  const previewImage = req.files?.image?.[0];
  const userPhoto = req.files?.userPhoto?.[0];
  const fabricImage = req.files?.fabricImage?.[0];
  const trouserFabricImage = req.files?.trouserFabricImage?.[0];
  const previewType = ["shirt", "trousers", "waistcoat"].includes(req.body?.previewType)
    ? req.body.previewType
    : "outfit";
  const waistcoatOnly = previewType === "waistcoat";
  const standaloneShirt = previewType === "shirt";
  const standaloneTrousers = previewType === "trousers";
  const mainFabricLabel = standaloneShirt ? "shirt" : standaloneTrousers ? "trouser" : waistcoatOnly ? "waistcoat" : "coat";
  if (!previewImage) {
    return res.status(400).json({ message: "A configured garment preview image is required." });
  }

  try {
    const form = new FormData();
    form.append("model", process.env.OPENAI_IMAGE_MODEL || "gpt-image-2.5-sunburst");
    form.append("background", "transparent");
    form.append("output_format", "png");
    form.append("image[]", new Blob([previewImage.buffer], { type: previewImage.mimetype }), previewImage.originalname || "suit-preview.png");
    if (userPhoto) {
      form.append("image[]", new Blob([userPhoto.buffer], { type: userPhoto.mimetype }), userPhoto.originalname || "customer-photo.png");
    }
    if (fabricImage) {
      form.append("image[]", new Blob([fabricImage.buffer], { type: fabricImage.mimetype }), fabricImage.originalname || "fabric-reference.png");
    }
    if (trouserFabricImage) {
      form.append("image[]", new Blob([trouserFabricImage.buffer], { type: trouserFabricImage.mimetype }), trouserFabricImage.originalname || "trouser-fabric-reference.png");
    }
    let nextReferenceImageNumber = userPhoto ? 3 : 2;
    const fabricReferenceInstructions = [];
    if (fabricImage) {
      fabricReferenceInstructions.push(`Image ${nextReferenceImageNumber++} is the exact selected ${mainFabricLabel} fabric swatch. Match its color, weave, texture, and pattern on the configured ${mainFabricLabel}; do not copy the swatch as a tile, patch, or graphic.`);
    }
    if (trouserFabricImage) {
      fabricReferenceInstructions.push(`Image ${nextReferenceImageNumber} is the exact separately selected trouser fabric swatch. Apply it only to the trousers and keep the configured coat fabric from its own reference.`);
    }
    form.append(
      "prompt",
      [
        "Image 1 is the configured front-view garment preview and is the design blueprint. Preserve its selected garment construction and front-facing details.",
        ...fabricReferenceInstructions,
        standaloneShirt
          ? "Create a polished, photorealistic made-to-measure menswear ecommerce fashion photograph from this shirt configurator reference."
          : standaloneTrousers
            ? "Create a polished, photorealistic made-to-measure menswear ecommerce fashion photograph from this trouser configurator reference."
            : "Create a polished, photorealistic made-to-measure menswear ecommerce fashion photograph from this suit configurator reference.",
        userPhoto
          ? standaloneShirt || standaloneTrousers
            ? `The first image specifies the exact configured ${standaloneShirt ? "shirt" : "trousers"}. The second image is the customer's own full-length photo and is the identity and body reference. Dress that same person in the specified standalone garment and pair it only with simple neutral supporting clothing. Preserve their recognizable face, hair, skin tone, natural torso and abdomen shape, body proportions, both arms, and both hands; do not replace them with a different person, slim or reshape their body, or hide or alter their hands. Change the pose to the strict neutral standing stance specified below.`
            : `The first image specifies the exact configured ${waistcoatOnly ? "waistcoat" : "outfit"}. The second image is the customer's own full-length photo and is the identity and body reference. Dress that same person in the configured clothing. Preserve their recognizable face, hair, skin tone, natural torso and abdomen shape, body proportions, both arms, and both hands; do not replace them with a different person, slim or reshape their body, or hide or alter their hands. Change the pose to the strict neutral standing stance specified below.`
          : waistcoatOnly
            ? "Show the selected waistcoat naturally worn by one adult male model over a formal shirt and trousers. The waistcoat must look tailored and physically worn, never like a flat image, pasted cutout, sticker, floating layer, or graphic overlay."
            : standaloneShirt
              ? "Show the configured shirt naturally worn by one adult male model with simple neutral trousers. The shirt must sit on the shoulders and torso with natural collar, sleeves, cuffs, buttons, folds, and contact shadows; keep its hem and front panel fully visible. If trousers appear in the reference, treat them only as a body-position guide: render plain neutral trousers and never apply the selected shirt fabric to them. The trousers must not cross through, cover, or merge into the configured shirt. No coat or jacket."
              : standaloneTrousers
                ? "Show the configured trousers physically worn by one adult male model with a simple neutral formal shirt tucked neatly at the waist. Keep the trouser waistband visible and the shirt cleanly above it. Both trouser legs must follow the model's legs with natural fit, seams, folds, and contact shadows; do not let the trousers clip through the body or shirt, merge together, float, or leave gaps. No coat or jacket."
                : "Show the configured clothing actually worn by one adult male model. Build a natural, properly fitted coat on the model's shoulders and torso, with real sleeve openings, seams, folds, and contact shadows. The coat must look like one garment being worn, never like a flat image, pasted cutout, sticker, floating layer, or graphic overlay.",
        "Use a strict neutral front-facing catalogue stance, never a fashion pose: stand straight upright with a vertical torso, head level and facing camera, shoulders square and even, hips facing forward, both legs straight and parallel with a small natural gap, weight balanced evenly, both feet flat and pointing forward, and both arms hanging straight and relaxed symmetrically at the sides with both hands visible. No leaning, twisting, hip shift, contrapposto, bent knee, crossed legs, walking, hand in pocket, asymmetric arm position, tilted head, or dramatic pose.",
        waistcoatOnly
          ? "This is a separate waistcoat try-on. Recreate only the selected waistcoat worn clearly over a formal shirt, with coordinated trousers; do not put a coat or jacket over it. Preserve the waistcoat's exact fabric color and pattern, cut, neckline, button count, buttons, and pocket placement. Keep every waistcoat detail visible and do not reproduce the configurator panel layout."
          : standaloneShirt
            ? "This is a separate shirt try-on. Preserve the configured shirt's exact fabric color and pattern, collar, placket, buttons, cuffs, pockets, and fit. Pair it with plain neutral trousers only. Keep the shirt fully visible, with no trouser fabric cutting through or covering its body, sleeves, or hem. Do not add a suit, coat, tie, or waistcoat, and do not reproduce the configurator panel layout."
            : standaloneTrousers
              ? "This is a separate trouser try-on. Preserve the configured trousers' exact fabric color and pattern, rise, waistband, pleats, fit, and hem. Pair them with a plain neutral shirt tucked neatly above the visible waistband. Keep both legs distinct and fully visible from waist to hem; no clipping through the body, intersecting shirt fabric, fused legs, floating fabric, or cut-off hems. Do not add a suit coat or waistcoat, and do not reproduce the configurator panel layout."
              : "Use the reference as the specification for the selected design: preserve its fabric color and pattern, coat silhouette, lapel type and width, exact button count and arrangement, pocket type and placement, trousers, and waistcoat when selected. Keep lapels, buttons, and pockets unobstructed and sharply visible. If the reference shows coat and waistcoat as separate preview panels, combine the selected pieces into one complete outfit on the model; wear the waistcoat under the coat when selected, and do not reproduce the panel layout.",
        waistcoatOnly
          ? "Show the entire person from hair to feet, including the complete waistcoat, shirt, trousers, both hands, and both feet. Make the centered person large and prominent, filling about 88% of the image height with only a narrow, even margin; do not shrink the person into a small figure or crop any part. Keep natural proportions. If needed, include simple dark formal shoes."
          : standaloneShirt
            ? "Show the entire person from hair to feet, including the complete configured shirt, supporting trousers, both hands, and both feet. Make the centered person large and prominent, filling about 88% of the image height with only a narrow, even margin; do not shrink the person into a small figure or crop any part. Keep natural proportions. If needed, include simple dark formal shoes."
            : standaloneTrousers
              ? "Show the entire person from hair to feet, including the complete trousers from waistband to both hems, the tucked neutral shirt, both hands, and both feet. Make the centered person large and prominent, filling about 88% of the image height with only a narrow, even margin; do not shrink the person into a small figure or crop any part. Keep natural proportions. If needed, include simple dark formal shoes."
              : "Show the entire person from hair to feet, including the complete coat, trousers, both hands, and both feet. Make the centered person large and prominent, filling about 88% of the image height with only a narrow, even margin; do not shrink the person into a small figure or crop any part. Keep natural proportions. If needed, include simple dark formal shoes.",
        "Output the person and clothing as a clean isolated full-body cutout on a fully transparent background. Do not create a studio wall, floor, backdrop, halo, shadow plane, text, or accessories.",
        waistcoatOnly
          ? "Do not add a coat. Do not add, remove, move, redesign, or recolor selected waistcoat details; do not add extra pockets or buttons. Keep the waistcoat professionally fitted and fully readable."
          : standaloneShirt
            ? "Do not add, remove, move, redesign, or recolor selected shirt details; do not add extra pockets or buttons. Keep the shirt professionally fitted and fully readable, with no clothing clipping or intersections."
            : standaloneTrousers
              ? "Do not add, remove, move, redesign, or recolor selected trouser details. Keep the waistband, both legs, and hems professionally fitted and fully readable, with no clothing clipping or intersections."
              : "Do not add, remove, move, redesign, or recolor selected garment details. Do not add extra pockets or buttons. Keep the configured coat and selected waistcoat clearly wearable and professionally fitted.",
      ].join(" ")
    );
    form.append("quality", "high");

    const response = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: form,
      signal: AbortSignal.timeout(150_000),
    });
    const result = await response.json();
    if (!response.ok) {
      console.error("OpenAI image edit failed:", response.status, result?.error?.message || "Unknown error");
      return res.status(502).json({ message: "Could not enhance the preview." });
    }
    const image = result.data?.[0]?.b64_json;
    if (!image) return res.status(502).json({ message: "Image service returned no preview." });
    return res.json({ image: `data:image/png;base64,${image}` });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return res.status(504).json({ message: "Preview enhancement timed out." });
    }
    return next(error);
  }
});

module.exports = router;
