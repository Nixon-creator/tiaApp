import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import placeholderImages from '@/lib/placeholder-images.json';

const teamMembers = [
  { name: 'Amina Okoro', role: 'Ingénieure Matériel Principale', avatar: placeholderImages.team.jane.url, hint: placeholderImages.team.jane.hint },
  { name: 'Kwame Asante', role: 'Architecte Logiciel Principal', avatar: placeholderImages.team.john.url, hint: placeholderImages.team.john.hint },
  { name: 'Fatima Diallo', role: 'Directrice de Projet', avatar: placeholderImages.team.alex.url, hint: placeholderImages.team.alex.hint },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">À Propos de Nous</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Catalyser l'Innovation Africaine
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Chez Afro-Tech, notre mission est de développer une technologie locale qui résout les défis locaux et rivalise sur la scène mondiale. Nous allions expertise matérielle et logicielle pour créer des solutions percutantes et évolutives.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nos valeurs fondamentales sont la communauté, l'ingéniosité et l'excellence. Nous collaborons avec des entreprises et des entrepreneurs africains pour construire un écosystème technologique durable à partir de la base.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center">
             <h3 className="text-2xl font-bold tracking-tighter mb-6 font-headline">Rencontrez notre direction</h3>
             <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex flex-col items-center space-y-2">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.hint} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
