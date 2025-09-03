"use client";

import { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
  if (cartItems.length === 0) {
      router.push("/shop");
  }
  }, [cartItems, router]);
  

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Open Instagram profile in a new tab
 window.open('https://ig.me/m/zyper_co', '_blank');

    toast({
        title: "Redirecting to Instagram!",
        description: "Thank you for your purchase. Redirecting you now...",
    });
    
    // Mock successful payment
    setTimeout(() => {
        clearCart();
        router.push("/");
    }, 2000);
  };

  if (cartItems.length === 0) {
    return null; // Render nothing while redirecting
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl tracking-wide">Checkout</h1>
      </div>

      <div className="flex justify-center"> {/* Centering the content */}
 <div className="w-full max-w-lg"> {/* Limiting width and adding max-width */}
          <div className="mb-8 text-center"> {/* Adding margin bottom for spacing and centering text */}
            <Button size="lg" className="w-full font-bold text-lg" onClick={handleSubmit}>
              DM on Instagram to Order
            </Button>
            <p className="text-muted-foreground mt-2">Tap the button to visit our Instagram profile and send us a direct message to place your order.</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl tracking-wide">Your Order</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
 {cartItems.map(item => (
                  <li key={`${item.id}-${item.selectedSize}`} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 rounded-md overflow-hidden">
                        <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Size: {item.selectedSize} &times; {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              <Separator className="my-6" />
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
