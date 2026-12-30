import React, { useMemo, useState } from 'react';
import { Filter, Info, Search, X } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { categories } from '@/data/categories';
import { dishes } from '@/data/dishes';
import { useCateringStore } from '@/stores/useCateringStore';
import { estimateDishQuantity } from '@/utils/portions';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { DishCard } from '@/components/menu/DishCard';
import { DishDetailModal } from '@/components/menu/DishDetailModal';
import { cn } from '@/utils/cn';
import type { CuisineTag, Dish, DishCategoryId } from '@/types/catering';

const CUISINE_FILTERS: CuisineTag[] = [
  'North Indian',
  'South Indian',
  'Punjabi',
  'Gujarati',
  'Rajasthani',
  'Hyderabadi',
  'Maharashtrian',
  'Indo-Chinese',
];

export const MenuPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DishCategoryId | 'all'>('all');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg' | 'jain'>('all');
  const [selectedCuisine, setSelectedCuisine] = useState<CuisineTag | 'all'>('all');
  const [activeDish, setActiveDish] = useState<Dish | null>(null);

  const guestCount = useCateringStore((s) => s.guestCount);
  const serviceStyle = useCateringStore((s) => s.eventDraft.serviceStyle);
  const aLaCarteItems = useCateringStore((s) => s.aLaCarteItems);
  const addDish = useCateringStore((s) => s.addDish);
  const removeDish = useCateringStore((s) => s.removeDish);

  const filteredDishes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) return false;
      if (dietFilter === 'veg' && dish.dietary !== 'veg') return false;
      if (dietFilter === 'non-veg' && dish.dietary !== 'non-veg') return false;
      if (dietFilter === 'jain' && !dish.jainOptionAvailable) return false;
      if (selectedCuisine !== 'all' && !dish.cuisines.includes(selectedCuisine)) return false;
      if (q) {
        const hay = `${dish.name} ${dish.description} ${dish.cuisines.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [search, selectedCategory, dietFilter, selectedCuisine]);

  const handleToggleDish = (dish: Dish) => {
    if (aLaCarteItems.some((i) => i.dishId === dish.id)) {
      removeDish(dish.id);
    } else {
      addDish(dish.id, 1);
    }
  };

  const hasFilters =
    search.trim() !== '' ||
    selectedCategory !== 'all' ||
    dietFilter !== 'all' ||
    selectedCuisine !== 'all';

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setDietFilter('all');
    setSelectedCuisine('all');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow="À La Carte Catalogue"
        title="The Royal Indian Menu"
        subtitle="Browse starters, slow-braised mains, biryanis, tandoor breads, live chaat counters, sweets, and beverages. Tap any dish for quantity estimates."
      />

      {/* Search & Filter Panel */}
      <div className="royal-surface mt-10 space-y-5 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/75" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Paneer Tikka, Biryani, Dosa, Gulab Jamun..."
              aria-label="Search dishes"
              className="input-royal pl-11"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Diets' },
                { id: 'veg', label: 'Vegetarian' },
                { id: 'non-veg', label: 'Non-Veg' },
                { id: 'jain', label: 'Jain Option*' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDietFilter(opt.id)}
                className={cn(
                  'rounded-full border px-3.5 py-2 text-xs font-medium transition',
                  dietFilter === opt.id
                    ? 'border-gold bg-gold text-charcoal'
                    : 'border-gold/25 bg-charcoal-deep text-ivory-muted hover:border-gold/60'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-gold/10 pt-4">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold/80">
            <Filter className="h-3.5 w-3.5" />
            Course:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'rounded-full border px-3 py-1.5 text-xs transition',
              selectedCategory === 'all'
                ? 'border-gold bg-maroon text-gold-light'
                : 'border-ivory/15 text-ivory-muted hover:border-gold/50'
            )}
          >
            All Categories ({dishes.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs transition',
                selectedCategory === cat.id
                  ? 'border-gold bg-maroon text-gold-light'
                  : 'border-ivory/15 text-ivory-muted hover:border-gold/50'
              )}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Cuisine Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-gold/10 pt-4">
          <span className="mr-1 text-[11px] uppercase tracking-[0.2em] text-ivory-muted/60">
            Regional Style:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCuisine('all')}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11px] transition',
              selectedCuisine === 'all'
                ? 'border-gold/70 text-gold-light'
                : 'border-ivory/10 text-ivory-muted/70 hover:text-ivory'
            )}
          >
            All Regions
          </button>
          {CUISINE_FILTERS.map((cuisine) => (
            <button
              key={cuisine}
              type="button"
              onClick={() => setSelectedCuisine(cuisine)}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11px] transition',
                selectedCuisine === cuisine
                  ? 'border-gold/70 bg-gold/15 text-gold-light'
                  : 'border-ivory/10 text-ivory-muted/70 hover:text-ivory'
              )}
            >
              {cuisine}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-saffron-warm hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results meta & disclaimer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-ivory-muted/75">
        <p>
          Showing <span className="font-semibold text-gold-light">{filteredDishes.length}</span>{' '}
          dishes • Quantity hints shown for <span className="font-semibold text-ivory">{guestCount} guests</span>
        </p>
        <p className="inline-flex items-center gap-1.5 text-[11px] text-ivory-muted/60">
          <Info className="h-3.5 w-3.5 text-gold" />
          *Confirm Jain & allergen safety directly with the caterer.
        </p>
      </div>

      {/* Grid */}
      {filteredDishes.length === 0 ? (
        <div className="royal-surface mt-10 rounded-3xl p-12 text-center">
          <p className="font-display text-2xl text-ivory">No dishes match your filters</p>
          <p className="mt-2 text-sm text-ivory-muted/70">
            Try clearing a dietary or regional cuisine filter to view the complete catalogue.
          </p>
          <button type="button" onClick={resetFilters} className="btn-royal-gold mt-6">
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDishes.map((dish) => {
            const est = estimateDishQuantity(dish, guestCount, serviceStyle, 1);
            return (
              <DishCard
                key={dish.id}
                dish={dish}
                isSelected={aLaCarteItems.some((i) => i.dishId === dish.id)}
                onAddOrToggle={handleToggleDish}
                onOpenDetail={setActiveDish}
                estimatedQtyLabel={est.displayText}
              />
            );
          })}
        </div>
      )}

      <p className="mt-12 text-center text-xs leading-relaxed text-ivory-muted/60">
        {businessConfig.dietaryDisclaimer}
      </p>

      <DishDetailModal dish={activeDish} onClose={() => setActiveDish(null)} />
    </div>
  );
};
