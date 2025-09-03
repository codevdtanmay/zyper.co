'use server';

import { generateStyleRecommendations, type GenerateStyleRecommendationsOutput } from "@/ai/flows/generate-style-recommendations";

export async function handleGenerateStyleRecommendations(photoDataUri: string): Promise<GenerateStyleRecommendationsOutput> {
  if (!photoDataUri) {
    throw new Error('Image data URI is required.');
  }

  try {
    const result = await generateStyleRecommendations({ photoDataUri });
    return result;
  } catch (error) {
    console.error("Error generating style recommendations:", error);
    throw new Error("Failed to generate style recommendations.");
  }
}
