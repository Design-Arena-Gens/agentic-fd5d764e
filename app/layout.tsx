import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Dimensionador Fotovoltaico | SolarMax",
  description:
    "Estime e dimensione sistemas fotovoltaicos residenciais e comerciais com precisão usando o assistente inteligente SolarMax."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans bg-slate-950 text-slate-50`}>
        {children}
      </body>
    </html>
  );
}
