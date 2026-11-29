"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { register as registerUser } from "@/services/auth.service";

const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rePassword: z.string(),
  phone: z.string().min(10, "Enter a valid phone number")
}).refine((values) => values.password === values.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"]
});
type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const mutation = useMutation({ mutationFn: registerUser });

  return (
    <>
      <Link href="/" className="font-bold text-green-700">FreshCart</Link>
      <h1 className="mt-5 text-2xl font-bold">Create account</h1>
      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} className="mt-5 space-y-3">
        {([
          ["name", "Name", "text"],
          ["email", "Email", "email"],
          ["password", "Password", "password"],
          ["rePassword", "Confirm password", "password"],
          ["phone", "Phone", "tel"]
        ] as const).map(([name, label, type]) => (
          <label key={name} className="block text-sm font-medium">{label}
            <input {...register(name)} type={type} className="mt-1 w-full rounded-lg border p-3 outline-green-600" />
            {errors[name] && <span className="text-xs text-red-600">{errors[name]?.message}</span>}
          </label>
        ))}
        {mutation.isError && <p className="text-sm text-red-600">Registration failed. Check the entered data.</p>}
        {mutation.isSuccess && <p className="text-sm text-green-700">Account created successfully.</p>}
        <button disabled={mutation.isPending} className="w-full rounded-lg bg-green-700 p-3 font-semibold text-white disabled:opacity-60">{mutation.isPending ? "Creating..." : "Create account"}</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">Already registered? <Link href="/login" className="font-semibold text-green-700">Login</Link></p>
    </>
  );
}
