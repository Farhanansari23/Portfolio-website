import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "700"] });

export const metadata: Metadata = {
  title: "Farhan Ansari — Design & Engineering",
  description:
    "Farhan Ansari designs and builds brand sites and digital products, from first sketch to shipped code.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {/* basis33 pixel font isn't on Google Fonts */}
        <link rel="stylesheet" href="https://db.onlinewebfonts.com/c/d08bafd725a4cfc309efb5a88e0b63a5?family=basis33" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
