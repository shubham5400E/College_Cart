import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    program: 'Computer Science, Year 3',
    content: 'Found all my textbooks at amazing prices. Saved over ₹15,000 this semester!',
    rating: 5,
    avatar: '👩‍💻'
  },
  {
    id: 2,
    name: 'Raj Patel',
    program: 'Business, Year 2',
    content: 'Great platform to sell my old books. Made ₹8,000 in just two weeks.',
    rating: 5,
    avatar: '👨‍💼'
  },
  {
    id: 3,
    name: 'Maya Singh',
    program: 'Engineering, Year 4',
    content: 'The study notes section is a lifesaver. High-quality notes from top students.',
    rating: 5,
    avatar: '👩‍🔬'
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-space-grotesk mb-4">
            What Students Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from your fellow students about their experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card-glass border p-6 card-hover">
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.program}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};