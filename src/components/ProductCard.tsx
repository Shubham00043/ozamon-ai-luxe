import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Eye, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  onTryOn?: () => void;
  onAddToCart?: () => void;
  onToggleWishlist?: () => void;
  isInWishlist?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  price,
  originalPrice,
  image,
  category,
  isNew,
  onTryOn,
  onAddToCart,
  onToggleWishlist,
  isInWishlist
}) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const isEligibleForLoan = price > 25000;

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-premium transition-all duration-300 transform hover:scale-[1.02]">
      <div className="relative aspect-square overflow-hidden bg-teal-50">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onTryOn}
              className="bg-white/90 hover:bg-white text-teal-700 border-white"
            >
              <Eye className="h-4 w-4 mr-1" />
              Try On
            </Button>
            <Button
              variant="premium"
              size="sm"
              onClick={onAddToCart}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Top Right Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleWishlist}
            className={`h-8 w-8 rounded-full bg-white/90 hover:bg-white ${
              isInWishlist ? 'text-red-500' : 'text-gray-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Top Left Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {isNew && (
            <Badge variant="default" className="bg-gold-500 text-teal-900 hover:bg-gold-600">
              New
            </Badge>
          )}
          {discount > 0 && (
            <Badge variant="destructive" className="bg-red-500 text-white">
              {discount}% OFF
            </Badge>
          )}
          {isEligibleForLoan && (
            <Badge variant="secondary" className="bg-teal-100 text-teal-700 border border-teal-200">
              Loan Available
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground uppercase tracking-wide">{category}</p>
          <h3 className="font-semibold text-foreground line-clamp-2">{name}</h3>
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">₹{price.toLocaleString()}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {isEligibleForLoan && (
            <p className="text-xs text-teal-600 font-medium">
              EMI starting from ₹{Math.round(price / 12).toLocaleString()}/month
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;