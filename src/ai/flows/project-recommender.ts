'use server';

/**
 * @fileOverview A project recommendation AI agent for African tech solutions.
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
      title: 'IoT Weather Station for Farmers',
      description: 'A rugged, solar-powered device providing real-time, localized weather data to smallholder farmers via SMS.',
    },
    {
      title: 'Robotics for Warehouse Automation',
      description: 'Autonomous mobile robots (AMRs) for sorting and moving packages in a Lagos-based e-commerce warehouse.',
    },
    {
      title: 'Smart Agri-Sensor Network',
      description: 'An embedded system monitoring soil moisture and nutrient levels for a large-scale farm in the Rift Valley.',
    },
    {
      title: 'Solar-Powered Cold Storage',
      description: 'A low-cost, modular cold storage solution for off-grid communities to reduce post-harvest losses.',
    },
    {
      title: 'Pay-as-you-go Solar Home System',
      description: 'An IoT-enabled system allowing rural households to access clean energy with mobile money payments.',
    },
    // Web & Mobile Projects
    {
      title: 'Pan-African FinTech App',
      description: 'A mobile money and investment application with cross-border transaction capabilities, serving users in 5 countries.',
    },
    {
      title: 'Supply Chain & Logistics Platform',
      description: 'A SaaS platform optimizing trucking and delivery routes for businesses operating across the SADC region.',
    },
    {
      title: 'Tele-Health Mobile Service',
      description: 'A HIPAA-compliant app connecting patients in rural areas with doctors in major cities via video consultation.',
    },
    {
      title: 'Ed-Tech Platform for Remote Learning',
      description: 'An online learning platform optimized for low-bandwidth environments, providing educational content to students across West Africa.',
    },
    {
      title: 'Agent Banking Network Software',
      description: 'A platform empowering local shop owners to act as bank agents, increasing financial inclusion in remote areas.',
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
  prompt: `You are an AI assistant for Afro-Tech, a company specializing in technology solutions for Africa.

  You have access to the following portfolio of past projects:
  {{#each portfolio}}
  - Project: {{this.title}}
    Description: {{this.description}}
  {{/each}}

  Based on the following user-provided project description, recommend the most relevant projects from the portfolio provided above. Focus on solutions that address African challenges and opportunities.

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
