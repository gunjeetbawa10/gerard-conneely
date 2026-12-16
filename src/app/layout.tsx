import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gerard Conneely Photography | Connemara & Galway Wedding Photographer",
  description:
    "Rated 5.0★ across 66 Google reviews in Oughterard, Co. Galway. Documentary Irish wedding photography, West Coast portraits, and photography tuition.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#D49B54] selection:text-[#111513]">
        {children}
      </body>
    </html>
  );
}
