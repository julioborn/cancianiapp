"use client";

import { useActionState, useState } from "react";
import { signInWithEmail, signInWithProvider } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { AppleIcon, FacebookIcon, GoogleIcon } from "@/components/brand/provider-icons";
import { LogoMark } from "@/components/brand/logo-mark";

type EmailState = { error?: string; sent?: boolean; email?: string } | null;

export default function LoginPage() {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [state, formAction, pending] = useActionState<EmailState, FormData>(
    async (_prev, formData) => signInWithEmail(formData),
    null,
  );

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
        {state?.sent ? (
          <p className="rounded-2xl bg-cream-100/95 px-5 py-4 text-sm text-wine-950">
            Te enviamos un link de acceso a <strong>{state.email}</strong>. Abrilo desde este
            mismo dispositivo para entrar.
          </p>
        ) : showEmailForm ? (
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
              placeholder="Contraseña (si ya tenés una)"
              className="h-14 rounded-full bg-cream-100 px-5 text-wine-950 outline-none placeholder:text-wine-950/50"
            />
            {state?.error && <p className="px-2 text-sm text-gold-500">{state.error}</p>}
            <Button type="submit" variant="wine" className="w-full" disabled={pending}>
              {pending ? "Ingresando..." : "Continuar"}
            </Button>
            <p className="px-2 text-center text-xs text-cream-100/60">
              Con contraseña entrás al instante. Dejala vacía para recibir un link por e-mail.
            </p>
          </form>
        ) : (
          <>
            <button
              onClick={() => signInWithProvider("apple")}
              className="tap-feedback flex h-14 items-center justify-center gap-2 rounded-full bg-cream-100 font-semibold text-wine-950"
            >
              <AppleIcon className="size-5" />
              Continuar con Apple
            </button>
            <button
              onClick={() => setShowEmailForm(true)}
              className="tap-feedback flex h-14 items-center justify-center rounded-full bg-wine-800 font-semibold text-cream-100"
            >
              Continuar con e-mail
            </button>
            <div className="flex gap-3">
              <button
                onClick={() => signInWithProvider("google")}
                className="tap-feedback flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-wine-800 font-semibold text-cream-100"
              >
                <GoogleIcon className="size-5" />
                Google
              </button>
              <button
                onClick={() => signInWithProvider("facebook")}
                className="tap-feedback flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-wine-800 font-semibold text-cream-100"
              >
                <FacebookIcon className="size-5" />
                Facebook
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
