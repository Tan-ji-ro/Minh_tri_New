import db from "#lib/db.js";
import { error } from '@sveltejs/kit';

export function load({ params }) {
    const product = db.prepare("SELECT * FROM products WHERE prod_title = ?").get(params.slug);

    if (!product) {
        throw error(404, 'Không tìm thấy sản phẩm');
    }

    return { product };
}