import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu, AppWindow } from 'lucide-react';

const services = [
  {
    icon: <Cpu className="h-10 w-10 text-primary" />,
    title: 'Custom Hardware & IoT',
    description: 'We design and build custom PCBs, firmware, and embedded systems for Agri-Tech, Fin-Tech, and Clean Energy sectors, built for the African context.',
  },
  {
    icon: <AppWindow className="h-10 w-10 text-primary" />,
    title: 'Mobile & Web Platforms',
    description: 'We create robust, scalable, and intuitive digital platforms that work seamlessly across the diverse mobile and internet landscape of the continent.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Build</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide end-to-end hardware and software solutions to help African businesses scale and succeed.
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
