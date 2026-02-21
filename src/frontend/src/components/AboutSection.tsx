import { Award, Heart, Shield, Users } from 'lucide-react';

const credentials = [
  {
    icon: Award,
    title: 'Certified Professional',
    description: 'Trained and certified in multiple massage therapy techniques',
  },
  {
    icon: Heart,
    title: 'Passionate Care',
    description: 'Dedicated to your wellness and comfort with every session',
  },
  {
    icon: Shield,
    title: 'Safe & Hygienic',
    description: 'Maintaining highest standards of cleanliness and professionalism',
  },
  {
    icon: Users,
    title: 'Client Focused',
    description: 'Personalized approach tailored to your unique needs',
  },
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              About Your Therapist
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              As a dedicated male massage therapist serving Lucknow, I bring professional expertise and genuine care to every session. 
              My approach combines traditional techniques with modern therapeutic practices to deliver exceptional at-home massage experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {credentials.map((credential, index) => {
              const Icon = credential.icon;
              return (
                <div 
                  key={index}
                  className="flex gap-6 p-6 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">
                      {credential.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {credential.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-primary/5 rounded-3xl p-8 md:p-12 text-center border-2 border-primary/20">
            <p className="text-lg md:text-xl text-foreground leading-relaxed">
              "I believe that massage therapy is not just about relieving physical tension, but about creating a holistic healing experience. 
              By bringing professional massage services to your home, I ensure you can fully relax in your own comfortable environment, 
              maximizing the therapeutic benefits of each session."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
