import type { Metadata, Viewport } from "next";
import { Gelasio, Lato, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const gelasio = Gelasio({ subsets: ["latin"], weight: "600", variable: "--font-gelasio" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato" });
const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: { default: "Make My Marriage", template: "%s · Make My Marriage" },
  description: "A wedding management platform for Indian couples and their families.",
};

export const viewport: Viewport = { themeColor: "#641E35" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${gelasio.variable} ${lato.variable} ${sourceCodePro.variable}`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
