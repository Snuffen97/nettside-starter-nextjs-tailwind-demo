import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bedriftsnavn — kort og tydelig slagord",
  description:
    "Erstatt denne beskrivelsen med én-to setninger om hva bedriften gjør. Vises i søkemotorer og når siden deles.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}
