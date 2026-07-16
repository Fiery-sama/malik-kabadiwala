import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Malik Kabadiwala Delhi NCR",
  description: "Top-Rated Scrap Buyers & Dealers in Delhi NCR. Turn your waste into value with best market prices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased text-gray-800 bg-gray-50`}>
        {children}
      </body>
    </html>
  );
}
