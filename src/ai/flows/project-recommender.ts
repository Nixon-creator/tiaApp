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
    // Projets Électroniques
    {
      title: 'Station Météo IoT pour Agriculteurs',
      description: 'Un appareil robuste, alimenté à l\'énergie solaire, fournissant des données météo localisées en temps réel aux petits agriculteurs par SMS.',
    },
    {
      title: 'Robotique pour l\'Automatisation d\'Entrepôt',
      description: 'Robots mobiles autonomes (AMR) pour le tri et le déplacement de colis dans un entrepôt de e-commerce basé à Lagos.',
    },
    {
      title: 'Réseau de Capteurs Agricoles Intelligents',
      description: 'Un système embarqué surveillant l\'humidité du sol et les niveaux de nutriments pour une grande exploitation agricole dans la vallée du Rift.',
    },
    {
      title: 'Stockage Frigorifique à Énergie Solaire',
      description: 'Une solution de stockage frigorifique modulaire et à faible coût pour les communautés hors réseau afin de réduire les pertes post-récolte.',
    },
    {
      title: 'Système Solaire Domestique Pay-as-you-go',
      description: 'Un système compatible IoT permettant aux ménages ruraux d\'accéder à l\'énergie propre avec des paiements par mobile money.',
    },
    // Projets Web & Mobiles
    {
      title: 'Application FinTech Panafricaine',
      description: 'Une application de mobile money et d\'investissement avec des capacités de transaction transfrontalière, desservant des utilisateurs dans 5 pays.',
    },
    {
      title: 'Plateforme de Logistique et Chaîne d\'Approvisionnement',
      description: 'Une plateforme SaaS optimisant les itinéraires de camionnage et de livraison pour les entreprises opérant dans la région de la SADC.',
    },
    {
      title: 'Service Mobile de Télésanté',
      description: 'Une application conforme à la HIPAA connectant les patients des zones rurales aux médecins des grandes villes par vidéoconférence.',
    },
    {
      title: 'Plateforme Ed-Tech pour l\'Apprentissage à Distance',
      description: 'Une plateforme d\'apprentissage en ligne optimisée pour les environnements à faible bande passante, fournissant du contenu éducatif aux étudiants d\'Afrique de l\'Ouest.',
    },
    {
      title: 'Logiciel de Réseau Bancaire d\'Agents',
      description: 'Une plateforme permettant aux commerçants locaux d\'agir comme agents bancaires, augmentant l\'inclusion financière dans les zones reculées.',
    },
];


const RecommendProjectsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('Une description des exigences du projet souhaité.'),
});
export type RecommendProjectsInput = z.infer<typeof RecommendProjectsInputSchema>;

const RecommendProjectsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      projectName: z.string().describe('Le nom du projet recommandé.'),
      projectDescription: z.string().describe('Une brève description du projet.'),
      relevanceScore: z
        .number()
        .describe('Un score indiquant la pertinence du projet par rapport à la demande de l\'utilisateur (0-1).'),
    })
  ).describe('Une liste de projets recommandés, classés par pertinence.'),
});
export type RecommendProjectsOutput = z.infer<typeof RecommendProjectsOutputSchema>;

export async function recommendProjects(input: RecommendProjectsInput): Promise<RecommendProjectsOutput> {
  return recommendProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendProjectsPrompt',
  input: {schema: RecommendProjectsInputSchema},
  output: {schema: RecommendProjectsOutputSchema},
  prompt: `Vous êtes un assistant IA pour Afro-Tech, une entreprise spécialisée dans les solutions technologiques pour l'Afrique.

  Vous avez accès au portfolio suivant de projets passés :
  {{#each portfolio}}
  - Projet : {{this.title}}
    Description : {{this.description}}
  {{/each}}

  Sur la base de la description de projet fournie par l'utilisateur suivante, recommandez les projets les plus pertinents du portfolio fourni ci-dessus. Concentrez-vous sur les solutions qui répondent aux défis et opportunités africains.

  Description du projet : {{{projectDescription}}}

  Assurez-vous que le score de pertinence reflète fidèlement la correspondance de chaque projet avec les besoins de l'utilisateur.
  Renvoyez une liste de projets qui correspondent le mieux à la description, avec un score de pertinence entre 0 et 1.
  Ne recommandez pas de projets qui ne sont pas dans le portfolio. Si aucun projet n'est pertinent, renvoyez une liste vide.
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
