import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import { salon } from "@/data/salon";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Šablona webu pro kadeřnický salon – Salon Eliška | Veltio",
    template: "%s | Šablona webu pro kadeřnický salon od Veltia",
  },
  description: salon.seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${quicksand.variable} h-full antialiased`}>
      <body className="pt-14 sm:pt-10 min-h-full flex flex-col">
        <aside aria-label="Webová šablona Veltio" className="fixed inset-x-0 top-0 z-30 flex h-14 shrink-0 items-center justify-center gap-3 bg-zinc-950 px-3 font-sans text-xs leading-tight text-white sm:h-10 sm:gap-5 sm:text-sm">
          <span>Ukázka webu pro kadeřnický salon od Veltia</span>
          <a href="https://www.veltio.cz/kontakt?sablona=salon" className="shrink-0 font-semibold text-white underline underline-offset-4">
            Chci podobný web
          </a>
        </aside>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
