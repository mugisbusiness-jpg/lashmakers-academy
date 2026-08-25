import "./globals.css";

export const metadata = {
  title: "Lashmaker Academy | Classic Course",
  description: "Pay-per-video lash education demo."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
