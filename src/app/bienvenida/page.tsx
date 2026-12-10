import Link from "next/link";
import { ArrowRight, Settings } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LogoMark } from "@/components/brand/logo-mark";

export default async function BienvenidaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const firstName =
    (user?.user_metadata?.full_name as string | undefined)?.split(" ")[0] ??
    user?.email?.split("@")[0] ??
    "";

  return (
    <main className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-wine-gradient px-6 py-14">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-xs font-semibold tracking-widest text-cream-100 uppercase">
            Abastecedora Calchaquí SRL
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[0.95] font-bold text-gold-500 italic">
            tradición
            <br />
            que se
            <br />
            comparte
          </h1>
        </div>
        <LogoMark className="size-14 text-gold-500" />
      </div>

      <div>
        <h2 className="font-sans text-2xl font-semibold text-cream-100">
          Bienvenido
          <br />
          <span className="text-gold-500">{firstName || "a el Corte"}</span>
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/80">
          En <strong>Canciani</strong> producimos lo que vendemos, sembramos nuestros propios
          granos, criamos el ganado, seleccionamos genética, manufacturamos cada corte y
          distribuimos directamente a nuestros clientes.
        </p>
      </div>

      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="tap-feedback flex h-14 items-center gap-3 rounded-full bg-wine-950 px-6 font-semibold text-gold-500"
        >
          Iniciar
          <span className="flex size-8 items-center justify-center rounded-full bg-gold-500 text-wine-950">
            <ArrowRight className="size-4" />
          </span>
        </Link>
        <Link
          href="/config"
          className="tap-feedback flex flex-col items-center gap-1 text-xs text-cream-100/70"
        >
          <Settings className="size-6" />
          Config.
        </Link>
      </div>
    </main>
  );
}
