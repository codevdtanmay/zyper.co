"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { handleGenerateStyleRecommendations } from './actions';
import Image from 'next/image';
import { Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function StyleGuideClient() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          title: 'File too large',
          description: 'Please upload an image smaller than 4MB.',
          variant: 'destructive',
        });
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setRecommendations(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || !previewUrl) {
      toast({
        title: 'No image selected',
        description: 'Please upload an image of your outfit.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setRecommendations(null);

    try {
      const result = await handleGenerateStyleRecommendations(previewUrl);
      if (result.recommendations) {
        setRecommendations(result.recommendations);
      } else {
         throw new Error("Failed to get recommendations.");
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description: 'Could not generate style recommendations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
        <Card>
            <CardContent className="p-6">
                 <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="flex flex-col gap-4 items-center">
                        <div className="w-full aspect-square border-2 border-dashed border-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                        {previewUrl ? (
                            <Image src={previewUrl} alt="Outfit preview" layout="fill" objectFit="cover" />
                        ) : (
                            <div className="text-center text-muted-foreground p-4">
                                <Wand2 className="mx-auto h-12 w-12 mb-2" />
                                <p>Upload your fit to get started</p>
                            </div>
                        )}
                        </div>
                        <Input id="outfit-photo" type="file" accept="image/*" onChange={handleFileChange} className="w-full" disabled={isLoading} />
                         <Button type="submit" className="w-full font-bold" disabled={isLoading || !file}>
                            {isLoading ? (
                                <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                                </>
                            ) : (
                                "Get Style Advice"
                            )}
                        </Button>
                    </div>

                    <div className="h-full">
                        <h3 className="font-headline text-2xl tracking-wide mb-4">Our Stylist Says...</h3>
                        <div className="prose prose-invert prose-p:text-foreground prose-strong:text-primary min-h-[200px] bg-muted rounded-lg p-4">
                            {isLoading && (
                                <div className="space-y-3">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-5/6" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-4/6" />
                                </div>
                            )}
                            {recommendations && (
                                <p className="whitespace-pre-wrap">{recommendations}</p>
                            )}
                            {!isLoading && !recommendations && (
                                <p className="text-muted-foreground">Your personalized style recommendations will appear here.</p>
                            )}
                        </div>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
