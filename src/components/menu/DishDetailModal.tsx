import React, { useEffect, useState } from 'react';
import { Flame, Info, Minus, Plus, Scale, X } from 'lucide-react';
import type { Dish } from '@/types/catering';
import { DietaryBadge } from '@/components/ui/DietaryBadge';
import { SmartImage } from '@/components/ui/SmartImage';
import { useCateringStore } from '@/stores/useCateringStore';
import { useTranslation } from '@/hooks/useTranslation';
import { estimateDishQuantity, formatPerPersonExample } from '@/utils/portions';
import { formatUnitPrice } from '@/utils/pricing';
import { businessConfig } from '@/config/business';

interface DishDetailModalProps {
  dish: Dish | null;
  onClose: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({ dish, onClose }) => {
  const { t } = useTranslation();
  const guestCount = useCateringStore((s) => s.guestCount);
  const serviceStyle = useCateringStore((s) => s.eventDraft.serviceStyle);
  const aLaCarteItems = useCateringStore((s) => s.aLaCarteItems);
  const addDish = useCateringStore((s) => s.addDish);
  const removeDish = useCateringStore((s) => s.removeDish);

  const existing = dish ? aLaCarteItems.find((i) => i.dishId === dish.id) : undefined;
  const [multiplier, setMultiplier] = useState(1);

  useEffect(() => {
    setMultiplier(existing?.quantityMultiplier ?? 1);
  }, [dish?.id, existing?.quantityMultiplier]);

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const est = estimateDishQuantity(dish, guestCount, serviceStyle, 1, multiplier);
  const perPerson = formatPerPersonExample(dish);

  const handleSave = () => {
    addDish(dish.id, multiplier);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="royal-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-charcoal/80 text-ivory transition hover:border-gold hover:text-gold"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[380px]">
            <SmartImage src={dish.image} alt={dish.name} className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <DietaryBadge dietary={dish.dietary} jainOptionAvailable={dish.jainOptionAvailable} />
              <h2 id="dish-modal-title" className="mt-3 font-display text-3xl font-semibold text-ivory">
                {dish.name}
              </h2>
              <p className="mt-1 font-ornament text-base text-gold">
                {dish.cuisines.join(' • ')}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-ivory-muted/85">
                {dish.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-gold/15 bg-charcoal-deep/70 p-4 text-xs">
                <div>
                  <span className="text-ivory-muted/55">{t.menu.pricingLabel}</span>
                  <p className="mt-1 text-sm font-semibold text-gold-light">
                    {formatUnitPrice(dish.price, dish.pricingBasis)}
                  </p>
                </div>
                <div>
                  <span className="text-ivory-muted/55">Spice Profile</span>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-saffron-warm">
                    <Flame className="h-3.5 w-3.5" />
                    {dish.spiceLevel ?? 'Mild / Custom'}
                  </p>
                </div>
                <div className="col-span-2 border-t border-gold/10 pt-3">
                  <p className="inline-flex items-center gap-1.5 text-ivory-muted/75">
                    <Scale className="h-3.5 w-3.5 text-gold" />
                    {t.menu.perPersonLabel}:{' '}
                    <strong className="font-semibold text-ivory">{perPerson}</strong>
                  </p>
                  <p className="mt-1.5 text-ivory-muted/60">
                    {t.menu.estTotalLabel} ({guestCount} {t.meter.guestsLabel}, standalone):
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-saffron-warm">{est.displayText}</p>
                  {est.note && <p className="mt-0.5 text-[11px] text-ivory-muted/60">{est.note}</p>}
                </div>
              </div>

              {/* Quantity Multiplier */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-ivory-muted/75">
                  Serving Scale
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMultiplier((m) => Math.max(0.5, Number((m - 0.5).toFixed(1))))}
                    aria-label="Decrease serving scale"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/35 text-gold hover:bg-maroon/40"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-ivory">
                    {multiplier}×
                  </span>
                  <button
                    type="button"
                    onClick={() => setMultiplier((m) => Math.min(5, Number((m + 0.5).toFixed(1))))}
                    aria-label="Increase serving scale"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/35 text-gold hover:bg-maroon/40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-gold/15 bg-maroon/20 p-3 text-[11px] leading-relaxed text-ivory-muted/80">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{dish.allergenNote ?? businessConfig.dietaryDisclaimer}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={handleSave} className="btn-royal-gold flex-1">
                {existing ? 'Update Menu Selection' : t.menu.addToMenu}
              </button>
              {existing && (
                <button
                  type="button"
                  onClick={() => {
                    removeDish(dish.id);
                    onClose();
                  }}
                  className="btn-royal-outline"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
