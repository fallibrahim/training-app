"use client";

import { useState } from "react";
import AddUsers from "./addUsers";

const UsersSection = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {showForm ? "Fermer" : "Ajouter user"}
      </button>
      {showForm && <AddUsers />}
    </div>
  );
};

export default UsersSection;