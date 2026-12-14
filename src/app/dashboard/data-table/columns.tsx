"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "./data-table-features"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Products = {
  id: number
  title: string
  price: number
  category: string
  stock: number
  brand: string
  sku: string
  images: string[]
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, Products>()

export const columns = columnHelper.columns([
    columnHelper.accessor("id", {
    header: "Prod ID",
  }),
  columnHelper.accessor("sku", {
    header: "SKU",
  }),
  {
  accessorKey: "images",
  header: "Prod Image",
  cell: ({ row }) => {
    const images = row.getValue("images") as string[]

    return (
      <img
        src={images?.[0]}
        alt="Product"
        className="h-16 w-16 rounded-md object-cover"
      />
    )
  },
},
  columnHelper.accessor("title", {
    header: "Name",
  }),
  columnHelper.accessor("brand", {
    header: "Brand",
  }),
  columnHelper.accessor("category", {
    header: "Category",
  }),
  columnHelper.accessor("price", {
    header: "Price",
  }),
  columnHelper.accessor("stock", {
    header: "Stock Quantity",
  }),
])