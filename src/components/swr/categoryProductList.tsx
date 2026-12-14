'use client';

import useSWR from "swr";
import CategoryProductComponent , {CategoryInf} from "./categoryPruductComponent";
const fetcher = (arg: string) => fetch(arg)
  .then(data => data.json())
  .then(data=> data)
  .catch(error => error);

export default function CategoryProductListComponent(){
   const {data , error, isLoading} = useSWR<CategoryInf[]>(
       `/api/categories`,
       fetcher
   );
   if (error) return <div>Failed to load</div>
   if (isLoading) return <div>Loading...</div>
   if (!data) return null;
  
    return (
       <section className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 mx-auto">
        {
            data.map(({slug, name, url} : CategoryInf) => (
                <CategoryProductComponent 
                key={slug}
                slug={slug}
                name={name}
                url={url}/>
            )
        )
        }
       
       </section>
    );
}