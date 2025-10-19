"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NuevaNoticiaPage() {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [cuerpo, setCuerpo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/noticias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, cuerpo }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Error al crear");
      }
      router.push("/noticias");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold mb-4">Nueva noticia</h1>
      <form onSubmit={onSubmit} className="card p-5 space-y-4">
        <div>
          <label className="block text-sm mb-1">Título</label>
          <input className="w-full border rounded-md px-3 py-2 bg-white text-black" value={titulo} onChange={(e)=>setTitulo(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Contenido</label>
          <textarea className="w-full border rounded-md px-3 py-2 min-h-40 bg-white text-black" value={cuerpo} onChange={(e)=>setCuerpo(e.target.value)} />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading? "Guardando...":"Guardar"}</button>
          <button type="button" className="btn btn-ghost" onClick={()=>history.back()}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
