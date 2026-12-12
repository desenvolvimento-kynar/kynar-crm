import { createBrowserClient } from "@supabase/ssr";
import { supabaseAnonKey, supabaseUrl } from "./config";

/**
 * Conexão com o Supabase usada nas telas que rodam no navegador
 * (componentes com "use client"). Usa só a chave pública.
 */
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
