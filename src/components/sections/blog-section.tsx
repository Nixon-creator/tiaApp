import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'The Future of Embedded Systems',
    date: 'October 26, 2023',
    excerpt: 'Exploring the trends shaping the next generation of smart devices and IoT.',
    image: 'https://placehold.co/600x400.png',
    hint: 'futuristic technology',
  },
  {
    title: 'Why Next.js is Our Go-To Framework',
    date: 'October 15, 2023',
    excerpt: 'A deep dive into the features that make Next.js the perfect choice for modern web applications.',
    image: 'https://placehold.co/600x400.png',
    hint: 'code editor',
  },
  {
    title: 'Demystifying PCB Design: A Beginner\'s Guide',
    date: 'September 28, 2023',
    excerpt: 'Our hardware experts share key principles for effective and efficient printed circuit board design.',
    image: 'https://placehold.co/600x400.png',
    hint: 'circuit board',
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">News & Insights</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">From Our Blog</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay updated with our latest thoughts on technology, project highlights, and company news.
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
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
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
