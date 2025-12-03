'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Clock, ChefHat } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Welcome to Bella Vista',
  subtitle: 'Experience culinary excellence in the heart of downtown',
  description:
    'From farm-fresh ingredients to time-honored recipes, we create memorable dining experiences that bring people together. Join us for an unforgettable meal in our warm, inviting atmosphere.',
  ctaText: 'Reserve Your Table',
  ctaHref: '/reservations',
  secondaryCtaText: 'View Menu',
  secondaryCtaHref: '/menu',
  backgroundImage:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop',
  backgroundAlt: 'Elegant restaurant interior with warm lighting',
  features: [
    'Fresh, locally-sourced ingredients',
    'Award-winning chef',
    'Intimate dining atmosphere',
  ],
  rating: '4.9',
  reviewCount: '250+',
  location: 'Downtown District',
  hours: '5:00 PM - 11:00 PM',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.backgroundImage}
          alt={config.backgroundAlt}
          data-editable-src="backgroundImage"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Rating Badge */}
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-card text-card-foreground px-4 py-2">
                <Star className="w-4 h-4 fill-current text-yellow-500 mr-2" />
                <span data-editable="rating">{config.rating}</span>
                <span className="mx-1">•</span>
                <span data-editable="reviewCount">{config.reviewCount}</span> reviews
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                >
                  {config.title}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl text-muted-foreground font-medium">
                <span data-editable="subtitle">{config.subtitle}</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Features */}
            <div className="grid gap-3">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <ChefHat className="w-5 h-5 text-primary flex-shrink-0" />
                  <span data-editable={`features[${idx}]`} className="text-foreground">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Info Cards */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Card className="bg-card/90 backdrop-blur-sm border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Location</h3>
                    <p className="text-muted-foreground">
                      <span data-editable="location">{config.location}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Hours</h3>
                    <p className="text-muted-foreground">
                      <span data-editable="hours">{config.hours}</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative Elements */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-primary/10 border-primary/20">
                <CardContent className="p-4 text-center">
                  <ChefHat className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Expert Chefs</p>
                </CardContent>
              </Card>
              <Card className="bg-accent/10 border-accent/20">
                <CardContent className="p-4 text-center">
                  <Star className="w-8 h-8 text-accent mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Premium Quality</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
