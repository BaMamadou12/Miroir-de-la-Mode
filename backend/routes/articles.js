// ═══════════════════════════════════════════════
// ROUTE : /api/articles
// ═══════════════════════════════════════════════
import { Router } from "express";
import supabase    from "../lib/supabase.js";

const router = Router();

// ─── GET tous les articles ────────────────────────
// GET /api/articles
// GET /api/articles?categorie=boubou
// GET /api/articles?search=kaftan
router.get("/", async (req, res) => {
  try {
    const { categorie, search } = req.query;

    let query = supabase
      .from("articles")
      .select("*")
      .eq("actif", true)
      .order("created_at", { ascending: false });

    if (categorie && categorie !== "all") {
      query = query.eq("categorie", categorie);
    }

    if (search) {
      query = query.or(`nom.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    res.json({ success: true, data });
  } catch (err) {
    console.error("Erreur GET articles:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── GET un article par ID ────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("id", req.params.id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, error: "Article non trouvé" });

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST créer un article (admin) ───────────────
router.post("/", async (req, res) => {
  try {
    const {
      nom, description, prix, stock,
      categorie, tailles, couleurs,
      matiere, badge, photo_url, emoji
    } = req.body;

    if (!nom || !prix || !categorie) {
      return res.status(400).json({
        success: false,
        error: "Champs obligatoires : nom, prix, categorie"
      });
    }

    const { data, error } = await supabase
      .from("articles")
      .insert([{
        nom,
        description,
        prix: parseInt(prix),
        stock: parseInt(stock) || 0,
        categorie,
        tailles: tailles || [],
        couleurs: couleurs || [],
        matiere,
        badge,
        photo_url,
        emoji: emoji || "👗",
        actif: true,
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ success: true, data });
  } catch (err) {
    console.error("Erreur POST article:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── PUT modifier un article (admin) ─────────────
router.put("/:id", async (req, res) => {
  try {
    const {
      nom, description, prix, stock,
      categorie, tailles, couleurs,
      matiere, badge, photo_url, emoji, actif
    } = req.body;

    const updates = {};
    if (nom        !== undefined) updates.nom        = nom;
    if (description!== undefined) updates.description= description;
    if (prix       !== undefined) updates.prix       = parseInt(prix);
    if (stock      !== undefined) updates.stock      = parseInt(stock);
    if (categorie  !== undefined) updates.categorie  = categorie;
    if (tailles    !== undefined) updates.tailles    = tailles;
    if (couleurs   !== undefined) updates.couleurs   = couleurs;
    if (matiere    !== undefined) updates.matiere    = matiere;
    if (badge      !== undefined) updates.badge      = badge;
    if (photo_url  !== undefined) updates.photo_url  = photo_url;
    if (emoji      !== undefined) updates.emoji      = emoji;
    if (actif      !== undefined) updates.actif      = actif;

    const { data, error } = await supabase
      .from("articles")
      .update(updates)
      .eq("id", req.params.id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (err) {
    console.error("Erreur PUT article:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── DELETE supprimer un article (admin) ─────────
router.delete("/:id", async (req, res) => {
  try {
    // Soft delete : on met actif = false
    const { error } = await supabase
      .from("articles")
      .update({ actif: false })
      .eq("id", req.params.id);

    if (error) throw error;

    res.json({ success: true, message: "Article supprimé" });
  } catch (err) {
    console.error("Erreur DELETE article:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
