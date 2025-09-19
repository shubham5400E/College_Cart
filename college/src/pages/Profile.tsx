import { useState } from 'react';
import { Star, MapPin, Calendar, Package, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ProductCard } from '@/components/marketplace/ProductCard';

const Profile = () => {
  const [user] = useState({
    name: 'John Doe',
    email: 'john.doe@college.edu',
    program: 'Computer Engineering',
    year: '3rd Year',
    rating: 4.8,
    totalRatings: 156,
    responseTime: '2 hours',
    joinedDate: 'January 2023',
    location: 'Main Campus',
    bio: 'Engineering student selling textbooks and tech items. All items are well-maintained and fairly priced.'
  });

  const userProducts = [
    {
      id: '1',
      title: 'Calculus and Analytic Geometry',
      description: 'Essential mathematics textbook for engineering students.',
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
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="card-glass border p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold font-space-grotesk mb-2">{user.name}</h1>
              <p className="text-muted-foreground mb-3">{user.program} • {user.year}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span>{user.rating} ({user.totalRatings} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-4 w-4" />
                  <span>Responds in {user.responseTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {user.joinedDate}</span>
                </div>
              </div>
              
              <p className="text-foreground mb-4">{user.bio}</p>
              
              <div className="flex space-x-3">
                <Button className="btn-hero">Edit Profile</Button>
                <Button variant="outline">Settings</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="listings" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="listings">My Listings</TabsTrigger>
            <TabsTrigger value="saved">Saved Items</TabsTrigger>
            <TabsTrigger value="purchases">Purchases</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="listings" className="mt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">My Listings ({userProducts.length})</h2>
              <Button className="btn-hero">Add New Item</Button>
            </div>
            
            {userProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No listings yet</h3>
                <p className="text-muted-foreground mb-4">Start selling your items to earn money!</p>
                <Button className="btn-hero">Create First Listing</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode="grid" />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="saved" className="mt-6">
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">No saved items yet</div>
            </div>
          </TabsContent>
          
          <TabsContent value="purchases" className="mt-6">
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">No purchases yet</div>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">No reviews yet</div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;