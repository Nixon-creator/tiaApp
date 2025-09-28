import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';

const blogPosts = [
  {
    title: 'L\'essor de l\'Agri-Tech en Afrique de l\'Est',
    date: '26 octobre 2023',
    excerpt: 'Comment l\'IoT et les systèmes embarqués transforment l\'agriculture du Kenya à l\'Éthiopie.',
    image: placeholderImages.blog.systems.url,
    hint: placeholderImages.blog.systems.hint,
  },
  {
    title: 'Construire une FinTech Panafricaine sur Next.js',
    date: '15 octobre 2023',
    excerpt: 'Pourquoi nous avons choisi Next.js pour construire des plateformes financières sécurisées et évolutives pour le marché africain.',
    image: placeholderImages.blog.framework.url,
    hint: placeholderImages.blog.framework.hint,
  },
  {
    title: 'Fabrication locale de matériel : Défis et opportunités',
    date: '28 septembre 2023',
    excerpt: 'Un aperçu du mouvement croissant pour concevoir et produire des circuits imprimés sur le continent.',
    image: placeholderImages.blog.pcb.url,
    hint: placeholderImages.blog.pcb.hint,
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Actualités et Analyses</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Depuis notre Hub Technologique</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Perspectives sur la technologie, l'innovation et l'entrepreneuriat en Afrique.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Card key={index} className="flex flex-col overflow-hidden">
              <CardHeader className="p-0">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                  data-ai-hint={post.hint}
                />
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                <CardTitle className="font-headline text-xl mb-2">{post.title}</CardTitle>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="#">
                    Lire la suite <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
