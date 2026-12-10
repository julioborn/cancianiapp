import { LogOut } from "lucide-react";
import { signOut } from "@/lib/actions/auth";
import { PageHeader } from "@/components/layout/page-header";
import { BottomNav } from "@/components/layout/bottom-nav";

export default function ConfigPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
        <PageHeader title="Configuración" backHref="/" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <form action={signOut}>
          <button
            type="submit"
            className="tap-feedback flex w-full items-center gap-3 rounded-xl bg-cream-200 px-5 py-4 text-left text-wine-950"
          >
            <LogOut className="size-5" />
            Cerrar sesión
          </button>
        </form>
      </main>

      <BottomNav />
    </div>
  );
}
