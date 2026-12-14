
export interface ProductResponseType {
  id: number,
  images: string[],
  title: string,
  description: string,
  price: number,
  rating?: number,
  reviews?: unknown[],
  category?: string
}