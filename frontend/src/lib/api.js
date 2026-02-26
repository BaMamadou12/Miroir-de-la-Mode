// ═══════════════════════════════════════════════
// lib/api.js — Client API pour le frontend
// Toutes les requêtes vers le backend Node.js
// ═══════════════════════════════════════════════

const API_URL = import.meta.env.VITE_API_URL || "/api";

// Helper fetch avec gestion d'erreurs
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || "Erreur serveur");
  }
  return json.data;
}

// ─── ARTICLES ─────────────────────────────────────
export const articlesAPI = {
  // Récupérer tous les articles (avec filtres optionnels)
  getAll: ({ categorie, search } = {}) => {
    const params = new URLSearchParams();
    if (categorie && categorie !== "all") params.set("categorie", categorie);
    if (search) params.set("search", search);
    const qs = params.toString();
    return request(`/articles${qs ? `?${qs}` : ""}`);
  },

  // Récupérer un article par ID
  getOne: (id) => request(`/articles/${id}`),

  // Créer un article (admin)
  create: (data) => request("/articles", {
    method: "POST",
    body: JSON.stringify(data),
  }),

  // Modifier un article (admin)
  update: (id, data) => request(`/articles/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  }),

  // Supprimer un article (admin)
  delete: (id) => request(`/articles/${id}`, { method: "DELETE" }),
};

// ─── COMMANDES ────────────────────────────────────
export const commandesAPI = {
  // Récupérer toutes les commandes (admin)
  getAll: ({ statut } = {}) => {
    const params = new URLSearchParams();
    if (statut) params.set("statut", statut);
    const qs = params.toString();
    return request(`/commandes${qs ? `?${qs}` : ""}`);
  },

  // Créer une commande (client)
  create: (data) => request("/commandes", {
    method: "POST",
    body: JSON.stringify(data),
  }),

  // Changer le statut d'une commande (admin)
  updateStatut: (id, statut) => request(`/commandes/${id}/statut`, {
    method: "PATCH",
    body: JSON.stringify({ statut }),
  }),

  // Supprimer une commande (admin)
  delete: (id) => request(`/commandes/${id}`, { method: "DELETE" }),
};

// ─── UPLOAD PHOTO ─────────────────────────────────
export const uploadAPI = {
  // Upload une photo vêtement → retourne l'URL Cloudinary
  uploadPhoto: async (file) => {
    const formData = new FormData();
    formData.append("photo", file);

    const res = await fetch(`${API_URL}/upload/article`, {
      method: "POST",
      body: formData, // pas de Content-Type ici (multipart automatique)
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.error || "Erreur upload");
    return json.url;
  },
};
