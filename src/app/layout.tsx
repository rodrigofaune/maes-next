import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ServiceTabProvider } from "@/contexts/ServiceTabContext";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAES Ingeniería - Seguridad y Tecnología Smart",
  description: "Expertos en cercos eléctricos, control de acceso automatizado y sistemas de respaldo de energía. Protegemos tu hogar, condominio o empresa con soluciones inteligentes.",
  keywords: ["cerco eléctrico", "control de acceso", "automatización", "seguridad", "respaldo energía", "Viña del Mar", "Chile"],
  authors: [{ name: "MAES Ingeniería" }],
  openGraph: {
    title: "MAES Ingeniería - Seguridad y Tecnología Smart",
    description: "Expertos en cercos eléctricos, control de acceso automatizado y sistemas de respaldo de energía.",
    type: "website",
    locale: "es_CL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} antialiased`}>
        <ServiceTabProvider>
          {children}
        </ServiceTabProvider>
      </body>
    </html>
  );
}
