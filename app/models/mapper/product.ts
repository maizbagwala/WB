import {
  BannedIngredientDetail,
  Product,
  ProductsResponse,
} from '~/models/api/product.ts';

interface ProductImage {
  url: string;
  altText?: string;
}

interface ProductLink {
  rel: string;
  href: string;
}

interface ProductIngredient {
  name: string;
  quantity?: string;
}

export interface IProduct {
  id: string;
  authorisationNumber: string | null;
  category: string;
  createdAt: string;
  dataSource: string;
  dataSourceUrl: string;
  deletedAt: string | null;
  formulation: string | null;
  grantDate: string | null;
  images: any;
  ingredientString: string;
  ingredients: any;
  isActive: number;
  links: any;
  manufacturer: string;
  name: string;
  productNumber: string;
  productUse: string | null;
  serialNumber: string | null;
  updatedAt: string;
  status: string | 'safe' | 'warning' | 'caution';
  bannedIngredientDetails: any;
  tue: number | null | undefined;
  searchedAt: string;
  searchedCreatedAt: string;
}

export interface IProducts {
  count: number;
  data: IProduct[];
}

export const transformProducts = (data: ProductsResponse): IProducts => {
  return {count: data.count, data: data.data.map(p => transformProduct(p))};
};

export const transformProduct = (data: Product): IProduct => {
  return {
    authorisationNumber: data.authorisation_number,
    category: data.category,
    createdAt: data.created_at,
    dataSource: data.data_source,
    dataSourceUrl: data.data_source_url,
    deletedAt: data.deleted_at,
    formulation: data.formulation,
    grantDate: data.grant_date,
    id: data._id,
    images: data.images,
    ingredientString: data.ingredient_string,
    ingredients: data.ingredients,
    isActive: data.is_active,
    links: data.links,
    manufacturer: data.manufacturer,
    name: data.name,
    productNumber: data.product_number,
    productUse: data.product_use,
    serialNumber: data.serial_number,
    updatedAt: data.updated_at,
    status: data.status,
    bannedIngredientDetails: data.banned_ingredient_details,
    tue: data.tue,
    searchedAt: data.searched_at,
    searchedCreatedAt: data.searched_created_at,
  };
};
