-- ═══════════════════════════════════════════════════
-- MIROIR DE LA MODE — Schema PostgreSQL (Supabase)
-- Copiez et exécutez ce code dans :
-- Supabase Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════

-- ─── TABLE ARTICLES ───────────────────────────────
CREATE TABLE articles (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nom         VARCHAR(255) NOT NULL,
  description TEXT,
  prix        INTEGER NOT NULL,  -- en FCFA
  stock       INTEGER DEFAULT 0,
  categorie   VARCHAR(100) NOT NULL,
  tailles     TEXT[] DEFAULT '{}',      -- ex: ["S","M","L","XL"]
  couleurs    TEXT[] DEFAULT '{}',      -- ex: ["Blanc","Bleu"]
  matiere     VARCHAR(255),
  badge       VARCHAR(100),
  photo_url   TEXT,                     -- URL Cloudinary
  emoji       VARCHAR(10) DEFAULT '👗',
  actif       BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE COMMANDES ──────────────────────────────
CREATE TABLE commandes (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  article_id      UUID REFERENCES articles(id) ON DELETE SET NULL,
  article_nom     VARCHAR(255) NOT NULL,
  article_prix    INTEGER NOT NULL,
  article_photo   TEXT,
  taille          VARCHAR(50),
  couleur         VARCHAR(100),
  client_nom      VARCHAR(255) NOT NULL,
  client_telephone VARCHAR(50) NOT NULL,
  client_adresse  TEXT,
  note            TEXT,
  statut          VARCHAR(50) DEFAULT 'nouveau',  -- nouveau | traite | annule
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE ADMIN ──────────────────────────────────
CREATE TABLE admins (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email      VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TRIGGER updated_at ───────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER articles_updated_at
  BEFORE UPDATE ON articles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ─── SÉCURITÉ RLS (Row Level Security) ────────────
ALTER TABLE articles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE commandes ENABLE ROW LEVEL SECURITY;

-- Articles : lecture publique pour tout le monde
CREATE POLICY "Articles visibles par tous"
  ON articles FOR SELECT
  USING (actif = true);

-- Articles : écriture seulement pour les admins authentifiés
CREATE POLICY "Articles modifiables par admin"
  ON articles FOR ALL
  USING (auth.role() = 'authenticated');

-- Commandes : insertion publique (clients peuvent commander)
CREATE POLICY "Commandes créées par tous"
  ON commandes FOR INSERT
  WITH CHECK (true);

-- Commandes : lecture seulement pour admins
CREATE POLICY "Commandes lues par admin"
  ON commandes FOR SELECT
  USING (auth.role() = 'authenticated');

-- Commandes : modification seulement pour admins
CREATE POLICY "Commandes modifiées par admin"
  ON commandes FOR UPDATE
  USING (auth.role() = 'authenticated');

-- ─── DONNÉES DE TEST ──────────────────────────────
INSERT INTO articles (nom, description, prix, stock, categorie, tailles, couleurs, matiere, badge, emoji) VALUES
('Grand Boubou Royal',    'Boubou traditionnel en bazin riche, broderies dorées à la main.',    45000, 8,  'boubou',  ARRAY['M','L','XL','XXL'], ARRAY['Blanc ivoire','Bleu nuit','Or champagne'], 'Bazin riche',         'Bestseller', '👘'),
('Robe Wax Sunset',       'Robe longue en wax africain, motifs soleil et couleurs chaudes.',    28000, 12, 'wax',     ARRAY['S','M','L','XL'],   ARRAY['Orange','Jaune miel','Rouge corail'],    'Wax 100% coton',      'Nouveau',    '👗'),
('Kaftan Princesse',      'Kaftan de cérémonie avec broderies traditionnelles élégantes.',      55000, 5,  'kaftan',  ARRAY['S','M','L','XL'],   ARRAY['Rose gold','Violet royal','Noir et or'], 'Soie naturelle',      'Premium',    '🥻'),
('Dashiki Festival',      'Dashiki coloré parfait pour les occasions festives africaines.',     18000, 20, 'dashiki', ARRAY['S','M','L','XL'],   ARRAY['Multicolore','Bleu & blanc'],            'Coton léger',         '',           '👕'),
('Ensemble Kente Elite',  'Ensemble 2 pièces en tissu kente ghanéen authentique.',              72000, 3,  'kente',   ARRAY['M','L','XL'],       ARRAY['Or & vert','Or & rouge'],                'Kente authentique',   '-10%',       '🩱'),
('Boubou Mariée',         'Boubou de mariage avec perles et broderies exclusives.',            120000, 2,  'boubou',  ARRAY['S','M','L','XL'],   ARRAY['Blanc pur','Crème et or'],               'Bazin + tulle',       'Exclusif',   '👰');
