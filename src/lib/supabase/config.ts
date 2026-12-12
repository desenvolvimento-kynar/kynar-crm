// Lê as variáveis de ambiente do Supabase em um só lugar.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** Indica se as duas variáveis do Supabase foram preenchidas. */
export const supabaseConfigurado = Boolean(supabaseUrl && supabaseAnonKey);
