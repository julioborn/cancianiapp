import type { Metadata, Viewport } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";

// Lyon Collection es tipografía con licencia comercial (Commercial Type) y no
// puede embeberse en la web sin esa licencia. Source Serif 4 se usa como
// reemplazo visualmente cercano para los titulares — swap aquí si se compra
// la licencia real.
const displaySerif = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "900"],
});

export const metadata: Metadata = {
  title: "el Corte Canciani",
  description: "Tradición que se comparte — cortes de carne a domicilio o retiro en local.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#572842",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${displaySerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream-100 text-wine-950 font-sans">
        {children}
      </body>
    </html>
  );
}
