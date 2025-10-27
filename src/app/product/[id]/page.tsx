"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ShoppingCart, ArrowLeft, Truck, ShieldCheck, Store } from "lucide-react";

import type { Product } from "@/types/product";
import { getProductById } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { Skeleton } from "@/components/ui/skeleton";
import { calcProductPromotion } from "@/tools/calcProductPromotion";
import { formatMoneyValue } from "@/tools/formatMoney";

export default function ProductDetailPage() {
    const params = useParams<{ id: string }>();
    const id = params?.id;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart, isLoading: cartLoading } = useCart();

    useEffect(() => {
        let active = true;
        async function loadProduct() {
            if (!id) return;
            setLoading(true);
            try {
                const data = await getProductById(String(id));
                if (active) setProduct(data ?? null);
            } catch (error) {
                console.error("Erro ao carregar produto:", error);
                if (active) setProduct(null);
            } finally {
                if (active) setLoading(false);
            }
        }
        loadProduct();
        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="grid gap-8 md:grid-cols-2">
                    <Skeleton className="aspect-square rounded-lg" />
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-3/4" />
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-60 bg-background flex items-center justify-center">
                <div className="text-center">
                    <h1 className="mb-4 text-2xl font-bold">Produto não encontrado</h1>
                    <Link href="/">
                        <Button>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar para loja
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    const {finalPrice, hasPromotion, discount} = calcProductPromotion(product);

    const handleAddToCart = () => {
        addToCart(product.id, quantity);
    };

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="object-cover h-full w-full"
                    />
                    {hasPromotion && (
                        <Badge className="absolute right-4 top-4 px-4 py-2 text-lg">
                            -{discount}%
                        </Badge>
                    )}
                </div>

                <div className="flex flex-col space-y-6">
                    <div>
                        <Badge variant="secondary" className="mb-3">
                            {product.category}
                        </Badge>
                        <h1 className="mb-4 text-3xl font-bold md:text-4xl">{product.name}</h1>

                        <div className="mb-6 flex items-baseline gap-3">
                            {hasPromotion ? (
                                <>
                    <span className="text-2xl text-muted-foreground line-through">
                      R$ {formatMoneyValue(product.price)}
                    </span>
                                    <span className="text-4xl font-bold text-primary">
                      R$ {formatMoneyValue(finalPrice)}
                    </span>
                                </>
                            ) : (
                                <span className="text-4xl font-bold text-primary">
                    R$ {formatMoneyValue(finalPrice)}
                  </span>
                            )}
                        </div>

                        <p className="mb-6 leading-relaxed text-muted-foreground">
                            {product.description}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <label className="font-medium">Quantidade:</label>
                            <div className="flex items-center rounded-md border">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                    disabled={quantity <= 1}
                                >
                                    -
                                </Button>
                                <span className="min-w-[3rem] px-4 py-2 text-center font-medium">
                    {quantity}
                  </span>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setQuantity((q) => q + 1)}
                                >
                                    +
                                </Button>
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className="w-full text-lg"
                            onClick={handleAddToCart}
                            disabled={cartLoading}
                        >
                            <ShoppingCart className="mr-2 h-5 w-5" />
                            Adicionar ao Carrinho
                        </Button>

                        <div className="border-t pt-4">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm">
                                    <Truck className="h-5 w-5 text-primary" />
                                    <span className="text-muted-foreground">
                      Frete grátis para todo Brasil
                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <ShieldCheck className="h-5 w-5 text-primary" />
                                    <span className="text-muted-foreground">
                      Garantia de 1 ano do fabricante
                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Link href="/">
                <Button variant="ghost" className="mt-6 mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Button>
            </Link>
        </main>
    );
}
