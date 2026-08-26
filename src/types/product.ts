export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  type: 'color' | 'size' | 'material';
  inStock: boolean;
  priceModifier?: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  categorySlug: string;
  images: ProductImage[];
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  isOnSale: boolean;
  isBestSeller: boolean;
  tags: string[];
  variants?: ProductVariant[];
  specifications?: ProductSpecification[];
  reviews?: ProductReview[];
  relatedProducts?: string[];
  createdAt: string;
}
