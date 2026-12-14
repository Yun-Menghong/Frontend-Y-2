import Link from "next/link";

export interface CategoryInf{
    slug: string;
    name:string;
    url: string;
}

export default function categoryProductComponent(
    { slug, name, url }: CategoryInf
){
    return(
        <section>
            <h1>Category Slug: {slug}</h1>
            <h2>Category Name: {name}</h2>
           <Link href={url}>
            {url}</Link>
        </section>
    )
}