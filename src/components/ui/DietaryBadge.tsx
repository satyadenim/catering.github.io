import React from 'react';
import { cn } from '@/utils/cn';
import type { DietaryType } from '@/types/catering';

interface DietaryBadgeProps {
  dietary: DietaryType;
  jainOptionAvailable?: boolean;
  compact?: boolean;
  className?: string;
}

export const DietaryBadge: React.FC<DietaryBadgeProps> = ({
  dietary,
  jainOptionAvailable,
  compact = false,
  className,
}) => {
  const isVeg = dietary === 'veg';
  return (
    <div className={cn('inline-flex flex-wrap items-center gap-1.5', className)}>
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide',
          isVeg
            ? 'border-emerald-500/45 bg-emerald-950/75 text-emerald-200'
            : 'border-rose-500/45 bg-rose-950/75 text-rose-200'
        )}
      >
        <span
          className={cn(
            'flex h-2.5 w-2.5 items-center justify-center rounded-[2px] border',
            isVeg ? 'border-emerald-400' : 'border-rose-400'
          )}
          aria-hidden="true"
        >
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              isVeg ? 'bg-emerald-400' : 'bg-rose-400'
            )}
          />
        </span>
        {compact ? (isVeg ? 'Veg' : 'Non-Veg') : isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      </span>
      {jainOptionAvailable && (
        <span className="inline-flex items-center rounded-full border border-gold/40 bg-charcoal/85 px-2.5 py-0.5 text-[11px] font-medium text-gold-light">
          Jain Option*
        </span>
      )}
    </div>
  );
};
