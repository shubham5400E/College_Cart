import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Upload, X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

function UploadProduct() {
const [formData, setFormData] = useState({
title: '',
description: '',
price: '',
category: '',
condition: '',
location: '',
contactPreference: 'chat'
});
const [imageFile, setImageFile] = useState<File | null>(null);
const [imagePreview, setImagePreview] = useState<string | null>(null);

const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();
// Get authenticated user ID from Supabase
const { data: userData, error: userError } = await supabase.auth.getUser();
if (userError || !userData?.user?.id) {
alert('User not authenticated. Please sign in.');
return;
}
const user_id = userData.user.id;

const { title, description, price, category, condition, location, contactPreference } = formData;  
// Insert product into Supabase  
const { data: insertData, error: insertError } = await supabase.from('products').insert([  
  {  
    user_id,  
    category,  
    title,  
    description,  
    price: Number(price),  
    condition,  
    location,  
    contact_preference: contactPreference,  
    image_url: null,  
  }  
]).select();  
if (insertError || !insertData || !insertData[0]?.id) {  
  console.error('Error uploading product:', insertError?.message);  
  alert('Failed to upload product: ' + (insertError?.message || 'No product ID returned'));  
  return;  
}  
const product_id = insertData[0].id;  

let image_url = null;  
if (imageFile) {  
  // Upload image to Supabase Storage: user_id/product_id/image.jpg
  const fileExt = imageFile.name.split('.').pop();
  const fileName = `image.${fileExt}`;
  const filePath = `${user_id}/${product_id}/${fileName}`;
  const { data: storageData, error: storageError } = await supabase.storage.from('product-images').upload(filePath, imageFile);
  if (storageError) {  
    console.error('Image upload error:', storageError.message);  
    alert('Product listed, but image upload failed: ' + storageError.message);  
  } else {  
    // Get public URL  
    const { data: publicUrlData } = supabase.storage.from('product-images').getPublicUrl(filePath);  
    image_url = publicUrlData?.publicUrl || null;  
    // Update product with image_url  
    await supabase.from('products').update({ image_url }).eq('id', product_id);  
  }  
}  

alert('Product listed successfully!');  
// Optionally, reset form or redirect

};

const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
const files = e.target.files;
if (files && files[0]) {
setImageFile(files[0]);
setImagePreview(URL.createObjectURL(files[0]));
}
};

const removeImage = () => {
setImageFile(null);
setImagePreview(null);
};

