import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const teamMembers = [
  { name: 'Jane Doe', role: 'Lead Hardware Engineer', avatar: 'https://placehold.co/100x100.png', hint: 'woman portrait' },
  { name: 'John Smith', role: 'Lead Software Architect', avatar: 'https://placehold.co/100x100.png', hint: 'man portrait' },
  { name: 'Alex Ray', role: 'Project Manager', avatar: 'https://placehold.co/100x100.png', hint: 'person portrait' },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Innovation Through Integration
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              At Numeric Hub, our mission is to bridge the gap between the physical and digital worlds. We believe in creating elegant, efficient solutions by combining deep expertise in electronic engineering with mastery of modern software development.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our core values are precision, partnership, and progress. We work closely with our clients to understand their vision and deliver products that not only meet but exceed expectations.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center">
             <h3 className="text-2xl font-bold tracking-tighter mb-6 font-headline">Meet Our Leadership</h3>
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
