"use client"

import {useEffect, useState} from "react";

import {Product} from "@/types/product";
import {getProducts} from "@/lib/api";
import {ProductCard} from "@/components/ProductCard";
import {Skeleton} from "@/components/ui/skeleton";

export default function Shop() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProducts() {
            setLoading(true);
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Erro ao carregar produtos:", error);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Produtos em Destaque</h2>
                <p className="text-muted-foreground">Confira nossa seleção especial de produtos</p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="aspect-square rounded-lg"/>
                            <Skeleton className="h-4 w-3/4"/>
                            <Skeleton className="h-6 w-1/2"/>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product}/>
                    ))}
                </div>
            )}
        </main>
    );
}
