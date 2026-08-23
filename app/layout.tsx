import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lashmakers Academy",
  description: "Private education, courses and live classes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
