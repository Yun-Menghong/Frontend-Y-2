import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { ProductResponseType } from "@/lib/products/product-type";
import ProductDetailDialog from "@/components/products/detail/ProductDetailDialog";

export const instant = false;

export default async function InterceptedProductPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  const getSingleProduct = fetch(
    `${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/${uuid}`,
    { cache: "no-store" }
  )
    .then(async (response) => {
      if (!response.ok) {
        notFound();
      }
      return (await response.json()) as ProductResponseType;
    })
    .catch((error) => {
      throw error;
    });

  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <ProductDetailDialog product={getSingleProduct} />
    </Suspense>
  );
}
