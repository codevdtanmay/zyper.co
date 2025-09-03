import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/ProductCard";
import { getFeaturedProducts } from "@/lib/mock-data";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="space-y-16 md:space-y-24">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src="/images/800x600.jpg"
          alt="Streetwear model"
          data-ai-hint="streetwear model"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 flex flex-col items-center">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-wider leading-tight">
            UNZIP YOUR STYLE.
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Cutting-edge streetwear for the modern trendsetter. Exclusive drops, limited editions, and bold designs to own the street.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="font-bold text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/shop">Shop the Drop</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold text-lg px-8 py-6 border-2 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-background">
              <Link href="/about">Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl tracking-wide">Featured Products</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-xl">
            Hand-picked styles that are making waves. Grab yours before they're gone.
          </p>
        </div>
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 auto-rows-fr">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product}  />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-8 auto-rows-fr">
          {featuredProducts.slice(4, 8).map((product) => (
            <ProductCard key={product.id} product={product}  />
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" className="font-bold text-lg px-8 py-6 mb-8">
                <Link href="/shop">View All Products</Link>
            </Button>
        </div>
      </section>

      {/* <section className="container mx-auto px-4">
        <div className="bg-card rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 p-8 md:p-12 text-center md:text-left">
                <h3 className="font-headline text-3xl md:text-4xl tracking-wide">Find Your Fit</h3>
                <p className="mt-4 text-muted-foreground text-lg">
                    Not sure what to wear? Get personalized style recommendations from our AI-powered Style Guide. Upload a photo of your outfit and discover new ways to express yourself.
                </p>
                <Button asChild size="lg" className="mt-6 font-bold">
                    <Link href="/style-guide">Try the Style Guide</Link>
                </Button>
            </div>
            <div className="md:w-1/2 h-64 md:h-auto">
                <Image 
                    src="/images/800.jpg" 
                    alt="AI Style Guide" 
                    data-ai-hint="fashion technology"
                    width={800}
                    height={600}
                    className="object-cover w-full h-full"
                />
            </div>
        </div>
      </section> */}
    </div>
  );
}
