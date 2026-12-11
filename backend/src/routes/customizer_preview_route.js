const express = require("express");
const multer = require("multer");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, done) => {
    if (file.mimetype !== "image/png") {
      return done(new Error("Preview image must be a PNG."));
    }
    done(null, true);
  },
});

router.post("/enhance", upload.single("image"), async (req, res, next) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ message: "Image enhancement is not configured." });
  }
  if (!req.file) {
    return res.status(400).json({ message: "A PNG preview image is required." });
  }

  try {
    const form = new FormData();
    form.append("model", process.env.OPENAI_IMAGE_MODEL || "gpt-image-2.5-sunburst");
    form.append(
      "prompt",
      [
        "Create a polished, photorealistic made-to-measure menswear ecommerce fashion photograph from this suit configurator reference.",
        "Show the configured clothing actually worn by one adult male model. Build a natural, properly fitted coat on the model's shoulders and torso, with real sleeve openings, seams, folds, and contact shadows. The coat must look like one garment being worn, never like a flat image, pasted cutout, sticker, floating layer, or graphic overlay.",
        "Use the reference as the specification for the selected design: preserve its fabric color and pattern, coat silhouette, lapel type and width, exact button count and arrangement, pocket type and placement, trousers, and waistcoat when selected. Keep lapels, buttons, and pockets unobstructed and sharply visible. If the reference shows coat and waistcoat as separate preview panels, combine the selected pieces into one complete outfit on the model; wear the waistcoat under the coat when selected, and do not reproduce the panel layout.",
        "If a person is visible in the reference, preserve that person's identity and face. If no person is visible, use a realistic adult male model. The model must stand upright and straight, facing the camera, with head level, shoulders even, torso vertical, balanced weight, legs naturally straight, and both feet planted evenly. Keep both arms relaxed at the sides and both hands visible; do not put a hand in a pocket, lean, twist, cross the legs, or use a walking pose. If the full body is shown, include simple dark formal shoes so the model does not appear barefoot.",
        "Frame the model with generous breathing room, showing the complete coat from collar through hem and enough trousers to read the coordinated suit. Do not crop the head, shoulders, sleeves, coat hem, or trousers. Keep a quiet neutral studio background.",
        "Do not add, remove, move, redesign, or recolor selected garment details. Do not add accessories, text, extra pockets, or extra buttons. Prioritize a clean, balanced, professional product photograph with the garment fully readable and not cramped.",
      ].join(" ")
    );
    form.append("quality", "high");
    form.append("image", new Blob([req.file.buffer], { type: "image/png" }), "suit-preview.png");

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
