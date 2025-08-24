export interface ProductImage {
  url: string;
  altText?: string;
}

export interface ProductLink {
  rel: string;
  href: string;
}

export interface ProductIngredient {
  name: string;
  quantity?: string;
}

export interface Product {
  _id: string;
  authorisation_number: string | null;
  category: string;
  created_at: string;
  data_source: string;
  data_source_url: string;
  deleted_at: string | null;
  formulation: string | null;
  grant_date: string | null;
  images: ProductImage[];
  ingredient_string: string;
  ingredients: ProductIngredient[];
  is_active: number;
  links: ProductLink[];
  manufacturer: string;
  name: string;
  product_number: string;
  product_use: string | null;
  serial_number: string | null;
  updated_at: string;
  status: string;
  banned_ingredient_details: BannedIngredientDetail[];
  tue: number;
  searched_at: string;
  searched_created_at: string;
}

export interface BannedIngredientDetail {
  _id: string;
  name: string;
  category: string;
  data_source: string;
  data_source_url: string;
  outcome: number;
}

export interface ProductsResponse {
  count: number;
  data: Product[];
}
