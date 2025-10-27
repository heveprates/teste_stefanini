import {NextResponse} from "next/server";

import {readCart} from "@/lib/repository/cartRepository";
import {cartAssembler} from "@/lib/cartAssembler";

export async function GET() {
    const cart = await readCart();
    return NextResponse.json(await cartAssembler(cart));
}
