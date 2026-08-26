export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  isFeatured: boolean;
  parentCategory?: string;
}
