'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getRecommendedProjects } from '@/app/actions';
import type { RecommendProjectsOutput } from '@/ai/flows/project-recommender';
import { Loader2, Wand2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function RecommenderSection() {
  const { toast } = useToast();
  const [recommendations, setRecommendations] = useState<RecommendProjectsOutput['recommendations'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setRecommendations(null);

    const formData = new FormData(event.currentTarget);
    const result = await getRecommendedProjects(formData);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: result.error,
      });
    } else {
      setRecommendations(result.recommendations);
    }
    setIsLoading(false);
  };

  return (
    <section id="recommender" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Propulsé par l'IA</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Recommandation de Projets</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Décrivez les besoins de votre projet, et notre IA vous suggérera des projets passés similaires de notre portfolio pour vous inspirer.
          </p>
        </div>
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Textarea
                  name="description"
                  placeholder="Ex : 'Un appareil basse consommation pour suivre des actifs dans un entrepôt' ou 'Une application mobile pour réserver des cours de fitness'"
                  className="min-h-[120px] text-base"
                  required
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Obtenir des recommandations
                </Button>
              </form>
            </CardContent>
          </Card>

          {isLoading && (
            <div className="mt-8 text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="mt-2 text-muted-foreground">Analyse de votre demande en cours...</p>
            </div>
          )}

          {recommendations && (
            <div className="mt-8 space-y-4">
              <h3 className="text-2xl font-bold text-center font-headline">Projets Recommandés</h3>
              {recommendations.length > 0 ? (
                recommendations.map((rec, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{rec.projectName}</CardTitle>
                      <div className="flex items-center gap-2 pt-1">
                         <span className="text-sm text-muted-foreground">Pertinence:</span>
                        <Progress value={rec.relevanceScore * 100} className="w-[60%]" />
                         <span className="text-sm font-medium">{(rec.relevanceScore * 100).toFixed(0)}%</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{rec.projectDescription}</CardDescription>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-center text-muted-foreground">Aucun projet pertinent trouvé. Essayez une description différente.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
