import { User } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getUserAddresses } from "@/lib/data/checkout";
import { PageHeader } from "@/components/layout/page-header";
import { BottomNav } from "@/components/layout/bottom-nav";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const addresses = await getUserAddresses();

  return (
    <div className="flex min-h-dvh flex-col bg-cream-100">
      <header className="flex flex-col gap-4 px-5 pt-6 pb-4">
        <PageHeader title="Perfil" backHref="/" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <div className="flex items-center gap-4 rounded-2xl bg-wine-950 p-5 text-cream-100">
          <span className="flex size-14 items-center justify-center rounded-full bg-gold-500 text-wine-950">
            <User className="size-7" />
          </span>
          <div>
            <p className="font-display text-lg font-bold">
              {(user?.user_metadata?.full_name as string | undefined) ?? "Tu cuenta"}
            </p>
            <p className="text-sm text-cream-100/70">{user?.email}</p>
          </div>
        </div>

        <h2 className="mt-6 font-display text-lg font-bold text-wine-950">Tus direcciones</h2>
        <div className="mt-3 flex flex-col gap-2">
          {addresses.length === 0 && (
            <p className="text-sm text-wine-950/50">Todavía no agregaste direcciones.</p>
          )}
          {addresses.map((a) => (
            <div key={a.id} className="rounded-xl bg-cream-200 px-4 py-3 text-sm text-wine-950">
              <p className="font-semibold">
                {a.street}, {a.city}, {a.province}
              </p>
              {a.isDefault && <p className="text-xs text-gold-600">Dirección principal</p>}
            </div>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
