import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();

  const file = formData.get("file") as File;

  if (!file) {
  return NextResponse.json({ error: "Aucun fichier" }, { status: 400 });
}

  console.log(file.name);

  return NextResponse.json({ message: "Fichier reçu" });
}