import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import placeholderImages from '@/lib/placeholder-images.json';

const electronicProjects = [
  {
    title: 'Station Météo IoT pour Agriculteurs',
    description: 'Un appareil robuste, alimenté à l\'énergie solaire, fournissant des données météo localisées en temps réel aux petits agriculteurs par SMS.',
    image: placeholderImages.portfolio.electronics.weather.url,
    hint: placeholderImages.portfolio.electronics.weather.hint,
  },
  {
    title: 'Robotique pour l\'Automatisation d\'Entrepôt',
    description: 'Robots mobiles autonomes (AMR) pour le tri et le déplacement de colis dans un entrepôt de e-commerce basé à Lagos.',
    image: placeholderImages.portfolio.electronics.robotics.url,
    hint: placeholderImages.portfolio.electronics.robotics.hint,
  },
  {
    title: 'Réseau de Capteurs Agricoles Intelligents',
    description: 'Un système embarqué surveillant l\'humidité du sol et les niveaux de nutriments pour une grande exploitation agricole dans la vallée du Rift.',
    image: placeholderImages.portfolio.electronics.smart_agri.url,
    hint: placeholderImages.portfolio.electronics.smart_agri.hint,
  },
];

const webMobileProjects = [
  {
    title: 'Application FinTech Panafricaine',
    description: 'Une application de mobile money et d\'investissement avec des capacités de transaction transfrontalière, desservant des utilisateurs dans 5 pays.',
    image: placeholderImages.portfolio.web.fintech.url,
    hint: placeholderImages.portfolio.web.fintech.hint,
  },
  {
    title: 'Plateforme de Logistique et Chaîne d\'Approvisionnement',
    description: 'Une plateforme SaaS optimisant les itinéraires de camionnage et de livraison pour les entreprises opérant dans la région de la SADC.',
    image: placeholderImages.portfolio.web.logistics.url,
    hint: placeholderImages.portfolio.web.logistics.hint,
  },
  {
    title: 'Service Mobile de Télésanté',
    description: 'Une application conforme à la HIPAA connectant les patients des zones rurales aux médecins des grandes villes par vidéoconférence.',
    image: placeholderImages.portfolio.web.healthtech.url,
    hint: placeholderImages.portfolio.web.healthtech.hint,
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Notre Travail</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Portfolio de Projets</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Un aperçu des solutions innovantes que nous avons livrées à nos partenaires à travers l'Afrique.
          </p>
        </div>
        <Tabs defaultValue="electronics" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
            <TabsTrigger value="electronics">Matériel & Systèmes</TabsTrigger>
            <TabsTrigger value="web-mobile">Plateformes Logicielles</TabsTrigger>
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
