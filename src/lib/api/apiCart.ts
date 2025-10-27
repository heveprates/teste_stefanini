import {Cart, CartItem} from "@/types/product";

import {apiRequest} from "@/tools/apiRequest";
import {calcProductPromotion} from "@/tools/calcProductPromotion";

type CartResponse = {
    items: CartItem[],
}

function sumCartItems(items: CartItem[]): Cart {
    const total = items.reduce((sum, item) => {
        const {finalPrice} = calcProductPromotion(item.product)
        return sum + (item.quantity * finalPrice);
    }, 0);
    return {
        items,
        total,
    }
}

export async function addToCart(productId: string, quantity: number = 1): Promise<Cart> {
    const responseData = await apiRequest<CartResponse>("/api/cart/add", {
        method: "POST",
        body: JSON.stringify({productId, quantity}),
    })
    return sumCartItems(responseData.items);
}

export async function getCart(): Promise<Cart> {
    const responseData = await apiRequest<CartResponse>("/api/cart");

    return sumCartItems(responseData.items);
}

export async function removeFromCart(productId: string): Promise<Cart> {
    const responseData = await apiRequest<CartResponse>("/api/cart/remove", {
        method: "DELETE",
        body: JSON.stringify({productId}),
    });

    return sumCartItems(responseData.items);
}

export async function updateCartItemQuantity(productId: string, quantity: number): Promise<Cart> {
    const responseData = await apiRequest<CartResponse>("/api/cart/update", {
        method: "PUT",
        body: JSON.stringify({productId, quantity}),
    })

    return sumCartItems(responseData.items);
}
