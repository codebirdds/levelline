const express = require("express");
const multer = require("multer");
const { authenticate } = require("../middlewares/auth");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024, files: 2 },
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
]), async (req, res, next) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ message: "Image enhancement is not configured." });
  }
  const previewImage = req.files?.image?.[0];
  const userPhoto = req.files?.userPhoto?.[0];
  const waistcoatOnly = req.body?.previewType === "waistcoat";
  if (!previewImage) {
    return res.status(400).json({ message: "A suit preview image is required." });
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
    form.append(
      "prompt",
      [
        "Create a polished, photorealistic made-to-measure menswear ecommerce fashion photograph from this suit configurator reference.",
        userPhoto
          ? `The first image specifies the exact configured ${waistcoatOnly ? "waistcoat" : "outfit"}. The second image is the customer's own full-length photo and is the identity and body reference. Dress that same person in the configured clothing. Preserve their recognizable face, hair, skin tone, and body proportions; do not replace them with a different person. Change the pose to the strict neutral standing stance specified below.`
          : waistcoatOnly
            ? "Show the selected waistcoat naturally worn by one adult male model over a formal shirt and trousers. The waistcoat must look tailored and physically worn, never like a flat image, pasted cutout, sticker, floating layer, or graphic overlay."
            : "Show the configured clothing actually worn by one adult male model. Build a natural, properly fitted coat on the model's shoulders and torso, with real sleeve openings, seams, folds, and contact shadows. The coat must look like one garment being worn, never like a flat image, pasted cutout, sticker, floating layer, or graphic overlay.",
        "Use a strict neutral front-facing catalogue stance, never a fashion pose: stand straight upright with a vertical torso, head level and facing camera, shoulders square and even, hips facing forward, both legs straight and parallel with a small natural gap, weight balanced evenly, both feet flat and pointing forward, and both arms hanging straight and relaxed symmetrically at the sides with both hands visible. No leaning, twisting, hip shift, contrapposto, bent knee, crossed legs, walking, hand in pocket, asymmetric arm position, tilted head, or dramatic pose.",
        waistcoatOnly
          ? "This is a separate waistcoat try-on. Recreate only the selected waistcoat worn clearly over a formal shirt, with coordinated trousers; do not put a coat or jacket over it. Preserve the waistcoat's exact fabric color and pattern, cut, neckline, button count, buttons, and pocket placement. Keep every waistcoat detail visible and do not reproduce the configurator panel layout."
          : "Use the reference as the specification for the selected design: preserve its fabric color and pattern, coat silhouette, lapel type and width, exact button count and arrangement, pocket type and placement, trousers, and waistcoat when selected. Keep lapels, buttons, and pockets unobstructed and sharply visible. If the reference shows coat and waistcoat as separate preview panels, combine the selected pieces into one complete outfit on the model; wear the waistcoat under the coat when selected, and do not reproduce the panel layout.",
        waistcoatOnly
          ? "Show the entire person from hair to feet, including the complete waistcoat, shirt, trousers, both hands, and both feet. Make the centered person large and prominent, filling about 88% of the image height with only a narrow, even margin; do not shrink the person into a small figure or crop any part. Keep natural proportions. If needed, include simple dark formal shoes."
          : "Show the entire person from hair to feet, including the complete coat, trousers, both hands, and both feet. Make the centered person large and prominent, filling about 88% of the image height with only a narrow, even margin; do not shrink the person into a small figure or crop any part. Keep natural proportions. If needed, include simple dark formal shoes.",
        "Output the person and clothing as a clean isolated full-body cutout on a fully transparent background. Do not create a studio wall, floor, backdrop, halo, shadow plane, text, or accessories.",
        waistcoatOnly
          ? "Do not add a coat. Do not add, remove, move, redesign, or recolor selected waistcoat details; do not add extra pockets or buttons. Keep the waistcoat professionally fitted and fully readable."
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
