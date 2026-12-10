"use client";

import { useActionState, useState } from "react";
import { signInWithPassword, signUpWithPassword } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/logo-mark";

type FormState = { error?: string; confirmEmailSent?: boolean; email?: string } | null;

export default function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  const [state, formAction, pending] = useActionState<FormState, FormData>(async (_prev, formData) => {
    return mode === "signin" ? signInWithPassword(formData) : signUpWithPassword(formData);
  }, null);

  return (
    <main className="relative flex min-h-dvh flex-col justify-end overflow-hidden bg-wine-gradient px-6 pb-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(242,183,53,0.12),transparent_55%)]" />

      <div className="relative z-10 mb-auto flex items-start justify-between pt-14">
        <div>
          <p className="font-display text-xs font-semibold tracking-widest text-cream-100 uppercase">
            Abastecedora Calchaquí SRL
          </p>
          <h1 className="mt-2 font-display text-5xl leading-[0.95] font-bold text-gold-500 italic">
            tradición
            <br />
            que se
            <br />
            comparte
          </h1>
        </div>
        <LogoMark className="size-16 text-gold-500" />
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        {state?.confirmEmailSent ? (
          <p className="rounded-2xl bg-cream-100/95 px-5 py-4 text-sm text-wine-950">
            Te enviamos un e-mail de confirmación a <strong>{state.email}</strong>. Confirmá tu
            cuenta desde ahí para poder ingresar.
          </p>
        ) : (
          <form action={formAction} className="flex flex-col gap-3">
            <input
              name="email"
              type="email"
              required
              placeholder="tu@email.com"
              className="h-14 rounded-full bg-cream-100 px-5 text-wine-950 outline-none placeholder:text-wine-950/50"
            />
            <input
              name="password"
              type="password"
              required
              minLength={6}
              placeholder="Contraseña"
              className="h-14 rounded-full bg-cream-100 px-5 text-wine-950 outline-none placeholder:text-wine-950/50"
            />
            {state?.error && <p className="px-2 text-sm text-gold-500">{state.error}</p>}
            <Button type="submit" variant="wine" className="w-full" disabled={pending}>
              {pending
                ? mode === "signin"
                  ? "Ingresando..."
                  : "Creando cuenta..."
                : mode === "signin"
                  ? "Ingresar"
                  : "Crear cuenta"}
            </Button>
            <button
              type="button"
              onClick={() => setMode((m) => (m === "signin" ? "signup" : "signin"))}
              className="tap-feedback px-2 text-center text-sm text-cream-100/70 underline"
            >
              {mode === "signin" ? "¿No tenés cuenta? Creá una" : "¿Ya tenés cuenta? Iniciá sesión"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
