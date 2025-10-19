import { NextResponse } from "next/server";
import { readJsonArray, writeJsonArray, generateId } from "@/lib/storage";

export interface Documento {
  id: string;
  titulo: string;
  url: string;
  categoria?: string;
}

const FILE = "documentos.json";

export async function GET() {
  const items = await readJsonArray<Documento>(FILE);
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Documento>;
  if (!body.titulo || !body.url) {
    return NextResponse.json({ error: "Título y URL requeridos" }, { status: 400 });
  }
  const items = await readJsonArray<Documento>(FILE);
  const nuevo: Documento = {
    id: generateId("doc"),
    titulo: body.titulo,
    url: body.url,
    categoria: body.categoria || "General",
  } as Documento;
  items.unshift(nuevo);
  await writeJsonArray(FILE, items);
  return NextResponse.json(nuevo, { status: 201 });
}
