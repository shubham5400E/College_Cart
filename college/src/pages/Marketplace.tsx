import { useState } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { Filters } from '@/components/marketplace/Filters';

// Mock data for products
const mockProducts = [
  {
    id: '1',
    title: 'Calculus and Analytic Geometry',
    description: 'Essential mathematics textbook for engineering students. Good condition with minimal highlighting.',
    price: 2500,
    originalPrice: 4000,
    category: 'books' as const,
    condition: 'good' as const,
    image: '/placeholder.svg',
    seller: {
      name: 'John Doe',
      rating: 4.8,
      year: '3rd Year'
    },
    location: 'Main Campus',
    posted: '2 days ago',
    saved: false
  },
  {
    id: '2',
    title: 'iPhone 13 - 128GB',
    description: 'Excellent condition iPhone 13 with original box and charger. No scratches.',
    price: 45000,
    originalPrice: 65000,
    category: 'gadgets' as const,
    condition: 'excellent' as const,
    image: '/placeholder.svg',
    seller: {
      name: 'Sarah Wilson',
      rating: 4.9,
      year: '2nd Year'
    },
    location: 'North Campus',
    posted: '1 day ago',
    saved: true
  },
  {
    id: '3',
    title: 'Computer Networks Notes',
    description: 'Comprehensive notes for CS301 Computer Networks. Includes diagrams and examples.',
    price: 500,
    category: 'notes' as const,
    condition: 'excellent' as const,
    image: '/placeholder.svg',
    seller: {
      name: 'Mike Chen',
      rating: 4.7,
      year: '4th Year'
    },
    location: 'Engineering Block',
    posted: '3 days ago',
    saved: false
  },
];

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: [0, 100000],
    condition: '',
    location: '',
    sortBy: 'newest'
  });

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !filters.category || product.category === filters.category;
    const matchesCondition = !filters.condition || product.condition === filters.condition;
    const matchesPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
    
    return matchesSearch && matchesCategory && matchesCondition && matchesPrice;
  });

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-space-grotesk mb-2">Marketplace</h1>
            <p className="text-muted-foreground">
              {filteredProducts.length} items available
            </p>
          </div>
          
          {/* View Toggle */}
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search for books, notes, gadgets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:w-auto"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:w-64">
              <Filters filters={filters} onFiltersChange={setFilters} />
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No items found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    viewMode={viewMode}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;