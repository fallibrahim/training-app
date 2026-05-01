import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  if (email === "admin@example.com" && password === "password") {
    const response = NextResponse.json({ user: { email } });

    // ✅ cookie côté serveur
    response.cookies.set("token", "fake-jwt-token");
    response.cookies.set("email", email);

    return response;
  }

  return NextResponse.json(
    { error: "Invalid credentials" },
    { status: 401 }
  );
}