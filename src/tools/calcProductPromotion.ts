import {Product} from "@/types/product";

export function calcProductPromotion(product: Product) {
    const finalPrice = product.promotionalPrice || product.price;
    const hasPromotion = finalPrice < product.price;
    const discount = hasPromotion
        ? Math.round(((product.price - finalPrice) / product.price) * 100)
        : 0;

    return {
        finalPrice,
        hasPromotion,
        discount,
    };
}
