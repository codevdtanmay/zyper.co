"use client";


import React from 'react';
import { useState } from 'react';
import { getProductById } from "@/lib/mock-data";
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function ProductPage({ params }: { params: { id: string } }) {
 const { id } = React.use(params);
  const product = getProductById(id);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes[0]);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  if (!product) {
    notFound();
  }
  
  const handleAddToCart = () => {
    if (!selectedSize) {
        toast({
            title: "Hold up!",
            description: "Please select a size first.",
            variant: "destructive",
        });
        return;
    }
    addToCart({ ...product, quantity: 1, selectedSize });
    toast({
        title: "Added to Cart",
        description: `${product.name} (${selectedSize}) has been added to your cart.`,
    });
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
        toast({
            title: "Hold up!",
            description: "Please select a size first.",
            variant: "destructive",
        });
        return;
    }
    addToCart({ ...product, quantity: 1, selectedSize });
    router.push('/checkout');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="grid grid-cols-1 gap-4">
            <div className="aspect-square relative rounded-lg overflow-hidden">
                <Image 
                    src={product.images[0]} 
                    alt={product.name}
                    data-ai-hint="product image" 
                    fill 
                    className="object-cover"
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                {product.images.slice(1).map((img, index) => (
                    <div key={index} className="aspect-square relative rounded-lg overflow-hidden">
                         <Image 
                            src={img} 
                            alt={`${product.name} view ${index + 2}`} 
                            data-ai-hint="product lifestyle"
                            fill 
                            className="object-cover"
                        />
                    </div>
                ))}
            </div>
        </div>

        <div className="py-4">
          <h1 className="font-headline text-4xl md:text-5xl tracking-wide">{product.name}</h1>
          <p className="font-bold text-primary text-3xl mt-2">₹{product.price.toFixed(2)}</p>
          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Select Size</h3>
            <RadioGroup 
              defaultValue={selectedSize}
              onValueChange={setSelectedSize}
              className="flex flex-wrap gap-2"
            >
              {product.sizes.map(size => (
                  <div key={size}>
                    <RadioGroupItem value={size} id={`size-${size}`} className="peer sr-only" />
                    <Label 
                      htmlFor={`size-${size}`}
                      className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary [&:has([data-state=checked])]:border-primary cursor-pointer min-w-[50px]"
                    >
                      {size}
                    </Label>
                  </div>
              ))}
            </RadioGroup>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button  onClick={handleAddToCart} variant="outline" className="flex-1 font-bold text-lg">
              Add to Cart
            </Button>
            <Button  onClick={handleBuyNow} className="flex-1 font-bold text-lg">
              Own the Street
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
