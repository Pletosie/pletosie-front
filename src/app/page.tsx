import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Pletosie — Vêtements de créatrice à Cotonou, Bénin","Découvrez les robes, ensembles, hauts et jupes Pletosie. Atelier à Cotonou, livraison au Bénin et à l’international sur demande.","/");
import { SERVER_API } from "@/lib/api";
import type { Homepage } from "@/lib/homepage";
import { Shop } from "@/components/shop";
import { getProducts } from "@/lib/catalog";
import { Suspense } from "react";
export default async function Home() {
  const productsPromise = getProducts();
  let homepage: Homepage | null = null;
  try {
    const response = await fetch(SERVER_API + "/homepage", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) homepage = await response.json();
  } catch {}
  return (
    <>
    <Suspense fallback={<p className="wrap page">L’atelier se prépare…</p>}>
      <Shop initialProducts={await productsPromise} homepage={homepage} />
    </Suspense>
    <section className="wrap collection"><h2>Votre atelier de mode à Cotonou</h2><p>Pletosie vous accueille au Bénin avec ses collections de robes, ensembles, hauts et jupes. Une envie de personnalisation ? Échangez avec l’atelier pour imaginer votre pièce.</p><p>Nous livrons principalement au Bénin. Les livraisons internationales sont possibles sur demande : contactez-nous pour confirmer la destination, les frais et les délais.</p><Link className="text-link" href="/atelier-cotonou">Découvrir l’atelier</Link> · <Link className="text-link" href="/aide/livraison">Préparer votre livraison</Link></section>
    </>
  );
}
