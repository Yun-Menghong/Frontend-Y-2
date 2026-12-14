"use client";

import { use } from "react";
import Image from "next/image";
import { cn } from "cn";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Price, PriceValue } from "@/components/products/price";
import type { ProductResponseType } from "@/lib/products/product-type";
import SearchParamComponent from "@/components/optimization/SearchParamComponent";

export default function ProductDetailComponent({
  product,
  n,
}: {
  product: Promise<ProductResponseType>;
  n?: number;
}) {
  const singleProduct = use(product);
  const {
    title,
    description,
    price,
    rating,
    images,
    reviews,
    category,
    id,
  } = singleProduct;

  const imageSrc =
    images && images.length > 0 && images[0]
      ? images[0]
      : "/assets/placeholder.png";

  return (
    <section className={cn("py-32", n ? `lg:col-span-${n}` : "")}>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="lg:col-span-2">
            <AspectRatio ratio={1}>
              <Image
                src={imageSrc}
                alt={title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="rounded-lg object-cover"
              />
            </AspectRatio>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="space-y-3">
              <h1 className="text-3xl font-bold">{title}</h1>
              <p className="text-muted-foreground">{description}</p>
            </div>

            <Price onSale={price != null} className="text-2xl font-semibold">
              <PriceValue price={price} />
            </Price>

            {typeof rating === "number" && (
              <p className="text-sm text-muted-foreground">
                Rating: {rating}
              </p>
            )}
            {Array.isArray(reviews) && reviews.length > 0 && (
              <p className="text-sm text-muted-foreground">
                {reviews.length} reviews
              </p>
            )}
          </div>
        </div>
        <SearchParamComponent category={category} productId={id} />
      </div>
    </section>
  );
}
