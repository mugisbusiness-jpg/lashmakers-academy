import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lashmaker Academy | Classic Course",
  description: "Pay-per-video lash education demo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
