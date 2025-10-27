import { NextResponse } from "next/server";
import { z } from "zod";

import { readCart, writeCart, setQuantity } from "@/lib/repository/cartRepository";
import { cartAssembler } from "@/lib/cartAssembler";

const UpdateSchema = z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1),
});

export async function PUT(req: Request) {
    const json = await req.json().catch(() => ({}));
    const parsed = UpdateSchema.safeParse(json);
    if (!parsed.success) {
        return NextResponse.json(
            { error: "payload inválido", issues: parsed.error.format() },
            { status: 400 }
        );
    }

    const { productId, quantity } = parsed.data;
    const cart = await readCart();
    const updated = setQuantity(cart, productId, quantity);
    await writeCart(updated);

    return NextResponse.json(await cartAssembler(updated));
}
