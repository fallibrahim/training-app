"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddUsers() {
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      setName("");       // 🔥 reset input
      router.refresh();  // 🔥 refresh data
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  return (
    <div>
      <h1>Add User</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter user name"
        />

        <button type="submit">Add User</button>
      </form>
    </div>
  );
}