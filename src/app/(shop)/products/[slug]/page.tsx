import { notFound } from 'next/navigation';
import { fetchProductBySlug, fetchProducts } from '@/lib/api';
import ProductDetailClient from './ProductDetailClient';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/products/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: PageProps<'/products/[slug]'>) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    fetchProductBySlug(slug),
    fetchProducts(),
  ]);

  if (!product) notFound();

  const related = product.relatedProducts
    ? allProducts.filter((p) => product.relatedProducts!.includes(p.id))
    : allProducts.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={related} />;
}
