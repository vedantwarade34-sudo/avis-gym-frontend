import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { useAdminLogin } from "@/lib/api-client";
import { Button } from "@/components/ui/button";

type FormData = { password: string };

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const { mutate, isPending } = useAdminLogin({
    mutation: {
      onSuccess: ({ token }) => {
        localStorage.setItem("forge_admin_token", token);
        navigate("/admin/dashboard");
      },
      onError: () => {
        setError("Invalid password. Access denied.");
      },
    },
  });

  const onSubmit = (data: FormData) => {
    setError("");
    mutate({ data: { password: data.password } });
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-white/30 mb-3">
          Forge Gym
        </p>
        <h1 className="font-display text-5xl font-bold uppercase tracking-tighter text-white mb-12">
          Admin
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div>
            <input
              {...register("password", { required: "Password required" })}
              type="password"
              placeholder="PASSWORD"
              autoFocus
              disabled={isPending}
              className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors uppercase tracking-widest text-sm"
            />
            {errors.password && (
              <p className="mt-2 text-xs text-red-400 uppercase tracking-widest">
                {errors.password.message}
              </p>
            )}
          </div>

          {error && (
            <p className="text-xs text-red-400 uppercase tracking-widest -mt-2">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="w-full rounded-none h-14 bg-white text-black hover:bg-white/90 uppercase tracking-[0.2em] font-bold text-sm disabled:opacity-50"
          >
            {isPending ? "Verifying..." : "Enter"}
          </Button>
        </form>

        <p className="mt-8 text-white/20 text-xs uppercase tracking-widest text-center">
          Restricted access
        </p>
      </div>
    </div>
  );
}
