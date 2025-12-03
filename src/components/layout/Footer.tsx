'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  restaurantName: 'Bella Vista',
  tagline:
    'Where exceptional flavors meet warm hospitality in every unforgettable dining experience',
  address: '123 Culinary Street, Gourmet District, City 12345',
  phone: '(555) 123-4567',
  email: 'hello@bellavista.com',

  // Company section
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Story', href: '/story' },
  ],

  // Legal section
  legalTitle: 'Legal',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social section
  socialTitle: 'Follow Us',
  socialLinks: [
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  ],

  // Hours
  hoursTitle: 'Hours',
  hours: [
    'Monday - Thursday: 5:00 PM - 10:00 PM',
    'Friday - Saturday: 5:00 PM - 11:00 PM',
    'Sunday: 4:00 PM - 9:00 PM',
  ],

  copyrightText: '© 2024 Bella Vista Restaurant. All rights reserved.',
  reservationText: 'Make a Reservation',
  reservationHref: '/reservations',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Restaurant Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              <span data-editable="restaurantName">{config.restaurantName}</span>
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-editable="address">
                  {config.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm" data-editable="phone">
                  {config.phone}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm" data-editable="email">
                  {config.email}
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="hoursTitle">{config.hoursTitle}</span>
            </h4>
            <ul className="space-y-2">
              {config.hours.map((hour, idx) => (
                <li key={idx} className="text-sm text-muted-foreground">
                  <span data-editable={`hours[${idx}]`}>{hour}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="companyTitle">{config.companyTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold mb-4 mt-6">
              <span data-editable="legalTitle">{config.legalTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & CTA */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="socialTitle">{config.socialTitle}</span>
            </h4>
            <div className="flex gap-3 mb-6">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleNavigation(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  aria-label={social.label}
                >
                  {getSocialIcon(social.icon)}
                </Button>
              ))}
            </div>

            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              onClick={() => handleNavigation(config.reservationHref)}
              data-editable-href="reservationHref"
              data-href={config.reservationHref}
            >
              <span data-editable="reservationText">{config.reservationText}</span>
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
