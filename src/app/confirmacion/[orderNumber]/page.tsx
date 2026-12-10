import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SearchBar } from "@/components/layout/search-bar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { BrandWordmark } from "@/components/brand/brand-wordmark";
import { OrderProgress } from "@/components/checkout/order-progress";
import type { OrderStatus } from "@/lib/supabase/types";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const supabase = await createClient();

  const { data: order } = await supabase
    .from("orders")
    .select("order_number, qr_code, status")
    .eq("order_number", orderNumber)
    .maybeSingle();

  if (!order) notFound();

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-wine-gradient text-cream-100">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,currentColor_1px,transparent_1px)] [background-size:24px_24px]" />

      <header className="relative z-10 flex flex-col gap-4 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <BrandWordmark className="text-cream-100" />
        </div>
        <SearchBar />
      </header>

      <main className="relative z-10 flex-1 px-5 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-bold">¡Gracias por elegirnos!</h1>
          <div className="text-right">
            <p className="text-xs font-semibold text-gold-500">Pedido confirmado</p>
            <p className="text-xs text-cream-100/70">PEDIDO #{order.order_number}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl bg-wine-950/60 p-6">
          {order.qr_code ? (
            <Image
              src={order.qr_code}
              alt="Código QR del pedido"
              width={240}
              height={240}
              unoptimized
              className="rounded-xl"
            />
          ) : (
            <div className="flex size-60 items-center justify-center rounded-xl bg-cream-100/10 text-sm text-cream-100/60">
              Generando código...
            </div>
          )}
        </div>

        <div className="mt-6">
          <h2 className="font-display text-lg font-bold">Código de confirmación</h2>
          <p className="mt-1 text-sm text-cream-100/70">
            Exhibí este código QR contra entrega del pedido
          </p>
        </div>

        <div className="mt-6">
          <h2 className="font-display text-lg font-bold">Lo que sigue</h2>
          <OrderProgress status={order.status as OrderStatus} />
        </div>
      </main>

      <BottomNav tone="dark" />
    </div>
  );
}
