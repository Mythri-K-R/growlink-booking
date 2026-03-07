import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { useAuth } from '@/contexts/AuthContext';
import { type Plant } from '@/data/plants';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import AuthDialog from '@/components/AuthDialog';

interface PlantCardProps {
  plant: Plant;
  compact?: boolean;
}

const PlantCard = ({ plant, compact }: PlantCardProps) => {
  const { lang, t } = useLanguage();
  const { addBooking } = useBooking();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  const name = lang === 'kn' ? plant.nameKn : plant.name;

  const handleBook = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthOpen(true);
      return;
    }
    addBooking({ id: plant.id, name: plant.name, price: plant.price, image: plant.image });
    toast.success(`${name} added to bookings!`);
  };

  return (
    <>
      <div className="group bg-card rounded-lg border border-border overflow-hidden shadow-sm hover:shadow-md transition-all">
        <Link to={`/plants/${plant.id}`}>
          <div className="aspect-square overflow-hidden">
            <img
              src={plant.image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        </Link>
        <div className="p-4">
          <Link to={`/plants/${plant.id}`}>
            <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">{name}</h3>
          </Link>
          <p className="text-primary font-bold mt-1">₹{plant.price} <span className="text-xs font-normal text-muted-foreground">/{t('perPlant')}</span></p>
          {!compact && (
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {lang === 'kn' ? plant.descriptionKn : plant.description}
            </p>
          )}
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleBook}
              className="flex-1 bg-primary text-primary-foreground text-sm py-2 px-3 rounded-md font-medium hover:bg-secondary transition-colors"
            >
              {t('plants.bookPlant')}
            </button>
            <Link
              to={`/plants/${plant.id}`}
              className="text-sm py-2 px-3 rounded-md border border-border text-foreground/70 hover:bg-muted transition-colors"
            >
              {t('featured.viewDetails')}
            </Link>
          </div>
        </div>
      </div>
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultTab="login" />
    </>
  );
};

export default PlantCard;
