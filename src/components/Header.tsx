import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const { bookingCount } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/plants', label: t('nav.plants') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/blog', label: t('nav.blog') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-custom flex h-16 items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold font-display text-primary">🌿 Balaji Nursery</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.to ? 'text-primary' : 'text-foreground/70'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <button
            onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
            className="text-xs font-medium px-2 py-1 rounded-md border border-border hover:bg-muted transition-colors"
          >
            {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
          </button>

          {/* Bookings */}
          <Link to="/bookings" className="relative p-2 hover:bg-muted rounded-md transition-colors">
            <ShoppingBag className="h-5 w-5 text-foreground/70" />
            {bookingCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {bookingCount}
              </span>
            )}
          </Link>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 hover:bg-muted rounded-md"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === link.to ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/bookings"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-muted"
            >
              {t('nav.myBookings')} {bookingCount > 0 && `(${bookingCount})`}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
