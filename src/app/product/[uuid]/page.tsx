import { notFound } from "next/navigation";
import type { ProductResponseType } from "@/lib/products/product-type";
import ProductDetailComponent from "@/components/products/detail/ProductDetailComponent";

export const instant = false;

export default async function ProductDetailPage(
{
  params
}:{
  params: Promise<{uuid: string}>
}){
  const {uuid} = await params;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/${uuid}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    notFound();
  }

  const product: ProductResponseType & { category?: string } =
    await response.json();

  return <ProductDetailComponent product={Promise.resolve(product)} />;
}