import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    title: 'Swedish Massage',
    description: 'A gentle, relaxing massage using long strokes, kneading, and circular movements to help you relax and energize.',
    icon: '/assets/generated/swedish-massage-icon.dim_128x128.png',
  },
  {
    title: 'Deep Tissue Massage',
    description: 'Targets chronic tension and muscle knots with firm pressure and slow strokes to reach deeper layers of muscle and fascia.',
    icon: '/assets/generated/deep-tissue-icon.dim_128x128.png',
  },
  {
    title: 'Sports Massage',
    description: 'Designed for athletes and active individuals to prevent injuries, improve flexibility, and enhance athletic performance.',
    icon: '/assets/generated/sports-massage-icon.dim_128x128.png',
  },
  {
    title: 'Relaxation Therapy',
    description: 'A soothing full-body massage focused on stress relief, promoting deep relaxation and mental well-being.',
    icon: '/assets/generated/relaxation-icon.dim_128x128.png',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from our range of professional massage therapies, each tailored to meet your specific needs and wellness goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-card"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center p-4">
                  <img 
                    src={service.icon} 
                    alt={service.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
