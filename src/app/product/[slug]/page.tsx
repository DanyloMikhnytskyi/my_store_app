import ProductPage from "@/components/ProductPage/ProductPage";
import { supabase } from "@/lib/supabase";

async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }

  return data;
}

export default async function ProductPageWrapper({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return <p className="text-muted-foreground">Product not found.</p>;
  }

  return <ProductPage product={product} />;
}
