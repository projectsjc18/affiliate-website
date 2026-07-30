export interface ProductWithCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  affiliateUrl: string;
  vendor: string;
  featured: boolean;
  categoryId: string;
  category: { id: string; name: string; slug: string };
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryWithCount {
  id: string;
  name: string;
  slug: string;
  _count: { products: number };
}
