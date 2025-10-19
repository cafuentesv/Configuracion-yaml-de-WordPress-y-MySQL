"use client";
import { useEffect, useState } from "react";

interface Colaborador { id: string; nombre: string; correo: string; area?: string; telefono?: string }

export default function DirectorioPage() {
  const [items, setItems] = useState<Colaborador[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/directorio").then(r=>r.json()).then(setItems).catch(()=>setItems([]));
  }, []);

  const filtered = items.filter((c) => {
    const q = query.toLowerCase();
    return (
      c.nombre.toLowerCase().includes(q) ||
      c.correo.toLowerCase().includes(q) ||
      (c.area || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Directorio</h1>
      <input
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        placeholder="Buscar por nombre, correo o área"
        className="w-full border rounded-md px-3 py-2 bg-white text-black"
      />
      {filtered.length === 0 ? (
        <p className="text-[color:var(--muted)]">Sin resultados.</p>
      ) : (
        <ul className="divide-y">
          {filtered.map((c)=> (
            <li key={c.id} className="py-3">
              <div className="font-medium">{c.nombre}</div>
              <div className="text-sm text-[color:var(--muted)]">{c.correo} {c.area ? `• ${c.area}`: ""} {c.telefono ? `• ${c.telefono}`: ""}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
