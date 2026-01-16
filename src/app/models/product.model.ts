import { Collection } from "./collection.model";

// Category type
export interface Category {
  category_id: string;
  name: string;
  created_at: string;
}

// Product image type
export interface ProductImage {
  color: string;
  image_url: string;
}

// Inventory item type
export interface InventoryItem {
  sku: string;
  color: string;
  size: string | number | null;
  list_price: number;
  discount: number | null;
  discount_percentage: number | null;
  sale_price: number;
  sold: number;
  stock: number;
}

// Price range type
export interface PriceRange {
  highest: number;
  lowest: number;
}

// Main Product type
export interface Product {
  product_id: string;
  name: string;
  description: string;
  category: Category;
  collection: Collection;
  created_at: string;
  colors: string[];
  images: ProductImage[];
  inventory: InventoryItem[];
  priceRange: PriceRange;
  rating: number;
  reviews: number;
  sizes: (string | number)[];
  sold: number;
}

// Pagination type
export interface Pagination {
  has_more: boolean;
  page: number;
  per_page: number;
  total: number;
}

// API Response type for products endpoint
export interface ProductsApiResponse {
  data: Product[];
  pagination: Pagination;
}

export interface ProductInfo {
  title: string;
  description: string[];
}

// Single product API response (if needed)
export interface SingleProductApiResponse extends Product {
  info: ProductInfo[];
}
