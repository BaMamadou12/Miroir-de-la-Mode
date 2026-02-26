// ═══════════════════════════════════════════════
// ROUTE : /api/commandes
// ═══════════════════════════════════════════════
import { Router } from "express";
import { Resend }  from "resend";
import supabase    from "../lib/supabase.js";
import dotenv      from "dotenv";
dotenv.config();

const router = Router();
const resend  = new Resend(process.env.RESEND_API_KEY);

// ── Config admin ──────────────────────────────────
const ADMIN_EMAIL    = process.env.ADMIN_EMAIL    || "mamadou.ba2@univ-thies.sn";
const ADMIN_WHATSAPP = process.env.ADMIN_WHATSAPP || "221774350647"; // +221 78 474 42 67

// ─── GET toutes les commandes (admin) ────────────
router.get("/", async (req, res) => {
  try {
    const { statut } = req.query;

    let query = supabase
      .from("commandes")
      .select("*")
      .order("created_at", { ascending: false });

    if (statut) query = query.eq("statut", statut);

    const { data, error } = await query;
    if (error) throw error;

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST créer une commande (client) ────────────
router.post("/", async (req, res) => {
  try {
    const {
      article_id, article_nom, article_prix, article_photo,
      taille, couleur,
      client_nom, client_telephone, client_adresse, note
    } = req.body;

    // Validation
    if (!article_nom || !article_prix || !client_nom || !client_telephone) {
      return res.status(400).json({
        success: false,
        error: "Champs obligatoires manquants"
      });
    }

    // Enregistrer la commande dans Supabase
    const { data, error } = await supabase
      .from("commandes")
      .insert([{
        article_id,
        article_nom,
        article_prix: parseInt(article_prix),
        article_photo,
        taille,
        couleur,
        client_nom,
        client_telephone,
        client_adresse,
        note,
        statut: "nouveau",
      }])
      .select()
      .single();

    if (error) throw error;

    // ─── Email de notification à l'admin ──────────
    try {
      await resend.emails.send({
        from:    "Miroir de la Mode <onboarding@resend.dev>",
        to:      ADMIN_EMAIL,
        subject: `🛍️ Nouvelle commande — ${article_nom}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FAFAF5;border-radius:12px;">
            <div style="background:#0A0A0A;padding:20px;border-radius:8px;text-align:center;margin-bottom:20px;border-bottom:3px solid #C9A84C;">
              <h1 style="color:#C9A84C;margin:0;font-size:1.5rem;">Miroir de la Mode</h1>
              <p style="color:rgba(255,255,255,0.5);margin:4px 0 0;font-size:.85rem;">La perfection de l'habillement</p>
            </div>

            <h2 style="color:#0A0A0A;border-bottom:2px solid #C9A84C;padding-bottom:8px;">
              🛍️ Nouvelle Commande
            </h2>

            <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
              <tr style="background:#F0EAE0;">
                <td style="padding:10px;font-weight:bold;color:#8B6914;width:35%;">Article</td>
                <td style="padding:10px;">${article_nom}</td>
              </tr>
              <tr>
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Prix</td>
                <td style="padding:10px;font-weight:bold;font-size:1.1rem;color:#C9A84C;">${parseInt(article_prix).toLocaleString("fr-FR")} FCFA</td>
              </tr>
              <tr style="background:#F0EAE0;">
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Taille</td>
                <td style="padding:10px;">${taille || "Non précisé"}</td>
              </tr>
              <tr>
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Couleur</td>
                <td style="padding:10px;">${couleur || "Non précisé"}</td>
              </tr>
              <tr style="background:#F0EAE0;">
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Client</td>
                <td style="padding:10px;font-weight:bold;">${client_nom}</td>
              </tr>
              <tr>
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Téléphone</td>
                <td style="padding:10px;">
                  <a href="tel:${client_telephone}" style="color:#C9A84C;font-weight:bold;">${client_telephone}</a>
                </td>
              </tr>
              ${client_adresse ? `
              <tr style="background:#F0EAE0;">
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Adresse</td>
                <td style="padding:10px;">${client_adresse}</td>
              </tr>` : ""}
              ${note ? `
              <tr>
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Note</td>
                <td style="padding:10px;font-style:italic;">${note}</td>
              </tr>` : ""}
              <tr style="background:#F0EAE0;">
                <td style="padding:10px;font-weight:bold;color:#8B6914;">Date</td>
                <td style="padding:10px;">${new Date().toLocaleString("fr-FR")}</td>
              </tr>
            </table>

            ${article_photo ? `
            <div style="text-align:center;margin-bottom:20px;">
              <img src="${article_photo}" alt="${article_nom}" style="max-width:200px;border-radius:10px;border:2px solid #C9A84C;"/>
            </div>` : ""}

            <div style="background:#0A0A0A;padding:15px;border-radius:8px;text-align:center;">
              <p style="color:rgba(255,255,255,0.5);margin:0;font-size:.8rem;">
                📍 Sor Saint-Louis, Sénégal &nbsp;|&nbsp;
                📱 +221 78 474 42 67
              </p>
            </div>
          </div>
        `,
      });
      console.log(`✅ Email envoyé à ${ADMIN_EMAIL}`);
    } catch (emailErr) {
      // L'email a échoué mais la commande est bien enregistrée
      console.error("❌ Erreur email:", emailErr.message);
    }

    // ─── Lien WhatsApp pour notification rapide ────
    // Format numéro international : 221XXXXXXXXX (sans + ni espaces)
    const phoneClean = ADMIN_WHATSAPP.replace(/[\s+\-()]/g, "");
    const whatsappMsg = encodeURIComponent(
      `🛍️ NOUVELLE COMMANDE\n\n` +
      `Article: ${article_nom}\n` +
      `Prix: ${parseInt(article_prix).toLocaleString("fr-FR")} FCFA\n` +
      `Taille: ${taille} | Couleur: ${couleur}\n` +
      `Client: ${client_nom}\n` +
      `Tel: ${client_telephone}\n` +
      `${client_adresse ? `Adresse: ${client_adresse}\n` : ""}` +
      `${note ? `Note: ${note}` : ""}`
    );
    const whatsappUrl = `https://wa.me/${phoneClean}?text=${whatsappMsg}`;
    console.log(`📱 WhatsApp URL: ${whatsappUrl}`);

    res.status(201).json({
      success: true,
      data,
      whatsapp_url: whatsappUrl,
      message: "Commande enregistrée avec succès",
    });

  } catch (err) {
    console.error("Erreur POST commande:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── PATCH modifier statut commande (admin) ───────
router.patch("/:id/statut", async (req, res) => {
  try {
    const { statut } = req.body;

    if (!["nouveau", "traite", "annule"].includes(statut)) {
      return res.status(400).json({
        success: false,
        error: "Statut invalide. Valeurs : nouveau | traite | annule"
      });
    }

    const { data, error } = await supabase
      .from("commandes")
      .update({ statut })
      .eq("id", req.params.id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── DELETE supprimer commande (admin) ────────────
router.delete("/:id", async (req, res) => {
  try {
    const { error } = await supabase
      .from("commandes")
      .delete()
      .eq("id", req.params.id);

    if (error) throw error;

    res.json({ success: true, message: "Commande supprimée" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;