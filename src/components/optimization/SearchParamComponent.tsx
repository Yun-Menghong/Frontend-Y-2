"use client";

import useSWR from "swr";
import { ProductCardComponent } from "@/components/products/ProductCardComponent";
import type { ProductResponseType } from "@/lib/products/product-type";

interface CategoryProductResponse {
  products: ProductResponseType[];
}

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to load category products");
  }
  return response.json();
};

export default function SearchParamComponent({
  category,
  productId,
}: {
  category?: string;
  productId: number;
}) {
  const url = category
    ? `${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/category/${encodeURIComponent(category)}`
    : null;

  const { data, error, isLoading } =
    useSWR<CategoryProductResponse>(url, fetcher);

  if (!category) return null;
  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading recommendations...</p>;
  }
  if (error) {
    return <p className="text-sm text-destructive">Failed to load recommendations.</p>;
  }

  const recommendations = data?.products
    ?.filter((product) => product.id !== productId)
    .slice(0, 12) ?? [];

  if (recommendations.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">Product Categories Recommendations</h2>
      <div className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
        {recommendations.map(({ id, images, title, description, price }) => (
          <div
            key={id}
            className="w-[240px] shrink-0 snap-start sm:w-[260px]"
          >
            <ProductCardComponent
              id={id}
              images={images}
              title={title}
              description={description}
              price={price}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
