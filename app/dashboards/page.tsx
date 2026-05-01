import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LogoutButton from "../components/LogoutButton";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const email = cookieStore.get("email")?.value;

  if (!token || !email) {
    redirect("/login");
    
  }

  return (
    <div>
      <h1>Dashboard sécurisé 🔒</h1>
      <p>Bienvenue, {email}</p>
      <LogoutButton />
    </div>
  );
}