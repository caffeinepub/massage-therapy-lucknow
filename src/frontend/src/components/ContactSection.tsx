import { Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Book Your Session Today
            </h2>
            <p className="text-lg text-muted-foreground">
              Ready to experience professional massage therapy in the comfort of your home? Get in touch to schedule your appointment.
            </p>
          </div>

          <Card className="border-2 border-primary/20 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-8">
                {/* Phone Contact */}
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                    <Phone className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">Call Now</h3>
                  <Button 
                    size="lg"
                    className="text-2xl md:text-3xl px-8 py-7 rounded-full shadow-lg hover:shadow-xl transition-all font-semibold"
                    asChild
                  >
                    <a href="tel:8077008364">
                      8077008364
                    </a>
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    Click to call directly from your mobile device
                  </p>
                </div>

                <div className="border-t border-border pt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Service Area */}
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/30">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Service Area</h4>
                        <p className="text-muted-foreground">Lucknow and surrounding areas</p>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/30">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Clock className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Availability</h4>
                        <p className="text-muted-foreground">Flexible scheduling available</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Professional freelance massage therapy services • Male therapist • At-home convenience
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
