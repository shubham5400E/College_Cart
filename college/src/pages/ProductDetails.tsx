import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Star, MapPin, MessageCircle, Share, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const ProductDetails = () => {
  const { id } = useParams();
  const [saved, setSaved] = useState(false);
  
  // Mock product data - in real app, fetch based on id
  const product = {
    id: '1',
    title: 'Calculus and Analytic Geometry',
    description: 'Essential mathematics textbook for engineering students. This book covers all fundamental concepts of calculus including limits, derivatives, integrals, and their applications. Perfect for first and second-year engineering students. The book is in good condition with minimal highlighting and no torn pages.',
    price: 2500,
    originalPrice: 4000,
    category: 'books',
    condition: 'good',
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    seller: {
      name: 'John Doe',
      rating: 4.8,
      year: '3rd Year',
      program: 'Computer Engineering',
      responseTime: '2 hours',
      totalSales: 23,
      joinedDate: 'Jan 2023'
    },
    location: 'Main Campus',
    posted: '2 days ago',
    views: 127,
    details: {
      isbn: '978-0-471-00005-1',
      author: 'James Stewart',
      edition: '8th Edition',
      publisher: 'Cengage Learning',
      subject: 'Mathematics'
    }
  };

  const handleChat = () => {
    // TODO: Navigate to chat with seller
    console.log('Start chat with seller');
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-muted rounded-2xl"></div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.slice(1).map((_, index) => (
                <div key={index} className="aspect-square bg-muted rounded-lg"></div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Actions */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold font-space-grotesk mb-2">{product.title}</h1>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>{product.views} views</span>
                  <span>•</span>
                  <span>Posted {product.posted}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSaved(!saved)}
                >
                  <Heart className={`h-5 w-5 ${saved ? 'fill-destructive text-destructive' : ''}`} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Flag className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-3">
              <span className="text-4xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.originalPrice && (
                <Badge className="bg-success/10 text-success border-success/20">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                </Badge>
              )}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-category-books/10 text-category-books">Books</Badge>
              <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                Good Condition
              </Badge>
              <Badge variant="outline">
                <MapPin className="h-3 w-3 mr-1" />
                {product.location}
              </Badge>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Details */}
            <div>
              <h3 className="font-semibold mb-3">Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-sm">
                  <span className="text-muted-foreground">Author:</span>
                  <div className="font-medium">{product.details.author}</div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Edition:</span>
                  <div className="font-medium">{product.details.edition}</div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Publisher:</span>
                  <div className="font-medium">{product.details.publisher}</div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Subject:</span>
                  <div className="font-medium">{product.details.subject}</div>
                </div>
              </div>
            </div>

            {/* Contact Button */}
            <Button onClick={handleChat} className="w-full btn-hero h-14 text-lg">
              <MessageCircle className="h-5 w-5 mr-2" />
              Chat with Seller
            </Button>
          </div>
        </div>

        {/* Seller Info */}
        <div className="card-glass border p-6 mb-8">
          <h3 className="font-semibold font-space-grotesk mb-4">Seller Information</h3>
          <div className="flex items-start space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary/10 text-primary text-lg">
                {product.seller.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="font-semibold">{product.seller.name}</h4>
                <div className="flex items-center space-x-1 text-sm">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span>{product.seller.rating}</span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>{product.seller.program} • {product.seller.year}</div>
                <div>Usually responds in {product.seller.responseTime}</div>
                <div>{product.seller.totalSales} sales • Joined {product.seller.joinedDate}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;