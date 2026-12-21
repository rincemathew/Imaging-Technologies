import data from "../data/product.json";


export type JsonProduct = {
  id: string; // must be unique across ALL categories (used in the URL)
  image: string;
  name: string;
  application?: string; // optional, can be empty
  features: string[];
};

export type JsonCategory = {
  id: string;
  name: string;
  products: JsonProduct[];
};

export type Product = JsonProduct & {
  categoryId: string;
  categoryName: string;
};

export const categories: JsonCategory[] = (
  data as unknown as { categories: JsonCategory[] }
).categories;

export const allProducts: Product[] = categories.flatMap((c) =>
  c.products.map((p) => ({ ...p, categoryId: c.id, categoryName: c.name }))
);

export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}