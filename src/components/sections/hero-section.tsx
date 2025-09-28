import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="hero" className="w-full py-20 md:py-32 lg:py-40 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-1 lg:gap-12 xl:grid-cols-1">
          <div className="flex flex-col justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
                Afro-Tech
              </h1>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
                Moteur de la renaissance numérique de l'Afrique. Nous construisons des systèmes électroniques personnalisés et des solutions logicielles innovantes pour un continent en mouvement.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/services">
                  Découvrez nos services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="/portfolio">Voir nos réalisations</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
