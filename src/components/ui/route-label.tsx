import { cn } from "@/lib/utils";

const METHOD_STYLES: Record<string, string> = {
  GET: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  POST: "bg-primary/15 text-primary",
  PUT: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  PATCH: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
  DELETE: "bg-destructive/15 text-destructive",
};

/** Rótulo mono no conceito "portfólio como API": GET /rota → 200 OK */
export function RouteLabel({
  method = "GET",
  path,
  status,
  className,
}: {
  method?: string;
  path: string;
  status?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium tracking-wider",
        className
      )}
    >
      <span
        className={cn(
          "rounded-md px-2 py-0.5 font-bold",
          METHOD_STYLES[method] ?? METHOD_STYLES.GET
        )}
      >
        {method}
      </span>
      <span className="text-muted-foreground">{path}</span>
      {status && (
        <>
          <span aria-hidden="true" className="text-muted-foreground">→</span>
          <span className="text-emerald-600 dark:text-emerald-400">{status}</span>
        </>
      )}
    </span>
  );
}
