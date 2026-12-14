import ProductCardListComponent from "@/components/products/ProductCardListComponent";
import type { ProductResponseType } from "@/lib/products/product-type";
import { Suspense } from "react";

const getAllProducts = async (): Promise<ProductResponseType[]> => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products`,
  );
  const data = await response.json();
  return data.products;
};

export default function DashboardProductsPage() {
  const products = getAllProducts();

  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <ProductCardListComponent product={products} />
    </Suspense>
  );
}
