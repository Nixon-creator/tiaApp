import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Contactez-nous</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Construisons Ensemble</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Vous avez un projet qui pourrait façonner l'avenir de l'Afrique ? Nous serions ravis d'en savoir plus.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Envoyez-nous un message</CardTitle>
              <CardDescription>Nous vous répondrons dans les plus brefs délais.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="Nom" required />
                  <Input type="email" placeholder="Email" required />
                </div>
                <Input placeholder="Sujet" required />
                <Textarea placeholder="Votre message" className="min-h-[150px]" required />
                <Button type="submit" className="w-full">Envoyer</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-6">
             <h3 className="text-2xl font-bold tracking-tighter font-headline text-center sm:text-left">
              Coordonnées
            </h3>
            <div className="space-y-4 text-lg">
               <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 mt-1 text-primary" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:contact@afro-tech.com" className="text-muted-foreground hover:text-primary transition-colors">
                    contact@afro-tech.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 mt-1 text-primary" />
                <div>
                  <p className="font-semibold">Téléphone</p>
                  <a href="tel:+2348000000000" className="text-muted-foreground hover:text-primary transition-colors">
                    +234 (800) 000-0000
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 mt-1 text-primary" />
                <div>
                  <p className="font-semibold">Adresse</p>
                  <p className="text-muted-foreground">123 Silicon Lagoon, Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
