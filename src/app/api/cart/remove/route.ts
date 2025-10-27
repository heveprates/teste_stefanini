import { NextResponse } from "next/server";
import { z } from "zod";

import { readCart, writeCart, removeItem } from "@/lib/repository/cartRepository";
import {cartAssembler} from "@/lib/cartAssembler";

const RemoveSchema = z.object({
    productId: z.string().min(1),
});

export async function DELETE(req: Request) {
    const json = await req.json().catch(() => ({}));
    const parsed = RemoveSchema.safeParse(json);
    if (!parsed.success) {
        return NextResponse.json(
            { error: "payload inválido", issues: parsed.error.format() },
            { status: 400 }
        );
    }

    const { productId } = parsed.data;
    const cart = await readCart();
    const updated = removeItem(cart, productId);
    await writeCart(updated);

    return NextResponse.json(await cartAssembler(updated));
}
