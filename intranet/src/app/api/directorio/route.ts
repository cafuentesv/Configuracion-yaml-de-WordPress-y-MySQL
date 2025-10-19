import { NextResponse } from "next/server";
import { readJsonArray, writeJsonArray, generateId } from "@/lib/storage";

export interface Colaborador {
  id: string;
  nombre: string;
  correo: string;
  area?: string;
  telefono?: string;
}

const FILE = "directorio.json";

export async function GET() {
  const items = await readJsonArray<Colaborador>(FILE);
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Colaborador>;
  if (!body.nombre || !body.correo) {
    return NextResponse.json({ error: "Nombre y correo requeridos" }, { status: 400 });
  }
  const items = await readJsonArray<Colaborador>(FILE);
  const nuevo: Colaborador = {
    id: generateId("col"),
    nombre: body.nombre,
    correo: body.correo,
    area: body.area || "",
    telefono: body.telefono || "",
  } as Colaborador;
  items.push(nuevo);
  await writeJsonArray(FILE, items);
  return NextResponse.json(nuevo, { status: 201 });
}
