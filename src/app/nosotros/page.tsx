import { getHeaderLocation } from "@/lib/data/checkout";
import { LocationPill } from "@/components/layout/location-pill";
import { CartButton } from "@/components/layout/cart-button";
import { BrandWordmark } from "@/components/brand/brand-wordmark";
import { CancianiWordmark } from "@/components/brand/canciani-wordmark";
import { BottomNav } from "@/components/layout/bottom-nav";

export default async function AboutPage() {
  const location = await getHeaderLocation();

  return (
    <div className="flex min-h-dvh flex-col bg-wine-gradient text-cream-100">
      <header className="flex items-center justify-between px-5 pt-6 pb-4">
        <LocationPill street={location.street} city={location.city} />
        <CartButton tone="dark" />
      </header>

      <main className="flex-1 px-5 pb-4">
        <div className="mb-4 flex justify-center">
          <BrandWordmark className="text-cream-100" markClassName="h-10" />
        </div>

        <div className="rounded-2xl bg-wine-950/50 p-6">
          <p className="text-sm font-medium text-cream-100/70">Tradición que se comparte</p>
          <h1 className="mt-1 font-display text-3xl font-bold">
            Del campo
            <br />
            <span className="text-gold-500">a tu mesa</span>
          </h1>

          <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-cream-100/85">
            <p>
              Hace más de 40 años entendimos que para ofrecer una carne diferente no alcanzaba con
              elegir buenos proveedores sino que había que involucrarse en cada etapa.
            </p>
            <p>
              La idea de producir lo que vendemos marcó el rumbo de la empresa. Desde entonces,
              crecimos sin abandonar esa idea fundamental: la calidad no se compra, se hace, y
              para ello hay que conocer, realizar y controlar cada etapa del proceso.
            </p>
            <p>
              Por eso sembramos nuestros propios granos, criamos el ganado, seleccionamos
              genética, manufacturamos cada corte y distribuimos directamente a nuestros clientes;
              todo esto respetando nuestras tradiciones e incorporando tecnología de vanguardia,
              trabajando para incorporar lo nuevo sin perder nuestra esencia.
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <CancianiWordmark className="h-6 text-cream-100/80" />
          </div>
        </div>
      </main>

      <BottomNav tone="dark" />
    </div>
  );
}
