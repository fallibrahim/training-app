import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  
  // Supprime le cookie (remplace 'token' par le nom de ton cookie)
  cookieStore.delete("token");

  return NextResponse.json({ message: "Déconnecté" });
}
