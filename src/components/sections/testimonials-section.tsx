import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import placeholderImages from '@/lib/placeholder-images.json';

const testimonials = [
  {
    quote: "L'équipe d'Afro-Tech a livré un système embarqué robuste en avance sur le calendrier. Leur compréhension de notre environnement opérationnel local a été cruciale pour le succès du projet.",
    name: 'Sarah Johnson',
    title: 'CTO, Kenya AgriSolutions',
    avatar: placeholderImages.testimonials.sarah.url,
    hint: placeholderImages.testimonials.sarah.hint,
  },
  {
    quote: 'L\'application mobile qu\'ils ont développée pour nous a connu une adoption incroyable à travers le Nigeria. L\'interface est épurée et elle fonctionne parfaitement même sur les appareils bas de gamme. De vrais experts de l\'expérience utilisateur africaine.',
    name: 'Michael Chen',
    title: 'PDG, Lagos Fin-novation',
    avatar: placeholderImages.testimonials.michael.url,
    hint: placeholderImages.testimonials.michael.hint,
  },
  {
    quote: 'De la conception du circuit imprimé à l\'approvisionnement local des composants, le processus a été transparent. Afro-Tech est un témoignage du talent d\'ingénierie de classe mondiale que nous avons sur le continent.',
    name: 'David Rodriguez',
    title: 'Responsable Matériel, Accra-Makes',
    avatar: placeholderImages.testimonials.david.url,
    hint: placeholderImages.testimonials.david.hint,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Témoignages</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ce que disent nos partenaires</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Nous sommes fiers d'avoir établi des relations solides avec des innovateurs sur tout le continent. Voici ce qu'ils pensent.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full">
                      <p className="text-lg italic text-muted-foreground mb-6 flex-grow">"{testimonial.quote}"</p>
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                          <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
