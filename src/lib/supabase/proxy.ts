import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseAnonKey, supabaseConfigurado, supabaseUrl } from "./config";

/**
 * Roda antes de cada página para manter a sessão do usuário renovada.
 * As regras de "quem pode ver o quê" entram no Pedido 3 (login e perfis).
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Enquanto o Supabase não estiver configurado, o site abre normalmente.
  if (!supabaseConfigurado) return response;

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // Não coloque código entre createServerClient e getClaims():
  // é esta chamada que renova o token de acesso quando ele expira.
  await supabase.auth.getClaims();

  return response;
}
