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
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Contact Us</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Get in Touch</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have a project in mind? We'd love to hear from you. Fill out the form or contact us directly.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Send us a message</CardTitle>
              <CardDescription>We'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="Name" required />
                  <Input type="email" placeholder="Email" required />
                </div>
                <Input placeholder="Subject" required />
                <Textarea placeholder="Your message" className="min-h-[150px]" required />
                <Button type="submit" className="w-full">Submit</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-6">
             <h3 className="text-2xl font-bold tracking-tighter font-headline text-center sm:text-left">
              Contact Information
            </h3>
            <div className="space-y-4 text-lg">
               <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 mt-1 text-primary" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:contact@numerichub.com" className="text-muted-foreground hover:text-primary transition-colors">
                    contact@numerichub.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 mt-1 text-primary" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 mt-1 text-primary" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-muted-foreground">123 Tech Avenue, Innovation City, 45678</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
