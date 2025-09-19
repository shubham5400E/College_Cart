import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface FiltersProps {
  filters: {
    category: string;
    priceRange: number[];
    condition: string;
    location: string;
    sortBy: string;
  };
  onFiltersChange: (filters: any) => void;
}

export const Filters = ({ filters, onFiltersChange }: FiltersProps) => {
  const updateFilter = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="card-glass border p-6 space-y-6">
      <h3 className="font-semibold font-space-grotesk">Filters</h3>
      
      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Categories</SelectItem>
            <SelectItem value="books">Books</SelectItem>
            <SelectItem value="notes">Notes</SelectItem>
            <SelectItem value="gadgets">Gadgets</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Price Range</Label>
        <div className="px-3">
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => updateFilter('priceRange', value)}
            max={100000}
            min={0}
            step={500}
            className="w-full"
          />
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>₹{filters.priceRange[0].toLocaleString()}</span>
          <span>₹{filters.priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Condition */}
      <div className="space-y-3">
        <Label>Condition</Label>
        <RadioGroup 
          value={filters.condition} 
          onValueChange={(value) => updateFilter('condition', value)}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="" id="condition-all" />
            <Label htmlFor="condition-all">All Conditions</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="excellent" id="condition-excellent" />
            <Label htmlFor="condition-excellent">Excellent</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="good" id="condition-good" />
            <Label htmlFor="condition-good">Good</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="fair" id="condition-fair" />
            <Label htmlFor="condition-fair">Fair</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <Label>Location</Label>
        <Select value={filters.location} onValueChange={(value) => updateFilter('location', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Locations</SelectItem>
            <SelectItem value="main-campus">Main Campus</SelectItem>
            <SelectItem value="north-campus">North Campus</SelectItem>
            <SelectItem value="south-campus">South Campus</SelectItem>
            <SelectItem value="engineering-block">Engineering Block</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Sort By */}
      <div className="space-y-2">
        <Label>Sort By</Label>
        <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Best Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};