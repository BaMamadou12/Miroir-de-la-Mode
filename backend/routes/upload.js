// ═══════════════════════════════════════════════
// ROUTE : /api/upload — Upload photos Cloudinary
// ═══════════════════════════════════════════════
import { Router }  from "express";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

const router = Router();

// Config Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ─── POST upload photo vêtement ──────────────────
// POST /api/upload/article
router.post("/article", async (req, res) => {
  try {
    if (!req.files || !req.files.photo) {
      return res.status(400).json({
        success: false,
        error: "Aucun fichier envoyé. Champ attendu : photo"
      });
    }

    const file = req.files.photo;

    // Vérifier le type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.mimetype)) {
      return res.status(400).json({
        success: false,
        error: "Type de fichier non supporté. Utilisez JPG, PNG ou WEBP"
      });
    }

    // Vérifier la taille (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        error: "Fichier trop volumineux. Maximum 5MB"
      });
    }

    // Upload vers Cloudinary
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      folder:         "miroir-de-la-mode/articles",
      transformation: [
        { width: 800, height: 900, crop: "fill", gravity: "center" },
        { quality: "auto", fetch_format: "auto" }
      ],
    });

    res.json({
      success:   true,
      url:       result.secure_url,
      public_id: result.public_id,
      width:     result.width,
      height:    result.height,
    });

  } catch (err) {
    console.error("Erreur upload:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── DELETE supprimer photo Cloudinary ───────────
router.delete("/:publicId", async (req, res) => {
  try {
    const publicId = decodeURIComponent(req.params.publicId);
    await cloudinary.uploader.destroy(publicId);
    res.json({ success: true, message: "Photo supprimée" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
