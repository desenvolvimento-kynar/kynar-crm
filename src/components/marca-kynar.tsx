/** Nome "KYNAR" com o selo "CRM", usado no topo das telas. */
export function MarcaKynar({ claro = false }: { claro?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`text-xl font-bold tracking-[0.2em] ${claro ? "text-white" : "text-marca-700"}`}
      >
        KYNAR
      </span>
      <span
        className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
          claro ? "bg-white/15 text-white" : "bg-marca-100 text-marca-700"
        }`}
      >
        CRM
      </span>
    </span>
  );
}
