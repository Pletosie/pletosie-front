import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/catalog";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  if (!base) return [];
  const products = await getProducts();
  return [
    "",
    "/catalogue",
    "/atelier-cotonou",
    "/guide-des-tailles",
    "/aide/livraison",
    "/aide/faq",
    ...products.filter(p=>p.published).map((p) => `/produit/${p.slug}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
