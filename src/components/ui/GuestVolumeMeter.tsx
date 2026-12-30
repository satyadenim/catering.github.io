import React from 'react';
import { Minus, Plus, Users } from 'lucide-react';
import { guestSettings } from '@/config/guestSettings';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';

interface GuestVolumeMeterProps {
  value: number;
  onChange: (value: number) => void;
  compact?: boolean;
  className?: string;
}

const PRESETS = [25, 50, 100, 250, 500, 1000];
const TOTAL_BARS = 32;

export const GuestVolumeMeter: React.FC<GuestVolumeMeterProps> = ({
  value,
  onChange,
  compact = false,
  className,
}) => {
  const { t } = useTranslation();
  const { minimumGuests, maximumGuests, step } = guestSettings;
  const clamped = Math.max(minimumGuests, Math.min(maximumGuests, value));
  const pct = (clamped - minimumGuests) / (maximumGuests - minimumGuests);
  const activeBars = Math.max(1, Math.round(pct * TOTAL_BARS));

  const scaleTier =
    clamped < 40
      ? t.meter.tiers.intimate
      : clamped < 120
        ? t.meter.tiers.signature
        : clamped < 350
          ? t.meter.tiers.grand
          : clamped < 800
            ? t.meter.tiers.royal
            : t.meter.tiers.imperial;

  const handleAdjust = (delta: number) => {
    const next = Math.max(minimumGuests, Math.min(maximumGuests, clamped + delta));
    onChange(next);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (Number.isNaN(parsed)) return;
    onChange(Math.max(minimumGuests, Math.min(maximumGuests, parsed)));
  };

  return (
    <div
      className={cn(
        'royal-surface rounded-3xl p-5 sm:p-7',
        compact && 'p-4 sm:p-5',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/30 bg-maroon/40 text-gold">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              {t.meter.widgetLabel}
            </p>
            <p className="font-ornament text-base text-ivory-muted">{scaleTier}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleAdjust(-step)}
            disabled={clamped <= minimumGuests}
            aria-label={`Decrease guests by ${step}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-charcoal-deep text-gold transition hover:border-gold hover:bg-maroon/40 disabled:opacity-35"
          >
            <Minus className="h-4 w-4" />
          </button>

          <label className="sr-only" htmlFor={compact ? 'guest-input-compact' : 'guest-input-main'}>
            Number of guests
          </label>
          <input
            id={compact ? 'guest-input-compact' : 'guest-input-main'}
            type="number"
            min={minimumGuests}
            max={maximumGuests}
            step={step}
            value={clamped}
            onChange={handleInputChange}
            className="w-24 rounded-xl border border-gold/40 bg-charcoal-deep px-3 py-2 text-center font-display text-2xl font-semibold text-gold focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 sm:w-28"
          />

          <button
            type="button"
            onClick={() => handleAdjust(step)}
            disabled={clamped >= maximumGuests}
            aria-label={`Increase guests by ${step}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-charcoal-deep text-gold transition hover:border-gold hover:bg-maroon/40 disabled:opacity-35"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Equalizer Bars Meter */}
      <div className={cn('relative mt-6', compact && 'mt-4')} aria-hidden="true">
        <div className="flex h-12 items-end justify-between gap-1 sm:h-14 sm:gap-1.5">
          {Array.from({ length: TOTAL_BARS }).map((_, idx) => {
            const active = idx < activeBars;
            const ratio = idx / (TOTAL_BARS - 1);
            const barHeight = 28 + ratio * 72;
            const barColor = ratio > 0.72 ? '#E69B35' : ratio > 0.35 ? '#D4AF37' : '#A8892D';
            return (
              <div
                key={idx}
                className="flex-1 rounded-full transition-all duration-200"
                style={{
                  height: `${barHeight}%`,
                  backgroundColor: active ? barColor : 'rgba(168, 137, 45, 0.16)',
                  boxShadow: active ? `0 0 10px ${barColor}55` : 'none',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Horizontal Accessible Range Slider */}
      <div className="relative mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-ivory/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-muted via-gold to-saffron transition-all duration-150"
            style={{ width: `${Math.max(2, pct * 100)}%` }}
          />
        </div>
        <input
          type="range"
          min={minimumGuests}
          max={maximumGuests}
          step={step}
          value={clamped}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Select estimated guest count"
          aria-valuemin={minimumGuests}
          aria-valuemax={maximumGuests}
          aria-valuenow={clamped}
          className="volume-slider absolute inset-0 -top-2.5 h-7 w-full"
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] text-ivory-muted/70">
        <span>
          {minimumGuests} {t.meter.guestsLabel}
        </span>
        <span>
          {t.meter.stepLabel} {step}
        </span>
        <span>
          {maximumGuests.toLocaleString('en-IN')} {t.meter.guestsLabel}
        </span>
      </div>

      {/* Quick Presets */}
      {!compact && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] uppercase tracking-[0.18em] text-ivory-muted/60">
            {t.meter.quickSelect}
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition',
                clamped === preset
                  ? 'border-gold bg-gold font-semibold text-charcoal'
                  : 'border-gold/25 bg-charcoal-deep/70 text-ivory-muted hover:border-gold/60 hover:text-gold-light'
              )}
            >
              {preset}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
