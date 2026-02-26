// ═══════════════════════════════════════════════
// MIROIR DE LA MODE — Backend Express + Node.js
// ═══════════════════════════════════════════════
import express     from "express";
import cors        from "cors";
import fileUpload  from "express-fileupload";
import dotenv      from "dotenv";

import articlesRouter  from "./routes/articles.js";
import commandesRouter from "./routes/commandes.js";
import uploadRouter    from "./routes/upload.js";

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 4000;

// ─── MIDDLEWARES ──────────────────────────────────
app.use(cors({
  origin: [
    "http://localhost:5173",        // dev local
    "https://miroirdelamode.com",   // production
    "https://miroir-de-la-mode.vercel.app"
  ],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  useTempFiles: true,
  tempFileDir: "/tmp/",
}));

// ─── ROUTES ───────────────────────────────────────
app.use("/api/articles",  articlesRouter);
app.use("/api/commandes", commandesRouter);
app.use("/api/upload",    uploadRouter);

// ─── HEALTH CHECK ─────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Miroir de la Mode API",
    version: "1.0.0",
  });
});

// ─── ERREURS GLOBALES ─────────────────────────────
app.use((err, req, res, next) => {
  console.error("Erreur serveur:", err.message);
  res.status(500).json({ error: "Erreur interne du serveur" });
});

// ─── DÉMARRAGE ────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Miroir de la Mode API`);
  console.log(`   → http://localhost:${PORT}`);
  console.log(`   → Supabase: ${process.env.SUPABASE_URL ? "✅ Connecté" : "❌ Non configuré"}`);
  console.log(`   → Cloudinary: ${process.env.CLOUDINARY_CLOUD_NAME ? "✅ Connecté" : "❌ Non configuré"}`);
  console.log(`   → Resend: ${process.env.RESEND_API_KEY ? "✅ Connecté" : "❌ Non configuré"}\n`);
});
