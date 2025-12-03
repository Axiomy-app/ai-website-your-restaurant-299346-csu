'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Star, Clock, ChefHat } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_RESTAURANT_MENU = {
  title: 'Our Signature Menu',
  subtitle: 'Crafted with passion, served with excellence',
  categories: [
    {
      name: 'Appetizers',
      icon: '🥗',
      items: [
        {
          name: 'Truffle Arancini',
          description: 'Crispy risotto balls with black truffle and parmesan',
          price: '$18',
          isSignature: true,
          prepTime: '15 min',
        },
        {
          name: 'Burrata Caprese',
          description: 'Fresh burrata with heirloom tomatoes and basil oil',
          price: '$16',
          isSignature: false,
          prepTime: '10 min',
        },
      ],
    },
    {
      name: 'Main Courses',
      icon: '🍽️',
      items: [
        {
          name: 'Wagyu Beef Tenderloin',
          description: 'Premium wagyu with roasted vegetables and red wine jus',
          price: '$65',
          isSignature: true,
          prepTime: '25 min',
        },
        {
          name: 'Pan-Seared Salmon',
          description: 'Atlantic salmon with lemon herb butter and quinoa',
          price: '$32',
          isSignature: false,
          prepTime: '20 min',
        },
      ],
    },
    {
      name: 'Desserts',
      icon: '🍰',
      items: [
        {
          name: 'Chocolate Soufflé',
          description: 'Dark chocolate soufflé with vanilla bean ice cream',
          price: '$14',
          isSignature: true,
          prepTime: '30 min',
        },
        {
          name: 'Tiramisu',
          description: 'Classic Italian tiramisu with espresso and mascarpone',
          price: '$12',
          isSignature: false,
          prepTime: '5 min',
        },
      ],
    },
  ],
  viewFullMenuText: 'View Full Menu',
  viewFullMenuHref: '/menu',
  reservationText: 'Make Reservation',
  reservationHref: '/reservations',
} as const;

type RestaurantMenuProps = Partial<typeof DEFAULT_RESTAURANT_MENU>;

export default function Restaurantmenu(props: RestaurantMenuProps) {
  const config = { ...DEFAULT_RESTAURANT_MENU, ...props };
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="restaurant-menu" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {config.categories.map((category, idx) => (
            <Button
              key={idx}
              variant={activeCategory === idx ? 'default' : 'outline'}
              onClick={() => setActiveCategory(idx)}
              className="flex items-center gap-2 px-6 py-3"
            >
              <span className="text-lg">{category.icon}</span>
              <span data-editable={`categories[${idx}].name`}>{category.name}</span>
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card text-card-foreground">
            <CardHeader className="text-center pb-6">
              <CardTitle className="flex items-center justify-center gap-3 text-2xl">
                <span className="text-3xl">{config.categories[activeCategory].icon}</span>
                <span data-editable={`categories[${activeCategory}].name`}>
                  {config.categories[activeCategory].name}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {config.categories[activeCategory].items.map((item, idx) => (
                <div key={idx}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">
                          <span data-editable={`categories[${activeCategory}].items[${idx}].name`}>
                            {item.name}
                          </span>
                        </h3>
                        {item.isSignature && (
                          <Badge className="bg-accent text-accent-foreground">
                            <Star className="w-3 h-3 mr-1" />
                            Signature
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-3">
                        <span
                          data-editable={`categories[${activeCategory}].items[${idx}].description`}
                        >
                          {item.description}
                        </span>
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span
                            data-editable={`categories[${activeCategory}].items[${idx}].prepTime`}
                          >
                            {item.prepTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ChefHat className="w-4 h-4" />
                          <span>Chef's Choice</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        <span data-editable={`categories[${activeCategory}].items[${idx}].price`}>
                          {item.price}
                        </span>
                      </div>
                    </div>
                  </div>
                  {idx < config.categories[activeCategory].items.length - 1 && (
                    <Separator className="mt-6" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-editable-href="viewFullMenuHref"
            data-href={config.viewFullMenuHref}
          >
            <span data-editable="viewFullMenuText">{config.viewFullMenuText}</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            data-editable-href="reservationHref"
            data-href={config.reservationHref}
          >
            <span data-editable="reservationText">{config.reservationText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
