import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const CTASection = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-3xl"></div>
          
          <div className="relative z-10 bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-12">
            <h2 className="text-3xl md:text-5xl font-bold font-space-grotesk mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of students already buying and selling on Campus Marketplace
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button asChild className="btn-hero h-14 px-8 text-lg">
                <Link to="/auth/signup">Sign Up Free</Link>
              </Button>
              <Button asChild variant="outline" className="btn-ghost h-14 px-8 text-lg">
                <Link to="/marketplace">Browse Without Account</Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground">
              <span>✓ No listing fees</span>
              <span>✓ Secure transactions</span>
              <span>✓ Student community</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};