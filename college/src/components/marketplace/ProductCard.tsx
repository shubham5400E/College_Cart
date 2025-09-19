import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'books' | 'notes' | 'gadgets';
  condition: 'excellent' | 'good' | 'fair';
  image: string;
  seller: {
    name: string;
    rating: number;
    year: string;
  };
  location: string;
  posted: string;
  saved: boolean;
}

interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
}

const conditionColors = {
  excellent: 'bg-success/10 text-success border-success/20',
  good: 'bg-warning/10 text-warning border-warning/20',
  fair: 'bg-destructive/10 text-destructive border-destructive/20'
};

const categoryColors = {
  books: 'bg-category-books/10 text-category-books',
  notes: 'bg-category-notes/10 text-category-notes',
  gadgets: 'bg-category-gadgets/10 text-category-gadgets'
};

export const ProductCard = ({ product, viewMode }: ProductCardProps) => {
  const handleSaveToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: Implement save/unsave functionality
    console.log('Toggle save for product:', product.id);
  };

  if (viewMode === 'list') {
    return (
      <Link to={`/product/${product.id}`}>
        <div className="card-glass border p-4 card-hover flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-32 h-32 bg-muted rounded-lg flex-shrink-0"></div>
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-lg line-clamp-1">{product.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSaveToggle}
                className="text-muted-foreground hover:text-destructive"
              >
                <Heart className={`h-4 w-4 ${product.saved ? 'fill-destructive text-destructive' : ''}`} />
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge className={categoryColors[product.category]}>
                {product.category}
              </Badge>
              <Badge variant="outline" className={conditionColors[product.condition]}>
                {product.condition}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    <span>{product.seller.rating}</span>
                    <span>•</span>
                    <span>{product.seller.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{product.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{product.posted}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/product/${product.id}`}>
      <div className="card-glass border card-hover overflow-hidden">
        <div className="relative">
          <div className="aspect-square bg-muted"></div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSaveToggle}
            className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background/90"
          >
            <Heart className={`h-4 w-4 ${product.saved ? 'fill-destructive text-destructive' : ''}`} />
          </Button>
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={categoryColors[product.category]}>
              {product.category}
            </Badge>
            <Badge variant="outline" className={conditionColors[product.condition]}>
              {product.condition}
            </Badge>
          </div>
          
          <h3 className="font-semibold mb-2 line-clamp-2">{product.title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{product.description}</p>
          
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Star className="h-3 w-3 fill-primary text-primary" />
              <span>{product.seller.rating}</span>
              <span>•</span>
              <span>{product.seller.name}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{product.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{product.posted}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};