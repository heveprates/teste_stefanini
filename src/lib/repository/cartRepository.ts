import {cookies as cookiesRepo} from "next/headers";
import { z } from "zod";

import {Product} from "@/types/product";

type CartItemRepository = {
    productId: Product['id'],
    quantity: number,
}

export type CartRepository = { items: CartItemRepository[] }

export const CartItemRepositorySchema = z.object({
    productId: z.string().min(1),
    quantity: z.number().int(),
});

export const CartRepositorySchema = z.object({
    items: z.array(CartItemRepositorySchema),
});

const SEVEN_DAYS = 60 * 60 * 24 * 7;
const COOKIE_NAME = "cart";
const COOKIE_MAX_AGE = SEVEN_DAYS;

function getItemIndexByProductId(cartItemList: CartItemRepository[], productId: string) {
    return cartItemList.findIndex(i => i.productId === productId);
}

function sanitizeCart(cart: CartRepository): CartRepository {
    return {
        items: cart.items
            .filter(i => i.quantity > 0)
            .filter((item, index, list) => index === getItemIndexByProductId(list, item.productId))
    };
}

export async function readCart(): Promise<CartRepository> {
    const store = await cookiesRepo();
    const raw = store.get(COOKIE_NAME)?.value;
    if (!raw) return { items: [] };

    try {
        const parsed = JSON.parse(atob(raw));
        const safe = CartRepositorySchema.safeParse(parsed);
        if (!safe.success) return { items: [] };
        return sanitizeCart(safe.data);
    } catch {
        return { items: [] };
    }
}


export async function writeCart(cart: CartRepository) {
    const cleaned = sanitizeCart(cart);
    const safe = CartRepositorySchema.parse(cleaned);

    const store = await cookiesRepo();
    store.set(COOKIE_NAME, btoa(JSON.stringify(safe)), {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        path: "/",
        maxAge: COOKIE_MAX_AGE,
    });
}

export function upsertItem(cart: CartRepository, item: CartItemRepository) {
    const safeItem = CartItemRepositorySchema.parse(item);

    const idx = cart.items.findIndex((i) => i.productId === safeItem.productId);
    if (idx >= 0) {
        cart.items[idx].quantity += safeItem.quantity;
    } else {
        cart.items.push({ ...safeItem });
    }
    return sanitizeCart(cart);
}

export function setQuantity(cart: CartRepository, id: Product["id"], quantity: number) {
    const safeQty = z.number().int().min(1).parse(quantity);

    const idx = cart.items.findIndex((i) => i.productId === id);
    if (idx < 0) return cart;
    cart.items[idx].quantity = safeQty;
    return sanitizeCart(cart);
}

export function removeItem(cart: CartRepository, id: Product["id"]) {
    cart.items = cart.items.filter((i) => i.productId !== id);
    return sanitizeCart(cart);
}
