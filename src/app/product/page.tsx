import ProductCardListComponent from "@/components/products/ProductCardListComponent";
import CategoryProductListComponent from "@/components/swr/categoryProductList";

import { Suspense } from "react";
const getAllProducts = () =>
  fetch(`${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products`)
.then(data => data.json())
.then(products => products.products)
.catch(error=>error);
    
  
export default function ProductPage(){
  const ProductList = getAllProducts();
  return (
    <>
      <CategoryProductListComponent />
      <Suspense fallback={<h1>Loading...</h1>}>
        <ProductCardListComponent product={ProductList}/>
      </Suspense>
    </>
  )
}