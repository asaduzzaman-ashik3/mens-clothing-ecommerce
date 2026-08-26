import { fetchCategories, fetchCategoryBySlug } from '@/lib/api';

export const categoryService = {
  getAll: fetchCategories,
  getBySlug: fetchCategoryBySlug,
  async getFeatured() {
    const categories = await fetchCategories();
    return categories.filter((c) => c.isFeatured);
  },
};
