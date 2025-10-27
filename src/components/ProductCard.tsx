import Link from "next/link";

import { Product } from "@/types/product";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { calcProductPromotion } from "@/tools/calcProductPromotion";
import { formatMoneyValue } from "@/tools/formatMoney";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {hasPromotion, discount} = calcProductPromotion(product);

  return (
    <Link href={`/product/${product.id}`} prefetch={false}>
      <Card className="overflow-hidden transition-all hover:shadow-lg cursor-pointer">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
          {hasPromotion && (
            <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground">
              -{discount}%
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-1">
            {product.category}
          </p>
          <h3 className="font-semibold text-lg line-clamp-2 mb-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            {hasPromotion ? (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  R$ {formatMoneyValue(product.price)}
                </span>
                <span className="text-xl font-bold text-primary">
                  R$ {formatMoneyValue(product.promotionalPrice)}
                </span>
              </>
            ) : (
              <span className="text-xl font-bold text-primary">
                R$ {formatMoneyValue(product.price)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
