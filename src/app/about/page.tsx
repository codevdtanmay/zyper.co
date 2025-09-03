import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="text-center">
        <h1 className="font-headline text-6xl md:text-7xl tracking-wider">
          BEYOND THE FABRIC
        </h1>
        <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">
          ZYPER was born from the concrete jungles, inspired by the rhythm of the streets and the unapologetic spirit of those who walk them.
        </p>
      </section>

      <section className="my-16">
        <div className="relative h-[50vh] w-full rounded-lg overflow-hidden shadow-xl">
          <Image
            src="https://placehold.co/1200x600.png"
            alt="ZYPER team working"
            data-ai-hint="fashion design studio"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-headline text-4xl tracking-wide">OUR MISSION</h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            We're not just a clothing brand; we are a subculture. Our mission is to empower self-expression through high-quality, durable, and stylish streetwear. Each piece is designed with intention, crafted to be a part of your story.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            From the initial sketch to the final stitch, we obsess over the details. We source premium materials to create garments that not only look good but feel incredible and last long. ZYPER is more than fashion, it's a statement.
          </p>
        </div>
        <div>
          <h2 className="font-headline text-4xl tracking-wide">THE AESTHETIC</h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Our design language is a fusion of minimalist aesthetics and bold, graphic elements. We draw inspiration from cyberpunk culture, urban architecture, and the raw energy of the underground music scene. The result is a collection that is both timeless and futuristic.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            The black and red theme represents our core philosophy: power, passion, and precision. It's a uniform for the creative, the bold, and the innovators.
          </p>
        </div>
      </section>
      
      <section className="text-center my-24">
        <h2 className="font-headline text-4xl tracking-wide">JOIN THE MOVEMENT</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Ready to make your mark? Explore our latest collection and find the pieces that speak to you.
        </p>
        <Button asChild size="lg" className="mt-8 font-bold text-lg">
          <Link href="/shop">Shop the Drop</Link>
        </Button>
      </section>
    </div>
  );
}
