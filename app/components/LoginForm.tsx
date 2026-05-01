"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

const schema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(4, "Mot de passe trop court"),
});

type FormData = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      router.push("/dashboards"); // ✅ redirection
    } else {
      alert("Erreur login");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input placeholder="Email" {...register("email")} />
        {errors.email && <p className="bg-red-400 text-white py-2 px-4 w-64 my-2 ">{errors.email.message}</p>}
      </div>

      <div>
        <input type="password" {...register("password")} />
        {errors.password && <p className="bg-red-400 text-white py-2 px-4 w-64">{errors.password.message}</p>}
      </div>

      <button type="submit">Login</button>
    </form>
  );
}