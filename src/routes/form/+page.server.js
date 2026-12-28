import db from "#lib/db.js";
import { fail } from "@sveltejs/kit";
import {mkdir, writeFile} from "node:fs/promises";
import path from "node:path";

const dir_shop = path.resolve('src/lib/assets/Shop');

export function load() {
  const products = db
    .prepare("SELECT * FROM products ORDER BY id ASC")
    .all();

  return {
    products,
  };
}

/** @param {FormDataEntryValue | null} file */
async function save_image(file) {
  if (!(file instanceof File) || file.size === 0) return null;

  const ext = path.extname(file.name);
  if (![".jpg", ".jpeg", ".png"].includes(ext.toLowerCase())) {
    throw new Error("Lỗi tải lên: Chỉ cho phép các tệp JPG, JPEG và PNG.");
  }

  const filename = path.basename(file.name);

  await mkdir(dir_shop, { recursive: true });
  await writeFile(path.join(dir_shop, filename), Buffer.from(await file.arrayBuffer()));

  return filename;
}

/** @type {import('./$types').Actions} */
export const actions = {
   add: async ({ request }) => {
    const formData = await request.formData();
    const prod_title = formData.get("prod_title");
    const content = formData.get("content");
    const price = formData.get("price");
    const prod_image = await save_image(formData.get("img"));
    const prod_cat = formData.get("category");

    if (!prod_image) return fail(400, { message: 'Hãy chọn một hình ảnh PNG hoặc JPG' });

    const stmt = db.prepare(
      "INSERT INTO products (prod_title, content, price, img, category) VALUES (?, ?, ?, ?, ?)"
    );
    stmt.run(prod_title, content, price, prod_image, prod_cat);

    return { success: true };
   },

   modify : async ({ request }) => {
    const formData = await request.formData();

    /** @param {string} Name */
    const text = (Name) => String (formData.get(Name) ?? '').trim() || null;

    const id = Number(text("id"));
    if (!id) return fail(400, { message: 'Hãy chọn một ID sản phẩm hợp lệ' });

    const prod_price = Number(text("price"));
    const prod_image = await save_image(formData.get("img"));

    const result = db.prepare(`
        UPDATE products SET
            prod_title = COALESCE(?, prod_title),
            content    = COALESCE(?, content),
            price      = COALESCE(?, price),
            category   = COALESCE(?, category),
            img        = COALESCE(?, img)
        WHERE id = ?
    `).run(
        text('prod_title'),
        text('content'),
        prod_price === null ? null : Number(prod_price),
        text('category'),
        prod_image,
        id
    );

    if (result.changes === 0) {
        return fail(400, { message: 'Không tìm thấy sản phẩm với ID đã cho' });
    }
   },

   delete: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id"); 

    const stmt = db.prepare("DELETE FROM products WHERE id = ?");
    stmt.run(id);

    return { success: true };
   }
};