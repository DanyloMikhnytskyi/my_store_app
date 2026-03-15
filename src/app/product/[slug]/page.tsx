import { ProductPage } from "@/components/ProductPage/ProductPage";
import { supabase } from "@/lib/supabase";

async function getProductBySlug(slug: string) {
  console.log("Searching for product with slug:", slug);
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }

  console.log("Found product:", data);
  return data;
}

export default async function ProductPageWrapper({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <p className="text-muted-foreground">
        Product not found for slug: {slug}
      </p>
    );
  }

  return <ProductPage product={product} />;
}
