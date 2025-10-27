import type {CartRepository} from "@/lib/repository/cartRepository";
import {CartItem} from "@/types/product";
import {getAllProducts} from "@/lib/repository/productRepository";

export async function cartAssembler(cart: CartRepository): Promise<{ items: CartItem[] }> {
    const allProducts = await getAllProducts();
    const items = cart.items
        .map(item => {
            const product = allProducts.find(p => p.id === item.productId);
            return {
                product,
                quantity: item.quantity,
            }
        }).filter(item => item.product) as CartItem[];
    return {items}
}
