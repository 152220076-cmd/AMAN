import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import { AppTransition } from "@/components/AppTransition";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AMAN - Aksi Mandiri Anti Kekerasan Seksual",
  description: "Edukasi aman, kuis seru, dan leaderboard anti kekerasan seksual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${nunito.variable} ${quicksand.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AppTransition>{children}</AppTransition>
      </body>
    </html>
  );
}
