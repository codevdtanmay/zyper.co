export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: string[];
  images: string[];
  category: string;
  stock: number;
  isFeatured: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}
