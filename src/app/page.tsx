import { MarcaKynar } from "@/components/marca-kynar";
import { supabaseConfigurado } from "@/lib/supabase/config";

// Página inicial provisória. Ela será trocada pela tela de login (Pedido 3)
// e pelo painel do vendedor (Pedido 7).

const modulos = [
  { nome: "Acesso por convite", descricao: "Login, perfis e liberação pelo superadmin." },
  { nome: "Empresas e contatos", descricao: "Cadastro com consulta de CNPJ e decisores." },
  { nome: "Prospecção", descricao: "Importação de planilhas (Casa dos Dados, Apollo, bases próprias)." },
  { nome: "Funil de vendas", descricao: "Quadro Kanban com oportunidades e tarefas." },
  { nome: "Início", descricao: "Painel do vendedor e do gestor." },
];

export default function PaginaInicial() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-marca-700">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <MarcaKynar claro />
          <span className="text-sm text-marca-100">Fase 1</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <h1 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
          Bem-vindo ao CRM da Kynar
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Inventário de estoque, inventário patrimonial, sistema WMS e locação
          de coletores de dados: toda a prospecção e as vendas em um só lugar.
        </p>

        <div
          className={`mt-6 rounded-lg border px-4 py-3 text-sm ${
            supabaseConfigurado
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          {supabaseConfigurado
            ? "Banco de dados (Supabase) configurado."
            : "Banco de dados ainda não configurado: preencha NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY."}
        </div>

        <h2 className="mt-10 text-lg font-semibold text-zinc-900">
          O que vem nesta fase
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modulos.map((modulo) => (
            <li
              key={modulo.nome}
              className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <p className="font-medium text-marca-700">{modulo.nome}</p>
              <p className="mt-1 text-sm text-zinc-600">{modulo.descricao}</p>
              <span className="mt-3 inline-block rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">
                Em construção
              </span>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-500">
        Kynar · uso interno
      </footer>
    </div>
  );
}
