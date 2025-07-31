import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const electronicProjects = [
  {
    title: 'IoT Weather Station',
    description: 'A custom-designed PCB with multiple sensors for real-time weather data collection and transmission.',
    image: 'https://placehold.co/600x400.png',
    hint: 'circuit board',
  },
  {
    title: 'Robotic Arm Controller',
    description: 'High-precision motor control system for industrial automation, featuring custom firmware.',
    image: 'https://placehold.co/600x400.png',
    hint: 'robotics',
  },
  {
    title: 'Smart Home Hub',
    description: 'An embedded system that integrates various smart home devices into a single, user-friendly interface.',
    image: 'https://placehold.co/600x400.png',
    hint: 'smart home',
  },
];

const webMobileProjects = [
  {
    title: 'E-commerce Platform',
    description: 'A scalable and secure online marketplace for a fashion retailer, built with Next.js and Stripe.',
    image: 'https://placehold.co/600x400.png',
    hint: 'website design',
  },
  {
    title: 'Mobile Banking App',
    description: 'A cross-platform mobile app for secure banking, featuring biometric authentication and real-time alerts.',
    image: 'https://placehold.co/600x400.png',
    hint: 'mobile app',
  },
  {
    title: 'Project Management Tool',
    description: 'A SaaS application designed to streamline team collaboration and project tracking for remote teams.',
    image: 'https://placehold.co/600x400.png',
    hint: 'dashboard interface',
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Work</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Project Portfolio</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A glimpse into the innovative solutions we've delivered for our clients.
          </p>
        </div>
        <Tabs defaultValue="electronics" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
            <TabsTrigger value="electronics">Electronic Systems</TabsTrigger>
            <TabsTrigger value="web-mobile">Web & Mobile</TabsTrigger>
          </TabsList>
          <TabsContent value="electronics">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {electronicProjects.map((project, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="p-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      data-ai-hint={project.hint}
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="font-headline text-xl mb-2">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="web-mobile">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {webMobileProjects.map((project, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="p-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      data-ai-hint={project.hint}
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="font-headline text-xl mb-2">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
