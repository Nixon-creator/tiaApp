import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu, AppWindow } from 'lucide-react';

const services = [
  {
    icon: <Cpu className="h-10 w-10 text-primary" />,
    title: 'Electronic Systems Design',
    description: 'From concept to production, we craft custom PCBs, firmware, and embedded systems tailored to your unique specifications. Our expertise covers IoT, automation, and consumer electronics.',
  },
  {
    icon: <AppWindow className="h-10 w-10 text-primary" />,
    title: 'Web & Mobile Applications',
    description: 'We build robust, scalable, and user-friendly web and mobile applications. Our team leverages modern frameworks to deliver exceptional digital experiences that drive business growth.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Do</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide a seamless integration of hardware and software expertise to bring your most complex ideas to life.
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
