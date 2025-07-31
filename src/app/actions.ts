'use server';

import { recommendProjects, RecommendProjectsInput, RecommendProjectsOutput } from "@/ai/flows/project-recommender";

export async function getRecommendedProjects(formData: FormData): Promise<{ recommendations: RecommendProjectsOutput['recommendations'] } | { error: string }> {
  const projectDescription = formData.get('description') as string;

  if (!projectDescription || projectDescription.trim().length < 10) {
    return { error: 'Please provide a more detailed project description.' };
  }

  try {
    const input: RecommendProjectsInput = { projectDescription };
    // In a real app, you might add some example projects to the prompt
    // for better grounding, but for now we call it directly.
    const result = await recommendProjects(input);
    return { recommendations: result.recommendations };
  } catch (e) {
    console.error(e);
    // Return a generic error to the user for security
    return { error: 'An unexpected error occurred while generating recommendations. Please try again later.' };
  }
}
