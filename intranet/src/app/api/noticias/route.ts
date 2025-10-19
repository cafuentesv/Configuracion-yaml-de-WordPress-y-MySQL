import { NextResponse } from "next/server";
import { readJsonArray, writeJsonArray, generateId } from "@/lib/storage";

export interface Noticia {
  id: string;
  titulo: string;
  cuerpo?: string;
  fecha: string; // ISO date
}

const FILE = "noticias.json";

export async function GET() {
  const items = await readJsonArray<Noticia>(FILE);
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const payload = (await req.json()) as Partial<Noticia>;
  if (!payload.titulo) {
    return NextResponse.json({ error: "Titulo requerido" }, { status: 400 });
  }
  const items = await readJsonArray<Noticia>(FILE);
  const item: Noticia = {
    id: generateId("noticia"),
    titulo: payload.titulo!,
    cuerpo: payload.cuerpo || "",
    fecha: payload.fecha || new Date().toISOString().slice(0, 10),
  };
  items.unshift(item);
  await writeJsonArray(FILE, items);
  return NextResponse.json(item, { status: 201 });
}
