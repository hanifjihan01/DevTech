import catalog from './robotCatalog.json';

export const robotCategories = catalog.main_categories;
export const robots = robotCategories.flatMap((category) =>
  category.sub_categories.flatMap((subcategory) => subcategory.products)
);
