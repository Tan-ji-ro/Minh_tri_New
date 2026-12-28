import db from "#lib/db.js";

const orders = new Map([
  ["price-asc", "price ASC"],
  ["price-desc", "price DESC"],
  ["name-asc", "prod_title ASC"],
  ["name-desc", "prod_title DESC"],
]);

export function load({ url }) {
  const sort_by = url.searchParams.get("sort") ?? "all";
  const category = url.searchParams.get("category") ?? "all";
  const order = orders.get(sort_by) || "id ASC";

  let products;
  if (category === "all") {
    products = db.prepare(`SELECT * FROM products ORDER BY ${order}`).all();
  } else {
    products = db
      .prepare(`SELECT * FROM products WHERE category = ? ORDER BY ${order}`)
      .all(category);
  }

  return {
    products,
    category,
    sort_by,
  };
}
