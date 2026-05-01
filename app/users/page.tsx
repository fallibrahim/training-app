/* eslint-disable @typescript-eslint/no-explicit-any */
import UsersSection from "../components/UsersSection";

export default async function PageUsers() {
  const res = await fetch("http://localhost:3000/api/users");
  const users = await res.json();

  return (
    <div>
      <h1 className="text-3xl font-bold">Users</h1>

      {/* 🔥 bouton + formulaire */}
      <UsersSection />

      {/* 🔥 liste */}
      <ul>
        {users.map((user: any) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}