import {NextRequest, NextResponse} from "next/server";
import {
    getAllProducts,
    getProductsBySearch,
    getProductsByCategory,
} from "@/lib/repository/productRepository";

export async function GET(req: NextRequest) {
    try {
        const {searchParams} = new URL(req.url);
        const search = searchParams.get("search");
        const category = searchParams.get("category");

        let products;

        if (search) {
            products = await getProductsBySearch(search);
        } else if (category) {
            products = await getProductsByCategory(category);
        } else {
            products = await getAllProducts();
        }

        return NextResponse.json(products, {status: 200});
    } catch (err) {
        console.error("Erro em /api/products:", err);
        return NextResponse.json(
            {error: "Erro ao obter produtos"},
            {status: 500}
        );
    }
}
