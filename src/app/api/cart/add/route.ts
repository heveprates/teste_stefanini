import { NextResponse } from "next/server";
import { z } from "zod";

import { readCart, writeCart, upsertItem } from "@/lib/repository/cartRepository";
import {cartAssembler} from "@/lib/cartAssembler";

const AddSchema = z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1).default(1),
});

export async function POST(req: Request) {
    const json = await req.json().catch(() => ({}));
    const parsed = AddSchema.safeParse(json);
    if (!parsed.success) {
        return NextResponse.json(
            { error: "payload inválido", issues: parsed.error.format() },
            { status: 400 }
        );
    }

    const { productId, quantity } = parsed.data;
    const cart = await readCart();
    upsertItem(cart, { productId, quantity });
    await writeCart(cart);

    return NextResponse.json(await cartAssembler(cart), { status: 201 });
}
