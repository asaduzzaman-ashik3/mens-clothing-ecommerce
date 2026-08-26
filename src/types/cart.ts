import type { Product, ProductVariant } from './product';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariants?: { [variantType: string]: ProductVariant };
  totalPrice: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  itemCount: number;
}
