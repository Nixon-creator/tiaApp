'use server';

/**
 * @fileOverview A project recommendation AI agent.
 *
 * - recommendProjects - A function that recommends relevant past projects based on user input.
 * - RecommendProjectsInput - The input type for the recommendProjects function.
 * - RecommendProjectsOutput - The return type for the recommendProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendProjectsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A description of the desired project requirements.'),
});
export type RecommendProjectsInput = z.infer<typeof RecommendProjectsInputSchema>;

const RecommendProjectsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      projectName: z.string().describe('The name of the recommended project.'),
      projectDescription: z.string().describe('A brief description of the project.'),
      relevanceScore: z
        .number()
        .describe('A score indicating the relevance of the project to the user input (0-1).'),
    })
  ).describe('A list of recommended projects, ranked by relevance.'),
});
export type RecommendProjectsOutput = z.infer<typeof RecommendProjectsOutputSchema>;

export async function recommendProjects(input: RecommendProjectsInput): Promise<RecommendProjectsOutput> {
  return recommendProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendProjectsPrompt',
  input: {schema: RecommendProjectsInputSchema},
  output: {schema: RecommendProjectsOutputSchema},
  prompt: `You are an AI assistant specializing in recommending past projects based on user requirements.

  Based on the following project description, recommend the most relevant projects from our portfolio.

  Project Description: {{{projectDescription}}}

  Ensure that the relevanceScore accurately reflects how well each project matches the user's needs.
  Return a list of projects that best fit the description, with a relevance score between 0 and 1.
  `,
});

const recommendProjectsFlow = ai.defineFlow(
  {
    name: 'recommendProjectsFlow',
    inputSchema: RecommendProjectsInputSchema,
    outputSchema: RecommendProjectsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
