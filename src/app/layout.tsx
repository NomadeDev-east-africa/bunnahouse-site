import { ViewTransition } from "react";
import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProviders } from "@/components/motion/MotionProviders";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bunna House — Café de spécialité & boulangerie à Djibouti",
    template: "%s · Bunna House",
  },
  description:
    "Café de spécialité éthiopien torréfié à Djibouti et boulangerie d'inspiration française. Six maisons, une même passion depuis 2013.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-espresso text-cream">
        <MotionProviders>
          <Header />
          {/* Fondu entre les pages (View Transitions). Les sachets nommés « morphent » en plus. */}
          <ViewTransition default="page">
            <main>{children}</main>
          </ViewTransition>
          <Footer />
          <WhatsAppFab />
        </MotionProviders>
      </body>
    </html>
  );
}
