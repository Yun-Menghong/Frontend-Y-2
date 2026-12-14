import {NextResponse} from "next/server";

export async function GET() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/categories`);
    const responseData = await res.json();
    console.log( responseData);
    return NextResponse.json(responseData);
}