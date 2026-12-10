import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { Shop } from "@/components/shop";
import { getProducts } from "@/lib/catalog";
export const metadata = pageMetadata("Collection de vêtements au Bénin","Robes, ensembles, hauts et jupes Pletosie : découvrez les créations de notre atelier à Cotonou et choisissez votre prochaine pièce.","/catalogue");
export default async function Catalogue() {
  return (
    <Suspense fallback={<p className="wrap">Chargement de la collection…</p>}>
      <Shop catalogue initialProducts={await getProducts()} />
    </Suspense>
  );
}
