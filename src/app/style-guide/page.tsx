import StyleGuideClient from "./StyleGuideClient";

export default function StyleGuidePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl tracking-wide">AI Style Guide</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-xl">
          Upload a photo of your outfit and get personalized style recommendations from our AI stylist.
        </p>
      </div>
      <StyleGuideClient />
    </div>
  );
}
