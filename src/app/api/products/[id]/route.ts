import { NextRequest, NextResponse } from "next/server";
import { getProductById } from "@/lib/repository/productRepository";

export async function GET(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        const product = await getProductById(id);

        if (!product) {
            return NextResponse.json(
                { error: "Produto não encontrado" },
                { status: 404 }
            );
        }

        return NextResponse.json(product, { status: 200 });
    } catch (err) {
        console.error("Erro em /api/products/[id]:", err);
        return NextResponse.json(
            { error: "Erro ao obter produto" },
            { status: 500 }
        );
    }
}
