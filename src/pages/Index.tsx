import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import ChatBot from '@/components/ChatBot';
import LoanModal from '@/components/LoanModal';
import { 
  Sparkles, 
  Shield, 
  Truck, 
  RotateCcw, 
  Eye,
  CreditCard,
  Star,
  ArrowRight
} from 'lucide-react';
import heroImage from '@/assets/hero-eyewear.jpg';
import glassesProduct from '@/assets/glasses-product-1.jpg';
import sunglassesProduct from '@/assets/sunglasses-product-1.jpg';

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);

  const featuredProducts = [
    {
      id: '1',
      name: 'Premium Titanium Frames',
      price: 28999,
      originalPrice: 34999,
      image: glassesProduct,
      category: 'Eyeglasses',
      isNew: true
    },
    {
      id: '2',
      name: 'Luxury Aviator Sunglasses',
      price: 31500,
      originalPrice: 38000,
      image: sunglassesProduct,
      category: 'Sunglasses',
      isNew: false
    },
    {
      id: '3',
      name: 'Designer Cat-Eye Frames',
      price: 24999,
      originalPrice: 29999,
      image: glassesProduct,
      category: 'Eyeglasses',
      isNew: true
    },
    {
      id: '4',
      name: 'Sports Performance Sunglasses',
      price: 22500,
      image: sunglassesProduct,
      category: 'Sunglasses',
      isNew: false
    }
  ];

  const handleLoanApply = (product: any) => {
    setSelectedProduct(product);
    setIsLoanModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6 animate-fade-in">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 mr-1" />
                Premium Eyewear Collection
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Vision Meets
                <span className="block bg-gradient-gold bg-clip-text text-transparent">
                  Perfection
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl text-white/90 max-w-lg">
                Discover luxury eyewear with AI-powered recommendations, virtual try-on, 
                and instant loan facilities for purchases above ₹25,000.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="lg" className="text-lg px-8">
                  <Eye className="h-5 w-5 mr-2" />
                  Try Virtual Fitting
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white hover:text-teal-700 backdrop-blur-sm"
                >
                  <CreditCard className="h-5 w-5 mr-2" />
                  Instant Loans Available
                </Button>
              </div>
            </div>
            
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 to-teal-500/20 rounded-3xl blur-3xl transform rotate-6" />
              <img
                src={heroImage}
                alt="Premium Eyewear Collection"
                className="relative w-full h-auto rounded-2xl shadow-premium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-teal-50/50">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Eye, title: 'Virtual Try-On', desc: 'See how frames look using AR technology' },
              { icon: CreditCard, title: 'Instant Loans', desc: 'Easy EMIs for purchases above ₹25,000' },
              { icon: Truck, title: 'Free Delivery', desc: 'Express delivery across India' },
              { icon: RotateCcw, title: '30-Day Returns', desc: 'Hassle-free return policy' }
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-sm hover:shadow-premium transition-all duration-300 group">
                <CardContent className="p-0 space-y-4">
                  <div className="h-12 w-12 bg-gradient-primary rounded-xl mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-teal-900">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-teal-900">
              Featured Collections
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our premium eyewear collection with virtual try-on and instant financing options
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onTryOn={() => {
                  // Virtual try-on functionality would go here
                  console.log('Virtual try-on for:', product.name);
                }}
                onAddToCart={() => {
                  console.log('Added to cart:', product.name);
                }}
                onToggleWishlist={() => {
                  console.log('Toggled wishlist for:', product.name);
                }}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="premium" size="lg">
              View All Products
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Loan Feature Highlight */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-gold-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-gold-100 text-gold-700 border-gold-200">
                <CreditCard className="h-4 w-4 mr-1" />
                Instant Financing
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-teal-900">
                Luxury Eyewear Made Affordable
              </h2>
              <p className="text-lg text-muted-foreground">
                Don't let budget constraints stop you from getting the perfect frames. 
                Apply for instant loans on purchases above ₹25,000 with minimal documentation.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Instant Approval', desc: '2-minute eligibility check' },
                { title: 'Flexible EMIs', desc: '6-24 months tenure' },
                { title: 'Minimal Documentation', desc: 'Just PAN & mobile number' }
              ].map((benefit, index) => (
                <Card key={index} className="p-6 border-gold-200 bg-white/70 backdrop-blur-sm">
                  <CardContent className="p-0 text-center space-y-2">
                    <div className="h-8 w-8 bg-gold-500 text-teal-900 rounded-lg mx-auto flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold text-teal-900">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button 
              variant="gold" 
              size="lg"
              onClick={() => handleLoanApply(featuredProducts[0])}
              className="text-lg px-8"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Apply for Instant Loan
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-teal-900">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold-500 text-gold-500" />
              ))}
              <span className="ml-2 text-muted-foreground">4.8/5 from 10,000+ reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Priya Sharma',
                location: 'Mumbai',
                review: 'The virtual try-on feature is amazing! Found perfect frames without visiting the store.',
                rating: 5
              },
              {
                name: 'Rajesh Kumar',
                location: 'Delhi',
                review: 'Got instant loan approval for my designer frames. The EMI process was seamless.',
                rating: 5
              },
              {
                name: 'Anita Patel',
                location: 'Bangalore',
                review: 'AI chatbot helped me choose the right frames for my face shape. Excellent service!',
                rating: 5
              }
            ].map((review, index) => (
              <Card key={index} className="p-6 border-0 shadow-sm hover:shadow-premium transition-all duration-300">
                <CardContent className="p-0 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{review.review}"</p>
                  <div>
                    <p className="font-semibold text-teal-900">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chat Bot */}
      <ChatBot />

      {/* Loan Modal */}
      {selectedProduct && (
        <LoanModal
          isOpen={isLoanModalOpen}
          onClose={() => setIsLoanModalOpen(false)}
          productPrice={selectedProduct.price}
          productName={selectedProduct.name}
        />
      )}
    </div>
  );
};

export default Index;