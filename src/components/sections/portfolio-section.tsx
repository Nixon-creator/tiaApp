import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import placeholderImages from '@/lib/placeholder-images.json';

const electronicProjects = [
  {
    title: 'IoT Weather Station for Farmers',
    description: 'A rugged, solar-powered device providing real-time, localized weather data to smallholder farmers via SMS.',
    image: placeholderImages.portfolio.electronics.weather.url,
    hint: placeholderImages.portfolio.electronics.weather.hint,
  },
  {
    title: 'Robotics for Warehouse Automation',
    description: 'Autonomous mobile robots (AMRs) for sorting and moving packages in a Lagos-based e-commerce warehouse.',
    image: placeholderImages.portfolio.electronics.robotics.url,
    hint: placeholderImages.portfolio.electronics.robotics.hint,
  },
  {
    title: 'Smart Agri-Sensor Network',
    description: 'An embedded system monitoring soil moisture and nutrient levels for a large-scale farm in the Rift Valley.',
    image: placeholderImages.portfolio.electronics.smart_agri.url,
    hint: placeholderImages.portfolio.electronics.smart_agri.hint,
  },
];

const webMobileProjects = [
  {
    title: 'Pan-African FinTech App',
    description: 'A mobile money and investment application with cross-border transaction capabilities, serving users in 5 countries.',
    image: placeholderImages.portfolio.web.fintech.url,
    hint: placeholderImages.portfolio.web.fintech.hint,
  },
  {
    title: 'Supply Chain & Logistics Platform',
    description: 'A SaaS platform optimizing trucking and delivery routes for businesses operating across the SADC region.',
    image: placeholderImages.portfolio.web.logistics.url,
    hint: placeholderImages.portfolio.web.logistics.hint,
  },
  {
    title: 'Tele-Health Mobile Service',
    description: 'A HIPAA-compliant app connecting patients in rural areas with doctors in major cities via video consultation.',
    image: placeholderImages.portfolio.web.healthtech.url,
    hint: placeholderImages.portfolio.web.healthtech.hint,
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
            A glimpse into the innovative solutions we've delivered for our partners across Africa.
          </p>
        </div>
        <Tabs defaultValue="electronics" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
            <TabsTrigger value="electronics">Hardware & Systems</TabsTrigger>
            <TabsTrigger value="web-mobile">Software Platforms</TabsTrigger>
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
