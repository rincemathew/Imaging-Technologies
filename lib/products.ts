import data from "../data/product.json";

export type JsonProduct = {
  id: string; // must be unique across ALL products (used in the URL)
  image: string;
  name: string; // model name, e.g. "Mi 70HF MOVX DR"
  application?: string; // optional, can be empty
  features: string[];
};

export type JsonSubcategory = {
  id: string;
  name: string; // e.g. "X-Ray", "C-Arm"
  products: JsonProduct[];
};

export type JsonCategory = {
  id: string;
  name: string; // e.g. "Radiology", "Critical Care"
  subcategories: JsonSubcategory[];
};

export type Product = JsonProduct & {
  categoryId: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryName: string;
};

export const categories: JsonCategory[] = (
  data as unknown as { categories: JsonCategory[] }
).categories;

export const allProducts: Product[] = categories.flatMap((c) =>
  c.subcategories.flatMap((s) =>
    s.products.map((p) => ({
      ...p,
      categoryId: c.id,
      categoryName: c.name,
      subcategoryId: s.id,
      subcategoryName: s.name,
    }))
  )
);

export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}