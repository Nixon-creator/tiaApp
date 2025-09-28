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

// Static portfolio data to be used as a knowledge base for the recommender
const portfolio = [
    // Electronic Projects
    {
      title: 'IoT Weather Station',
      description: 'A custom-designed PCB with multiple sensors for real-time weather data collection and transmission.',
    },
    {
      title: 'Robotic Arm Controller',
      description: 'High-precision motor control system for industrial automation, featuring custom firmware.',
    },
    {
      title: 'Smart Home Hub',
      description: 'An embedded system that integrates various smart home devices into a single, user-friendly interface.',
    },
    {
      title: 'Wearable Health Tracker',
      description: 'A compact, low-power wearable device for monitoring vital signs, with Bluetooth connectivity.',
    },
    {
      title: 'Automated Hydroponics System',
      description: 'An IoT solution for monitoring and controlling nutrient levels and lighting for indoor farming.',
    },
    // Web & Mobile Projects
    {
      title: 'E-commerce Platform',
      description: 'A scalable and secure online marketplace for a fashion retailer, built with Next.js and Stripe.',
    },
    {
      title: 'Mobile Banking App',
      description: 'A cross-platform mobile app for secure banking, featuring biometric authentication and real-time alerts.',
    },
    {
      title: 'Project Management Tool',
      description: 'A SaaS application designed to streamline team collaboration and project tracking for remote teams.',
    },
    {
      title: 'Telemedicine Platform',
      description: 'A HIPAA-compliant web application connecting patients with doctors for virtual consultations.',
    },
    {
      title: 'Online Learning Hub',
      description: 'A full-featured e-learning platform with video streaming, quizzes, and progress tracking.',
    },
];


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

  You have access to the following portfolio of past projects:
  {{#each portfolio}}
  - Project: {{this.title}}
    Description: {{this.description}}
  {{/each}}

  Based on the following user-provided project description, recommend the most relevant projects from the portfolio provided above.

  Project Description: {{{projectDescription}}}

  Ensure that the relevanceScore accurately reflects how well each project matches the user's needs.
  Return a list of projects that best fit the description, with a relevance score between 0 and 1.
  Do not recommend projects that are not in the portfolio. If no projects are relevant, return an empty list.
  `,
});

const recommendProjectsFlow = ai.defineFlow(
  {
    name: 'recommendProjectsFlow',
    inputSchema: RecommendProjectsInputSchema,
    outputSchema: RecommendProjectsOutputSchema,
  },
  async input => {
    const {output} = await prompt({...input, portfolio});
    return output!;
  }
);
