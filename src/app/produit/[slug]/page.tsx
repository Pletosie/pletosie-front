import { pageMetadata, absoluteUrl, jsonLd, SITE_URL } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/catalog";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/shop";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = (await getProducts()).find((p) => p.slug === slug);
  if (!p) return {title:"Article introuvable",robots:{index:false}};
  return {...pageMetadata(p.name+" — "+p.category+" à Cotonou",p.description,`/produit/${p.slug}`),openGraph:{type:"website",title:p.name,description:p.description,url:absoluteUrl(`/produit/${p.slug}`),images:[absoluteUrl(p.image)]}};
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await getProducts();
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@graph":[{"@type":"Product",name:p.name,description:p.description,image:[absoluteUrl(p.image)],sku:p.id,category:p.category,material:p.material,brand:{"@type":"Brand",name:"Pletosie"},url:absoluteUrl(`/produit/${p.slug}`)}, {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Accueil",item:SITE_URL},{"@type":"ListItem",position:2,name:"Collection",item:absoluteUrl("/catalogue")},{"@type":"ListItem",position:3,name:p.name,item:absoluteUrl(`/produit/${p.slug}`)}]}]})}} />
      <ProductDetail product={p} />
      <section className="wrap collection">
        <div className="section-title">
          <h2>Encore un coup de cœur ?</h2>
        </div>
        <div className="product-grid">
          {products
            .filter((other) => other.id !== p.id)
            .slice(0, 4)
            .map((other) => (
              <ProductCard key={other.id} product={other} />
            ))}
        </div>
      </section>
    </>
  );
}
