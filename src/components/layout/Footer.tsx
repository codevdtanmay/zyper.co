import Link from "next/link";
import Logo from "../Logo";
import { Button } from "../ui/button";  
import { XIcon } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-muted-foreground italic">
              “Unzip Your Style.”
            </p>
            <div className="flex space-x-4 mt-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="#" aria-label="Instagram">
                        <InstagramIcon className="h-5 w-5 text-muted-foreground hover:text-primary" />
                    </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                    <Link href="#" aria-label="Facebook">
                        <XIcon className="h-5 w-5 text-muted-foreground hover:text-primary" />
                    </Link>
                </Button>
            </div>``
          </div>
          <div className="md:col-span-1">
            <h4 className="font-headline text-lg tracking-wide">Shop</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/shop" className="text-muted-foreground hover:text-primary">All Products</Link></li>
              <li><Link href="/shop?category=Hoodies" className="text-muted-foreground hover:text-primary">Hoodies</Link></li>
              <li><Link href="/shop?category=T-Shirts" className="text-muted-foreground hover:text-primary">T-Shirts</Link></li>
              <li><Link href="/shop?category=Jackets" className="text-muted-foreground hover:text-primary">Jackets</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-headline text-lg tracking-wide">About</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">Our Story</Link></li>
              <li><Link href="/style-guide" className="text-muted-foreground hover:text-primary">Style Guide</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-headline text-lg tracking-wide">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Shipping Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ZYPER. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
