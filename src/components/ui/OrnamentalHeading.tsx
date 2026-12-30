import React from 'react';
import { cn } from '@/utils/cn';

interface OrnamentalHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export const OrnamentalHeading: React.FC<OrnamentalHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
  as: Tag = 'h2',
}) => {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-3 inline-flex items-center gap-3 font-ornament text-sm font-semibold uppercase tracking-[0.26em]',
            light ? 'text-maroon' : 'text-gold'
          )}
        >
          <span className="h-px w-6 bg-current opacity-55" aria-hidden="true" />
          <span>{eyebrow}</span>
          {align === 'center' && (
            <span className="h-px w-6 bg-current opacity-55" aria-hidden="true" />
          )}
        </div>
      )}
      <Tag
        className={cn(
          Tag === 'h1'
            ? 'text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl'
            : Tag === 'h2'
              ? 'text-3xl font-semibold leading-[1.14] sm:text-4xl lg:text-[2.75rem]'
              : 'text-2xl font-semibold leading-[1.2]',
          light ? 'text-ink' : 'text-ivory'
        )}
      >
        {title}
      </Tag>
      <div
        className={cn(
          'mt-4 flex items-center gap-2',
          align === 'center' ? 'justify-center' : 'justify-start'
        )}
        aria-hidden="true"
      >
        <span className={cn('h-px w-12', light ? 'bg-maroon/35' : 'bg-gold/45')} />
        <svg viewBox="0 0 16 16" className={cn('h-3.5 w-3.5', light ? 'text-maroon' : 'text-gold')}>
          <path d="M8 1L10.2 5.8L15 8L10.2 10.2L8 15L5.8 10.2L1 8L5.8 5.8L8 1Z" fill="currentColor" />
        </svg>
        <span className={cn('h-px w-12', light ? 'bg-maroon/35' : 'bg-gold/45')} />
      </div>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-sm leading-relaxed sm:text-base',
            light ? 'text-ink-muted' : 'text-ivory-muted/85'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
