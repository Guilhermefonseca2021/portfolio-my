import Link from "next/link";
import { RouteLabel } from "@/components/ui/route-label";

const ROTAS = [
  { method: "GET", path: "/", label: "início" },
  { method: "GET", path: "/#sobre", label: "sobre" },
  { method: "GET", path: "/#especialidades", label: "serviços" },
  { method: "GET", path: "/projects", label: "projetos" },
  { method: "POST", path: "/#contato", label: "contato" },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden px-6 py-24">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0" />
      <div className="relative mx-auto w-full max-w-3xl">
        <RouteLabel method="GET" path="/rota-inexistente" />
        <h1 className="mt-8 font-display text-7xl font-bold uppercase leading-[0.92] tracking-tight lg:text-9xl">
          <span className="gradient-name">404</span>
        </h1>
        <p className="mt-6 font-display text-3xl font-medium tracking-tight lg:text-4xl">
          Essa rota <em className="font-serif italic font-normal text-primary">não existe.</em>
        </p>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          A página que você procurou não foi encontrada — mas a API responde
          com as rotas válidas abaixo.
        </p>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="font-mono text-[11px] text-muted-foreground">response.json</span>
            <span className="font-mono text-[11px] font-bold text-destructive">404 Not Found</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-muted-foreground">
{`{
  "erro": "rota não encontrada",
  "status": 404,
  "rotas_validas": ["/", "/#sobre", "/#especialidades", "/projects", "/#contato"]
}`}
          </pre>
          <ul className="divide-y divide-border border-t border-border">
            {ROTAS.map((rota) => (
              <li key={rota.path}>
                <Link
                  href={rota.path}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-primary/5"
                >
                  <RouteLabel method={rota.method} path={rota.path} />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {rota.label} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
