import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useParams } from 'react-router-dom';
import { Heart, Star, MapPin, MessageCircle, Share, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const ProductDetails = () => {
  const { id } = useParams();
  const [saved, setSaved] = useState(false);
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
      if (!error && data) {
        setProduct(data);
      }
      setLoading(false);
    };
    if (id) fetchProduct();
  }, [id]);

  const handleChat = () => {
    // TODO: Navigate to chat with seller
    console.log('Start chat with seller');
  };

  if (loading) {
    return <div className="min-h-screen pt-16 flex items-center justify-center">Loading...</div>;
  }
  if (!product) {
    return <div className="min-h-screen pt-16 flex items-center justify-center">Product not found.</div>;
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-muted rounded-2xl overflow-hidden">
              <img src={product.image_url || '/placeholder.svg'} alt={product.title} className="object-cover w-full h-full" />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Actions */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold font-space-grotesk mb-2">{product.title}</h1>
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
              <span className="text-4xl font-bold text-primary">₹{product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.originalPrice?.toLocaleString()}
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
              <Badge className="bg-category-books/10 text-category-books">{product.category}</Badge>
              <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                {product.condition}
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

            {/* Contact Button */}
            <Button onClick={handleChat} className="w-full btn-hero h-14 text-lg">
              <MessageCircle className="h-5 w-5 mr-2" />
              Chat with Seller
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;