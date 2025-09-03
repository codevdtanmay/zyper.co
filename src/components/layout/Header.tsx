"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ShoppingCart, User, X } from "lucide-react";
import Logo from "../Logo";
import { useCart } from "@/hooks/use-cart";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  // { href: "/style-guide", label: "Style Guide" },
];
const Instagram = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Open Instagram profile in a new tab
 window.open('https://ig.me/zyper_co', '_blank');}

export default function Header() {
  const { totalItems } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cartItemCount = isMounted ? totalItems : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-6 ">
          <Link href="/" className="flex-left items-center gap-3">
            <Logo />
          </Link>
          <nav className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <Button key={link.href} variant="link" asChild className="text-sm font-semibold text-muted-foreground hover:text-foreground">
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart" aria-label="Open cart">
              <div className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {cartItemCount}
                  </span>
                )}
              </div>
            
            </Link>
           
          </Button> <div>
          <Button variant="ghost" size="icon" className="hidden md:inline-flex" onClick={Instagram}>
          
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Button></div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <div className="flex flex-col gap-6 p-6">
                <SheetClose asChild>
                  <Button variant="ghost" size="icon" className="absolute top-4 right-4">
                    <X className="h-6 w-6" aria-label="Close menu" />
                  </Button>
                </SheetClose>
                <Link href="/" className="mb-4">

                  <Logo />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-foreground hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
                 <Button  variant="outline" className="mt-4" onClick={Instagram} >
                  
                    <User className="mr-2 h-5 w-5" />
                    DM for Order
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
