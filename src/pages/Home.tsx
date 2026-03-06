import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { plants } from '@/data/plants';
import PlantCard from '@/components/PlantCard';
import heroImg from '@/assets/hero-nursery.jpg';
import { Leaf, Users, TruckIcon, ShieldCheck, Star, Phone, MessageCircle } from 'lucide-react';

const Home = () => {
  const { t } = useLanguage();
  const featuredPlants = plants.filter(p => p.featured);

  const testimonials = [
    { name: 'Ramesh Kumar', location: 'Hassan', text: 'Excellent quality macadamia plants. My plantation is thriving after 2 years.', rating: 5 },
    { name: 'Lakshmi Devi', location: 'Tumkur', text: 'Best nursery in the region. The grafted mango saplings are producing fruit already.', rating: 5 },
    { name: 'Suresh Gowda', location: 'Chitradurga', text: 'Ordered 500 areca plants for my farm. Great quality and prompt delivery.', rating: 5 },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Balaji Plantation Nursery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>
        <div className="relative container-custom px-4 md:px-8">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-primary-foreground leading-tight mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/plants" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors text-lg">
                {t('hero.viewPlants')}
              </Link>
              <Link to="/contact" className="border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors text-lg">
                {t('hero.contactNursery')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-section section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: t('features.quality'), desc: t('features.qualityDesc') },
              { icon: Users, title: t('features.guidance'), desc: t('features.guidanceDesc') },
              { icon: TruckIcon, title: t('features.bulk'), desc: t('features.bulkDesc') },
            ].map((f, i) => (
              <div key={i} className="bg-card p-8 rounded-xl border border-border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display mb-3">{t('featured.title')}</h2>
            <p className="text-muted-foreground">{t('featured.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlants.map(plant => (
              <PlantCard key={plant.id} plant={plant} compact />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/plants" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors">
              {t('hero.viewPlants')} →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-section section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-display text-center mb-12">{t('why.title')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, label: t('why.healthy') },
              { icon: Users, label: t('why.experienced') },
              { icon: Star, label: t('why.trusted') },
              { icon: Leaf, label: t('why.plantation') },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{item.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-display text-center mb-12">{t('testimonials.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((tm, i) => (
              <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: tm.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic">"{tm.text}"</p>
                <p className="font-semibold text-sm">{tm.name}</p>
                <p className="text-xs text-muted-foreground">{tm.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-display text-primary-foreground mb-4">{t('cta.title')}</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">{t('cta.subtitle')}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/919742244431?text=${encodeURIComponent('Hello, I would like to enquire about plants.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors"
            >
              <MessageCircle className="h-5 w-5" /> {t('cta.whatsapp')}
            </a>
            <a
              href="tel:+919742244431"
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              <Phone className="h-5 w-5" /> {t('cta.call')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
