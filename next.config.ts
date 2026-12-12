import type { NextConfig } from "next";

// Configuração do Next.js.
// O "cacheComponents" foi deixado desligado de propósito: no CRM quase todas as
// telas dependem do usuário logado, então elas são sempre geradas na hora.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
