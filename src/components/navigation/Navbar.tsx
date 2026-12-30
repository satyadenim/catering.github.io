import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { businessConfig } from '@/config/business';
import { useCateringStore } from '@/stores/useCateringStore';
import { cn, resolvePublicAsset } from '@/utils/cn';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Indian Menu' },
  { to: '/packages', label: 'Packages' },
  { to: '/builder', label: 'Build Your Menu' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const setCartDrawerOpen = useCateringStore((s) => s.setCartDrawerOpen);
  const totalCount = useCateringStore((s) => s.getTotalItemCount());
  const guestCount = useCateringStore((s) => s.guestCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-gold/20 bg-charcoal-deep/90 shadow-lg backdrop-blur-md'
          : 'bg-gradient-to-b from-charcoal-deep/85 via-charcoal-deep/45 to-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <img
            src={resolvePublicAsset('./icons/lotus-mark.svg')}
            alt=""
            className="h-10 w-10 rounded-xl transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-none tracking-wide text-ivory sm:text-xl">
              {businessConfig.brandName}
            </span>
            <span className="mt-1 font-ornament text-[11px] uppercase tracking-[0.22em] text-gold">
              Royal Indian Catering
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-colors xl:px-4 xl:text-[13px]',
                  isActive
                    ? 'bg-maroon/65 text-gold-light ring-1 ring-gold/35'
                    : 'text-ivory-muted hover:bg-ivory/5 hover:text-gold-light'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/builder"
            className="hidden items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-charcoal transition hover:bg-gold-light sm:inline-flex xl:hidden"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Plan Menu
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label={`Open catering cart with ${totalCount} items for ${guestCount} guests`}
            className="relative inline-flex items-center gap-2 rounded-full border border-gold/40 bg-charcoal-deep/80 px-3.5 py-2 text-xs font-medium text-ivory transition hover:border-gold hover:bg-maroon/40"
          >
            <ShoppingBag className="h-4 w-4 text-gold" />
            <span className="hidden sm:inline">Menu Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold px-1.5 text-[11px] font-bold text-charcoal">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-charcoal-deep/80 text-gold transition hover:border-gold lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-b border-gold/25 bg-charcoal-deep/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-maroon/65 text-gold-light ring-1 ring-gold/30'
                        : 'text-ivory-muted hover:bg-ivory/5 hover:text-ivory'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gold/15 pt-3">
                <Link
                  to="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="btn-royal-outline py-2.5 text-xs"
                >
                  View Cart ({totalCount})
                </Link>
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="btn-royal-gold py-2.5 text-xs"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
