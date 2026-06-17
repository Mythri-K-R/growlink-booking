import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { plants } from '@/data/plants';

const MyBookings = () => {
  const { t, lang } = useLanguage();
  const { bookings, removeBooking, updateQuantity, clearBookings } = useBooking();

  const sendWhatsApp = () => {
    const lines = bookings.map(b => {
      const plantInfo = plants.find(p => p.id === b.id);
      const name = lang === 'kn' && plantInfo?.nameKn ? plantInfo.nameKn : b.name;
      return `${name} - ${b.quantity}`;
    }).join('\n');
    const total = bookings.reduce((s, b) => s + b.price * b.quantity, 0);
    const msg = `Hello Balaji Plantation Nursery,\n\nI would like to book the following plants:\n\n${lines}\n\n${t('bookings.estimatedTotal')}: ₹${total}\n\nPlease share availability and final price.\n\nThank you.`;
    window.open(`https://wa.me/919742244431?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-display mb-8 text-center">{t('bookings.title')}</h1>

        {bookings.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">{t('bookings.empty')}</p>
            <Link to="/plants" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold hover:bg-secondary transition-colors">
              {t('hero.viewPlants')}
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {bookings.map(item => {
                const plantInfo = plants.find(p => p.id === item.id);
                const displayTitle = lang === 'kn' && plantInfo?.nameKn ? plantInfo.nameKn : item.name;
                return (
                <div key={item.id} className="flex gap-4 p-4 bg-card rounded-xl border border-border">
                  <img src={item.image} alt={displayTitle} className="w-20 h-20 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold">{displayTitle}</h3>
                    <p className="text-sm text-primary font-bold">₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 rounded border border-border hover:bg-muted">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 rounded border border-border hover:bg-muted">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => removeBooking(item.id)} className="ml-auto p-1 text-destructive hover:bg-destructive/10 rounded">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>

            <div className="bg-section p-6 rounded-xl border border-border mb-6">
              <div className="flex justify-between text-lg font-bold mb-4">
                <span>{t('bookings.estimatedTotal')}</span>
                <span className="text-primary">₹{bookings.reduce((s, b) => s + b.price * b.quantity, 0)}</span>
              </div>
              <button
                onClick={sendWhatsApp}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-5 w-5" /> {t('bookings.sendWhatsApp')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
