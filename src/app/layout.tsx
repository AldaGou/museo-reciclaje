import type { Metadata } from "next";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Museo del Reciclaje | Conservemos el Planeta",
  description:
    "Descubre el fascinante mundo del reciclaje. Aprende sobre la reutilización de vidrio, cartón, plástico y más. Museo del Reciclaje — educación ambiental para un futuro sostenible.",
  keywords: ["reciclaje", "medio ambiente", "sostenibilidad", "vidrio", "cartón", "plástico", "educación ambiental"],
  openGraph: {
    title: "Museo del Reciclaje | Conservemos el Planeta",
    description: "Educación ambiental para un futuro sostenible. Aprende sobre reciclaje de vidrio, cartón y plástico.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-white text-clay-900 antialiased">
        <ScrollProgress />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
