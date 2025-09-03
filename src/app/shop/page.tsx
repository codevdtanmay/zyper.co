import { getProducts } from "@/lib/mock-data";
import ProductCard from "@/components/products/ProductCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/lib/types";

export default function ShopPage({ searchParams }: { searchParams?: { category?: string } }) {
  const allProducts = getProducts();
  const categories = ["All", ...Array.from(new Set(allProducts.map(p => p.category)))];
  
  const selectedCategory = searchParams?.category || "All";

  const filteredProducts = selectedCategory === "All"
    ? allProducts
    : allProducts.filter(p => p.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl tracking-wide">The Collection</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-xl">
          Browse our full range of streetwear essentials.
        </p>
      </div>

      <Tabs defaultValue={selectedCategory} className="w-full">
        <div className="flex justify-center">
            <TabsList className="grid grid-cols-3 sm:grid-cols-5 w-full max-w-2xl">
                {categories.map(category => (
                    <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                ))}
            </TabsList>
        </div>

        {categories.map(category => (
             <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-8">
                    { (category === "All" ? allProducts : allProducts.filter(p => p.category === category)).map((product: Product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
             </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
