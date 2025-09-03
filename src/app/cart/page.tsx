"use client";

import { useCart } from "@/hooks/use-cart";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Trash2, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl tracking-wide">Your Cart</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {totalItems > 0 ? `You have ${totalItems} item(s) in your cart.` : "Your cart is empty."}
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground" />
          <h2 className="mt-6 text-2xl font-semibold">Your cart is feeling a little light</h2>
          <p className="mt-2 text-muted-foreground">Browse our collection to find something you love.</p>
          <Button asChild className="mt-6 font-bold">
            <Link href="/shop">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <ul className="divide-y divide-border">
                  {cartItems.map((item) => (
                    <li key={`${item.id}-${item.selectedSize}`} className="flex items-center p-4 sm:p-6">
                      <div className="relative h-24 w-24 rounded-md overflow-hidden sm:h-32 sm:w-32">
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          data-ai-hint="product image"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="ml-4 flex-1 flex flex-col sm:ml-6">
                        <div>
                          <h3 className="text-lg font-semibold">
                            <Link href={`/product/${item.id}`}>{item.name}</Link>
                          </h3>
                          <p className="text-sm text-muted-foreground">Size: {item.selectedSize}</p>
                          <p className="text-lg font-bold text-primary mt-1">₹{item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, item.selectedSize, parseInt(e.target.value))}
                            className="w-20"
                            aria-label={`Quantity for ${item.name}`}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline text-2xl tracking-wide">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className="w-full font-bold text-lg">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
