"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { login } from "@/services/auth.service";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters")
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const mutation = useMutation({ mutationFn: login });

  return (
    <>
      <Link href="/" className="font-bold text-green-700">FreshCart</Link>
      <h1 className="mt-5 text-2xl font-bold">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Sign in to your account.</p>
      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">Email
          <input {...register("email")} type="email" className="mt-1 w-full rounded-lg border p-3 outline-green-600" />
          {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
        </label>
        <label className="block text-sm font-medium">Password
          <input {...register("password")} type="password" className="mt-1 w-full rounded-lg border p-3 outline-green-600" />
          {errors.password && <span className="text-xs text-red-600">{errors.password.message}</span>}
        </label>
        {mutation.isError && <p className="text-sm text-red-600">Login failed. Check your details and try again.</p>}
        {mutation.isSuccess && <p className="text-sm text-green-700">Login request succeeded. Token received.</p>}
        <button disabled={mutation.isPending} className="w-full rounded-lg bg-green-700 p-3 font-semibold text-white disabled:opacity-60">{mutation.isPending ? "Signing in..." : "Login"}</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">No account? <Link href="/register" className="font-semibold text-green-700">Register</Link></p>
    </>
  );
}
