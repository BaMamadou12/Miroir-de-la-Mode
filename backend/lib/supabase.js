// ─── Client Supabase (Backend) ────────────────────
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY  // clé service = accès total (backend uniquement)
);

export default supabase;
