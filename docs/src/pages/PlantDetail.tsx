import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { useAuth } from '@/contexts/AuthContext';
import { plants } from '@/data/plants';
import { toast } from 'sonner';
import { ArrowLeft, MessageCircle, CheckCircle, Lightbulb } from 'lucide-react';
import AuthDialog from '@/components/AuthDialog';

const PlantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLanguage();
  const { addBooking } = useBooking();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  const plant = plants.find(p => p.id === id);
  if (!plant) {
    return (
      <div className="section-padding text-center">
        <p className="text-muted-foreground">Plant not found.</p>
        <Link to="/plants" className="text-primary mt-4 inline-block">← Back to Plants</Link>
      </div>
    );
  }

  const name = lang === 'kn' ? plant.nameKn : plant.name;
  const desc = lang === 'kn' ? plant.descriptionKn : plant.description;
  const benefits = lang === 'kn' ? plant.benefitsKn : plant.benefits;
  const careTips = lang === 'kn' ? plant.careTipsKn : plant.careTips;

  const handleBook = () => {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    addBooking({ id: plant.id, name: plant.name, price: plant.price, image: plant.image });
    toast.success(`${name} added to bookings!`);
  };

  const whatsappMsg = encodeURIComponent(`Hello Balaji Plantation Nursery, I am interested in ${plant.name}. Please share details and pricing.`);

  return (
    <>
      <div className="section-padding">
        <div className="container-custom">
          <Link to="/plants" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> {t('nav.plants')}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="rounded-xl overflow-hidden border border-border">
              <img src={plant.image} alt={name} className="w-full aspect-square object-cover" />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-display mb-2">{name}</h1>
              <p className="text-2xl text-primary font-bold mb-4">₹{plant.price} <span className="text-base font-normal text-muted-foreground">/{t('perPlant')}</span></p>
              <p className="text-muted-foreground leading-relaxed mb-8">{desc}</p>

              <div className="flex flex-wrap gap-3 mb-8">
                <button
                  onClick={handleBook}
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors"
                >
                  {t('detail.bookPlant')}
                </button>
                <a
                  href={`https://wa.me/919742244431?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" /> {t('detail.whatsappQuote')}
                </a>
              </div>

              <div className="mb-6">
                <h3 className="font-display text-xl mb-3 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" /> {t('detail.benefits')}
                </h3>
                <ul className="space-y-2">
                  {benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl mb-3 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-accent" /> {t('detail.careTips')}
                </h3>
                <ul className="space-y-2">
                  {careTips.map((tip, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" /> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultTab="login" />
    </>
  );
};

export default PlantDetail;
