
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  features: string[];
  imageUrl: string;
  specifications: Record<string, string>;
  isNew?: boolean;
  onSale?: boolean;
}

export type View = 'list' | 'detail';

export interface CartItem {
  product: Product;
  quantity: number;
}