return (
<div className="min-h-screen pt-16">
<div className="container mx-auto px-4 py-8">
<div className="max-w-2xl mx-auto">
<div className="mb-8">
<h1 className="text-3xl font-bold font-space-grotesk mb-2">Sell Your Item</h1>
<p className="text-muted-foreground">
Create a listing to sell your books, notes, or gadgets to fellow students
</p>
</div>

<form onSubmit={handleSubmit} className="space-y-8">  
        {/* Images */}  
        <div className="card-glass border p-6">  
          <Label className="text-base font-semibold mb-4 block">Photo</Label>  
          <p className="text-sm text-muted-foreground mb-4">  
            Add one photo. This will be used as the main image.  
          </p>  
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">  
            {imagePreview && (  
              <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">  
                <img src={imagePreview} alt="Preview" className="object-cover w-full h-full rounded-lg" />  
                <Button  
                  type="button"  
                  variant="ghost"  
                  size="icon"  
                  onClick={removeImage}  
                  className="absolute top-2 right-2 bg-background/80 hover:bg-background"  
                >  
                  <X className="h-4 w-4" />  
                </Button>  
              </div>  
            )}  
            {!imagePreview && (  
              <label className="aspect-square border-2 border-dashed border-border/50 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">  
                <Upload className="h-8 w-8 text-muted-foreground mb-2" />  
                <span className="text-sm text-muted-foreground">Add Photo</span>  
                <input  
                  type="file"  
                  accept="image/*"  
                  onChange={handleImageUpload}  
                  className="hidden"  
                />  
              </label>  
            )}  
          </div>  
        </div>  

        {/* Basic Info */}  
        <div className="card-glass border p-6 space-y-6">  
          <h3 className="text-lg font-semibold font-space-grotesk">Basic Information</h3>  
            
          <div className="space-y-2">  
            <Label htmlFor="title">Title *</Label>  
            <Input  
              id="title"  
              placeholder="e.g., Calculus Textbook - 8th Edition"  
              value={formData.title}  
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}  
              required  
            />  
          </div>  

          <div className="space-y-2">  
            <Label htmlFor="description">Description *</Label>  
            <Textarea  
              id="description"  
              placeholder="Describe the condition, any highlights, missing pages, etc."  
              value={formData.description}  
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}  
              rows={4}  
              required  
            />  
          </div>  

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">  
            <div className="space-y-2">  
              <Label htmlFor="category">Category *</Label>  
              <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>  
                <SelectTrigger>  
                  <SelectValue placeholder="Select category" />  
                </SelectTrigger>  
                <SelectContent>  
                  <SelectItem value="books">Books</SelectItem>  
                  <SelectItem value="notes">Notes</SelectItem>  
                  <SelectItem value="gadgets">Gadgets</SelectItem>  
                </SelectContent>  
              </Select>  
            </div>  

            <div className="space-y-2">  
              <Label htmlFor="price">Price (₹) *</Label>  
              <Input  
                id="price"  
                type="number"  
                placeholder="2500"  
                value={formData.price}  
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}  
                required  
              />  
            </div>  
          </div>  
        </div>  

        {/* Condition */}  
        <div className="card-glass border p-6">  
          <h3 className="text-lg font-semibold font-space-grotesk mb-4">Condition</h3>  
          <RadioGroup  
            value={formData.condition}  
            onValueChange={(value) => setFormData(prev => ({ ...prev, condition: value }))}  
          >  
            <div className="space-y-4">  
              <div className="flex items-start space-x-3 p-3 rounded-lg border border-border/50">  
                <RadioGroupItem value="excellent" id="excellent" className="mt-1" />  
                <div>  
                  <Label htmlFor="excellent" className="font-medium">Excellent</Label>  
                  <p className="text-sm text-muted-foreground">Like new, no visible wear</p>  
                </div>  
              </div>  
              <div className="flex items-start space-x-3 p-3 rounded-lg border border-border/50">  
                <RadioGroupItem value="good" id="good" className="mt-1" />  
                <div>  
                  <Label htmlFor="good" className="font-medium">Good</Label>  
                  <p className="text-sm text-muted-foreground">Minor wear, fully functional</p>  
                </div>  
              </div>  
              <div className="flex items-start space-x-3 p-3 rounded-lg border border-border/50">  
                <RadioGroupItem value="fair" id="fair" className="mt-1" />  
                <div>  
                  <Label htmlFor="fair" className="font-medium">Fair</Label>  
                  <p className="text-sm text-muted-foreground">Noticeable wear but still usable</p>  
                </div>  
              </div>  
            </div>  
          </RadioGroup>  
        </div>  

        {/* Location & Contact */}  
        <div className="card-glass border p-6 space-y-6">  
          <h3 className="text-lg font-semibold font-space-grotesk">Location & Contact</h3>  
            
          <div className="space-y-2">  
            <Label htmlFor="location">Pickup Location *</Label>  
            <Select value={formData.location} onValueChange={(value) => setFormData(prev => ({ ...prev, location: value }))}>  
              <SelectTrigger>  
                <SelectValue placeholder="Select pickup location" />  
              </SelectTrigger>  
              <SelectContent>  
                <SelectItem value="main-campus">Main Campus</SelectItem>  
                <SelectItem value="north-campus">North Campus</SelectItem>  
                <SelectItem value="south-campus">South Campus</SelectItem>  
                <SelectItem value="engineering-block">Engineering Block</SelectItem>  
              </SelectContent>  
            </Select>  
          </div>  

          <div className="space-y-3">  
            <Label>Contact Preference</Label>  
            <RadioGroup  
              value={formData.contactPreference}  
              onValueChange={(value) => setFormData(prev => ({ ...prev, contactPreference: value }))}  
            >  
              <div className="flex items-center space-x-2">  
                <RadioGroupItem value="chat" id="chat" />  
                <Label htmlFor="chat">Chat messages (recommended)</Label>  
              </div>  
              <div className="flex items-center space-x-2">  
                <RadioGroupItem value="email" id="email" />  
                <Label htmlFor="email">Email notifications</Label>  
              </div>  
            </RadioGroup>  
          </div>  
        </div>  

        {/* Submit */}  
        <div className="flex space-x-4">  
          <Button type="submit" className="btn-hero flex-1 h-14 text-lg">  
            <Plus className="h-5 w-5 mr-2" />  
            List Item  
          </Button>  
          <Button type="button" variant="outline" className="btn-ghost px-8">  
            Save Draft  
          </Button>  
        </div>  
      </form>  
    </div>  
  </div>  
</div>

);
}

export default UploadProduct;