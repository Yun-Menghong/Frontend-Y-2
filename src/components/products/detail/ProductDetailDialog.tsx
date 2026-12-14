"use client";

import { useRouter } from "next/navigation";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { XIcon } from "lucide-react";
import type { ProductResponseType } from "@/lib/products/product-type";
import ProductDetailComponent from "./ProductDetailComponent";

export default function ProductDetailDialog({
  product,
}: {
  product: Promise<ProductResponseType>;
}) {
  const router = useRouter();

  return (
    <AlertDialogPrimitive.Root
      open
      onOpenChange={(open) => {
        if (!open) router.back();
      }}
    >
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/50" />
        <AlertDialogPrimitive.Popup className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border bg-background p-4 shadow-xl">
          <AlertDialogPrimitive.Close className="absolute right-4 top-4 z-10 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
            <XIcon className="size-4" />
            <span className="sr-only">Close</span>
          </AlertDialogPrimitive.Close>
          <ProductDetailComponent product={product} n={4} />
        </AlertDialogPrimitive.Popup>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
