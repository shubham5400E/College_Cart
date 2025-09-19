import { Shield, Zap, Users } from 'lucide-react';

const features = [
  {
    id: 'secure',
    title: 'Safe & Secure',
    description: 'Verified college students only. Safe transactions within campus.',
    icon: Shield,
    color: 'text-primary'
  },
  {
    id: 'fast',
    title: 'Lightning Fast',
    description: 'Find what you need quickly with powerful search and filters.',
    icon: Zap,
    color: 'text-primary'
  },
  {
    id: 'community',
    title: 'Community Driven',
    description: 'Built by students, for students. Rate and review sellers.',
    icon: Users,
    color: 'text-primary'
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-20 relative bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-space-grotesk mb-4">
            Why Choose Us?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built specifically for the unique needs of college students
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className={`h-10 w-10 ${feature.color}`} />
                </div>
                
                <h3 className="text-2xl font-semibold font-space-grotesk mb-4 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};