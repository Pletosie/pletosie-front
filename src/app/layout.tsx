import { SITE_URL, jsonLd } from "@/lib/seo";
import type { Metadata } from "next";
import { StoreProvider } from "@/components/store";
import { Shell } from "@/components/shell";
import { PushProvider } from "@/components/push-notifications";
import "./globals.css";
import "./retail.css";
import "./community.css";
import "./catalog.css";
import "./commerce.css";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(process.env.GOOGLE_SITE_VERIFICATION ? {verification:{google:process.env.GOOGLE_SITE_VERIFICATION}} : {}),
  title: {
    default: "Pletosie — Vêtements de créatrice à Cotonou, Bénin",
    template: "%s · Pletosie",
  },
  description:
    "Pletosie, atelier de mode à Cotonou au Bénin : robes, ensembles et créations personnalisées. Livraison au Bénin et à l’international sur demande.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Pletosie", statusBarStyle: "default" },
  icons: { icon: [{url:"/icons/favicon.png",sizes:"48x48",type:"image/png"}], apple: "/icons/apple-touch-icon.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"Organization","@id":SITE_URL+"/#organization",name:"Pletosie",url:SITE_URL,logo:SITE_URL+"/icons/icon-512.png",description:"Atelier de mode à Cotonou, Bénin. Livraison internationale sur demande.",address:{"@type":"PostalAddress",addressLocality:"Cotonou",addressCountry:"BJ"}})}} />
        <StoreProvider>
          <PushProvider>
            <Shell>{children}</Shell>
          </PushProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
