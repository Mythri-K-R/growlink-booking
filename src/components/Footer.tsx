import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-display text-primary mb-4">🌿 Balaji Nursery</h3>
            <p className="text-sm leading-relaxed opacity-80">{t('footer.description')}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <nav className="flex flex-col gap-2">
              {[
                { to: '/', label: t('nav.home') },
                { to: '/plants', label: t('nav.plants') },
                { to: '/about', label: t('nav.about') },
                { to: '/gallery', label: t('nav.gallery') },
                { to: '/contact', label: t('nav.contact') },
              ].map(link => (
                <Link key={link.to} to={link.to} className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-all">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('footer.contactInfo')}</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <div className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" />{t('contact.address')}</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" />+91 9742244431</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" />mythrikr88@gmail.com</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 shrink-0" />{t('contact.hours')}</div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-footer-foreground/20 text-center text-sm opacity-60">
          {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
