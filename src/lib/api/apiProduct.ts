import {Product} from "@/types/product";

import {apiRequest} from "@/tools/apiRequest";

export async function getProductById(id: string): Promise<Product | null> {
    try {
        return await apiRequest<Product | null>(`/api/products/${id}`);
    } catch {
        return null;
    }
}

export async function getProducts(): Promise<Product[]> {
    return await apiRequest<Product[]>("/api/products");
}