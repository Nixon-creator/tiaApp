import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu, AppWindow } from 'lucide-react';

const services = [
  {
    icon: <Cpu className="h-10 w-10 text-primary" />,
    title: 'Matériel personnalisé et IoT',
    description: 'Nous concevons et fabriquons des circuits imprimés, des firmwares et des systèmes embarqués personnalisés pour les secteurs de l\'Agri-Tech, de la Fin-Tech et des énergies propres, adaptés au contexte africain.',
  },
  {
    icon: <AppWindow className="h-10 w-10 text-primary" />,
    title: 'Plateformes Web et Mobiles',
    description: 'Nous créons des plateformes numériques robustes, évolutives et intuitives qui fonctionnent de manière transparente sur le paysage mobile et Internet diversifié du continent.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nos Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ce que nous construisons</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Nous fournissons des solutions matérielles et logicielles de bout en bout pour aider les entreprises africaines à se développer et à réussir.
          </p>
        </div>
        <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                {service.icon}
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                <p>{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
