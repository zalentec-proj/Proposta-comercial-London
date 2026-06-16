import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Operacao Digital London Parana | Zalen",
  description:
    "Proposta estrategica para criacao de um canal digital B2C para London Parana / LD Cosmeticos.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
