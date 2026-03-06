import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImg from '@/assets/hero-nursery.jpg';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import { Leaf, Award, Users, MapPin } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center">
        <img src={heroImg} alt="About" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <h1 className="relative text-3xl md:text-4xl font-display text-primary-foreground text-center">{t('about.title')}</h1>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">{t('about.story')}</p>
              <h3 className="font-display text-2xl mb-3">{t('about.mission')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('about.missionText')}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src={gallery1} alt="Nursery" className="rounded-xl object-cover aspect-square" />
              <img src={gallery2} alt="Farm" className="rounded-xl object-cover aspect-square" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { icon: Leaf, label: '50+', sub: 'Plant Varieties' },
              { icon: Users, label: '1000+', sub: 'Happy Farmers' },
              { icon: Award, label: '15+', sub: 'Years Experience' },
              { icon: MapPin, label: 'Karnataka', sub: 'Wide Delivery' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-section rounded-xl border border-border">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold font-display">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
