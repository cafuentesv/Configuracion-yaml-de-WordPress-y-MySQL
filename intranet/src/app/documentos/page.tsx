"use client";
import { useEffect, useState } from "react";

interface Documento { id: string; titulo: string; url: string; categoria?: string }

export default function DocumentosPage() {
  const [items, setItems] = useState<Documento[]>([]);
  const [titulo, setTitulo] = useState("");
  const [url, setUrl] = useState("");
  const [categoria, setCategoria] = useState("General");

  useEffect(() => {
    fetch("/api/documentos").then(r=>r.json()).then(setItems).catch(()=>setItems([]));
  }, []);

  async function addDoc(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/documentos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, url, categoria }),
    });
    if (res.ok) {
      const nuevo = await res.json();
      setItems((prev)=> [nuevo, ...prev]);
      setTitulo("");
      setUrl("");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Documentos</h1>

      <form onSubmit={addDoc} className="card p-4 grid gap-3 md:grid-cols-3">
        <input className="border rounded-md px-3 py-2 bg-white text-black" placeholder="Título" value={titulo} onChange={(e)=>setTitulo(e.target.value)} required />
        <input className="border rounded-md px-3 py-2 bg-white text-black" placeholder="URL" value={url} onChange={(e)=>setUrl(e.target.value)} required />
        <div className="flex gap-3">
          <input className="border rounded-md px-3 py-2 bg-white text-black flex-1" placeholder="Categoría" value={categoria} onChange={(e)=>setCategoria(e.target.value)} />
          <button className="btn btn-primary" type="submit">Agregar</button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="text-[color:var(--muted)]">Sin documentos.</p>
      ) : (
        <ul className="grid gap-3">
          {items.map((d)=> (
            <li key={d.id} className="card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{d.titulo}</div>
                  <div className="text-xs text-[color:var(--muted)]">{d.categoria}</div>
                </div>
                <a className="btn btn-secondary" href={d.url} target="_blank" rel="noreferrer">Abrir</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
