'use server';
/**
 * @fileOverview Provides personalized style recommendations based on an uploaded image of an outfit.
 *
 * - generateStyleRecommendations - A function that takes an image of an outfit and returns style recommendations.
 * - GenerateStyleRecommendationsInput - The input type for the generateStyleRecommendations function.
 * - GenerateStyleRecommendationsOutput - The return type for the generateStyleRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStyleRecommendationsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of an outfit, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateStyleRecommendationsInput = z.infer<typeof GenerateStyleRecommendationsInputSchema>;

const GenerateStyleRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('Personalized style recommendations based on the outfit in the image.'),
});
export type GenerateStyleRecommendationsOutput = z.infer<typeof GenerateStyleRecommendationsOutputSchema>;

export async function generateStyleRecommendations(input: GenerateStyleRecommendationsInput): Promise<GenerateStyleRecommendationsOutput> {
  return generateStyleRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStyleRecommendationsPrompt',
  input: {schema: GenerateStyleRecommendationsInputSchema},
  output: {schema: GenerateStyleRecommendationsOutputSchema},
  prompt: `You are a personal stylist providing style recommendations based on an outfit in an image.

  Analyze the garments, styles, and colors in the following image and provide personalized style recommendations to the user.

  Image: {{media url=photoDataUri}}
  `,
});

const generateStyleRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateStyleRecommendationsFlow',
    inputSchema: GenerateStyleRecommendationsInputSchema,
    outputSchema: GenerateStyleRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
