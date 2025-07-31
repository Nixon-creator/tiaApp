import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "Numeric Hub's team delivered a robust embedded system ahead of schedule. Their attention to detail and proactive communication were exceptional. They are true partners in innovation.",
    name: 'Sarah Johnson',
    title: 'CTO, Innovate Inc.',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'woman professional',
  },
  {
    quote: 'The mobile app they developed for us has received rave reviews from our users. The UI is intuitive, and the performance is flawless. Highly recommended for any software project.',
    name: 'Michael Chen',
    title: 'CEO, Tech Solutions Ltd.',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'man professional',
  },
  {
    quote: 'From PCB design to the final prototype, the process was seamless. Numeric Hub possesses a rare combination of deep technical expertise and client-focused service.',
    name: 'David Rodriguez',
    title: 'Hardware Lead, Future Gadgets',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'male professional',
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What Our Clients Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are proud to have built strong relationships with our clients. Here's what they think about our work.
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
