import { BookOpen, FileText, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 'books',
    name: 'Books',
    description: 'Textbooks, novels, reference materials',
    count: '2,500+',
    icon: BookOpen,
    gradient: 'category-books',
    color: 'text-category-books'
  },
  {
    id: 'notes',
    name: 'Notes',
    description: 'Study notes, presentations, assignments',
    count: '1,800+',
    icon: FileText,
    gradient: 'category-notes',
    color: 'text-category-notes'
  },
  {
    id: 'gadgets',
    name: 'Gadgets',
    description: 'Electronics, accessories, equipment',
    count: '900+',
    icon: Smartphone,
    gradient: 'category-gadgets',
    color: 'text-category-gadgets'
  }
];

export const CategoriesSection = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-space-grotesk mb-4">
            Popular Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover what your fellow students are buying and selling
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={`/marketplace?category=${category.id}`}
                className="group"
              >
                <div className={`card-glass ${category.gradient} border p-8 card-hover transition-all duration-300 group-hover:scale-105`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${category.gradient}`}>
                      <Icon className={`h-8 w-8 ${category.color}`} />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">
                        {category.count}
                      </div>
                      <div className="text-sm text-muted-foreground">items</div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-semibold font-space-grotesk mb-3 text-foreground">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                    Browse {category.name}
                    <span className="ml-2">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};