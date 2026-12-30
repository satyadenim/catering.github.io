import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className,
  fallbackLabel,
  ...props
}) => {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-maroon-deep/50 p-4 text-gold/75',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-8 w-8" />
        {fallbackLabel && (
          <span className="px-4 text-center font-ornament text-sm text-ivory-muted">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src.startsWith('http') ? src : resolvePublicAsset(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className={cn('object-cover', className)}
      {...props}
    />
  );
};
