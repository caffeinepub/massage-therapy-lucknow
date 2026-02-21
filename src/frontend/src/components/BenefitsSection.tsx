import { Home, Clock, Lock, Sparkles } from 'lucide-react';

const benefits = [
  {
    icon: Home,
    title: 'Ultimate Comfort',
    description: 'Enjoy professional massage therapy in the familiar, comfortable surroundings of your own home without the hassle of travel.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book sessions at times that work best for you, with convenient at-home service that fits your busy lifestyle.',
  },
  {
    icon: Lock,
    title: 'Complete Privacy',
    description: 'Experience your massage in a private, secure environment where you can fully relax without any concerns.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Service',
    description: 'Receive one-on-one attention with customized treatments designed specifically for your needs and preferences.',
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Why Choose At-Home Massage?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Experience the perfect blend of professional care and personal comfort with our at-home massage therapy services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index}
                  className="group relative overflow-hidden rounded-3xl bg-card border-2 border-border hover:border-primary/50 p-8 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                  
                  <div className="relative">
                    <div className="mb-6 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    
                    <h3 className="text-2xl font-semibold mb-4 text-foreground">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
