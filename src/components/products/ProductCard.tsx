"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/lib/types";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ ...product, quantity: 1, selectedSize: product.sizes[0] });
    toast({
      title: "Added to cart",
      description: `${product.name} is now in your cart.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ ...product, quantity: 1, selectedSize: product.sizes[0] });
    router.push('/checkout');
  };

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
        <CardHeader className="p-0 border-b">
          <div className="overflow-hidden relative h-72">
            <Image
              src={product.images[0]}
              alt={product.name}
              data-ai-hint="product image"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl tracking-wide leading-tight">{product.name}</CardTitle>
          <p className="font-bold text-primary text-lg mt-2">₹{product.price.toFixed(2)}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="w-full flex flex-col gap-2">
            <Button onClick={handleAddToCart} variant="outline" className="w-full">
              Add to Cart
            </Button>
            <Button onClick={handleBuyNow} className="w-full font-bold">
              Grab Yours
            </Button>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
