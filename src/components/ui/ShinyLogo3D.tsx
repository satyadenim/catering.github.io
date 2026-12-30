import React, { useState } from 'react';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ShinyLogo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

export const ShinyLogo3D: React.FC<ShinyLogo3DProps> = ({ size = 'sm', className }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sizeClass = {
    sm: 'h-11 w-11 rounded-xl p-1',
    md: 'h-14 w-14 rounded-2xl p-1.5',
    lg: 'h-24 w-24 rounded-3xl p-2',
    hero: 'h-28 w-28 sm:h-32 sm:w-32 rounded-3xl p-2.5',
  }[size];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 18, ry: px * 22 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-gold/55 bg-gradient-to-br from-[#231d19] via-[#121212] to-[#34161c] shadow-[0_8px_22px_-6px_rgba(212,175,55,0.45),inset_0_1px_1px_rgba(255,249,239,0.25)] transition-transform duration-200 ease-out [transform-style:preserve-3d]',
        sizeClass,
        className
      )}
      style={{
        transform: `perspective(500px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      {/* Subtle animated glossy metallic sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full animate-logo-shine bg-[linear-gradient(115deg,transparent_40%,rgba(255,248,220,0.34)_50%,transparent_60%)]"
      />
      <img
        src={resolvePublicAsset('./images/sbc-logo-3d.png')}
        alt="Shree Balaji Caterers 3D Logo"
        className="relative z-10 h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
      />
    </div>
  );
};
