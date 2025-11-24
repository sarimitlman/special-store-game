// טיפוסים ספציפיים למוצרים
export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ProductDetails {
  description?: string;
  ingredients?: string[];
  nutritionalInfo?: Record<string, string>;
  allergens?: string[];
}

export interface ExtendedProduct {
  id: number;
  name: string;
  price: number;
  image: ProductImage;
  category: ProductCategory;
  details?: ProductDetails;
  isAvailable: boolean;
  discount?: number;
}
