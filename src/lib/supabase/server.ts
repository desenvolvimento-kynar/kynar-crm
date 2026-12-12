import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseAnonKey, supabaseUrl } from "./config";

/**
 * Conexão com o Supabase usada no servidor (páginas, Server Actions e rotas
 * de API). A sessão do usuário logado é lida dos cookies.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Chamado a partir de uma página (Server Component), onde não dá
          // para gravar cookies. Sem problema: o proxy.ts renova a sessão.
        }
      },
    },
  });
}
