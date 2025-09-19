import { Link } from 'react-router-dom';
import { Search, Star, Users, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const quickSearchItems = [
  'Engineering Books',
  'iPhone',
  'Laptop',
  'Study Notes'
];

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-primary/5"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-accent/10 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-20 left-20 w-16 h-16 bg-category-notes/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
          <Star className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">For College Students, By College Students</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-space-grotesk mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
          Your Campus{' '}
          <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Marketplace
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          Buy and sell books, notes, and gadgets within your college community. 
          Safe, secure, and student-friendly.
        </p>

        {/* Quick Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Quick Search"
              className="pl-12 pr-4 h-14 text-lg bg-card/80 backdrop-blur-sm border-border/50 rounded-2xl"
            />
          </div>
          
          {/* Quick search tags */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {quickSearchItems.map((item) => (
              <button
                key={item}
                className="px-4 py-2 bg-secondary/50 hover:bg-secondary border border-border/30 rounded-full text-sm transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button asChild className="btn-hero h-14 px-8 text-lg">
            <Link to="/auth/signup">Get Started Free</Link>
          </Button>
          <Button asChild variant="outline" className="btn-ghost h-14 px-8 text-lg">
            <Link to="/marketplace">Browse Items</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-primary mb-2">
              <Users className="h-5 w-5" />
              <span className="text-2xl font-bold">5,000+</span>
            </div>
            <p className="text-sm text-muted-foreground">Students</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-primary mb-2">
              <Package className="h-5 w-5" />
              <span className="text-2xl font-bold">10,000+</span>
            </div>
            <p className="text-sm text-muted-foreground">Items</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-primary mb-2">
              <Star className="h-5 w-5" />
              <span className="text-2xl font-bold">4.9</span>
            </div>
            <p className="text-sm text-muted-foreground">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
};