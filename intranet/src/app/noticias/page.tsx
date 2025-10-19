import Link from "next/link";

async function getNoticias() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/noticias`, { cache: "no-store" });
  if (!res.ok) return [];
  return (await res.json()) as { id: string; titulo: string; fecha: string }[];
}

export default async function NoticiasPage() {
  const noticias = await getNoticias();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Noticias</h1>
        <Link href="/noticias/nueva" className="btn btn-primary">Nueva</Link>
      </div>
      {noticias.length === 0 ? (
        <p className="text-[color:var(--muted)]">No hay noticias aún.</p>
      ) : (
        <div className="grid gap-3">
          {noticias.map((n) => (
            <article key={n.id} className="card">
              <div className="card-body">
                <h2 className="font-medium">{n.titulo}</h2>
                <p className="text-xs text-[color:var(--muted)]">{n.fecha}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
